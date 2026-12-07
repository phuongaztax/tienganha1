// Xử lý mọi yêu cầu HTTP: API (/api/...) và file tĩnh trong public/.
import { readFile, stat } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import path from 'node:path';
import { hashPassword, verifyPassword, DUMMY_HASH, newToken, hashToken, createLimiter } from './auth.js';

const SID = 'ta1_sid';
const SESSION_MS = 30 * 24 * 3600 * 1000;
const MAX_BODY = 400_000;
const MAX_STATE = 300_000;
const MAX_XP_JUMP = 5000; // chống gian lận đơn giản: mỗi lần lưu, XP tăng tối đa chừng này
const LB_LIMIT = 50;
const LEAGUES = 4;          // Đồng, Bạc, Vàng, Kim cương
const LEAGUE_SHARE = 0.2;   // 20% đầu lên giải, 20% cuối xuống giải (khi giải có từ 5 người)
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif',
  '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg',
};

export class HttpError extends Error {
  constructor(status, code, message) { super(message); this.status = status; this.code = code; }
}

// Ngày thứ Hai của tuần hiện tại theo giờ Việt Nam (UTC+7), dạng YYYY-MM-DD.
export function vnWeekId(now = Date.now()) {
  const d = new Date(now + 7 * 3600 * 1000);
  const dow = (d.getUTCDay() + 6) % 7;
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - dow)).toISOString().slice(0, 10);
}

const isDate = (v) => typeof v === 'string' && DATE_RE.test(v);
const toInt = (v) => { const n = Math.floor(Number(v)); return Number.isFinite(n) && n > 0 ? Math.min(n, 1e9) : 0; };

function cleanName(v) {
  const name = String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim();
  if (!name || name.length > 40) throw new HttpError(400, 'bad_name', 'Tên hiển thị cần từ 1 đến 40 ký tự.');
  return name;
}
function cleanEmail(v) {
  const email = String(v ?? '').trim().toLowerCase();
  if (email.length > 254 || !EMAIL_RE.test(email)) throw new HttpError(400, 'bad_email', 'Email không hợp lệ.');
  return email;
}
function checkPassword(v) {
  if (typeof v !== 'string' || v.length < 8 || v.length > 200) throw new HttpError(400, 'bad_password', 'Mật khẩu cần từ 8 đến 200 ký tự.');
  return v;
}

function parseCookies(header) {
  const out = {};
  for (const part of String(header || '').split(';')) {
    const i = part.indexOf('=');
    if (i > 0) out[part.slice(0, i).trim()] = part.slice(i + 1).trim();
  }
  return out;
}

function sendJson(res, status, obj, headers = {}) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers });
  res.end(JSON.stringify(obj));
}

async function readJson(req) {
  if (!String(req.headers['content-type'] || '').includes('application/json')) {
    throw new HttpError(415, 'bad_type', 'Yêu cầu phải gửi dạng JSON.');
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY) throw new HttpError(413, 'too_big', 'Dữ liệu gửi lên quá lớn.');
    chunks.push(chunk);
  }
  let body;
  try { body = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'); } catch { throw new HttpError(400, 'bad_json', 'Dữ liệu JSON không hợp lệ.'); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new HttpError(400, 'bad_json', 'Dữ liệu JSON không hợp lệ.');
  return body;
}

