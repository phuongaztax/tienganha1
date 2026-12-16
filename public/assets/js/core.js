/* Tiếng Anh A1–C2 – lõi: dữ liệu, trạng thái, giọng đọc, khung giao diện */
(function () {
  'use strict';
  const CFG = window.TA1 || {};
  const REMOTE = !!CFG.rest;
  const A = (window.TA1APP = { CFG, REMOTE, R: {} });

  /* ---------- dữ liệu ---------- */
  const IMG = {};
  Object.entries(window.A1_IMG || {}).forEach(([t, s]) => s.split(';').forEach((p) => { const i = p.indexOf('='); if (i > 0) IMG[t + '/' + p.slice(0, i)] = p.slice(i + 1); }));
  // Trình độ đang học (lưu riêng trên máy; đổi trình độ thì tải lại trang). Thêm trình độ mới: thêm vào LEVELS và
  // nạp dữ liệu window.<MÃ>_RAW, <MÃ>_DIALOGUES, <MÃ>_STORIES, <MÃ>_PRON, <MÃ>_TIPS (vd B1_RAW).
  // Ba nhánh: người lớn (A1 → A2 → B1 → B2 → C1 → C2), trẻ em (Starters → Movers → Flyers) và luyện thi (TOEIC 990). Phát âm, mẹo, trình độ kế tiếp tính trong cùng nhánh.
  const LEVELS = { a1: 'A1', a2: 'A2', b1: 'B1', b2: 'B2', c1: 'C1', c2: 'C2', pre: 'Bé Mầm Tí Hon', st: 'Starters', mv: 'Movers', fl: 'Flyers', toeic: 'TOEIC 990', kt: 'Kế toán', it: 'Công nghệ thông tin', dl: 'Du lịch', gt: 'Giao tiếp hằng ngày' };
  const LVDESC = { a1: 'Mới bắt đầu', a2: 'Sơ cấp: quá khứ, so sánh, kể chuyện', b1: 'Trung cấp: công việc, xã hội, nêu ý kiến',
    b2: 'Trung cao cấp: lập luận, kinh tế, khoa học, thành ngữ',
    c1: 'Cao cấp: học thuật, chính sách, sắc thái, thành ngữ',
    c2: 'Thành thạo: triết học, văn chương, từ hàn lâm, tục ngữ',
    pre: 'Pre-Starters, bé 3–5 tuổi: nghe, nhìn, vận động, học cùng bố mẹ',
    st: 'Trẻ em 6–8 tuổi: từ có hình, truyện, thi thử',
    mv: 'Trẻ em 8–10 tuổi: quá khứ, so sánh, hỏi đường', fl: 'Trẻ em 10–12 tuổi: hiện tại hoàn thành, tương lai, kể chuyện',
    toeic: 'Tiếng Anh công sở từ cơ bản đến nâng cao, đề thi thử Nghe – Đọc, mục tiêu 990 điểm',
    kt: 'Tiếng Anh chuyên ngành kế toán, thuế: từ chứng từ, sổ sách đến báo cáo, IFRS, kiểm toán (đầu vào A2)',
    it: 'Tiếng Anh cho người làm IT: phần cứng, phần mềm, lập trình, dữ liệu, báo lỗi (đầu vào A2)',
    dl: 'Tiếng Anh du lịch, khách sạn: đón khách, đặt tour, giới thiệu điểm đến Việt Nam (đầu vào A2)',
    gt: 'Mẫu câu cho tình huống thường gặp: chào hỏi, mua sắm, ăn uống, hỏi đường, gọi điện, đi khám, hẹn gặp, xử lý sự cố (đầu vào A1)' };
  const KIDS = ['pre', 'st', 'mv', 'fl'];
  const EXAMF = ['toeic'];
  // Chuyên ngành (đặc tả 05): mỗi ngành một trình độ, lộ trình đi từ cơ bản đến nâng cao qua các chặng; sau này thêm IT, thể thao vào đây
  const PROF = ['gt', 'kt', 'it', 'dl'];
  const famOf = (k) => KIDS.includes(k) ? 'kid' : EXAMF.includes(k) ? 'exam' : PROF.includes(k) ? 'prof' : 'adult';
  // Trang SEO mở đúng khóa qua /?hoc=<mã trình độ>#màn: lưu trình độ rồi bỏ tham số khỏi thanh địa chỉ
  try { const q = new URLSearchParams(location.search).get('hoc'); if (q !== null) { if (LEVELS[q]) localStorage.setItem('ta1-level', q); history.replaceState(null, '', location.pathname + location.hash); } } catch (e) {}
  let LV = 'a1'; try { let v = localStorage.getItem('ta1-level'); if (v === 'kt1') v = 'kt'; /* tên cũ của Kế toán */ if (LEVELS[v]) LV = v; } catch (e) {}
  const mkTopics = (raw, lv) => (raw || []).map(([id, name, icon, txt]) => ({
    id, name, icon, lv,
    words: txt.trim().split('\n').map((l) => {
      // dòng có thể thêm trường thứ 6: hình minh họa (emoji) của từ
      const [en, ipa, vi, ex, exvi, im] = l.split('|');
      return { key: id + '/' + en, en, ipa, vi, ex, exvi, topic: id, lv, img: im || IMG[id + '/' + en] || icon };
    })
  }));
  const LVKEYS = Object.keys(LEVELS);
  const BYLV = Object.fromEntries(LVKEYS.map((k) => [k, mkTopics(window[k.toUpperCase() + '_RAW'], k)]));
  const ALL_TOPICS = Object.values(BYLV).flat();
  const TOPICS = BYLV[LV];
  const ALLW = TOPICS.flatMap((t) => t.words);
  const EVERYW = ALL_TOPICS.flatMap((t) => t.words);
  // Tra từ (ôn tập, chú giải trong truyện) dùng chung mọi trình độ
  const WMAP = Object.fromEntries(EVERYW.map((w) => [w.key, w]));
  const BY_EN = {};
  EVERYW.forEach((w) => { const k = w.en.toLowerCase(); (BY_EN[k] = BY_EN[k] || []).push(w); });
  const TMAP = Object.fromEntries(ALL_TOPICS.map((t) => [t.id, t]));
  // Mỗi chủ đề một màu (màu đậm, màu nhạt) để dễ phân biệt
  const PAL = [['#FF7A1A', '#FFF0E3'], ['#4D6BFE', '#EAEEFF'], ['#16A36F', '#E1F6EC'], ['#E5484D', '#FDECEC'], ['#9156E8', '#F2EAFE'], ['#D99A00', '#FFF6D9'],
    ['#0096B7', '#DFF5FA'], ['#E0499A', '#FDE9F3'], ['#5E8A0E', '#EEF6DC'], ['#C9642A', '#FBEDE2'], ['#3550D6', '#E6EBFC'], ['#0E9E92', '#DFF4F2']];
  Object.values(BYLV).forEach((ts) => ts.forEach((t, i) => { t.c = PAL[i % PAL.length]; }));
  // Biểu tượng chủ đề: hình vẽ img/topics/<id>.webp nếu có (TOPIC_IMG, tools/chu-de-tam.py), không thì emoji
  // Số từ tối đa mỗi bài trong lộ trình (Bé Mầm 4 từ/chủ đề sẵn). Chủ đề dài hơn chia đều thành "phần" ảo
  // id "<chủ đề>~<phần>" (chỉ thêm vào TMAP, dùng chung đối tượng từ nên tiến độ theo từ không đổi).
  const MAXW = { st: 6, mv: 8, fl: 10, a1: 10, a2: 12, b1: 15, b2: 15, c1: 20, c2: 20, toeic: 20, kt: 10, it: 10, dl: 10, gt: 10 };
  const PARTS = {};
  (BYLV[LV] || []).forEach((t) => {
    const n = t.words.length, mx = MAXW[LV]; if (!mx || n <= mx + 2) return;
    const k = Math.ceil(n / mx), ids = [];
    for (let p = 0, s = 0; p < k; p++) {
      const len = Math.floor(n / k) + (p < n % k ? 1 : 0), id = t.id + '~' + (p + 1);
      TMAP[id] = Object.assign({}, t, { id, base: t.id, part: p + 1, parts: k, name: `${t.name} · phần ${p + 1}/${k}`, words: t.words.slice(s, s + len), sofar: t.words.slice(0, s + len) });
      ids.push(id); s += len;
    }
    PARTS[t.id] = ids;
  });
  const baseOf = (tid) => (TMAP[tid] && TMAP[tid].base) || tid;
  A.ticon = (tid) => (tid = baseOf(tid), (window.TOPIC_IMG || {})[tid]) ? `<img class="tic" src="/assets/img/topics/${tid}.webp" alt="" draggable="false">` : (TMAP[tid] ? TMAP[tid].icon : '');
  A.tstyle = (tid) => { const t = TMAP[tid]; return t ? `--tc:${t.c[0]};--tcs:${t.c[1]}` : ''; };
  const W = window, U = LV.toUpperCase(), FAM = LVKEYS.filter((k) => famOf(k) === famOf(LV)),
    upTo = FAM.slice(0, FAM.indexOf(LV) + 1).map((k) => k.toUpperCase());
  // Trình độ kế tiếp (có dữ liệu) để mời học tiếp khi xong lộ trình
  const NEXT = FAM.slice(FAM.indexOf(LV) + 1).find((k) => BYLV[k].length) || null;
  Object.assign(A, { LV, LVN: LEVELS[LV], LEVELS, LVDESC, BYLV, famOf, NEXT, KID: famOf(LV) === 'kid', TOEIC: LV === 'toeic', PRE: LV === 'pre', PROF: famOf(LV) === 'prof',
    // đề thi thử (trẻ em và TOEIC): data/<trình độ>/exam-<mã>.js
    EXAMS: W[U + '_EXAMS'] || [], ALL_TOPICS, TOPICS, ALLW, WMAP, BY_EN, TMAP, PARTS, MAXW, baseOf,
    DIALOGUES: W[U + '_DIALOGUES'] || [],
    // phát âm: bài của trình độ hiện tại trước, rồi bài các trình độ dưới
    PRON: upTo.slice().reverse().flatMap((u) => W[u + '_PRON'] || []),
    STORIES: W[U + '_STORIES'] || [],
    TIPS: upTo.flatMap((u) => W[u + '_TIPS'] || []) });
  // Ngữ pháp: chung cho mọi trình độ, chia nhóm (Unit 1–25 theo thì, rồi các chủ điểm A1, A2), đánh số liên tục
  A.GRAMMAR_SECS = [...(W.GRAMMAR_UNITS || []), { t: 'Basics', vi: 'Nền tảng', units: W.A1_GRAMMAR || [] },
    { t: 'More grammar', vi: 'Mở rộng', units: W.A2_GRAMMAR || [] }].filter((x) => x.units.length);
  A.GRAMMAR = A.GRAMMAR_SECS.flatMap((x) => x.units);
  // nhãn trình độ của từng bài (data/ngu-phap/grammar-levels.js), dùng để lọc ở màn Ngữ pháp
  A.GRAMMAR.forEach((x) => (x.lv = (W.GRAMMAR_LV || {})[x.id] || 'b1'));
  // Khóa đếm riêng cho từng trình độ (ngày ôn tập của lộ trình A2 không tính lượt đã làm ở A1)
  A.LK = (k) => LV === 'a1' ? k : k + ':' + LV;
  A.setLevel = (lv) => {
    if (!LEVELS[lv] || lv === LV) return;
    try { localStorage.setItem('ta1-level', lv); } catch (e) {}
    if (location.hash === '#khoa-hoc') history.replaceState(null, '', location.pathname + location.search);
    (A.flushNow ? A.flushNow() : Promise.resolve()).finally(() => location.reload());
  };

  /* ---------- tiện ích ---------- */
  const pad = (n) => String(n).padStart(2, '0');
  const dkey = (d = new Date()) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const addDays = (k, n) => { const [y, m, d] = k.split('-').map(Number); return dkey(new Date(y, m - 1, d + n)); };
  const weekDays = () => { const now = new Date(); const dow = (now.getDay() + 6) % 7;
    return [...Array(7)].map((_, i) => dkey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - dow + i))); };
  const weekId = () => weekDays()[0];
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  // Mã báo lỗi (nhánh Chuyên ngành): mỗi từ, câu truyện, câu hội thoại, phần đề, bài phát âm, mẹo có một mã ngắn hiện trên màn hình.
  // Người học bấm mã để chép rồi nhắn yêu cầu sửa. Mã tính theo thứ tự trong file dữ liệu nên chỉ được THÊM VÀO CUỐI, không chèn giữa.
  //   KT 7.3 = chủ đề thứ 7, từ thứ 3 · KT T2.5 = truyện 2, câu 5 (T2.Q1 = câu hỏi 1) · KT H3.4 = hội thoại 3, câu 4
  //   KT K1.2 = bài kiểm tra 1, phần 2 · KT P1 = bài phát âm 1 · KT M2 = mẹo 2
  const RP = { kt: 'KT', it: 'IT', dl: 'DL', gt: 'GT' }[LV] || '';
  A.REFP = RP;
  if (RP) TOPICS.forEach((t, i) => { t.no = i + 1; t.words.forEach((w, j) => { w.no = (i + 1) + '.' + (j + 1); }); });
  A.ref = (code, what) => RP ? `<button type="button" class="ref" data-ref="${esc(RP + ' ' + code)}" data-what="${esc(what || '')}" title="Mã để báo lỗi: bấm để chép">${esc(RP + ' ' + code)}</button>` : '';
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('.ref'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const txt = 'Mã ' + b.dataset.ref + (b.dataset.what ? ' (' + b.dataset.what + ')' : '') + ': ';
    const ok = () => A.toast && A.toast('Đã chép "' + txt + '", dán vào tin nhắn báo lỗi rồi ghi chỗ cần sửa');
    try { navigator.clipboard.writeText(txt).then(ok, ok); } catch (er) { ok(); }
  }, true);
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a, n) => shuffle(a).slice(0, n);
  Object.assign(A, { dkey, addDays, weekDays, weekId, esc, shuffle, pick });
  // Hình minh họa của từ: hình vẽ nếu có (WORD_IMG theo khóa "<chủ đề>/<từ>", tools/tu-tre-em.py), emoji, hoặc chữ/số khi hình bắt đầu bằng #
  A.pic = (w, size = '') => { const v = (w && w.img) || '', r = w && (window.WORD_IMG || {})[w.key];
    if (r && v[0] !== '#') return `<span class="pic real ${size}" aria-hidden="true"><img class="wimg" src="/assets/img/${r}" alt="" draggable="false" loading="lazy"></span>`;
    return v[0] === '#' ? `<span class="pic txt ${size}" aria-hidden="true">${esc(v.slice(1))}</span>` : `<span class="pic ${size}" aria-hidden="true">${v}</span>`; };

  /* ---------- trạng thái ---------- */
  const INTERVALS = [0, 1, 2, 4, 7, 15];
  const DEF = () => ({ v: 2, xp: 0, streak: 0, lastDay: null, day: {}, learned: {}, done: {}, fin: {}, flags: {}, goal: 50, rate: 0.85, voice: '' });
  const keyFor = (uid) => 'ta1-progress-' + (uid || 'guest');
  const LS_KEY = keyFor(CFG.userId);
  /* Lưu gọn từ đã học: trong bộ nhớ vẫn là learned = { "chủ đề/từ": {b, due:"YYYY-MM-DD"} };
     khi ghi ra (localStorage, máy chủ) đổi thành L = { "chủ đề": "b+hạn+từ|b+hạn+từ…" }:
     b = hộp Leitner (1 chữ số), hạn = số ngày tính từ 2020-01-01 viết cơ số 36 đủ 3 ký tự. Gọn hơn khoảng 3 lần.
     Đọc vào thì unpackLearned() đổi lại; bản cũ (chỉ có learned) vẫn đọc được. */
  const D0 = Date.UTC(2020, 0, 1), DAY = 86400000;
  const d2n = (d) => Math.round((Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) - D0) / DAY);
  const n2d = (n) => new Date(D0 + n * DAY).toISOString().slice(0, 10);
  function packState(st) {
    const L = {};
    Object.entries(st.learned || {}).forEach(([k, v]) => {
      const i = k.indexOf('/'), b = Math.min(9, Math.max(1, v.b | 0)), n = v.due ? d2n(v.due) : 0;
      if (i < 0 || !(n >= 0) || n >= 46656) return;
      const t = k.slice(0, i); L[t] = (L[t] ? L[t] + '|' : '') + b + n.toString(36).padStart(3, '0') + k.slice(i + 1);
    });
    const out = Object.assign({}, st, { L }); delete out.learned; return out;
  }
  function unpackLearned(st) {
    if (!st || !st.L || typeof st.L !== 'object') return st;
    const learned = Object.assign({}, st.learned || {});
    Object.entries(st.L).forEach(([t, str]) => String(str).split('|').forEach((e) => {
      if (e.length < 5) return; learned[t + '/' + e.slice(4)] = { b: +e[0], due: n2d(parseInt(e.slice(1, 4), 36)) }; }));
    st.learned = learned; delete st.L; return st;
  }
  A.packState = packState; A.unpackLearned = unpackLearned;
  function readLS(k) { try { const r = JSON.parse(localStorage.getItem(k) || 'null'); return r ? Object.assign(DEF(), unpackLearned(r)) : null; } catch (e) { return null; } }
  function migrate(s) { // bản cũ lưu learned theo từ tiếng Anh; bản gọn có L
    unpackLearned(s);
    const out = {}; Object.entries(s.learned || {}).forEach(([k, v]) => {
      if (WMAP[k]) out[k] = v; else { const w = (BY_EN[k.toLowerCase()] || [])[0]; if (w) out[w.key] = v; } });
    s.learned = out; return s;
  }
  let S = migrate(readLS(LS_KEY) || readLS('a1-progress-v1') || DEF());
  A.getS = () => S;
  A.setS = (n) => { S = migrate(Object.assign(DEF(), n)); A.S = S; };
  A.S = S;
  function saveLocal() { try { localStorage.setItem(LS_KEY, JSON.stringify(packState(A.S))); } catch (e) {} }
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

  /* ---------- đồng bộ với máy chủ ---------- */
  A.api = async (path, opts = {}) => {
    let url = CFG.rest + path;
    if (opts.query) url += '?' + new URLSearchParams(opts.query);
    const body = opts.body ? JSON.stringify(opts.body) : undefined;
    let r;
    try {
      r = await fetch(url, { method: opts.method || 'GET', credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' }, body,
        keepalive: !!opts.keepalive && (!body || body.length < 60000) }); // keepalive giới hạn 64 KB
    } catch (e) { throw new Error('Không kết nối được máy chủ'); }
    const j = await r.json().catch(() => ({}));
    if (!r.ok) { const e = new Error(j.message || ('Lỗi ' + r.status)); e.status = r.status; e.code = j.code; throw e; }
    return j;
  };
  let rTimer = null, writing = false, again = false;
  A.syncNote = '';
  function scheduleRemote() { if (!REMOTE || !CFG.loggedIn) return; clearTimeout(rTimer); rTimer = setTimeout(flush, 1500); }
  // Đóng tab / chuyển ứng dụng: gửi ngay phần tiến độ chưa lưu.
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && rTimer) { clearTimeout(rTimer); flush(true); }
  });
  async function flush(keepalive) {
    rTimer = null;
    if (writing) { again = true; return; } writing = true;
    try {
      await A.api('progress', { method: 'POST', keepalive, body: { state: packState(A.S), xp: A.S.xp, week: weekId(), weekXp: A.weekXp(), streak: A.curStreak(), lastDay: A.S.lastDay || '' } });
      A.syncNote = '';
    } catch (e) { A.syncNote = 'Chưa lưu được tiến độ lên tài khoản (' + e.message + '). Tiến độ vẫn được giữ trên máy này.'; }
    writing = false; if (again) { again = false; flush(); }
  }
  A.flushNow = async () => { if (rTimer) { clearTimeout(rTimer); await flush(); } };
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
    ['khoa-hoc', 'Chọn khóa học'], ['hom-nay', 'Hôm nay'], ['be-mam', 'Bé Mầm Tí Hon'], ['lo-trinh', 'Lộ trình'], ['tu-vung', 'Từ vựng'], ['ngu-phap', 'Ngữ pháp'], ['bang-chu-cai', 'Chữ cái & phiên âm'], ['dong-tu-bat-quy-tac', 'Động từ bất quy tắc'], ['phonics', 'Phonics Easy'], ['tro-choi', 'Trò chơi'], ['to-mau', 'Tô màu'],
    ['nghe', 'Nghe hiểu'], ['chinh-ta', 'Chính tả'], ['truyen', 'Truyện ngắn'], ['giao-tiep', 'Giao tiếp'], ['thi-thu', 'Thi thử'], ['luyen-thi', 'Đề thi thử'], ['doi-qua', 'Đổi quà'],
    ['phat-am', 'Phát âm'], ['on-tap', 'Ôn tập'], ['xep-hang', 'Xếp hạng'], ['thanh-tich', 'Thành tích'],
    // không thuộc nhóm menu nào: mở từ chân trang, Cài đặt, hộp đăng ký (views-help.js)
    ['quan-tri', 'Quản trị'], // chỉ hiện với tài khoản quản trị (views-admin.js)
    ['huong-dan', 'Hướng dẫn'], ['dieu-khoan', 'Điều khoản sử dụng'], ['bao-mat', 'Bảo vệ dữ liệu cá nhân']
  ];
  A.CONTACT_MAIL = 'hisunday2026@gmail.com'; // email báo lỗi, liên hệ Ban quản trị
  A.VIEWS = VIEWS;
  const VNAME = Object.fromEntries(VIEWS);
  // Menu chính 4 nhóm; mỗi nhóm có các mục con
  const GROUPS = [
    { id: 'hoc', name: 'Học', ic: '📘', views: ['be-mam', 'hom-nay', 'lo-trinh', 'tu-vung', 'on-tap'] }, // Ngữ pháp: chương trình riêng trong Khóa học; Chữ cái & phiên âm, Phonics: nhóm Kỹ năng đọc trong Khóa học
    { id: 'luyen', name: 'Luyện', ic: '🎧', views: ['nghe', 'chinh-ta', 'phat-am', 'truyen', 'giao-tiep', 'luyen-thi'] }, // Đề thi thử: đề của mọi khóa (views-exam.js); #thi-thu cũ chuyển sang đây
    { id: 'choi', name: 'Chơi', ic: '🎮', views: ['tro-choi'] }, // Đổi quà (#doi-qua) và Tô màu (#to-mau, tab trong Đổi quà) không nằm trong menu: mở bằng nút 🎁 Đổi điểm
    { id: 'vang', name: 'Bảng vàng', ic: '🏆', views: ['xep-hang', 'thanh-tich', 'quan-tri'] }
  ];
  A.GROUPS = GROUPS;
  // Bé Mầm Tí Hon (pre): menu chỉ có Góc phụ huynh, Từ vựng, Chữ cái, Truyện tranh (máy đọc), nhóm Chơi, Bảng vàng (không lộ trình)
  const PRE_V = ['be-mam', 'khoa-hoc', 'tu-vung', 'bang-chu-cai', 'dong-tu-bat-quy-tac', 'phonics', 'truyen', 'tro-choi', 'to-mau', 'doi-qua', 'xep-hang', 'thanh-tich', 'quan-tri', 'huong-dan', 'dieu-khoan', 'bao-mat'];
  const shown = (id) => id === 'be-mam' ? LV === 'pre' : LV === 'pre' && !PRE_V.includes(id) ? false : id === 'quan-tri' ? !!CFG.isAdmin : id === 'to-mau' ? Object.keys(window.A1_COLOR_IMG || {}).length > 0 : id !== 'thi-thu' || A.EXAMS.length > 0 || !!(window.EXAM_INFO && window.EXAM_INFO[A.LV]);
  GROUPS.forEach((g) => (g.views = g.views.filter(shown)));
  for (let i = GROUPS.length - 1; i >= 0; i--) if (!GROUPS[i].views.length) GROUPS.splice(i, 1);
  const lastIn = {};
  let root, main;
  A.$ = (s) => root.querySelector(s);
  A.$$ = (s) => root.querySelectorAll(s);
  let toastT;
  A.toast = (m) => { const t = A.$('.toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 1800); };
  // #luyen-thi mở được ở mọi trình độ (cả Bé Mầm, dù không có trong menu): thẻ Đề thi thử ở Chọn khóa học trỏ tới đây
  A.currentView = () => { const h = location.hash.slice(1); return VIEWS.some((v) => v[0] === h) && (shown(h) || h === 'luyen-thi') ? h : LV === 'pre' ? 'be-mam' : 'hom-nay'; };
  A.go = (v) => { if (location.hash === '#' + v) A.route(); else location.hash = v; };
  A.renderTabs = (cur) => {
    const due = A.dueWords().length;
    const g = GROUPS.find((x) => x.views.includes(cur)) || null; // trang thông tin: không nhóm nào sáng
    if (g) lastIn[g.id] = cur;
    A.$('.gnav').innerHTML = GROUPS.map((x) => `<button class="gtab" data-go="${lastIn[x.id] || x.views[0]}" ${x === g ? 'aria-current="page"' : ''}><span class="gi" aria-hidden="true">${x.ic}</span><span class="gn">${x.name}</span>${x.id === 'hoc' && due ? `<span class="badge">${due}</span>` : ''}</button>`).join('');
    const sub = A.$('.tabrow');
    sub.innerHTML = g && g.views.length > 1 ? g.views.map((id) => `<button class="tab" data-go="${id}" ${id === cur ? 'aria-current="page"' : ''}>${VNAME[id]}${id === 'on-tap' && due ? `<span class="badge">${due}</span>` : ''}</button>`).join('') : '';
    sub.hidden = !g || g.views.length <= 1;
    const sp = A.$('.pill.shopp'); if (sp) { if (cur === 'doi-qua' || cur === 'to-mau') sp.setAttribute('aria-current', 'page'); else sp.removeAttribute('aria-current'); }
  };
  A.renderHeader = () => {
    A.$('[data-x="xp"]').textContent = A.S.xp.toLocaleString('vi-VN');
    const st = A.curStreak();
    A.$('[data-x="streak"]').textContent = st;
    A.$('[data-x="streak-pill"]').classList.toggle('cold', !st);
    if (A.levelOf) { const lv = A.levelOf(A.S.xp); A.$('[data-x="lv"]').textContent = lv.L; A.$('[data-x="lv-ic"]').innerHTML = A.emo ? A.emo(A.rankOf(lv.L)[2]) : A.rankOf(lv.L)[2];
      A.$('[data-x="lv-bar"]').style.width = (lv.pct * 100) + '%'; }
  };
  A.route = () => {
    A.stopSpeak(); const v = A.currentView(); A.renderTabs(v); A.renderHeader();
    (A.R[v] || A.R['hom-nay'])(main);
    if (A.renderGuide) A.renderGuide(v);
    const top = root.getBoundingClientRect().top; if (top < 0) window.scrollBy(0, top - 10);
  };
  A.main = () => main;

  // Nút có data-auth="login" | "register" | "logout" được xử lý chung trong mount().
  function userBox() {
    if (!REMOTE) return '';
    if (CFG.loggedIn) return `<button class="pill uname hide-m" data-x="open-settings" title="Tài khoản"><span aria-hidden="true">👤</span><span data-x="uname"></span></button>`;
    return `<button class="btn sm" data-auth="login">Đăng nhập</button><button class="btn sm primary hide-m" data-auth="register">Đăng ký</button>`;
  }
  A.guestBanner = () => (REMOTE && !CFG.loggedIn)
    ? `<div class="banner"><span aria-hidden="true">💾</span><span>Bạn đang học thử: tiến độ chỉ lưu trên máy này. Tạo tài khoản để lưu lại và lên bảng xếp hạng.</span><button class="btn sm" data-auth="register">Tạo tài khoản</button></div>` : '';

  /* ---------- tài khoản ---------- */
  // Chế độ hộp tài khoản: login | register | forgot (gửi link qua email) | reset (đặt mật khẩu mới từ link #dat-lai-mat-khau=<mã>)
  let authMode = 'login', resetToken = '';
  function setAuthMode(m) {
    authMode = m; const reg = m === 'register', fg = m === 'forgot', rs = m === 'reset';
    const show = (x, on) => { A.$(`[data-x="${x}"]`).style.display = on ? '' : 'none'; };
    A.$('[data-x="auth-title"]').textContent = reg ? 'Tạo tài khoản' : fg ? 'Lấy lại mật khẩu' : rs ? 'Đặt mật khẩu mới' : 'Đăng nhập';
    A.$('[data-x="auth-submit"]').textContent = reg ? 'Đăng ký' : fg ? 'Gửi link' : rs ? 'Lưu mật khẩu' : 'Đăng nhập';
    A.$('[data-x="auth-switch"]').textContent = reg || fg ? 'Đã có tài khoản? Đăng nhập' : rs ? '' : 'Chưa có tài khoản? Đăng ký';
    show('auth-switch', !rs);
    show('auth-name-f', reg); show('auth-agree-f', reg); show('auth-email-f', !rs); show('auth-pw-f', !fg); show('auth-pw2-f', rs);
    show('auth-pw-note', reg || rs); show('auth-forgot', m === 'login'); show('auth-fg-note', fg);
    A.$('[data-x="auth-pw-label"]').textContent = rs ? 'Mật khẩu mới' : 'Mật khẩu';
    A.$('#ta1-a-pw').autocomplete = reg || rs ? 'new-password' : 'current-password';
    A.$('[data-x="auth-err"]').hidden = true; A.$('[data-x="auth-ok"]').hidden = true;
    A.$('[data-x="auth-submit"]').disabled = false;
  }
  A.openAuth = (mode) => {
    setAuthMode(['register', 'forgot', 'reset'].includes(mode) ? mode : 'login');
    A.$('[data-x="auth"]').showModal();
    (authMode === 'register' ? A.$('#ta1-a-name') : authMode === 'reset' ? A.$('#ta1-a-pw') : A.$('#ta1-a-email')).focus();
  };
  A.logout = async () => {
    try {
      if (rTimer) { clearTimeout(rTimer); await flush(); } // lưu nốt tiến độ trước khi thoát
      await A.api('auth/logout', { method: 'POST' });
    } catch (e) {}
    location.reload();
  };
  function bindAuth() {
    const form = A.$('[data-x="auth-form"]'), err = A.$('[data-x="auth-err"]'), btn = A.$('[data-x="auth-submit"]');
    A.$('[data-x="auth-switch"]').onclick = () => setAuthMode(authMode === 'login' ? 'register' : 'login');
    A.$('[data-x="auth-forgot"]').onclick = () => { setAuthMode('forgot'); A.$('#ta1-a-email').focus(); };
    A.$('[data-x="auth-cancel"]').onclick = () => A.$('[data-x="auth"]').close();
    A.$$('[data-x="auth-doc"]').forEach((a) => (a.onclick = () => A.$('[data-x="auth"]').close())); // đóng hộp để đọc điều khoản
    const tok = A.$('[data-x="terms-ok"]');
    if (tok) tok.onclick = async () => { try { await A.api('account/terms', { method: 'POST', body: { agree: true } }); CFG.termsOk = true; A.$('[data-x="termsbar"]').parentElement.remove(); A.toast('Cảm ơn bạn đã xác nhận!'); } catch (x) { A.toast(x.message); } };
    form.onsubmit = async (e) => {
      e.preventDefault(); err.hidden = true;
      const body = { email: A.$('#ta1-a-email').value, password: A.$('#ta1-a-pw').value };
      if (authMode === 'register') {
        body.name = A.$('#ta1-a-name').value; body.agree = A.$('#ta1-a-agree').checked;
        if (!body.agree) { err.textContent = 'Bạn cần đọc và đánh dấu đồng ý Điều khoản sử dụng và Chính sách bảo vệ dữ liệu cá nhân.'; err.hidden = false; return; }
      }
      if (authMode === 'reset' && body.password !== A.$('#ta1-a-pw2').value) { err.textContent = 'Hai lần nhập mật khẩu chưa giống nhau.'; err.hidden = false; return; }
      btn.disabled = true;
      try {
        if (authMode === 'forgot') {
          await A.api('auth/forgot', { method: 'POST', body: { email: body.email } });
          const ok = A.$('[data-x="auth-ok"]'); ok.hidden = false;
          ok.textContent = 'Nếu email này đã đăng ký, chúng tôi vừa gửi link đặt mật khẩu mới (dùng được trong 30 phút). Hãy kiểm tra hộp thư, cả mục Thư rác/Quảng cáo.';
          btn.disabled = false; return;
        }
        if (authMode === 'reset') { await A.api('auth/reset', { method: 'POST', body: { token: resetToken, password: body.password } }); resetToken = ''; }
        else await A.api('auth/' + authMode, { method: 'POST', body });
        location.reload(); // tải lại để nạp tiến độ của tài khoản
      } catch (x) { err.textContent = x.message; err.hidden = false; btn.disabled = false; }
    };
    if (!CFG.loggedIn) return;
    const msg = (t, bad) => { const m = A.$('[data-x="acc-msg"]'); m.textContent = t; m.style.color = bad ? 'var(--bad)' : ''; };
    A.$('[data-x="acc-email"]').textContent = 'Email đăng nhập: ' + (CFG.userEmail || '');
    A.$('[data-x="acc-name-save"]').onclick = async () => {
      try {
        const r = await A.api('account/profile', { method: 'POST', body: { name: A.$('#ta1-acc-name').value } });
        CFG.userName = r.user.name; A.$('[data-x="uname"]').textContent = CFG.userName; msg('Đã lưu tên hiển thị.');
      } catch (x) { msg(x.message, true); }
    };
    A.$('[data-x="acc-pw-save"]').onclick = async () => {
      const cur = A.$('#ta1-acc-cur'), nw = A.$('#ta1-acc-new');
      try { await A.api('account/password', { method: 'POST', body: { current: cur.value, next: nw.value } }); cur.value = nw.value = ''; msg('Đã đổi mật khẩu. Các thiết bị khác đã được đăng xuất.'); }
      catch (x) { msg(x.message, true); }
    };
    A.$('[data-x="acc-del"]').onclick = () => { const f = A.$('[data-x="acc-del-f"]'); f.hidden = !f.hidden; if (!f.hidden) A.$('#ta1-acc-del').focus(); };
    A.$('[data-x="acc-del-yes"]').onclick = async () => {
      try {
        if (rTimer) { clearTimeout(rTimer); rTimer = null; } // không gửi tiến độ lên tài khoản sắp xóa
        await A.api('account/delete', { method: 'POST', body: { password: A.$('#ta1-acc-del').value } });
        location.reload();
      } catch (x) { msg(x.message, true); }
    };
  }

  function mount() {
    root = document.getElementById('ta1-app');
    if (!root) return;
    root.classList.add('ta1');
    root.innerHTML = `
      <div class="top"><div class="inner">
        <div class="bar">
          <button class="brand" data-go="hom-nay" aria-label="Về trang Hôm nay"><img class="logo" src="/assets/img/logo-96.webp?v=2" alt="" width="40" height="40"><span class="bt">${esc(CFG.title || 'Học Tiếng Anh Easy')}</span></button>
          <button class="lvl crsbtn" data-go="khoa-hoc" title="Chọn khóa học" aria-label="Đang học khóa ${esc(A.LVN)}. Bấm để chọn khóa học khác"><span class="cb-ic" aria-hidden="true">${A.emo ? A.emo('🎓') : '🎓'}</span><span class="cb-t"><small>Chọn khóa học</small><b class="lvf">${esc(A.LVN)}</b><b class="lvs" aria-hidden="true">${A.TOEIC ? 'TOEIC' : A.PRE ? 'Tí Hon' : A.PROF ? esc({ it: 'IT', gt: 'GT' }[A.LV] || A.LVN) : esc(A.LVN.slice(0, 2).toUpperCase())}</b></span><span class="lva" aria-hidden="true">▾</span></button>
          <nav class="gnav" aria-label="Mục chính"></nav>
          <div class="pills">
            <span class="pill fire" data-x="streak-pill" title="Chuỗi ngày học liên tiếp"><span aria-hidden="true">${A.emo ? A.emo('🔥') : '🔥'}</span><span data-x="streak">0</span></span>
            <button class="pill lvp" data-go="thanh-tich" title="Cấp độ và thành tích"><span data-x="lv-ic" aria-hidden="true">${A.emo ? A.emo('🌱') : '🌱'}</span><span class="hide-s">Cấp </span><span data-x="lv">1</span><span class="lvmini"><i data-x="lv-bar"></i></span></button>
            <span class="pill xp hide-s" title="Tổng điểm kinh nghiệm"><span aria-hidden="true">${A.emo ? A.emo('⚡') : '⚡'}</span><span data-x="xp">0</span></span>
            <button class="pill shopp" data-go="doi-qua" title="Đổi điểm lấy quà" aria-label="Đổi điểm lấy quà"><span aria-hidden="true">${A.emo ? A.emo('🎁') : '🎁'}</span><span class="hide-s">Đổi điểm</span></button>
            ${userBox()}
            <button class="icon-btn" data-x="open-settings" aria-label="Cài đặt"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg></button>
          </div>
        </div>
        <nav aria-label="Mục con"><div class="tabrow"></div></nav>
      </div></div>
      ${REMOTE && CFG.loggedIn && CFG.termsOk === false ? `<div class="inner"><div class="banner termsbar" data-x="termsbar"><span aria-hidden="true">📜</span><span>Chúng tôi đã cập nhật <a href="#dieu-khoan">Điều khoản sử dụng</a> và <a href="#bao-mat">Chính sách bảo vệ dữ liệu cá nhân</a>. Vui lòng đọc và xác nhận đồng ý để tiếp tục dùng tài khoản (nếu không đồng ý, bạn có thể xóa tài khoản trong Cài đặt).</span><button class="btn sm primary" data-x="terms-ok">Tôi đồng ý</button></div></div>` : ''}
      <div class="main inner"></div>
      <footer class="foot inner">
        <p><b>Chương trình học tiếng Anh miễn phí.</b> Nội dung được tạo với sự hỗ trợ của AI nên có thể có sai sót: báo lỗi qua <a href="mailto:${A.CONTACT_MAIL}?subject=${encodeURIComponent('Báo lỗi nội dung - Học Tiếng Anh Easy')}">${A.CONTACT_MAIL}</a> để Ban quản trị chỉnh sửa.</p>
        <nav aria-label="Thông tin"><a href="#huong-dan">Hướng dẫn</a><a href="#dieu-khoan">Điều khoản sử dụng</a><a href="#bao-mat">Bảo vệ dữ liệu cá nhân</a></nav>
        ${CFG.ver ? `<p class="ver" title="Mã phiên bản: ghi kèm khi báo lỗi">Phiên bản ${CFG.ver.c} · cập nhật ${CFG.ver.d}</p>` : ''}
      </footer>
      <dialog data-x="settings">
        <h2 style="font-size:1.2rem;margin-bottom:14px">Cài đặt</h2>
        <div class="field"><label for="ta1-voice">Giọng đọc AI</label><select id="ta1-voice"></select><span class="note" data-x="voice-note"></span></div>
        <div class="field"><label>Tốc độ đọc</label><div class="seg" data-x="rate"><button data-r="0.7">Chậm</button><button data-r="0.85">Vừa</button><button data-r="1">Bình thường</button></div></div>
        <div class="field"><label>Mục tiêu mỗi ngày</label><div class="seg" data-x="goal"><button data-g="30">30 XP</button><button data-g="50">50 XP</button><button data-g="100">100 XP</button></div></div>
        <div class="field"><label>Âm thanh hiệu ứng (đúng, sai, chúc mừng)</label><div class="seg" data-x="sfx"><button data-s="1">Bật</button><button data-s="0">Tắt</button></div></div>
        <div class="row" style="justify-content:space-between"><button class="btn ghost" data-x="test-voice">Nghe thử</button><button class="btn primary" data-x="close-settings">Xong</button></div>
        <p class="note setlinks"><a href="#huong-dan" data-x="set-doc">📖 Hướng dẫn</a> · <a href="#dieu-khoan" data-x="set-doc">Điều khoản sử dụng</a> · <a href="#bao-mat" data-x="set-doc">Bảo vệ dữ liệu cá nhân</a> · Báo lỗi: <a href="mailto:${A.CONTACT_MAIL}">${A.CONTACT_MAIL}</a></p>
        ${CFG.loggedIn ? `<div style="margin-top:18px;border-top:1px solid var(--line);padding-top:12px">
          <h3 style="font-size:1rem;margin-bottom:6px">Tài khoản</h3>
          <p class="note" data-x="acc-email" style="margin-bottom:10px"></p>
          <div class="field"><label for="ta1-acc-name">Tên hiển thị (hiện trên bảng xếp hạng)</label><div class="row" style="flex-wrap:nowrap"><input id="ta1-acc-name" maxlength="40" autocomplete="nickname"><button class="btn" data-x="acc-name-save">Lưu</button></div></div>
          <div class="field"><label for="ta1-acc-cur">Đổi mật khẩu</label>
            <input id="ta1-acc-cur" type="password" placeholder="Mật khẩu hiện tại" autocomplete="current-password">
            <input id="ta1-acc-new" type="password" placeholder="Mật khẩu mới, tối thiểu 8 ký tự" autocomplete="new-password">
            <div><button class="btn" data-x="acc-pw-save">Đổi mật khẩu</button></div></div>
          <span class="note" data-x="acc-msg" role="status"></span>
          <div class="row" style="margin-top:10px"><button class="btn" data-auth="logout">Đăng xuất</button><button class="btn ghost" data-x="acc-del" style="color:var(--bad)">Xóa tài khoản</button></div>
          <div data-x="acc-del-f" hidden class="field" style="margin-top:8px"><label for="ta1-acc-del">Xóa vĩnh viễn tài khoản, tiến độ, điểm và thứ hạng trên máy chủ (không khôi phục được). Nhập mật khẩu để xác nhận:</label>
            <div class="row" style="flex-wrap:nowrap"><input id="ta1-acc-del" type="password" autocomplete="current-password" placeholder="Mật khẩu"><button class="btn" data-x="acc-del-yes" style="color:var(--bad)">Xóa</button></div></div>
        </div>` : ''}
        <div style="margin-top:18px;border-top:1px solid var(--line);padding-top:12px">
          <button class="btn ghost" data-x="reset" style="color:var(--bad)">Xóa toàn bộ tiến độ</button>
          <div data-x="reset-confirm" hidden class="row" style="margin-top:8px"><span class="note">Chắc chắn xóa? Không khôi phục được.</span><button class="btn" data-x="reset-yes" style="color:var(--bad)">Xóa</button><button class="btn" data-x="reset-no">Thôi</button></div>
        </div>
      </dialog>
      <dialog data-x="auth">
        <form data-x="auth-form" novalidate>
          <h2 style="font-size:1.2rem;margin-bottom:14px" data-x="auth-title">Đăng nhập</h2>
          <div class="field" data-x="auth-name-f"><label for="ta1-a-name">Tên hiển thị</label><input id="ta1-a-name" maxlength="40" autocomplete="nickname"><span class="note">Tên này hiện trên bảng xếp hạng.</span></div>
          <p class="note" data-x="auth-fg-note" style="margin-bottom:12px">Nhập email bạn đã dùng để đăng ký. Chúng tôi sẽ gửi link để đặt mật khẩu mới.</p>
          <div class="field" data-x="auth-email-f"><label for="ta1-a-email">Email</label><input id="ta1-a-email" type="email" maxlength="254" autocomplete="email"></div>
          <div class="field" data-x="auth-pw-f"><label for="ta1-a-pw" data-x="auth-pw-label">Mật khẩu</label><input id="ta1-a-pw" type="password" maxlength="200"><span class="note" data-x="auth-pw-note">Tối thiểu 8 ký tự.</span>
            <button type="button" class="linkbtn" data-x="auth-forgot">Quên mật khẩu?</button></div>
          <div class="field" data-x="auth-pw2-f"><label for="ta1-a-pw2">Nhập lại mật khẩu mới</label><input id="ta1-a-pw2" type="password" maxlength="200" autocomplete="new-password"></div>
          <div class="banner good" data-x="auth-ok" role="status" hidden style="margin-bottom:12px"></div>
          <div class="field agree" data-x="auth-agree-f"><label><input type="checkbox" id="ta1-a-agree"> <span>Tôi đã đọc và đồng ý <a href="#dieu-khoan" data-x="auth-doc">Điều khoản sử dụng</a> và <a href="#bao-mat" data-x="auth-doc">Chính sách bảo vệ dữ liệu cá nhân</a>. Nếu dưới 16 tuổi, tôi đã được cha mẹ hoặc người giám hộ đồng ý.</span></label></div>
          <div class="warn" data-x="auth-err" role="alert" hidden style="margin-bottom:12px"></div>
          <div class="row" style="justify-content:space-between"><button type="button" class="btn ghost" data-x="auth-switch"></button>
            <div class="row"><button type="button" class="btn" data-x="auth-cancel">Thôi</button><button type="submit" class="btn primary" data-x="auth-submit">Đăng nhập</button></div></div>
        </form>
      </dialog>
      <div class="toast" role="status" aria-live="polite"></div>`;
    main = A.$('.main');
    const un = A.$('[data-x="uname"]'); if (un) { un.textContent = CFG.userName || 'Bạn'; un.parentElement.title = 'Tài khoản: ' + un.textContent; }

    root.addEventListener('click', (e) => {
      const au = e.target.closest('[data-auth]');
      if (au) { if (au.dataset.auth === 'logout') A.logout(); else A.openAuth(au.dataset.auth); return; }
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
      A.$$('[data-x="goal"] button').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.g === A.S.goal)));
      A.$$('[data-x="sfx"] button').forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.s === '1') === (A.S.sfx !== false)))); };
    A.$$('[data-x="sfx"] button').forEach((b) => (b.onclick = () => { A.S.sfx = b.dataset.s === '1'; syncSeg(); saveLocal(); if (A.S.sfx && A.sfx) A.sfx('ok'); }));
    const openSettings = () => { fillVoices(); syncSeg(); A.$('[data-x="reset-confirm"]').hidden = true;
      if (CFG.loggedIn) { A.$('#ta1-acc-name').value = CFG.userName || ''; A.$('[data-x="acc-msg"]').textContent = ''; }
      dlg.showModal(); };
    document.querySelectorAll('[data-x="open-settings"]').forEach((b) => (b.onclick = openSettings));
    A.$$('[data-x="set-doc"]').forEach((a) => (a.onclick = () => dlg.close()));
    bindAuth();
    A.openLevel = () => A.go('khoa-hoc'); // danh mục khóa học: views-course.js
    A.$('#ta1-voice').onchange = (e) => { A.S.voice = e.target.value; saveLocal(); };
    A.$$('[data-x="rate"] button').forEach((b) => (b.onclick = () => { A.S.rate = +b.dataset.r; syncSeg(); saveLocal(); }));
    A.$$('[data-x="goal"] button').forEach((b) => (b.onclick = () => { A.S.goal = +b.dataset.g; syncSeg(); A.save(); }));
    A.$('[data-x="test-voice"]').onclick = () => A.speak("Hello! Nice to meet you. Let's learn English together.");
    A.$('[data-x="close-settings"]').onclick = () => { dlg.close(); A.route(); };
    A.$('[data-x="reset"]').onclick = () => { A.$('[data-x="reset-confirm"]').hidden = false; };
    A.$('[data-x="reset-no"]').onclick = () => { A.$('[data-x="reset-confirm"]').hidden = true; };
    A.$('[data-x="reset-yes"]').onclick = () => { const keep = { rate: A.S.rate, voice: A.S.voice, goal: A.S.goal }; A.setS(Object.assign(DEF(), keep)); A.save(); dlg.close(); A.route(); A.toast('Đã xóa tiến độ'); };

    if (synth) { try { loadVoices(); } catch (e) {} synth.onvoiceschanged = loadVoices; }
    // Link trong email: #dat-lai-mat-khau=<mã>. Xóa mã khỏi thanh địa chỉ ngay (không lưu vào lịch sử), mở hộp đặt mật khẩu mới.
    const rm = location.hash.match(/^#dat-lai-mat-khau=([\w-]{20,100})$/);
    if (rm) { resetToken = rm[1]; history.replaceState(null, '', location.pathname + location.search + '#hom-nay'); }
    A.route();
    if (rm && REMOTE) A.openAuth('reset');
    loadRemote();
    countVisit();
  }
  // Đếm lượt truy cập ẩn danh (không cookie, không lưu IP): chỉ báo "lần đầu trong ngày" và "máy mới" (xem Chính sách bảo vệ dữ liệu)
  function countVisit() {
    if (!REMOTE) return;
    let last = null; try { last = localStorage.getItem('ta1-visit'); } catch (e) {}
    const today = new Date(Date.now() + 7 * 3600 * 1000).toISOString().slice(0, 10);
    try { localStorage.setItem('ta1-visit', today); } catch (e) {}
    A.api('visit', { method: 'POST', body: { first: last !== today, fresh: !last } }).catch(() => {});
  }
  A.mount = mount; // gọi ở cuối file views-social.js, sau khi mọi màn hình đã đăng ký
})();
