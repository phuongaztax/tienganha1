/* Tiếng Anh A1 – lõi: dữ liệu, trạng thái, giọng đọc, khung giao diện */
(function () {
  'use strict';
  const CFG = window.TA1 || {};
  const REMOTE = !!CFG.rest;
  const A = (window.TA1APP = { CFG, REMOTE, R: {} });

  /* ---------- dữ liệu ---------- */
  const IMG = {};
  Object.entries(window.A1_IMG || {}).forEach(([t, s]) => s.split(';').forEach((p) => { const i = p.indexOf('='); if (i > 0) IMG[t + '/' + p.slice(0, i)] = p.slice(i + 1); }));
  const TOPICS = (window.A1_RAW || []).map(([id, name, icon, txt]) => ({
    id, name, icon,
    words: txt.trim().split('\n').map((l) => {
      const [en, ipa, vi, ex, exvi] = l.split('|');
      return { key: id + '/' + en, en, ipa, vi, ex, exvi, topic: id, img: IMG[id + '/' + en] || icon };
    })
  }));
  const ALLW = TOPICS.flatMap((t) => t.words);
  const WMAP = Object.fromEntries(ALLW.map((w) => [w.key, w]));
  const BY_EN = {};
  ALLW.forEach((w) => { const k = w.en.toLowerCase(); (BY_EN[k] = BY_EN[k] || []).push(w); });
  const TMAP = Object.fromEntries(TOPICS.map((t) => [t.id, t]));
  Object.assign(A, { TOPICS, ALLW, WMAP, BY_EN, TMAP,
    DIALOGUES: window.A1_DIALOGUES || [], PRON: window.A1_PRON || [],
    STORIES: window.A1_STORIES || [], TIPS: window.A1_TIPS || [] });

  /* ---------- tiện ích ---------- */
  const pad = (n) => String(n).padStart(2, '0');
  const dkey = (d = new Date()) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const addDays = (k, n) => { const [y, m, d] = k.split('-').map(Number); return dkey(new Date(y, m - 1, d + n)); };
  const weekDays = () => { const now = new Date(); const dow = (now.getDay() + 6) % 7;
    return [...Array(7)].map((_, i) => dkey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - dow + i))); };
  const weekId = () => weekDays()[0];
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a, n) => shuffle(a).slice(0, n);
  Object.assign(A, { dkey, addDays, weekDays, weekId, esc, shuffle, pick });
  // Hình minh họa của từ: emoji, hoặc chữ/số khi hình bắt đầu bằng #
  A.pic = (w, size = '') => { const v = (w && w.img) || ''; return v[0] === '#' ? `<span class="pic txt ${size}" aria-hidden="true">${esc(v.slice(1))}</span>` : `<span class="pic ${size}" aria-hidden="true">${v}</span>`; };

  /* ---------- trạng thái ---------- */
  const INTERVALS = [0, 1, 2, 4, 7, 15];
  const DEF = () => ({ v: 2, xp: 0, streak: 0, lastDay: null, day: {}, learned: {}, done: {}, fin: {}, flags: {}, goal: 50, rate: 0.85, voice: '' });
  const keyFor = (uid) => 'ta1-progress-' + (uid || 'guest');
  const LS_KEY = keyFor(CFG.userId);
  function readLS(k) { try { const r = JSON.parse(localStorage.getItem(k) || 'null'); return r ? Object.assign(DEF(), r) : null; } catch (e) { return null; } }
  function migrate(s) { // bản cũ lưu learned theo từ tiếng Anh
    const out = {}; Object.entries(s.learned || {}).forEach(([k, v]) => {
      if (WMAP[k]) out[k] = v; else { const w = (BY_EN[k.toLowerCase()] || [])[0]; if (w) out[w.key] = v; } });
    s.learned = out; return s;
  }
  let S = migrate(readLS(LS_KEY) || readLS('a1-progress-v1') || DEF());
  A.getS = () => S;
  A.setS = (n) => { S = migrate(Object.assign(DEF(), n)); A.S = S; };
  A.S = S;
  function saveLocal() { try { localStorage.setItem(LS_KEY, JSON.stringify(A.S)); } catch (e) {} }
  A.save = () => { saveLocal(); scheduleRemote(); if (A.ext && A.ext.save) A.ext.save(); };
  A.INTERVALS = INTERVALS;
  A.curStreak = () => { const t = dkey(); return (A.S.lastDay === t || A.S.lastDay === addDays(t, -1)) ? A.S.streak : 0; };
  A.weekXp = () => weekDays().reduce((s, k) => s + (A.S.day[k] || 0), 0);
  A.addXp = (n, msg) => {
    const S = A.S, t = dkey();
    if (S.lastDay !== t) { S.streak = (S.lastDay === addDays(t, -1)) ? S.streak + 1 : 1; S.lastDay = t; }
    S.xp += n; S.day[t] = (S.day[t] || 0) + n;
    const keys = Object.keys(S.day).sort(); while (keys.length > 60) delete S.day[keys.shift()];
    A.save(); A.renderHeader(); A.toast('+' + n + ' XP' + (msg ? ' · ' + msg : ''));
  };
  A.onceToday = (key) => { const t = dkey(); if (A.S.done[key] === t) return false; A.S.done[key] = t; return true; };
  A.finish = (key) => { if (A.S.fin[key]) return false; A.S.fin[key] = 1; A.save(); return true; };
  A.flag = (key) => { if (!A.S.flags[key]) { A.S.flags[key] = 1; A.save(); } };
  A.learn = (key) => { if (!A.S.learned[key]) { A.S.learned[key] = { b: 1, due: addDays(dkey(), 1) }; return true; } return false; };
  A.dueWords = () => { const t = dkey(); return Object.entries(A.S.learned).filter(([k, v]) => WMAP[k] && v.due <= t).map(([k]) => k); };
  A.topicLearned = (tid) => TMAP[tid].words.filter((w) => A.S.learned[w.key]).length;

  /* ---------- đồng bộ với WordPress ---------- */
  A.api = async (path, opts = {}) => {
    let url = CFG.rest + path;
    if (opts.query) url += (CFG.rest.includes('?') ? '&' : '?') + new URLSearchParams(opts.query);
    const r = await fetch(url, { method: opts.method || 'GET', credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': CFG.nonce || '' },
      body: opts.body ? JSON.stringify(opts.body) : undefined });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) { const e = new Error(j.message || ('Lỗi ' + r.status)); e.status = r.status; e.code = j.code; throw e; }
    return j;
  };
  let rTimer = null, writing = false, again = false;
  A.syncNote = '';
  function scheduleRemote() { if (!REMOTE || !CFG.loggedIn) return; clearTimeout(rTimer); rTimer = setTimeout(flush, 1500); }
  async function flush() {
    if (writing) { again = true; return; } writing = true;
    try {
      await A.api('progress', { method: 'POST', body: { state: A.S, xp: A.S.xp, week: weekId(), weekXp: A.weekXp(), streak: A.curStreak(), lastDay: A.S.lastDay || '' } });
      A.syncNote = '';
    } catch (e) { A.syncNote = 'Chưa lưu được tiến độ lên tài khoản (' + e.message + '). Tiến độ vẫn được giữ trên máy này.'; }
    writing = false; if (again) { again = false; flush(); }
  }
  async function loadRemote() {
    if (!REMOTE || !CFG.loggedIn) return;
    try {
      const r = await A.api('progress');
      const server = r && r.state ? r.state : null;
      const guest = readLS(keyFor(null));
      let best = A.S;
      if (server && (server.xp || 0) >= (best.xp || 0)) best = server;
      if (guest && (guest.xp || 0) > (best.xp || 0)) best = guest; // học thử khi chưa đăng nhập
      const keep = { rate: A.S.rate, voice: A.S.voice };
      A.setS(Object.assign({}, best, keep));
      saveLocal();
      if (!server || (server.xp || 0) !== A.S.xp) scheduleRemote();
      if (guest && guest.xp) { try { localStorage.removeItem(keyFor(null)); } catch (e) {} }
      A.route();
    } catch (e) { A.syncNote = 'Không tải được tiến độ từ tài khoản: ' + e.message; }
  }

  /* ---------- giọng đọc ---------- */
  const synth = window.speechSynthesis;
  A.synth = synth;
  let VOICES = [];
  const rankVoice = (v) => { let s = 0; if (/natural|neural|online/i.test(v.name)) s += 50; if (/google/i.test(v.name)) s += 30;
    if (/en[-_]US/i.test(v.lang)) s += 10; if (/en[-_]GB/i.test(v.lang)) s += 8; if (v.localService === false) s += 5; return s; };
  function loadVoices() { if (!synth) return; VOICES = synth.getVoices().filter((v) => /^en/i.test(v.lang)).sort((a, b) => rankVoice(b) - rankVoice(a)); }
  const mainVoice = () => VOICES.find((v) => v.voiceURI === A.S.voice) || VOICES[0] || null;
  const altVoice = () => { const m = mainVoice(); return VOICES.find((v) => v !== m && v.lang === (m && m.lang)) || VOICES.find((v) => v !== m) || m; };
  let speakingBtn = null;
  A.speak = (text, { rate, alt, btn } = {}) => new Promise((res) => {
    if (!synth) { A.toast('Trình duyệt này không có giọng đọc'); return res(); }
    synth.cancel(); if (speakingBtn) speakingBtn.classList.remove('speaking');
    const u = new SpeechSynthesisUtterance(text);
    const v = alt ? altVoice() : mainVoice();
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
    u.rate = rate || A.S.rate; u.pitch = alt && v === mainVoice() ? 1.25 : 1;
    if (btn) { btn.classList.add('speaking'); speakingBtn = btn; }
    const end = () => { if (btn) btn.classList.remove('speaking'); res(); };
    u.onend = end; u.onerror = end; synth.speak(u);
  });
  A.stopSpeak = () => { if (synth) synth.cancel(); };
  A.IC_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 10v4h4l5 4V6L7 10H3zm13.5 2A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
  A.playBtn = (text, { slow, label, alt } = {}) => `<button class="play${slow ? ' slow' : ''}" data-say="${esc(text)}"${slow ? ' data-rate="0.6"' : ''}${alt ? ' data-alt="1"' : ''} aria-label="${slow ? 'Nghe chậm' : 'Nghe'}: ${esc(text)}">${slow ? (label || 'Chậm') : A.IC_PLAY}</button>`;

  /* ---------- khung giao diện ---------- */
  const VIEWS = [
    ['hom-nay', 'Hôm nay'], ['lo-trinh', 'Lộ trình'], ['tu-vung', 'Từ vựng'], ['tro-choi', 'Trò chơi'],
    ['nghe', 'Nghe hiểu'], ['chinh-ta', 'Chính tả'], ['truyen', 'Truyện ngắn'], ['giao-tiep', 'Giao tiếp'],
    ['phat-am', 'Phát âm'], ['gia-su', 'Gia sư AI'], ['on-tap', 'Ôn tập'], ['xep-hang', 'Xếp hạng']
  ];
  A.VIEWS = VIEWS;
  let root, main;
  A.$ = (s) => root.querySelector(s);
  A.$$ = (s) => root.querySelectorAll(s);
  let toastT;
  A.toast = (m) => { const t = A.$('.toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 1800); };
  A.currentView = () => { const h = location.hash.slice(1); return VIEWS.some((v) => v[0] === h) ? h : 'hom-nay'; };
  A.go = (v) => { if (location.hash === '#' + v) A.route(); else location.hash = v; };
  A.renderTabs = (cur) => {
    const due = A.dueWords().length;
    A.$('.tabrow').innerHTML = VIEWS.map(([id, n]) => `<button class="tab" data-go="${id}" ${id === cur ? 'aria-current="page"' : ''}>${n}${id === 'on-tap' && due ? `<span class="badge">${due}</span>` : ''}</button>`).join('');
  };
  A.renderHeader = () => {
    A.$('[data-x="xp"]').textContent = A.S.xp.toLocaleString('vi-VN');
    A.$('[data-x="streak"]').textContent = A.curStreak();
  };
  A.route = () => {
    A.stopSpeak(); const v = A.currentView(); A.renderTabs(v); A.renderHeader();
    (A.R[v] || A.R['hom-nay'])(main);
    const top = root.getBoundingClientRect().top; if (top < 0) window.scrollBy(0, top - 10);
  };
  A.main = () => main;

  function userBox() {
    if (!REMOTE) return '';
    if (CFG.loggedIn) return `<span class="pill">${CFG.avatar ? `<img src="${esc(CFG.avatar)}" alt="">` : ''}<span data-x="uname"></span></span><a class="btn ghost" href="${esc(CFG.logoutUrl)}" style="padding:5px 10px;font-size:.85rem">Đăng xuất</a>`;
    return `<a class="btn" href="${esc(CFG.loginUrl)}" style="padding:6px 12px">Đăng nhập</a>${CFG.registerUrl ? `<a class="btn primary" href="${esc(CFG.registerUrl)}" style="padding:6px 12px">Đăng ký</a>` : ''}`;
  }
  A.guestBanner = () => (REMOTE && !CFG.loggedIn)
    ? `<div class="banner">Bạn đang học ở chế độ khách: tiến độ chỉ lưu trên máy này. Đăng nhập để lưu theo tài khoản, lên bảng xếp hạng và chat với gia sư AI.<a class="btn" href="${esc(CFG.registerUrl || CFG.loginUrl)}">${CFG.registerUrl ? 'Đăng ký miễn phí' : 'Đăng nhập'}</a></div>` : '';

  function mount() {
    root = document.getElementById('ta1-app');
    if (!root) return;
    root.classList.add('ta1');
    root.innerHTML = `
      <div class="top"><div class="inner">
        <div class="bar">
          <div class="brand"><h1>${esc(CFG.title || 'Tiếng Anh mỗi ngày')}</h1><span class="lvl">A1</span></div>
          <div class="pills">
            <span class="pill" title="Chuỗi ngày học liên tiếp"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2s5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 1-3.5S9 11 11 11c0-4 1-9 1-9z"/></svg><span data-x="streak">0</span> ngày</span>
            <span class="pill" title="Tổng điểm kinh nghiệm"><span data-x="xp">0</span> XP</span>
            ${userBox()}
            <button class="icon-btn" data-x="open-settings" aria-label="Cài đặt"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg></button>
          </div>
        </div>
        <nav aria-label="Mục học"><div class="tabrow"></div></nav>
      </div></div>
      <div class="main inner"></div>
      <dialog data-x="settings">
        <h2 style="font-size:1.2rem;margin-bottom:14px">Cài đặt</h2>
        <div class="field"><label for="ta1-voice">Giọng đọc AI</label><select id="ta1-voice"></select><span class="note" data-x="voice-note"></span></div>
        <div class="field"><label>Tốc độ đọc</label><div class="seg" data-x="rate"><button data-r="0.7">Chậm</button><button data-r="0.85">Vừa</button><button data-r="1">Bình thường</button></div></div>
        <div class="field"><label>Mục tiêu mỗi ngày</label><div class="seg" data-x="goal"><button data-g="30">30 XP</button><button data-g="50">50 XP</button><button data-g="100">100 XP</button></div></div>
        <div class="row" style="justify-content:space-between"><button class="btn ghost" data-x="test-voice">Nghe thử</button><button class="btn primary" data-x="close-settings">Xong</button></div>
        <div style="margin-top:18px;border-top:1px solid var(--line);padding-top:12px">
          <button class="btn ghost" data-x="reset" style="color:var(--bad)">Xóa toàn bộ tiến độ</button>
          <div data-x="reset-confirm" hidden class="row" style="margin-top:8px"><span class="note">Chắc chắn xóa? Không khôi phục được.</span><button class="btn" data-x="reset-yes" style="color:var(--bad)">Xóa</button><button class="btn" data-x="reset-no">Thôi</button></div>
        </div>
      </dialog>
      <div class="toast" role="status" aria-live="polite"></div>`;
    main = A.$('.main');
    const un = A.$('[data-x="uname"]'); if (un) un.textContent = CFG.userName || 'Bạn';

    root.addEventListener('click', (e) => {
      const s = e.target.closest('[data-say]');
      if (s) { A.speak(s.dataset.say, { rate: s.dataset.rate ? +s.dataset.rate : undefined, alt: !!s.dataset.alt, btn: s }); return; }
      const g = e.target.closest('[data-go]');
      if (g) { if (g.dataset.topic && A.onTopicLink) A.onTopicLink(g.dataset.topic, g.dataset.go); A.go(g.dataset.go); }
    });
    window.addEventListener('hashchange', A.route);

    // cài đặt
    const dlg = A.$('[data-x="settings"]');
    const fillVoices = () => { const sel = A.$('#ta1-voice');
      if (!VOICES.length) { sel.innerHTML = '<option>Giọng mặc định</option>'; A.$('[data-x="voice-note"]').textContent = synth ? 'Đang tải danh sách giọng…' : 'Trình duyệt không hỗ trợ giọng đọc.'; return; }
      const m = mainVoice(); sel.innerHTML = VOICES.map((v) => `<option value="${esc(v.voiceURI)}" ${v === m ? 'selected' : ''}>${esc(v.name)} (${v.lang})</option>`).join('');
      A.$('[data-x="voice-note"]').textContent = 'Giọng có chữ Natural, Online hoặc Google thường tự nhiên nhất.'; };
    const syncSeg = () => { A.$$('[data-x="rate"] button').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.r === A.S.rate)));
      A.$$('[data-x="goal"] button').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.g === A.S.goal))); };
    A.$('[data-x="open-settings"]').onclick = () => { fillVoices(); syncSeg(); A.$('[data-x="reset-confirm"]').hidden = true; dlg.showModal(); };
    A.$('#ta1-voice').onchange = (e) => { A.S.voice = e.target.value; saveLocal(); };
    A.$$('[data-x="rate"] button').forEach((b) => (b.onclick = () => { A.S.rate = +b.dataset.r; syncSeg(); saveLocal(); }));
    A.$$('[data-x="goal"] button').forEach((b) => (b.onclick = () => { A.S.goal = +b.dataset.g; syncSeg(); A.save(); }));
    A.$('[data-x="test-voice"]').onclick = () => A.speak("Hello! Nice to meet you. Let's learn English together.");
    A.$('[data-x="close-settings"]').onclick = () => { dlg.close(); A.route(); };
    A.$('[data-x="reset"]').onclick = () => { A.$('[data-x="reset-confirm"]').hidden = false; };
    A.$('[data-x="reset-no"]').onclick = () => { A.$('[data-x="reset-confirm"]').hidden = true; };
    A.$('[data-x="reset-yes"]').onclick = () => { const keep = { rate: A.S.rate, voice: A.S.voice, goal: A.S.goal }; A.setS(Object.assign(DEF(), keep)); A.save(); dlg.close(); A.route(); A.toast('Đã xóa tiến độ'); };

    if (synth) { try { loadVoices(); } catch (e) {} synth.onvoiceschanged = loadVoices; }
    A.route();
    loadRemote();
  }
  A.mount = mount; // gọi ở cuối file views-social.js, sau khi mọi màn hình đã đăng ký
})();
