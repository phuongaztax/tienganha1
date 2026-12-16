// Xử lý mọi yêu cầu HTTP: API (/api/...) và file tĩnh trong public/.
import { readFile, stat } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { createSeo } from './seo.js';
import { hashPassword, verifyPassword, DUMMY_HASH, newToken, hashToken, createLimiter } from './auth.js';

const SID = 'ta1_sid';
const SESSION_MS = 30 * 24 * 3600 * 1000;
// Phiên bản Điều khoản sử dụng + Chính sách bảo vệ dữ liệu cá nhân hiện hành (trùng TERMS_VER trong public/assets/js/views-help.js).
export const TERMS_VER = '2026-12-09';

// Phiên bản đang chạy (hiện ở chân trang): mã commit git + giờ commit theo giờ Việt Nam, đọc một lần khi khởi động
function readVersion(dir) {
  try {
    const [c, t] = execFileSync('git', ['-C', dir, 'log', '-1', '--format=%h %ct'], { encoding: 'utf8', timeout: 3000, stdio: ['ignore', 'pipe', 'ignore'] }).trim().split(' ');
    const f = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Ho_Chi_Minh', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date(+t * 1000)).map((x) => [x.type, x.value]));
    const d = `${f.day}/${f.month}/${f.year} ${f.hour}:${f.minute}`;
    return c ? { c, d } : null;
  } catch { return null; }
}
const RESET_MS = 30 * 60 * 1000; // link lấy lại mật khẩu dùng được 30 phút
const MAX_BODY = 1_200_000;
const MAX_STATE = 1_000_000; // tiến độ đã lưu gọn (core.js packState): học hết mọi khóa hiện có khoảng 130 KB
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

// Ngày theo giờ Việt Nam (YYYY-MM-DD)
export const vnDay = (now = Date.now()) => new Date(now + 7 * 3600 * 1000).toISOString().slice(0, 10);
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

