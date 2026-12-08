/* Tiếng Anh A1–C2 – động lực học: linh vật Bé Mầm, âm thanh, pháo giấy, cấp độ, huy hiệu,
   nhiệm vụ hằng ngày, combo, màn chúc mừng, màn chào mừng người mới, màn Thành tích.
   Nạp sau core.js, trước các file views-*.js. */
(function (A) {
  'use strict';
  const { esc, dkey } = A;
  const F = () => A.S.flags;
  const root = () => document.getElementById('ta1-app');

  /* ---------- Linh vật "Bé Mầm" (tự vẽ) ---------- */
  A.mascot = (mood = 'hi', size = 96) => {
    const ink = '#1E3A2B';
    const eyes = mood === 'yay'
      ? `<path d="M32 50 Q38 43 44 50 M56 50 Q62 43 68 50" fill="none" stroke="${ink}" stroke-width="3.6" stroke-linecap="round"/>`
      : `<circle cx="38" cy="50" r="5.2" fill="${ink}"/><circle cx="62" cy="50" r="5.2" fill="${ink}"/><circle cx="39.8" cy="48" r="1.8" fill="#fff"/><circle cx="63.8" cy="48" r="1.8" fill="#fff"/>`;
    const mouth = {
      hi: `<path d="M41 62 Q50 71 59 62" fill="none" stroke="${ink}" stroke-width="3.4" stroke-linecap="round"/>`,
      yay: `<path d="M38 59 Q50 79 62 59 Z" fill="${ink}"/><path d="M44 67 Q50 74 56 67 Z" fill="#FF8A8A"/>`,
      think: `<path d="M43 66 Q50 63 57 65" fill="none" stroke="${ink}" stroke-width="3.4" stroke-linecap="round"/>`,
      sad: `<path d="M41 68 Q50 61 59 68" fill="none" stroke="${ink}" stroke-width="3.4" stroke-linecap="round"/>`
    }[mood] || '';
    const extra = mood === 'yay'
      ? '<path d="M10 24l3 6 6 3-6 3-3 6-3-6-6-3 6-3z M88 30l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#FFC93C"/>'
      : mood === 'think' ? '<circle cx="84" cy="24" r="4" fill="#C9D3E3"/><circle cx="91" cy="14" r="2.6" fill="#C9D3E3"/>' : '';
    return `<svg class="mascot m-${mood}" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true">${extra}
      <path d="M50 26 L50 32" stroke="#2FA36B" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M50 26 C50 15 57 8 68 8 C68 19 61 25 50 26Z" fill="#4CC38A"/><path d="M50 26 C48 17 42 12 33 13 C34 22 41 26 50 26Z" fill="#2FA36B"/>
      <ellipse cx="36" cy="91" rx="8" ry="4" fill="#5DBB3F"/><ellipse cx="64" cy="91" rx="8" ry="4" fill="#5DBB3F"/>
      <ellipse cx="50" cy="60" rx="34" ry="31" fill="#7ED957"/><ellipse cx="50" cy="68" rx="23" ry="18" fill="#A8EB86"/>
      <ellipse cx="28" cy="60" rx="5.5" ry="3.5" fill="#FF9EA8" opacity=".75"/><ellipse cx="72" cy="60" rx="5.5" ry="3.5" fill="#FF9EA8" opacity=".75"/>
      ${eyes}${mouth}</svg>`;
  };

  /* ---------- Âm thanh hiệu ứng (tạo bằng Web Audio, không cần file) ---------- */
  let actx = null;
  function tone(freq, t0, dur, type = 'sine', vol = 0.14) {
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(actx.destination); o.start(t0); o.stop(t0 + dur + 0.05);
  }
  A.sfx = (kind) => {
    if (A.S.sfx === false) return;
    try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); } catch (e) { return; }
    const t = actx.currentTime;
    if (kind === 'ok') { tone(660, t, 0.12, 'triangle'); tone(990, t + 0.08, 0.2, 'triangle'); }
    else if (kind === 'no') { tone(240, t, 0.18, 'square', 0.05); tone(190, t + 0.1, 0.24, 'square', 0.05); }
    else if (kind === 'win') [523, 659, 784, 1047].forEach((f, i) => tone(f, t + i * 0.1, 0.32, 'triangle'));
    else if (kind === 'coin') { tone(988, t, 0.08, 'square', 0.05); tone(1319, t + 0.07, 0.22, 'square', 0.05); }
  };

  /* ---------- Pháo giấy ---------- */
  A.confetti = (n = 130) => {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const host = root(); if (!host) return;
    const c = document.createElement('canvas'); c.className = 'confetti'; host.appendChild(c);
    const W = innerWidth, H = innerHeight, dpr = window.devicePixelRatio || 1;
    c.width = W * dpr; c.height = H * dpr; const x = c.getContext('2d'); x.scale(dpr, dpr);
    const colors = ['#FFC93C', '#FF6B6B', '#4D7CFE', '#2FBF71', '#9B5DE5', '#FF9F45'];
    const ps = [...Array(n)].map(() => ({ x: W / 2 + (Math.random() - 0.5) * W * 0.3, y: H * 0.38, vx: (Math.random() - 0.5) * 15, vy: -Math.random() * 15 - 5,
      r: Math.random() * 7 + 5, c: colors[(Math.random() * colors.length) | 0], a: Math.random() * 6, va: (Math.random() - 0.5) * 0.35 }));
    const t0 = performance.now(), life = 2600;
    (function frame(now) {
      const el = now - t0; x.clearRect(0, 0, W, H);
      ps.forEach((p) => { p.vy += 0.38; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.a += p.va;
        x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.globalAlpha = Math.max(0, 1 - el / life); x.fillStyle = p.c; x.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); x.restore(); });
      if (el < life) requestAnimationFrame(frame); else c.remove();
    })(t0);
  };

  /* ---------- Màn chúc mừng (xếp hàng nếu có nhiều) ---------- */
  const celeQ = []; let celeOn = false;
  A.celebrate = (o) => { celeQ.push(o); if (!celeOn) nextCele(); };
  function nextCele() {
    const o = celeQ.shift(); if (!o) { celeOn = false; return; }
    celeOn = true;
    const el = document.createElement('div'); el.className = 'cele'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    el.innerHTML = `<div class="cele-card">${o.big ? `<div class="cele-big" aria-hidden="true">${o.big}</div>` : A.mascot(o.mood || 'yay', 120)}
      ${o.eyebrow ? `<div class="eyebrow">${esc(o.eyebrow)}</div>` : ''}<h2>${esc(o.title)}</h2>${o.text ? `<p>${o.text}</p>` : ''}
      <button class="btn primary big" data-x="ok">${esc(o.btn || 'Tuyệt vời!')}</button></div>`;
    root().appendChild(el);
    A.sfx(o.sound || 'win'); if (o.confetti !== false) A.confetti();
    const ok = el.querySelector('[data-x="ok"]'); ok.focus();
    const close = () => { el.remove(); document.removeEventListener('keydown', esc_); if (o.after) o.after(); setTimeout(nextCele, 150); };
    const esc_ = (e) => { if (e.key === 'Escape') close(); };
    ok.onclick = close; document.addEventListener('keydown', esc_);
  }

  /* ---------- Cấp độ ---------- */
  const LV_MAX = 30;
  const need = (L) => 50 + (L - 1) * 25; // XP để lên từ cấp L sang L+1
  A.levelOf = (xp) => {
    let L = 1, base = 0;
    while (L < LV_MAX && xp >= base + need(L)) { base += need(L); L++; }
    const nx = L < LV_MAX ? need(L) : 0;
    return { L, cur: xp - base, need: nx, pct: nx ? (xp - base) / nx : 1 };
  };
  const RANKS = [[1, 'Mầm non', '🌱'], [5, 'Chồi xanh', '🌿'], [10, 'Cây non', '🌳'], [15, 'Hoa nở', '🌸'], [20, 'Quả ngọt', '🍎'], [25, 'Ngôi sao', '⭐'], [30, 'Bậc thầy', '👑']];
  A.rankOf = (L) => RANKS.filter((r) => L >= r[0]).pop();
  A.nextRank = (L) => RANKS.find((r) => r[0] > L) || null;

  /* ---------- Nhiệm vụ hằng ngày ---------- */
  const QPOOL = [
    { id: 'xp30', t: 'xp', n: 30, txt: 'Kiếm 30 XP', ic: '⚡' },
    { id: 'xp60', t: 'xp', n: 60, txt: 'Kiếm 60 XP', ic: '⚡' },
    { id: 'w5', t: 'words', n: 5, txt: 'Học 5 từ mới', ic: '📘' },
    { id: 'w10', t: 'words', n: 10, txt: 'Học 10 từ mới', ic: '📘' },
    { id: 'g1', t: 'game', n: 1, txt: 'Chơi 1 trò chơi', ic: '🎮' },
    { id: 'g2', t: 'game', n: 2, txt: 'Chơi 2 trò chơi', ic: '🎮' },
    { id: 'q1', t: 'quiz', n: 1, txt: 'Làm xong 1 bài nghe hiểu', ic: '🎧' },
    { id: 'd3', t: 'dict', n: 3, txt: 'Chép chính tả 3 lần', ic: '✍️' },
    { id: 'c15', t: 'correct', n: 15, txt: 'Trả lời đúng 15 câu', ic: '🎯' },
    { id: 'r10', t: 'review', n: 10, txt: 'Ôn lại 10 từ', ic: '🔁', when: () => Object.keys(A.S.learned).length >= 10 },
    { id: 'rd1', t: 'read', n: 1, txt: 'Đọc 1 truyện hoặc luyện 1 hội thoại', ic: '📖' }
  ];
  const QUEST_XP = 15, CHEST_XP = 30;
  function seeded(s) { let h = 2166136261; for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; }
  function cleanOld(d) { Object.keys(F()).forEach((k) => { if (/^(qd|qc|qr|qa|goal):/.test(k) && !k.includes(d)) delete F()[k]; }); }
  A.quests = () => {
    const d = dkey(); let ids = F()['qd:' + d];
    if (!Array.isArray(ids)) {
      cleanOld(d);
      const rnd = seeded(d + ':' + (A.CFG.userId || 'khach')), avail = QPOOL.filter((q) => !q.when || q.when()), types = new Set();
      ids = [];
      while (ids.length < 3 && avail.length) { const q = avail.splice((rnd() * avail.length) | 0, 1)[0]; if (!types.has(q.t)) { types.add(q.t); ids.push(q.id); } }
      F()['qd:' + d] = ids;
    }
    return ids.map((id) => QPOOL.find((x) => x.id === id)).filter(Boolean)
      .map((q) => { const v = Math.min(q.n, F()['qc:' + d + ':' + q.t] || 0); return Object.assign({}, q, { v, done: v >= q.n }); });
  };
  A.track = (t, n = 1) => { const k = 'qc:' + dkey() + ':' + t; F()[k] = (F()[k] || 0) + n; schedule(); };
  A.questCard = () => {
    const qs = A.quests(), all = qs.every((q) => q.done);
    return `<section class="card quests"><div class="sec-h"><div><div class="eyebrow">Nhiệm vụ hôm nay</div><h2>${all ? 'Xong hết rồi! 🎉' : 'Làm 3 việc nhỏ, nhận rương quà'}</h2></div>
      <span class="chest${all ? ' open' : ''}" title="Xong cả 3 nhiệm vụ: +${CHEST_XP} XP" aria-hidden="true">${all ? '🎁' : '🎁'}</span></div>
      <div class="qlist">${qs.map((q) => `<div class="quest${q.done ? ' done' : ''}"><span class="qic" aria-hidden="true">${q.done ? '✅' : q.ic}</span>
        <div class="qtx"><b>${esc(q.txt)}</b><div class="qbar"><i style="width:${q.v / q.n * 100}%"></i></div></div>
        <span class="qn">${q.v}/${q.n}</span><span class="qxp">+${QUEST_XP}</span></div>`).join('')}</div></section>`;
  };

  /* ---------- Huy hiệu ---------- */
  const nWords = () => Object.keys(A.S.learned).length;
  const best = () => Math.max(F().bestStreak || 0, A.curStreak());
  const daysDone = () => (A.currentDay ? A.currentDay() - 1 : 0);
  const lvAll = (lv) => A.BYLV[lv].every((t) => t.words.every((w) => A.S.learned[w.key]));
  const DSEEN = A.LK('daySeen'); // số ngày lộ trình đã chúc mừng, riêng cho từng trình độ
  const cnt = (k) => F()[k] || 0;
  const BADGES = [
    { id: 'first', ic: '🎉', name: 'Khởi đầu', desc: 'Kiếm những điểm XP đầu tiên', ok: () => A.S.xp > 0 },
    { id: 's3', ic: '🔥', name: 'Lửa nhỏ', desc: 'Học 3 ngày liên tiếp', ok: () => best() >= 3 },
    { id: 's7', ic: '🔥', name: 'Một tuần bền bỉ', desc: 'Học 7 ngày liên tiếp', ok: () => best() >= 7 },
    { id: 's30', ic: '🌋', name: 'Không gì cản nổi', desc: 'Học 30 ngày liên tiếp', ok: () => best() >= 30 },
    { id: 'w10', ic: '📗', name: 'Mười từ đầu tiên', desc: 'Thuộc 10 từ', ok: () => nWords() >= 10 },
    { id: 'w100', ic: '📚', name: 'Trăm từ', desc: 'Thuộc 100 từ', ok: () => nWords() >= 100 },
    { id: 'w500', ic: '🧠', name: 'Kho từ vựng', desc: 'Thuộc 500 từ', ok: () => nWords() >= 500 },
    { id: 'wall', ic: '🏅', name: 'Trọn bộ A1', desc: 'Thuộc toàn bộ từ A1', ok: () => lvAll('a1') },
    { id: 'wall2', ic: '🎖️', name: 'Trọn bộ A2', desc: 'Thuộc toàn bộ từ A2', ok: () => A.BYLV.a2.length > 0 && lvAll('a2') },
    { id: 'wall3', ic: '💎', name: 'Trọn bộ B1', desc: 'Thuộc toàn bộ từ B1', ok: () => (A.BYLV.b1 || []).length > 0 && lvAll('b1') },
    { id: 'wall4', ic: '👑', name: 'Trọn bộ B2', desc: 'Thuộc toàn bộ từ B2', ok: () => (A.BYLV.b2 || []).length > 0 && lvAll('b2') },
    { id: 'wall5', ic: '🔮', name: 'Trọn bộ C1', desc: 'Thuộc toàn bộ từ C1', ok: () => (A.BYLV.c1 || []).length > 0 && lvAll('c1') },
    { id: 'wall6', ic: '🪐', name: 'Trọn bộ C2', desc: 'Thuộc toàn bộ từ C2', ok: () => (A.BYLV.c2 || []).length > 0 && lvAll('c2') },
    { id: 'd1', ic: '👣', name: 'Bước đầu tiên', desc: 'Xong ngày 1 của lộ trình', ok: () => daysDone() >= 1 },
    { id: 'd11', ic: '🗺️', name: 'Qua chặng 1', desc: 'Xong 11 ngày đầu lộ trình', ok: () => daysDone() >= 11 },
    { id: 'dall', ic: '🏆', name: 'Về đích A1', desc: 'Xong cả lộ trình A1', ok: () => A.LV === 'a1' && !!A.PATH && daysDone() >= A.PATH.length },
    { id: 'dall2', ic: '🚀', name: 'Về đích A2', desc: 'Xong cả lộ trình A2', ok: () => A.LV === 'a2' && !!A.PATH && daysDone() >= A.PATH.length },
    { id: 'dall3', ic: '🌠', name: 'Về đích B1', desc: 'Xong cả lộ trình B1', ok: () => A.LV === 'b1' && !!A.PATH && daysDone() >= A.PATH.length },
    { id: 'dall4', ic: '🎆', name: 'Về đích B2', desc: 'Xong cả lộ trình B2', ok: () => A.LV === 'b2' && !!A.PATH && daysDone() >= A.PATH.length },
    { id: 'dall5', ic: '🎓', name: 'Về đích C1', desc: 'Xong cả lộ trình C1', ok: () => A.LV === 'c1' && !!A.PATH && daysDone() >= A.PATH.length },
    { id: 'dall6', ic: '🌌', name: 'Về đích C2', desc: 'Xong cả lộ trình C2', ok: () => A.LV === 'c2' && !!A.PATH && daysDone() >= A.PATH.length },
    ...[['st', '⭐', 'Starters'], ['mv', '🌟', 'Movers'], ['fl', '🦅', 'Flyers'], ['toeic', '🎯', 'TOEIC 990']].map(([k, ic, n]) => ({ id: 'dk' + k, ic, name: 'Về đích ' + n, desc: 'Xong cả lộ trình ' + n, ok: () => A.LV === k && !!A.PATH && daysDone() >= A.PATH.length })),
    { id: 'g10', ic: '🎮', name: 'Game thủ', desc: 'Chơi 10 lượt trò chơi', ok: () => cnt('games') >= 10 },
    { id: 'perfect', ic: '💯', name: 'Tai thính', desc: 'Nghe hiểu đúng 10/10', ok: () => !!F().perfectQuiz },
    { id: 'dict100', ic: '✍️', name: 'Chính tả chuẩn', desc: 'Chép đúng 100% một câu', ok: () => !!F().dict100 },
    { id: 'combo10', ic: '⚡', name: 'Combo 10', desc: 'Trả lời đúng 10 câu liên tiếp', ok: () => cnt('bestCombo') >= 10 },
    { id: 'reader', ic: '📖', name: 'Mọt sách', desc: 'Đọc hết các truyện ngắn', ok: () => A.STORIES.length > 0 && A.STORIES.every((s) => A.S.fin['story:' + s.id]) },
    { id: 'grammar', ic: '📐', name: 'Vững ngữ pháp', desc: 'Xong mọi bài ngữ pháp', ok: () => A.GRAMMAR.length > 0 && A.GRAMMAR.every((g) => A.S.fin['gram:' + g.id]) },
    { id: 'talker', ic: '💬', name: 'Nói chuyện giỏi', desc: 'Luyện hết các hội thoại', ok: () => A.DIALOGUES.length > 0 && A.DIALOGUES.every((d) => A.S.fin['dlg:' + d.id]) },
    { id: 'quest', ic: '🎁', name: 'Chăm chỉ', desc: 'Xong cả 3 nhiệm vụ trong một ngày', ok: () => !!F().questAll },
    { id: 'l10', ic: '🌳', name: 'Cấp 10', desc: 'Đạt cấp 10', ok: () => A.levelOf(A.S.xp).L >= 10 },
    { id: 'early', ic: '🌅', name: 'Chim sớm', desc: 'Học trước 7 giờ sáng', ok: () => !!F().early },
    { id: 'night', ic: '🌙', name: 'Cú đêm', desc: 'Học sau 10 giờ tối', ok: () => !!F().night }
  ];
  A.BADGES = BADGES;
  A.hasBadge = (id) => !!F()['b:' + id];

  /* ---------- Combo trả lời đúng ---------- */
  let combo = 0;
  A.answer = (ok) => {
    A.sfx(ok ? 'ok' : 'no');
    if (!ok) { combo = 0; return; }
    combo++; A.track('correct');
    if (combo > cnt('bestCombo')) F().bestCombo = combo;
    if (combo >= 3) showCombo(combo);
  };
  function showCombo(n) {
    const host = root(); if (!host) return;
    const el = document.createElement('div'); el.className = 'combo'; el.setAttribute('aria-hidden', 'true');
    el.textContent = '🔥 Combo x' + n; host.appendChild(el); setTimeout(() => el.remove(), 1300);
  }

  /* ---------- Bọc các hàm của core.js ---------- */
  const origSave = A.save, origAddXp = A.addXp, origLearn = A.learn;
  A.save = () => { origSave(); schedule(); };
  A.addXp = (n, msg) => {
    const h = new Date().getHours();
    if (h < 7) F().early = 1; if (h >= 22) F().night = 1;
    origAddXp(n, msg); A.track('xp', n);
  };
  A.learn = (k) => { const r = origLearn(k); if (r) A.track('words'); return r; };

  /* ---------- Xử lý sau mỗi lần lưu: thưởng nhiệm vụ, huy hiệu, lên cấp, xong ngày ---------- */
  let timer = null, busy = false;
  function schedule() { clearTimeout(timer); timer = setTimeout(process, 350); }
  function process() {
    if (busy) return schedule(); busy = true;
    try {
      const f = F(), d = dkey(); let changed = false;
      f.bestStreak = Math.max(f.bestStreak || 0, A.curStreak());
      // lần đầu chạy (người dùng cũ): ghi nhận những gì đã đạt, không chúc mừng dồn dập
      if (!f.funInit) {
        f.funInit = 1; f.lvSeen = A.levelOf(A.S.xp).L; f[DSEEN] = daysDone();
        BADGES.forEach((b) => { if (b.ok()) f['b:' + b.id] = d; });
        changed = true;
      }
      // nhiệm vụ
      const qs = A.quests();
      qs.forEach((q) => { if (q.done && !f['qr:' + d + ':' + q.id]) { f['qr:' + d + ':' + q.id] = 1; changed = true; A.sfx('coin'); origAddXp(QUEST_XP, 'nhiệm vụ: ' + q.txt); } });
      if (qs.length && qs.every((q) => q.done) && !f['qa:' + d]) {
        f['qa:' + d] = 1; f.questAll = 1; changed = true; origAddXp(CHEST_XP, 'rương quà');
        A.celebrate({ big: '🎁', title: 'Mở rương quà!', text: `Bạn xong cả 3 nhiệm vụ hôm nay. <b>+${CHEST_XP} XP</b>`, btn: 'Nhận quà' });
      }
      // mục tiêu ngày
      const today = A.S.day[d] || 0;
      if (today >= (A.S.goal || 50) && !f['goal:' + d]) {
        f['goal:' + d] = 1; changed = true;
        A.celebrate({ mood: 'yay', eyebrow: 'Mục tiêu hôm nay', title: 'Xong mục tiêu rồi!', text: `Bạn đã kiếm <b>${today} XP</b> hôm nay. Chuỗi học: <b>🔥 ${A.curStreak()} ngày</b>.` });
      }
      // xong một ngày lộ trình
      const dd = daysDone();
      if (f[DSEEN] == null) { f[DSEEN] = dd; changed = true; } // lần đầu mở trình độ này
      if (dd > (f[DSEEN] || 0)) {
        const p = A.PATH && A.PATH[dd - 1]; f[DSEEN] = dd; changed = true;
        A.celebrate({ mood: 'yay', eyebrow: 'Lộ trình ' + A.LVN, title: `Xong ngày ${dd}!`, text: p ? `"${esc(p.title)}" đã hoàn thành. ${dd < A.PATH.length ? 'Ngày tiếp theo đã mở khóa.' : 'Bạn đã đi hết lộ trình ' + A.LVN + '!'}` : '', btn: 'Đi tiếp' });
      }
      // lên cấp
      const lv = A.levelOf(A.S.xp).L;
      if (lv > (f.lvSeen || 1)) {
        f.lvSeen = lv; changed = true; const rk = A.rankOf(lv);
        A.celebrate({ big: rk[2], eyebrow: 'Lên cấp', title: `Cấp ${lv}!`, text: `Danh hiệu: <b>${esc(rk[1])}</b>. Tiếp tục cố gắng nhé!` });
      }
      // huy hiệu mới
      BADGES.forEach((b) => { if (!f['b:' + b.id] && b.ok()) { f['b:' + b.id] = d; changed = true;
        A.celebrate({ big: b.ic, eyebrow: 'Huy hiệu mới', title: b.name, text: esc(b.desc), confetti: true }); } });
      if (changed) { origSave(); if (A.renderHeader) A.renderHeader(); }
    } finally { busy = false; }
  }
  A.funCheck = schedule;

  /* ---------- Màn Thành tích ---------- */
  A.R['thanh-tich'] = (main) => {
    const lv = A.levelOf(A.S.xp), rk = A.rankOf(lv.L), nr = A.nextRank(lv.L);
    const got = BADGES.filter((b) => A.hasBadge(b.id)).length;
    main.innerHTML = `<div class="view">
      <section class="card lv-hero">
        <div class="lv-ic" aria-hidden="true">${rk[2]}</div>
        <div style="flex:1;min-width:220px"><div class="eyebrow">Cấp độ của bạn</div><h2>Cấp ${lv.L} · ${esc(rk[1])}</h2>
          <div class="lvbar"><i style="width:${lv.pct * 100}%"></i></div>
          <p class="note">${lv.need ? `${lv.cur}/${lv.need} XP để lên cấp ${lv.L + 1}` : 'Bạn đã đạt cấp cao nhất!'}${nr ? ` · Cấp ${nr[0]} mở danh hiệu ${nr[2]} ${esc(nr[1])}` : ''}</p></div>
      </section>
      <div class="statgrid">
        <div class="sbox"><span aria-hidden="true">⚡</span><b>${A.S.xp.toLocaleString('vi-VN')}</b><small>tổng XP</small></div>
        <div class="sbox"><span aria-hidden="true">🔥</span><b>${best()}</b><small>chuỗi ngày dài nhất</small></div>
        <div class="sbox"><span aria-hidden="true">📘</span><b>${nWords()}</b><small>từ đã thuộc</small></div>
        <div class="sbox"><span aria-hidden="true">🗺️</span><b>${daysDone()}/${A.PATH ? A.PATH.length : 0}</b><small>ngày lộ trình</small></div>
        <div class="sbox"><span aria-hidden="true">🎮</span><b>${cnt('games')}</b><small>lượt trò chơi</small></div>
        <div class="sbox"><span aria-hidden="true">⚡</span><b>${cnt('bestCombo')}</b><small>combo cao nhất</small></div>
      </div>
      ${A.questCard()}
      <section class="card"><div class="sec-h"><div><div class="eyebrow">Bộ sưu tập</div><h2>Huy hiệu</h2></div><span class="muted">${got}/${BADGES.length}</span></div>
        <div class="bdgs">${BADGES.map((b) => { const on = A.hasBadge(b.id);
          return `<div class="bdg${on ? ' on' : ''}" title="${esc(b.desc)}"><span class="bi" aria-hidden="true">${on ? b.ic : '🔒'}</span><b>${esc(b.name)}</b><small>${esc(b.desc)}</small></div>`; }).join('')}</div>
      </section></div>`;
  };

  /* ---------- Chào mừng người mới ---------- */
  A.onboard = () => {
    if (F().onboarded || A.S.xp > 0 || document.querySelector('.cele')) return;
    const words = ['hello', 'thank you', 'please', 'sorry', 'goodbye'].map((e) => (A.BY_EN[e] || [])[0]).filter(Boolean);
    let step = 0, wi = 0;
    const el = document.createElement('div'); el.className = 'cele onb'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    root().appendChild(el);
    const finish = () => { F().onboarded = 1; origSave(); el.remove(); A.route(); };
    const render = () => {
      let body;
      if (step === 0) body = `${A.mascot('hi', 120)}<h2>Chào bạn! Mình là Bé Mầm 🌱</h2><p>Mình sẽ cùng bạn học tiếng Anh mỗi ngày, từ con số 0 tới C2. Bạn muốn học bao nhiêu mỗi ngày?</p>
        <div class="goalpick">${[[30, '🐢', 'Thong thả', '5 phút mỗi ngày'], [50, '🐇', 'Vừa phải', '10 phút mỗi ngày'], [100, '🚀', 'Chăm chỉ', '20 phút mỗi ngày']]
          .map(([g, ic, n, d]) => `<button class="gp" data-goal="${g}"><span aria-hidden="true">${ic}</span><b>${n}</b><small>${d} · ${g} XP</small></button>`).join('')}</div>
        ${A.LV === 'a1' && A.NEXT ? '<button class="btn ghost sm" data-x="onb-a2" style="margin-top:10px">Đã biết tiếng Anh? Chọn trình độ A2 → C2 →</button>' : ''}`;
      else if (step === 1) { const w = words[wi];
        body = `<div class="eyebrow">Học thử · từ ${wi + 1}/${words.length}</div><div class="onb-pic">${A.pic(w, 'xl')}</div><div class="onb-word">${esc(w.en)}</div>
          <div class="row" style="justify-content:center">${A.playBtn(w.en)}<span class="ipa">${esc(w.ipa)}</span></div>
          <p class="onb-vi"><span class="mark">${esc(w.vi)}</span></p><p class="muted">${esc(w.ex)}<br>${esc(w.exvi)}</p>
          <button class="btn primary big" data-x="next">${wi < words.length - 1 ? 'Từ tiếp theo' : 'Xong!'}</button>`; }
      else body = `${A.mascot('yay', 120)}<h2>Giỏi quá! Bạn vừa học 5 từ đầu tiên</h2><p>Mỗi ngày có một bài nhỏ trong <b>Lộ trình ${A.LVN} ${A.PATH ? A.PATH.length : ''} ngày</b>. Làm nhiệm vụ, giữ chuỗi ngày học 🔥 và lên cấp nhé!</p>
          ${A.CFG.loggedIn ? '<button class="btn primary big" data-x="go">Bắt đầu lộ trình</button>'
            : '<p class="note">Tạo tài khoản miễn phí để lưu tiến độ và lên bảng xếp hạng.</p><div class="row" style="justify-content:center"><button class="btn primary big" data-x="reg">Tạo tài khoản</button><button class="btn big" data-x="go">Để sau</button></div>'}`;
      el.innerHTML = `<div class="cele-card">${step < 2 ? '<button class="onb-skip" data-x="skip">Bỏ qua</button>' : ''}<div class="dots3">${[0, 1, 2].map((i) => `<i class="${i <= step ? 'on' : ''}"></i>`).join('')}</div>${body}</div>`;
      const $ = (s) => el.querySelector(s);
      if ($('[data-x="skip"]')) $('[data-x="skip"]').onclick = finish;
      if ($('[data-x="onb-a2"]')) $('[data-x="onb-a2"]').onclick = () => { F().onboarded = 1; origSave(); el.remove(); A.route(); A.openLevel(); };
      el.querySelectorAll('[data-goal]').forEach((b) => (b.onclick = () => { A.S.goal = +b.dataset.goal; step = 1; render(); A.speak(words[0].en); }));
      if ($('[data-x="next"]')) $('[data-x="next"]').onclick = () => {
        if (wi < words.length - 1) { wi++; render(); A.speak(words[wi].en); return; }
        words.forEach((w) => A.learn(w.key)); step = 2; render(); A.sfx('win'); A.confetti(); A.addXp(25, '5 từ đầu tiên');
      };
      if ($('[data-x="go"]')) $('[data-x="go"]').onclick = () => { finish(); A.go('lo-trinh'); };
      if ($('[data-x="reg"]')) $('[data-x="reg"]').onclick = () => { finish(); A.openAuth('register'); };
      const f = el.querySelector('button:not(.onb-skip)'); if (f) f.focus();
    };
    render();
  };
})(window.TA1APP);