export function createApp({ db, publicDir, cookieSecure = false, trustProxy = false, title = 'Tiếng Anh mỗi ngày', registerPerHour = 10 }) {
  publicDir = path.resolve(publicDir);
  const q = {
    userByEmail: db.prepare('SELECT id, email, password_hash, display_name, status FROM users WHERE email = ?'),
    userById: db.prepare('SELECT id, password_hash FROM users WHERE id = ?'),
    insertUser: db.prepare('INSERT INTO users (email, password_hash, display_name, created_at) VALUES (?, ?, ?, ?)'),
    setName: db.prepare('UPDATE users SET display_name = ? WHERE id = ?'),
    setPassword: db.prepare('UPDATE users SET password_hash = ? WHERE id = ?'),
    insertSession: db.prepare('INSERT INTO sessions (token_hash, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)'),
    sessionUser: db.prepare(`SELECT u.id, u.email, u.display_name AS name FROM sessions s JOIN users u ON u.id = s.user_id
      WHERE s.token_hash = ? AND s.expires_at > ? AND u.status = 'active'`),
    deleteSession: db.prepare('DELETE FROM sessions WHERE token_hash = ?'),
    deleteOtherSessions: db.prepare('DELETE FROM sessions WHERE user_id = ? AND token_hash <> ?'),
    deleteExpired: db.prepare('DELETE FROM sessions WHERE expires_at <= ?'),
    getProgress: db.prepare('SELECT * FROM progress WHERE user_id = ?'),
    saveProgress: db.prepare(`INSERT INTO progress (user_id, state, xp, xp_at, week_id, week_xp, week_xp_at, streak, last_day, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(user_id) DO UPDATE SET state = excluded.state, xp = excluded.xp, xp_at = excluded.xp_at,
        week_id = excluded.week_id, week_xp = excluded.week_xp, week_xp_at = excluded.week_xp_at,
        streak = excluded.streak, last_day = excluded.last_day, updated_at = excluded.updated_at`),
    topAll: db.prepare(`SELECT p.user_id, u.display_name AS name, p.xp AS score, p.streak FROM progress p JOIN users u ON u.id = p.user_id
      WHERE p.xp > 0 AND u.status = 'active' ORDER BY p.xp DESC, p.xp_at ASC, p.user_id ASC LIMIT ${LB_LIMIT}`),
    topWeek: db.prepare(`SELECT p.user_id, u.display_name AS name, p.week_xp AS score, p.streak FROM progress p JOIN users u ON u.id = p.user_id
      WHERE p.week_id = ? AND p.week_xp > 0 AND u.status = 'active' ORDER BY p.week_xp DESC, p.week_xp_at ASC, p.user_id ASC LIMIT ${LB_LIMIT}`),
    // Số người đứng trên tôi: điểm cao hơn, hoặc bằng điểm nhưng đạt trước.
    aboveAll: db.prepare(`SELECT COUNT(*) AS n FROM progress p JOIN users u ON u.id = p.user_id WHERE u.status = 'active'
      AND (p.xp > ? OR (p.xp = ? AND (p.xp_at < ? OR (p.xp_at = ? AND p.user_id < ?))))`),
    aboveWeek: db.prepare(`SELECT COUNT(*) AS n FROM progress p JOIN users u ON u.id = p.user_id WHERE u.status = 'active' AND p.week_id = ?
      AND (p.week_xp > ? OR (p.week_xp = ? AND (p.week_xp_at < ? OR (p.week_xp_at = ? AND p.user_id < ?))))`),
    weeklyGet: db.prepare('SELECT * FROM weekly WHERE user_id = ? AND week_id = ?'),
    weeklyPrev: db.prepare('SELECT * FROM weekly WHERE user_id = ? AND week_id < ? ORDER BY week_id DESC LIMIT 1'),
    weeklySave: db.prepare(`INSERT INTO weekly (user_id, week_id, xp, xp_at, league) VALUES (?, ?, ?, ?, ?)
      ON CONFLICT(user_id, week_id) DO UPDATE SET xp = excluded.xp, xp_at = excluded.xp_at`),
    leagueCount: db.prepare(`SELECT COUNT(*) AS n FROM weekly w JOIN users u ON u.id = w.user_id
      WHERE u.status = 'active' AND w.week_id = ? AND w.league = ? AND w.xp > 0`),
    leagueAbove: db.prepare(`SELECT COUNT(*) AS n FROM weekly w JOIN users u ON u.id = w.user_id
      WHERE u.status = 'active' AND w.week_id = ? AND w.league = ? AND w.xp > 0
      AND (w.xp > ? OR (w.xp = ? AND (w.xp_at < ? OR (w.xp_at = ? AND w.user_id < ?))))`),
    leagueTop: db.prepare(`SELECT w.user_id, u.display_name AS name, w.xp AS score, COALESCE(p.streak, 0) AS streak
      FROM weekly w JOIN users u ON u.id = w.user_id LEFT JOIN progress p ON p.user_id = w.user_id
      WHERE u.status = 'active' AND w.week_id = ? AND w.league = ? AND w.xp > 0
      ORDER BY w.xp DESC, w.xp_at ASC, w.user_id ASC LIMIT ${LB_LIMIT}`),
  };
  q.deleteExpired.run(Date.now());

  /* ---------- Giải đấu tuần ---------- */
  const promoteN = (n) => (n >= 5 ? Math.floor(n * LEAGUE_SHARE) : n > 0 ? 1 : 0);
  const demoteN = (n) => (n >= 5 ? Math.floor(n * LEAGUE_SHARE) : 0);
  const weeksBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / (7 * 86400000));
  // Giải của người dùng trong tuần `week`: lấy từ bảng weekly, hoặc tính từ kết quả tuần gần nhất trước đó.
  function leagueFor(uid, week) {
    const cur = q.weeklyGet.get(uid, week);
    if (cur) return cur.league;
    const prev = q.weeklyPrev.get(uid, week);
    if (!prev) return 0;
    // Không học tuần trước, hoặc bỏ học nhiều tuần: xuống một giải
    if (prev.xp <= 0 || weeksBetween(prev.week_id, week) > 1) return Math.max(0, prev.league - 1);
    const n = q.leagueCount.get(prev.week_id, prev.league).n;
    const rank = q.leagueAbove.get(prev.week_id, prev.league, prev.xp, prev.xp, prev.xp_at, prev.xp_at, uid).n + 1;
    if (rank <= promoteN(n) && prev.league < LEAGUES - 1) return prev.league + 1;
    if (rank > n - demoteN(n) && prev.league > 0) return prev.league - 1;
    return prev.league;
  }

  const loginLimit = createLimiter({ max: 10, windowMs: 15 * 60 * 1000 });
  const registerLimit = createLimiter({ max: registerPerHour, windowMs: 60 * 60 * 1000 });
  const passwordLimit = createLimiter({ max: 10, windowMs: 15 * 60 * 1000 });

  const clientIp = (req) => (trustProxy && req.headers['x-forwarded-for'])
    ? String(req.headers['x-forwarded-for']).split(',')[0].trim() : req.socket.remoteAddress || '';
  const cookie = (value, maxAgeSec) =>
    `${SID}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAgeSec}${cookieSecure ? '; Secure' : ''}`;
  const sessionToken = (req) => parseCookies(req.headers.cookie)[SID] || '';

  function currentUser(req) {
    const token = sessionToken(req);
    return token ? q.sessionUser.get(hashToken(token), Date.now()) || null : null;
  }
  function requireUser(req) {
    const u = currentUser(req);
    if (!u) throw new HttpError(401, 'not_logged_in', 'Bạn cần đăng nhập.');
    return u;
  }
  function startSession(userId) {
    const token = newToken(), now = Date.now();
    q.insertSession.run(hashToken(token), userId, now, now + SESSION_MS);
    return cookie(token, SESSION_MS / 1000);
  }

  /* ---------- API ---------- */
  const routes = {
    'GET /api/auth/me': (req, res) => {
      const u = currentUser(req);
      sendJson(res, 200, { user: u ? { id: u.id, name: u.name, email: u.email } : null });
    },

    'POST /api/auth/register': async (req, res) => {
      const b = await readJson(req);
      const name = cleanName(b.name), email = cleanEmail(b.email), password = checkPassword(b.password);
      const ip = clientIp(req);
      if (registerLimit.blocked(ip)) throw new HttpError(429, 'too_many', 'Bạn đã tạo quá nhiều tài khoản. Thử lại sau.');
      registerLimit.hit(ip);
      if (q.userByEmail.get(email)) throw new HttpError(409, 'email_taken', 'Email này đã được đăng ký.');
      const hash = await hashPassword(password);
      let id;
      try {
        id = Number(q.insertUser.run(email, hash, name, Date.now()).lastInsertRowid);
      } catch (e) {
        if (/UNIQUE/i.test(e.message)) throw new HttpError(409, 'email_taken', 'Email này đã được đăng ký.');
        throw e;
      }
      sendJson(res, 201, { user: { id, name, email } }, { 'Set-Cookie': startSession(id) });
    },

    'POST /api/auth/login': async (req, res) => {
      const b = await readJson(req);
      const email = String(b.email ?? '').trim().toLowerCase();
      const password = String(b.password ?? '');
      const key = clientIp(req) + '|' + email;
      if (loginLimit.blocked(key)) throw new HttpError(429, 'too_many', 'Bạn nhập sai quá nhiều lần. Thử lại sau 15 phút.');
      const u = q.userByEmail.get(email);
      const ok = (await verifyPassword(password, u ? u.password_hash : DUMMY_HASH)) && !!u;
      if (!ok) { loginLimit.hit(key); throw new HttpError(401, 'bad_login', 'Email hoặc mật khẩu không đúng.'); }
      if (u.status !== 'active') throw new HttpError(403, 'locked', 'Tài khoản này đã bị khóa.');
      loginLimit.clear(key);
      q.deleteExpired.run(Date.now());
      sendJson(res, 200, { user: { id: u.id, name: u.display_name, email: u.email } }, { 'Set-Cookie': startSession(u.id) });
    },

    'POST /api/auth/logout': (req, res) => {
      const token = sessionToken(req);
      if (token) q.deleteSession.run(hashToken(token));
      sendJson(res, 200, { ok: true }, { 'Set-Cookie': cookie('', 0) });
    },

    'POST /api/account/profile': async (req, res) => {
      const u = requireUser(req);
      const name = cleanName((await readJson(req)).name);
      q.setName.run(name, u.id);
      sendJson(res, 200, { user: { id: u.id, name, email: u.email } });
    },

    'POST /api/account/password': async (req, res) => {
      const u = requireUser(req);
      const b = await readJson(req);
      const key = 'pw|' + u.id;
      if (passwordLimit.blocked(key)) throw new HttpError(429, 'too_many', 'Bạn nhập sai quá nhiều lần. Thử lại sau 15 phút.');
      const next = checkPassword(b.next);
      if (!(await verifyPassword(String(b.current ?? ''), q.userById.get(u.id).password_hash))) {
        passwordLimit.hit(key);
        throw new HttpError(400, 'bad_current', 'Mật khẩu hiện tại không đúng.');
      }
      q.setPassword.run(await hashPassword(next), u.id);
      q.deleteOtherSessions.run(u.id, hashToken(sessionToken(req))); // đăng xuất các thiết bị khác
      sendJson(res, 200, { ok: true });
    },

    'GET /api/progress': (req, res) => {
      const u = requireUser(req);
      const row = q.getProgress.get(u.id);
      sendJson(res, 200, { state: row && row.state ? JSON.parse(row.state) : null });
    },

    'POST /api/progress': async (req, res) => {
      const u = requireUser(req);
      const b = await readJson(req);
      const state = b.state;
      if (!state || typeof state !== 'object' || Array.isArray(state)) throw new HttpError(400, 'bad_state', 'Dữ liệu tiến độ không hợp lệ.');
      const old = q.getProgress.get(u.id);
      const now = Date.now();
      const oldXp = old ? old.xp : 0;
      const xp = Math.min(toInt(b.xp), oldXp + MAX_XP_JUMP);
      const week = isDate(b.week) ? b.week : vnWeekId(now);
      const weekXp = Math.min(xp, toInt(b.weekXp));
      const streak = Math.min(3650, toInt(b.streak));
      const lastDay = isDate(b.lastDay) ? b.lastDay : null;
      state.xp = xp;
      const json = JSON.stringify(state);
      if (json.length > MAX_STATE) throw new HttpError(413, 'too_big', 'Dữ liệu tiến độ quá lớn.');
      const xpAt = old && old.xp === xp ? old.xp_at : now;
      const weekAt = old && old.week_id === week && old.week_xp === weekXp ? old.week_xp_at : now;
      const league = leagueFor(u.id, week);
      db.exec('BEGIN');
      try {
        q.saveProgress.run(u.id, json, xp, xpAt, week, weekXp, weekAt, streak, lastDay, now);
        q.weeklySave.run(u.id, week, weekXp, weekAt, league);
        db.exec('COMMIT');
      } catch (e) { db.exec('ROLLBACK'); throw e; }
      sendJson(res, 200, { ok: true, xp, league });
    },

    'GET /api/leaderboard': (req, res, url) => {
      const pq = url.searchParams.get('period');
      const period = pq === 'all' || pq === 'league' ? pq : 'week';
      const wq = url.searchParams.get('week');
      const week = isDate(wq) ? wq : vnWeekId();
      const me = currentUser(req);
      if (period === 'league') {
        if (!me) throw new HttpError(401, 'not_logged_in', 'Đăng nhập để tham gia giải đấu.');
        const league = leagueFor(me.id, week);
        const total = q.leagueCount.get(week, league).n;
        const rows = q.leagueTop.all(week, league).map((r) => ({ name: r.name, score: r.score, streak: r.streak, me: r.user_id === me.id }));
        const w = q.weeklyGet.get(me.id, week);
        const mine = w && w.xp > 0 ? { rank: q.leagueAbove.get(week, league, w.xp, w.xp, w.xp_at, w.xp_at, me.id).n + 1, score: w.xp } : null;
        return sendJson(res, 200, {
          rows, me: mine, league, total,
          promote: league < LEAGUES - 1 ? promoteN(total) : 0,
          demote: league > 0 ? demoteN(total) : 0,
        });
      }
      const rows = (period === 'all' ? q.topAll.all() : q.topWeek.all(week)).map((r) => ({
        name: r.name, score: r.score, streak: r.streak, me: !!me && r.user_id === me.id,
      }));
      let mine = null;
      const p = me && q.getProgress.get(me.id);
      if (p) {
        if (period === 'all' && p.xp > 0) {
          const n = q.aboveAll.get(p.xp, p.xp, p.xp_at, p.xp_at, me.id).n;
          mine = { rank: n + 1, score: p.xp };
        } else if (period === 'week' && p.week_id === week && p.week_xp > 0) {
          const n = q.aboveWeek.get(week, p.week_xp, p.week_xp, p.week_xp_at, p.week_xp_at, me.id).n;
          mine = { rank: n + 1, score: p.week_xp };
        }
      }
      sendJson(res, 200, { rows, me: mine });
    },
  };

  async function handleApi(req, res, url) {
    if (req.method !== 'GET') {
      // Chặn yêu cầu ghi gửi từ trang web khác (CSRF).
      const origin = req.headers.origin;
      if (origin) {
        let host = '';
        try { host = new URL(origin).host; } catch {}
        if (host !== req.headers.host) throw new HttpError(403, 'bad_origin', 'Yêu cầu không hợp lệ.');
      }
    }
    const route = routes[req.method + ' ' + url.pathname];
    if (!route) throw new HttpError(404, 'not_found', 'Không có API này.');
    await route(req, res, url);
  }

  /* ---------- trang và file tĩnh ---------- */
  async function serveIndex(req, res) {
    const html = await readFile(path.join(publicDir, 'index.html'), 'utf8');
    const u = currentUser(req);
    const cfg = {
      rest: '/api/', title, tutor: false,
      loggedIn: !!u, userId: u ? u.id : null, userName: u ? u.name : '', userEmail: u ? u.email : '',
    };
    const script = `<script>window.TA1 = ${JSON.stringify(cfg).replace(/</g, '\\u003c')};</script>`;
    res.writeHead(200, { 'Content-Type': TYPES['.html'], 'Cache-Control': 'no-store' });
    res.end(req.method === 'HEAD' ? undefined : html.replace('<!--TA1_CFG-->', script));
  }

  async function serveStatic(req, res, pathname) {
    let rel;
    try { rel = decodeURIComponent(pathname); } catch { throw new HttpError(404, 'not_found', ''); }
    if (rel.includes('\0') || rel.split('/').some((s) => s.startsWith('.'))) throw new HttpError(404, 'not_found', '');
    const file = path.resolve(publicDir, '.' + rel);
    if (!file.startsWith(publicDir + path.sep)) throw new HttpError(404, 'not_found', '');
    const st = await stat(file).catch(() => null);
    if (!st || !st.isFile()) throw new HttpError(404, 'not_found', '');
    const mtime = new Date(Math.floor(st.mtimeMs / 1000) * 1000);
    const since = Date.parse(req.headers['if-modified-since'] || '');
    const headers = { 'Cache-Control': 'no-cache', 'Last-Modified': mtime.toUTCString() };
    if (since && mtime.getTime() <= since) { res.writeHead(304, headers); res.end(); return; }
    res.writeHead(200, { ...headers, 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Content-Length': st.size });
    if (req.method === 'HEAD') { res.end(); return; }
    createReadStream(file).pipe(res);
  }

  return async function handle(req, res) {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'same-origin');
    res.setHeader('X-Frame-Options', 'DENY');
    const url = new URL(req.url, 'http://localhost');
    const isApi = url.pathname.startsWith('/api/');
    try {
      if (isApi) return await handleApi(req, res, url);
      if (req.method !== 'GET' && req.method !== 'HEAD') throw new HttpError(405, 'bad_method', '');
      if (url.pathname === '/' || url.pathname === '/index.html') return await serveIndex(req, res);
      return await serveStatic(req, res, url.pathname);
    } catch (e) {
      const known = e instanceof HttpError;
      if (!known) console.error(e);
      if (res.headersSent) { res.destroy(); return; }
      const status = known ? e.status : 500;
      if (isApi) sendJson(res, status, { code: known ? e.code : 'server_error', message: known ? e.message : 'Lỗi máy chủ, vui lòng thử lại.' });
      else { res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end(status === 404 ? 'Không tìm thấy trang.' : 'Có lỗi xảy ra.'); }
    }
  };
}