// Nội dung thư lấy lại mật khẩu
function resetMail(site, name, link) {
  const e = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  return {
    subject: `Đặt lại mật khẩu - ${site}`,
    text: `Chào ${name},\n\nBạn (hoặc ai đó) vừa yêu cầu đặt lại mật khẩu cho tài khoản ${site}.\nMở link sau để đặt mật khẩu mới (dùng được một lần, trong 30 phút):\n\n${link}\n\nNếu bạn không yêu cầu, hãy bỏ qua thư này; mật khẩu của bạn không thay đổi.\n\n${site} - chương trình học tiếng Anh miễn phí`,
    html: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#18223D;max-width:520px">
<p>Chào <b>${e(name)}</b>,</p><p>Bạn (hoặc ai đó) vừa yêu cầu đặt lại mật khẩu cho tài khoản <b>${e(site)}</b>.</p>
<p><a href="${e(link)}" style="display:inline-block;background:#3D5AFE;color:#fff;padding:12px 22px;border-radius:10px;text-decoration:none;font-weight:bold">Đặt mật khẩu mới</a></p>
<p style="font-size:13px;color:#5D6A86">Link dùng được một lần, trong 30 phút. Nếu nút không bấm được, chép link này vào trình duyệt:<br>${e(link)}</p>
<p style="font-size:13px;color:#5D6A86">Nếu bạn không yêu cầu, hãy bỏ qua thư này; mật khẩu của bạn không thay đổi.</p>
<p style="font-size:13px;color:#5D6A86">${e(site)} - chương trình học tiếng Anh miễn phí</p></div>`,
  };
}

export function createApp({ db, publicDir, cookieSecure = false, trustProxy = false, title = 'Học Tiếng Anh Easy', registerPerHour = 10,
  mailer = null, appUrl = 'http://localhost:3000', adminEmails = [] }) {
  // adminEmails: email các tài khoản quản trị (ADMIN_EMAILS trong .env), mở được trang Quản trị và /api/admin/*
  const ADMINS = new Set(adminEmails.map((e) => String(e).trim().toLowerCase()).filter(Boolean));
  // mailer: hàm gửi mail ({to, subject, text, html}) → Promise (server/mail.js); null = chưa cấu hình, tắt chức năng quên mật khẩu.
  // appUrl: địa chỉ web dùng trong link gửi qua email (không lấy từ header Host để tránh bị giả mạo link).
  appUrl = String(appUrl).replace(/\/+$/, '');
  publicDir = path.resolve(publicDir);
  const seo = createSeo({ publicDir, appUrl, siteName: title });
  const VERSION = readVersion(publicDir);
  const q = {
    userByEmail: db.prepare('SELECT id, email, password_hash, display_name, status FROM users WHERE email = ?'),
    userById: db.prepare('SELECT id, password_hash FROM users WHERE id = ?'),
    insertUser: db.prepare('INSERT INTO users (email, password_hash, display_name, created_at, terms_ver, terms_at) VALUES (?, ?, ?, ?, ?, ?)'),
    deleteUser: db.prepare('DELETE FROM users WHERE id = ?'),
    visitAdd: db.prepare(`INSERT INTO visits (day, views, devices, new_devices) VALUES (?, 1, ?, ?)
      ON CONFLICT(day) DO UPDATE SET views = views + 1, devices = devices + excluded.devices, new_devices = new_devices + excluded.new_devices`),
    // thống kê cho trang Quản trị
    stUsers: db.prepare(`SELECT COUNT(*) AS total, SUM(status <> 'active') AS locked,
      SUM(created_at >= ?) AS d1, SUM(created_at >= ?) AS d7, SUM(created_at >= ?) AS d30 FROM users`),
    stActive: db.prepare(`SELECT SUM(updated_at >= ?) AS d1, SUM(updated_at >= ?) AS d7, SUM(updated_at >= ?) AS d30,
      SUM(xp > 0) AS learned FROM progress`),
    stSignups: db.prepare(`SELECT date(created_at / 1000 + 7 * 3600, 'unixepoch') AS day, COUNT(*) AS n FROM users
      WHERE created_at >= ? GROUP BY day ORDER BY day`),
    stVisits: db.prepare('SELECT day, views, devices, new_devices FROM visits WHERE day >= ? ORDER BY day'),
    stVisitSum: db.prepare('SELECT COALESCE(SUM(views), 0) AS views, COALESCE(SUM(new_devices), 0) AS devices FROM visits'),
    stLeagues: db.prepare('SELECT league, COUNT(*) AS n FROM weekly WHERE week_id = ? AND xp > 0 GROUP BY league'),
    adminUsers: db.prepare(`SELECT u.id, u.email, u.display_name AS name, u.status, u.created_at, p.updated_at AS active_at,
      COALESCE(p.xp, 0) AS xp, COALESCE(p.streak, 0) AS streak FROM users u LEFT JOIN progress p ON p.user_id = u.id
      WHERE (? = '' OR u.email LIKE ? ESCAPE '\\' OR u.display_name LIKE ? ESCAPE '\\')
      ORDER BY u.created_at DESC LIMIT ? OFFSET ?`),
    adminUserCount: db.prepare(`SELECT COUNT(*) AS n FROM users u
      WHERE (? = '' OR u.email LIKE ? ESCAPE '\\' OR u.display_name LIKE ? ESCAPE '\\')`),
    userEmailById: db.prepare('SELECT id, email FROM users WHERE id = ?'),
    setStatus: db.prepare('UPDATE users SET status = ? WHERE id = ?'),
    setTerms: db.prepare('UPDATE users SET terms_ver = ?, terms_at = ? WHERE id = ?'),
    setName: db.prepare('UPDATE users SET display_name = ? WHERE id = ?'),
    setPassword: db.prepare('UPDATE users SET password_hash = ? WHERE id = ?'),
    insertSession: db.prepare('INSERT INTO sessions (token_hash, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)'),
    sessionUser: db.prepare(`SELECT u.id, u.email, u.display_name AS name, u.terms_ver FROM sessions s JOIN users u ON u.id = s.user_id
      WHERE s.token_hash = ? AND s.expires_at > ? AND u.status = 'active'`),
    deleteSession: db.prepare('DELETE FROM sessions WHERE token_hash = ?'),
    deleteUserSessions: db.prepare('DELETE FROM sessions WHERE user_id = ?'),
    insertReset: db.prepare('INSERT INTO password_resets (token_hash, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)'),
    deleteResets: db.prepare('DELETE FROM password_resets WHERE user_id = ?'),
    deleteOldResets: db.prepare('DELETE FROM password_resets WHERE expires_at <= ?'),
    resetUser: db.prepare(`SELECT u.id, u.email, u.display_name AS name FROM password_resets r JOIN users u ON u.id = r.user_id
      WHERE r.token_hash = ? AND r.expires_at > ? AND u.status = 'active'`),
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
  const forgotIpLimit = createLimiter({ max: 10, windowMs: 60 * 60 * 1000 });
  const forgotMailLimit = createLimiter({ max: 3, windowMs: 60 * 60 * 1000 });
  const visitLimit = createLimiter({ max: 60, windowMs: 60 * 60 * 1000 });
  const resetLimit = createLimiter({ max: 20, windowMs: 15 * 60 * 1000 });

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
  function requireAdmin(req) {
    const u = requireUser(req);
    if (!ADMINS.has(u.email)) throw new HttpError(403, 'not_admin', 'Chỉ tài khoản quản trị mới xem được.');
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
      if (b.agree !== true) throw new HttpError(400, 'need_terms', 'Bạn cần đọc và đồng ý Điều khoản sử dụng và Chính sách bảo vệ dữ liệu cá nhân.');
      const ip = clientIp(req);
      if (registerLimit.blocked(ip)) throw new HttpError(429, 'too_many', 'Bạn đã tạo quá nhiều tài khoản. Thử lại sau.');
      registerLimit.hit(ip);
      if (q.userByEmail.get(email)) throw new HttpError(409, 'email_taken', 'Email này đã được đăng ký.');
      const hash = await hashPassword(password);
      let id;
      try {
        const now = Date.now();
        id = Number(q.insertUser.run(email, hash, name, now, TERMS_VER, now).lastInsertRowid);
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

    // Quên mật khẩu: luôn trả cùng một câu (không cho biết email có đăng ký hay không), gửi mail ngầm.
    'POST /api/auth/forgot': async (req, res) => {
      if (!mailer) throw new HttpError(503, 'mail_off', 'Chức năng gửi email lấy lại mật khẩu chưa được bật. Vui lòng gửi email cho Ban quản trị để được hỗ trợ.');
      const b = await readJson(req);
      const email = cleanEmail(b.email);
      const ip = clientIp(req);
      if (forgotIpLimit.blocked(ip)) throw new HttpError(429, 'too_many', 'Bạn đã yêu cầu quá nhiều lần. Thử lại sau 1 giờ.');
      forgotIpLimit.hit(ip);
      const u = q.userByEmail.get(email);
      if (u && u.status === 'active' && !forgotMailLimit.blocked(email)) {
        forgotMailLimit.hit(email);
        const token = newToken(), now = Date.now();
        q.deleteOldResets.run(now); q.deleteResets.run(u.id); // chỉ link mới nhất còn dùng được
        q.insertReset.run(hashToken(token), u.id, now, now + RESET_MS);
        const link = `${appUrl}/#dat-lai-mat-khau=${token}`;
        Promise.resolve().then(() => mailer({ to: u.email, ...resetMail(title, u.display_name, link) }))
          .catch((e) => console.error('Gửi mail lấy lại mật khẩu lỗi:', e.message));
      }
      sendJson(res, 200, { ok: true });
    },

    // Đặt mật khẩu mới bằng mã trong email: đăng xuất mọi thiết bị, đăng nhập luôn trên máy này.
    'POST /api/auth/reset': async (req, res) => {
      const b = await readJson(req);
      const ip = clientIp(req);
      if (resetLimit.blocked(ip)) throw new HttpError(429, 'too_many', 'Bạn thử quá nhiều lần. Thử lại sau 15 phút.');
      const password = checkPassword(b.password);
      const token = typeof b.token === 'string' && b.token.length <= 100 ? b.token : '';
      const u = token ? q.resetUser.get(hashToken(token), Date.now()) : null;
      if (!u) { resetLimit.hit(ip); throw new HttpError(400, 'bad_token', 'Link đặt lại mật khẩu không đúng, đã dùng hoặc đã hết hạn. Vui lòng yêu cầu link mới.'); }
      q.setPassword.run(await hashPassword(password), u.id);
      q.deleteResets.run(u.id);
      q.deleteUserSessions.run(u.id);
      sendJson(res, 200, { user: { id: u.id, name: u.name, email: u.email } }, { 'Set-Cookie': startSession(u.id) });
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

    // Tài khoản tạo trước khi có điều khoản (hoặc điều khoản đổi phiên bản) xác nhận đồng ý bản mới
    'POST /api/account/terms': async (req, res) => {
      const u = requireUser(req);
      const b = await readJson(req);
      if (b.agree !== true) throw new HttpError(400, 'need_terms', 'Bạn cần đồng ý điều khoản để tiếp tục dùng tài khoản.');
      q.setTerms.run(TERMS_VER, Date.now(), u.id);
      sendJson(res, 200, { ok: true });
    },

    // Xóa tài khoản (quyền xóa dữ liệu của người dùng): xóa người dùng, phiên, tiến độ, điểm tuần (ON DELETE CASCADE)
    'POST /api/account/delete': async (req, res) => {
      const u = requireUser(req);
      const b = await readJson(req);
      const key = 'pw|' + u.id;
      if (passwordLimit.blocked(key)) throw new HttpError(429, 'too_many', 'Bạn nhập sai quá nhiều lần. Thử lại sau 15 phút.');
      if (!(await verifyPassword(String(b.password ?? ''), q.userById.get(u.id).password_hash))) {
        passwordLimit.hit(key);
        throw new HttpError(400, 'bad_current', 'Mật khẩu không đúng.');
      }
      q.deleteUser.run(u.id);
      sendJson(res, 200, { ok: true }, { 'Set-Cookie': cookie('', 0) });
    },

    // Đếm lượt truy cập ẩn danh: mỗi lần mở trang một lượt; first = lần đầu trong ngày của máy này, fresh = máy chưa từng vào
    'POST /api/visit': async (req, res) => {
      const b = await readJson(req);
      const ip = clientIp(req);
      if (!visitLimit.blocked(ip)) { visitLimit.hit(ip); q.visitAdd.run(vnDay(), b.first === true ? 1 : 0, b.fresh === true ? 1 : 0); }
      sendJson(res, 200, { ok: true });
    },

    /* ---------- Quản trị ---------- */
    'GET /api/admin/stats': (req, res) => {
      requireAdmin(req);
      const now = Date.now(), D = 86400000, today0 = Date.parse(vnDay(now) + 'T00:00:00+07:00');
      const since = (n) => today0 - (n - 1) * D; // đầu ngày, tính cả hôm nay
      const u = q.stUsers.get(since(1), since(7), since(30));
      const a = q.stActive.get(now - D, now - 7 * D, now - 30 * D);
      const days = [...Array(30)].map((_, i) => vnDay(since(30) + i * D + 3600000));
      const su = Object.fromEntries(q.stSignups.all(since(30)).map((r) => [r.day, r.n]));
      const vi = Object.fromEntries(q.stVisits.all(days[0]).map((r) => [r.day, r]));
      const vs = q.stVisitSum.get();
      const lg = [0, 0, 0, 0]; q.stLeagues.all(vnWeekId(now)).forEach((r) => { if (r.league >= 0 && r.league < 4) lg[r.league] = r.n; });
      sendJson(res, 200, {
        users: { total: u.total, locked: u.locked || 0, d1: u.d1 || 0, d7: u.d7 || 0, d30: u.d30 || 0, learned: a.learned || 0 },
        active: { d1: a.d1 || 0, d7: a.d7 || 0, d30: a.d30 || 0 },
        visits: { views: vs.views, devices: vs.devices },
        days: days.map((d) => ({ day: d, signups: su[d] || 0, views: vi[d] ? vi[d].views : 0, devices: vi[d] ? vi[d].devices : 0, fresh: vi[d] ? vi[d].new_devices : 0 })),
        leagues: lg,
      });
    },

    'GET /api/admin/users': (req, res, url) => {
      requireAdmin(req);
      const term = String(url.searchParams.get('q') || '').trim().slice(0, 100);
      const like = '%' + term.replace(/[\\%_]/g, (c) => '\\' + c) + '%';
      const offset = Math.min(1e6, toInt(url.searchParams.get('offset')));
      const rows = q.adminUsers.all(term, like, like, 50, offset);
      sendJson(res, 200, { total: q.adminUserCount.get(term, like, like).n, users: rows.map((r) => ({ ...r, admin: ADMINS.has(r.email) })) });
    },

    // Khóa / mở khóa / xóa tài khoản vi phạm (không áp dụng cho tài khoản quản trị)
    'POST /api/admin/user': async (req, res) => {
      requireAdmin(req);
      const b = await readJson(req);
      const t = q.userEmailById.get(toInt(b.id));
      if (!t) throw new HttpError(404, 'no_user', 'Không tìm thấy tài khoản.');
      if (ADMINS.has(t.email)) throw new HttpError(400, 'is_admin', 'Không thao tác trên tài khoản quản trị.');
      if (b.action === 'lock') { q.setStatus.run('locked', t.id); q.deleteUserSessions.run(t.id); }
      else if (b.action === 'unlock') q.setStatus.run('active', t.id);
      else if (b.action === 'delete') q.deleteUser.run(t.id);
      else throw new HttpError(400, 'bad_action', 'Thao tác không hợp lệ.');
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
  // Gắn ?v=<thời điểm sửa file> vào JS/CSS của trang chủ: trình duyệt được lưu 1 năm (serveStatic), sửa file thì v đổi nên tải bản mới
  const ASSET_RE = /(src|href)="(\/assets\/[^"?]+\.(?:js|css))"/g;
  async function versioned(html) {
    const list = [...new Set([...html.matchAll(ASSET_RE)].map((m) => m[2]))], v = {};
    await Promise.all(list.map(async (p) => { const st = await stat(path.join(publicDir, p)).catch(() => null); if (st) v[p] = Math.floor(st.mtimeMs / 1000).toString(36); }));
    return html.replace(ASSET_RE, (m, a, p) => (v[p] ? `${a}="${p}?v=${v[p]}"` : m));
  }

  async function serveIndex(req, res) {
    const html = await versioned(await readFile(path.join(publicDir, 'index.html'), 'utf8'));
    const u = currentUser(req);
    const cfg = {
      rest: '/api/', title,
      loggedIn: !!u, userId: u ? u.id : null, userName: u ? u.name : '', userEmail: u ? u.email : '', isAdmin: !!u && ADMINS.has(u.email), termsOk: !u || u.terms_ver === TERMS_VER, ver: VERSION,
    };
    const script = `<script>window.TA1 = ${JSON.stringify(cfg).replace(/</g, '\\u003c')};</script>`;
    res.writeHead(200, { 'Content-Type': TYPES['.html'], 'Cache-Control': 'no-store' });
    const canon = `<link rel="canonical" href="${appUrl}/">`;
    res.end(req.method === 'HEAD' ? undefined : html.replace('<!--TA1_CFG-->', canon + script).replace('<!--TA1_SEO-->', seo.links()).replaceAll('%APP_URL%', appUrl));
  }

  // robots.txt + sitemap.xml (trang chủ + mọi trang SEO trong seo.js)
  function serveSeo(req, res, name) {
    const body = name === 'robots' ? `User-agent: *\nDisallow: /api/\nSitemap: ${appUrl}/sitemap.xml\n` : seo.sitemap();
    res.writeHead(200, { 'Content-Type': name === 'robots' ? 'text/plain; charset=utf-8' : 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' });
    res.end(req.method === 'HEAD' ? undefined : body);
  }

  // Trang SEO (server/seo.js); đường dẫn có "/" cuối thì chuyển 301 về bản không có
  function servePage(req, res, pathname) {
    if (pathname.length > 1 && pathname.endsWith('/')) {
      const p = pathname.replace(/\/+$/, '');
      if (seo.page(p)) { res.writeHead(301, { Location: p }); res.end(); return true; }
      return false;
    }
    const html = seo.page(pathname);
    if (!html) return false;
    res.writeHead(200, { 'Content-Type': TYPES['.html'], 'Cache-Control': 'public, max-age=3600' });
    res.end(req.method === 'HEAD' ? undefined : html);
    return true;
  }

  const LONG = new Set(['.webp', '.png', '.jpg', '.jpeg', '.gif', '.svg', '.ico', '.mp3', '.woff2']);
  async function serveStatic(req, res, pathname, search = '') {
    let rel;
    try { rel = decodeURIComponent(pathname); } catch { throw new HttpError(404, 'not_found', ''); }
    if (rel.includes('\0') || rel.split('/').some((s) => s.startsWith('.'))) throw new HttpError(404, 'not_found', '');
    const file = path.resolve(publicDir, '.' + rel);
    if (!file.startsWith(publicDir + path.sep)) throw new HttpError(404, 'not_found', '');
    const st = await stat(file).catch(() => null);
    if (!st || !st.isFile()) throw new HttpError(404, 'not_found', '');
    const mtime = new Date(Math.floor(st.mtimeMs / 1000) * 1000);
    const since = Date.parse(req.headers['if-modified-since'] || '');
    // file có ?v= (đã gắn phiên bản) lưu 1 năm; hình, âm thanh lưu 1 ngày; còn lại hỏi lại máy chủ mỗi lần
    const ext = path.extname(file).toLowerCase();
    const cc = /[?&]v=/.test(search) ? 'public, max-age=31536000, immutable' : LONG.has(ext) ? 'public, max-age=86400' : 'no-cache';
    const headers = { 'Cache-Control': cc, 'Last-Modified': mtime.toUTCString() };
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
      if (url.pathname === '/robots.txt') return serveSeo(req, res, 'robots');
      if (url.pathname === '/sitemap.xml') return serveSeo(req, res, 'sitemap');
      if (!url.pathname.startsWith('/assets/') && servePage(req, res, url.pathname)) return;
      return await serveStatic(req, res, url.pathname, url.search);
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
