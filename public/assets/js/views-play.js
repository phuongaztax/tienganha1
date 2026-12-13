/* Màn hình: Nghe hiểu, Trò chơi, Chính tả, Phát âm */
(function (A) {
  'use strict';
  const { esc, shuffle, pick, playBtn } = A;
  // bài là một phần chủ đề (A.PARTS): luyện mọi từ từ đầu chủ đề tới hết phần này
  const poolOf = (tid) => (tid && tid !== 'all' && A.TMAP[tid]) ? (A.TMAP[tid].sofar || A.TMAP[tid].words) : A.ALLW;
  const passN = (n) => Math.ceil(n * 0.7); // đạt: đúng từ 70% (7/10)
  // Ô chọn chủ đề (thay cho hàng chục nút chip)
  const topicSel = (cur) => `<label class="tsel"><span class="eyebrow">Chủ đề</span><select data-tsel><option value="all"${cur === 'all' ? ' selected' : ''}>🌈 Tất cả chủ đề</option>${A.TMAP[cur] && A.TMAP[cur].base ? `<option value="${cur}" selected>${A.TMAP[cur].icon} ${esc(A.TMAP[cur].name)}</option>` : ''}${A.TOPICS.map((t) => `<option value="${t.id}"${cur === t.id ? ' selected' : ''}>${t.icon} ${esc(t.name)} (${A.topicLearned(t.id)}/${t.words.length})</option>`).join('')}</select></label>`;
  const onTopic = (main, set) => { main.querySelector('[data-tsel]').onchange = (e) => set(e.target.value); };
  const uniqBy = (arr, f) => { const s = new Set(); return arr.filter((x) => { const k = f(x); if (s.has(k)) return false; s.add(k); return true; }); };
  const gameDone = (tid) => { if (tid === 'all') A.bump(A.LK('gameAll')); else A.flag('game:' + tid); };

  /* ---------- Nghe hiểu ---------- */
  const Q = { topic: 'all', qs: null, i: 0, right: 0, answered: false };
  function buildQuiz() {
    const pool = poolOf(Q.topic);
    return pick(uniqBy(pool, (w) => w.en), 10).map((w, i) => {
      const others = pick(uniqBy((pool.length >= 6 ? pool : A.ALLW).filter((x) => x.en !== w.en && x.vi !== w.vi), (x) => x.vi), 3);
      const type = ['meaning', 'word', 'sentence'][i % 3];
      if (type === 'meaning') return { type, say: w.en, ask: 'Nghe từ, chọn nghĩa đúng.', opts: shuffle([w, ...others].map((x) => x.vi)), ans: w.vi, w };
      if (type === 'word') return { type, say: w.en, ask: 'Chọn từ bạn vừa nghe.', opts: shuffle([w, ...others].map((x) => x.en)), ans: w.en, w };
      return { type, say: w.ex, ask: 'Chọn câu bạn vừa nghe.', opts: shuffle([w, ...others].map((x) => x.ex)), ans: w.ex, w };
    });
  }
  A.R['nghe'] = (main) => {
    if (A.pref.topic) { Q.topic = A.pref.topic; Q.qs = null; A.pref.topic = null; }
    const rr = () => A.R['nghe'](main);
    const start = () => { Q.qs = buildQuiz(); Q.i = 0; Q.right = 0; Q.answered = false; rr(); A.speak(Q.qs[0].say); };
    if (!Q.qs) {
      main.innerHTML = `<div class="view"><div class="sec-h"><div><div class="eyebrow">Bài nghe + trắc nghiệm</div><h2>Nghe AI đọc, chọn đáp án đúng</h2></div></div>
      <section class="card"><p>Mỗi lượt 10 câu: nghe từ chọn nghĩa, nghe từ chọn cách viết, và nghe cả câu. Mỗi câu đúng <b>+10 XP</b>. Nghe lại bao nhiêu lần cũng được.</p>
      <div style="margin-top:14px">${topicSel(Q.topic)}</div>
      <div class="row" style="margin-top:18px"><button class="btn primary" data-x="start">Bắt đầu nghe</button></div></section></div>`;
      onTopic(main, (v) => { Q.topic = v; rr(); });
      main.querySelector('[data-x="start"]').onclick = start; return;
    }
    if (Q.i >= Q.qs.length) {
      const pass = Q.right >= passN(Q.qs.length);
      main.innerHTML = `<div class="view"><section class="card result">${A.mascot(pass ? 'yay' : Q.right >= Q.qs.length / 2 ? 'hi' : 'think', 110)}
        <div class="eyebrow">Kết quả · ${Q.topic === 'all' ? 'Tất cả chủ đề' : esc(A.TMAP[Q.topic].name)}</div><div class="score-big">${Q.right}/${Q.qs.length}</div>
        <p class="muted">${pass ? 'Tai bạn rất tốt! Đã tính vào lộ trình.' : Q.right >= Q.qs.length / 2 ? `Khá lắm. Đúng từ ${passN(Q.qs.length)} câu để hoàn thành bài trong lộ trình.` : 'Đừng lo, học lại từ vựng rồi thử lại nhé.'} Bạn nhận ${Q.right * 10} XP.</p>
        <div class="row" style="justify-content:center;margin-top:10px"><button class="btn primary" data-x="again">Làm lượt mới</button><button class="btn" data-x="menu">Đổi chủ đề</button><button class="btn" data-go="lo-trinh">Về lộ trình</button></div></section></div>`;
      main.querySelector('[data-x="again"]').onclick = start;
      main.querySelector('[data-x="menu"]').onclick = () => { Q.qs = null; rr(); }; return;
    }
    const q = Q.qs[Q.i];
    main.innerHTML = `<div class="view">
    <div class="sec-h"><div><div class="eyebrow">Câu ${Q.i + 1} / ${Q.qs.length}</div><h2>${q.ask}</h2></div><span class="muted">Đúng: ${Q.right}</span></div>
    <div class="prog"><i style="width:${Q.i / Q.qs.length * 100}%"></i></div>
    <section class="card" style="display:grid;gap:16px">
      <div class="q-say"><button class="big-play" data-say="${esc(q.say)}" aria-label="Nghe lại">${A.IC_PLAY}</button>
        <div><div style="font-weight:600">Bấm để nghe lại</div><button class="play slow" data-say="${esc(q.say)}" data-rate="0.6" style="margin-top:6px">Nghe chậm</button></div></div>
      <div class="opts">${q.opts.map((o, i) => `<button class="opt" data-o="${i}">${esc(o)}</button>`).join('')}</div>
      <div class="fb"></div>
      <div class="row" style="justify-content:flex-end"><button class="btn primary" data-x="next" hidden>${Q.i === Q.qs.length - 1 ? 'Xem kết quả' : 'Câu tiếp'}</button></div>
    </section></div>`;
    main.querySelectorAll('[data-o]').forEach((b) => (b.onclick = () => {
      if (Q.answered) return; Q.answered = true;
      const ok = q.opts[+b.dataset.o] === q.ans;
      main.querySelectorAll('[data-o]').forEach((x) => { x.disabled = true; if (q.opts[+x.dataset.o] === q.ans) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      const fb = main.querySelector('.fb'); fb.className = 'fb ' + (ok ? 'ok' : 'no');
      fb.innerHTML = (ok ? 'Chính xác! ' : 'Chưa đúng. ') + `<span class="muted" style="font-weight:400">${q.type === 'sentence' ? esc(q.w.ex + ' = ' + q.w.exvi) : esc(q.w.en + ' ' + q.w.ipa + ' = ' + q.w.vi)}</span>`;
      A.answer(ok); if (ok) { Q.right++; A.addXp(10); }
      const n = main.querySelector('[data-x="next"]'); n.hidden = false; n.focus();
    }));
    main.querySelector('[data-x="next"]').onclick = () => {
      Q.i++; Q.answered = false;
      if (Q.i >= Q.qs.length) { A.track('quiz'); if (Q.right === Q.qs.length) A.S.flags.perfectQuiz = 1; if (Q.right >= passN(Q.qs.length)) { A.sfx('win'); A.confetti(Q.right === Q.qs.length ? 160 : 90); } }
      if (Q.i >= Q.qs.length && Q.right >= passN(Q.qs.length)) { if (Q.topic === 'all') A.bump(A.LK('quizAll')); else A.flag('quiz:' + Q.topic); }
      rr(); if (Q.i < Q.qs.length) A.speak(Q.qs[Q.i].say);
    };
  };

  /* ---------- Trò chơi ---------- */
  const G = { topic: 'all', game: null, st: null };
  let tick = null;
  const GAMES = [
    { id: 'match', ico: '🧩', name: 'Ghép cặp tính giờ', desc: 'Ghép 6 từ tiếng Anh với nghĩa tiếng Việt càng nhanh càng tốt.', c: ['#9156E8', '#F2EAFE'], unit: ' giây' },
    { id: 'scramble', ico: '🔤', name: 'Xếp chữ', desc: 'Nghe từ và xem nghĩa, rồi xếp các chữ cái thành từ đúng.', c: ['#FF7A1A', '#FFF0E3'], unit: ' từ đúng' },
    { id: 'blank', ico: '✏️', name: 'Điền từ còn thiếu', desc: 'Chọn từ đúng để hoàn thành câu ví dụ.', c: ['#16A36F', '#E1F6EC'], unit: ' câu đúng' },
    { id: 'pic', ico: '🖼️', name: 'Nhìn hình đoán từ', desc: 'Nhìn hình, chọn đúng từ tiếng Anh rồi nghe phát âm.', c: ['#4D6BFE', '#EAEEFF'], unit: ' hình đúng' },
    { id: 'ear', ico: '👂', name: 'Tai thính', desc: 'Nghe đọc một từ, bấm thật nhanh vào hình đúng. Không cần biết chữ, bé cũng chơi được.', c: ['#E5487A', '#FDE8EF'], unit: ' điểm' }
  ];
  A.R['tro-choi'] = (main) => {
    clearInterval(tick);
    if (A.pref.topic) { G.topic = A.pref.topic; G.game = null; A.pref.topic = null; }
    if (!G.game) {
      main.innerHTML = `<div class="view"><div class="sec-h"><div><div class="eyebrow">Trò chơi từ vựng</div><h2>Vừa chơi vừa nhớ từ 🎮</h2></div>${topicSel(G.topic)}</div>
      <div class="games">${GAMES.map((g) => { const best = A.S.flags['best:' + g.id + ':' + G.topic];
        return `<button class="game" data-g="${g.id}" style="--tc:${g.c[0]};--tcs:${g.c[1]}"><span class="gico" aria-hidden="true">${A.emo ? A.emo(g.ico) : g.ico}</span><b>${g.name}</b><span class="gdesc">${g.desc}</span>
          <span class="gfoot">${best != null ? `<span class="grec">🏅 Kỷ lục: ${best}${g.unit}</span>` : '<span class="grec">Chưa có kỷ lục</span>'}<span class="gplay">Chơi ▶</span></span></button>`; }).join('')}</div></div>`;
      onTopic(main, (v) => { G.topic = v; A.R['tro-choi'](main); });
      main.querySelectorAll('[data-g]').forEach((b) => (b.onclick = () => { G.game = b.dataset.g; G.st = null; A.R['tro-choi'](main); }));
      return;
    }
    ({ match: gMatch, scramble: gScramble, blank: gBlank, pic: gPic, ear: gEar })[G.game](main);
  };
  const gHead = (title, extra = '') => `<div class="sec-h"><div><button class="back" data-x="gback">← Chọn trò khác</button><h2>${title}</h2><span class="muted">${G.topic === 'all' ? 'Tất cả chủ đề' : esc(A.TMAP[G.topic].name)}</span></div>${extra}</div>`;
  // Sân chơi: nền màu theo trò, thanh tiến độ, huy hiệu điểm
  const gc = () => (GAMES.find((g) => g.id === G.game) || GAMES[0]).c;
  const arena = (inner, done, total, extra = '') => `<section class="card arena a-${G.game}" style="--tc:${gc()[0]};--tcs:${gc()[1]}">
      ${total ? `<div class="aprog" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}"><i style="width:${Math.round(done / total * 100)}%"></i></div>` : ''}${extra}${inner}</section>`;
  const pill = (ic, html, cls = '') => `<span class="hpill ${cls}"><span aria-hidden="true">${ic}</span>${html}</span>`;
  const KEYS = 'ABCD';
  const bindBack = (main) => { main.querySelector('[data-x="gback"]').onclick = () => { clearInterval(tick); G.game = null; A.R['tro-choi'](main); }; };
  const endCard = (main, title, line, xp, best) => {
    clearInterval(tick); gameDone(G.topic); A.bump('games'); A.track('game'); if (xp) A.addXp(xp, 'trò chơi');
    A.sfx('win'); if (best && best.includes('Kỷ lục')) A.confetti();
    main.innerHTML = `<div class="view">${gHead(title)}<section class="card result arena a-${G.game}" style="--tc:${gc()[0]};--tcs:${gc()[1]}"><div class="atrophy" aria-hidden="true">${A.emo ? A.emo('🏆') : '🏆'}</div>${A.mascot('yay', 96)}<div class="score-big">${line}</div>
      ${best ? `<p class="muted">${best}</p>` : ''}<p class="muted">+${xp} XP</p>
      <div class="row" style="justify-content:center;margin-top:10px"><button class="btn primary" data-x="again">Chơi lại</button><button class="btn" data-go="lo-trinh">Về lộ trình</button></div></section></div>`;
    bindBack(main); main.querySelector('[data-x="again"]').onclick = () => { G.st = null; A.R['tro-choi'](main); };
  };
  const setBest = (key, val, lowerBetter) => { const k = 'best:' + key + ':' + G.topic, old = A.S.flags[k];
    if (old == null || (lowerBetter ? val < old : val > old)) { A.S.flags[k] = val; A.save(); return lowerBetter || val > 0; } return false; };

  function gMatch(main) {
    if (!G.st) {
      const ws = pick(uniqBy(uniqBy(poolOf(G.topic), (w) => w.en), (w) => w.vi), 6);
      G.st = { ws, left: shuffle(ws), right: shuffle(ws), sel: null, gone: new Set(), miss: 0, t0: Date.now() };
    }
    const st = G.st, secs = () => Math.floor((Date.now() - st.t0) / 1000);
    main.innerHTML = `<div class="view">${gHead('Ghép cặp tính giờ', `<div class="hud">${pill('⏱️', '<b class="timer" data-x="t">0s</b>')}${pill('❌', 'Sai <b data-x="m">' + st.miss + '</b>', 'bad')}${pill('✅', '<b data-x="g">' + st.gone.size + '/' + st.ws.length + '</b>', 'ok')}</div>`)}
      ${arena(`<p class="ahint">Bấm một từ tiếng Anh (nghe phát âm), rồi bấm nghĩa của nó.</p>
      <div class="match"><div class="col">${st.left.map((w) => `<button class="tile${st.gone.has(w.key) ? ' gone' : ''}" data-l="${esc(w.key)}">${esc(w.en)}</button>`).join('')}</div>
      <div class="col">${st.right.map((w) => `<button class="tile vi${st.gone.has(w.key) ? ' gone' : ''}" data-r="${esc(w.key)}">${esc(w.vi)}</button>`).join('')}</div></div>`, st.gone.size, st.ws.length)}</div>`;
    bindBack(main);
    const tEl = main.querySelector('[data-x="t"]'); tick = setInterval(() => { tEl.textContent = secs() + 's'; }, 500);
    main.querySelectorAll('[data-l]').forEach((b) => (b.onclick = () => {
      main.querySelectorAll('[data-l]').forEach((x) => x.classList.remove('sel')); b.classList.add('sel'); st.sel = b.dataset.l; A.speak(A.WMAP[st.sel].en);
    }));
    main.querySelectorAll('[data-r]').forEach((b) => (b.onclick = () => {
      if (!st.sel) { A.toast('Chọn từ tiếng Anh trước'); return; }
      if (b.dataset.r === st.sel) {
        A.answer(true); st.gone.add(st.sel); main.querySelector(`[data-l="${CSS.escape(st.sel)}"]`).classList.add('gone'); b.classList.add('gone'); st.sel = null;
        const pr = main.querySelector('.aprog i'); if (pr) pr.style.width = Math.round(st.gone.size / st.ws.length * 100) + '%';
        const gEl = main.querySelector('[data-x="g"]'); if (gEl) gEl.textContent = st.gone.size + '/' + st.ws.length;
        if (st.gone.size === st.ws.length) {
          const s = secs(), xp = 12 + (s < 30 ? 10 : s < 60 ? 5 : 0) - Math.min(6, st.miss);
          const rec = setBest('match', s, true);
          endCard(main, 'Ghép cặp tính giờ', s + ' giây', Math.max(4, xp), (rec ? 'Kỷ lục mới! ' : '') + st.miss + ' lần sai');
        }
      } else { A.answer(false); st.miss++; main.querySelector('[data-x="m"]').textContent = st.miss; b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 350); }
    }));
  }

  function gScramble(main) {
    if (!G.st) {
      const ws = pick(uniqBy(poolOf(G.topic).filter((w) => /^[a-z]{3,9}$/i.test(w.en)), (w) => w.en), 6);
      G.st = { ws, i: 0, right: 0, hint: 0 }; newRound();
    }
    function newRound() { const w = G.st.ws[G.st.i]; let letters;
      do { letters = shuffle(w.en.toLowerCase().split('')); } while (letters.join('') === w.en.toLowerCase() && w.en.length > 1);
      Object.assign(G.st, { letters: letters.map((c, i) => ({ c, i, used: false })), picked: [], hinted: false }); }
    const st = G.st;
    if (st.i >= st.ws.length) { const rec = setBest('scramble', st.right, false); return endCard(main, 'Xếp chữ', st.right + '/' + st.ws.length, st.right * 5, rec ? 'Kỷ lục mới!' : ''); }
    const w = st.ws[st.i], target = w.en.toLowerCase();
    main.innerHTML = `<div class="view">${gHead('Xếp chữ', `<div class="hud">${pill('📝', 'Từ ' + (st.i + 1) + '/' + st.ws.length)}${pill('⭐', 'Đúng ' + st.right, 'ok')}</div>`)}
      ${arena(`<div class="acol">
        <div class="ahalo">${A.pic(w, 'xl')}</div>
        <div class="row">${playBtn(w.en)}<span style="font-size:1.2rem;font-weight:600"><span class="mark">${esc(w.vi)}</span></span></div>
        <div class="slots">${target.split('').map((_, i) => { const p = st.picked[i]; return `<button class="slot${p != null ? ' f' : ''}" data-s="${i}">${p != null ? st.letters[p].c : ''}</button>`; }).join('')}</div>
        <div class="slots">${st.letters.map((l, i) => `<button class="letter${l.used ? ' used' : ''}" data-c="${i}">${l.c}</button>`).join('')}</div>
        <div class="fb"></div>
        <div class="row"><button class="btn" data-x="hint">💡 Gợi ý</button><button class="btn ghost" data-x="skip">Bỏ qua ⏭</button></div>
      </div>`, st.i, st.ws.length)}</div>`;
    bindBack(main);
    const rr = () => gScramble(main);
    const check = () => {
      if (st.picked.length !== target.length) return;
      const guess = st.picked.map((p) => st.letters[p].c).join('');
      const fb = main.querySelector('.fb');
      if (guess === target) { A.answer(!st.hinted); if (!st.hinted) st.right++; fb.className = 'fb ok'; fb.textContent = 'Chính xác! ' + w.en + ' = ' + w.vi; A.speak(w.ex);
        main.querySelectorAll('.letter,.slot').forEach((b) => (b.disabled = true));
        setTimeout(() => { st.i++; if (st.i < st.ws.length) newRound(); rr(); if (st.i < st.ws.length) A.speak(st.ws[st.i].en); }, 1600);
      } else { A.answer(false); fb.className = 'fb no'; fb.textContent = 'Chưa đúng, thử lại nhé.'; main.querySelectorAll('.slot').forEach((b) => b.classList.add('shake'));
        setTimeout(() => { st.picked = []; st.letters.forEach((l) => (l.used = false)); rr(); }, 700); }
    };
    main.querySelectorAll('[data-c]').forEach((b) => (b.onclick = () => { const l = st.letters[+b.dataset.c]; if (l.used) return; l.used = true; st.picked.push(+b.dataset.c); rr(); check(); }));
    main.querySelectorAll('[data-s]').forEach((b) => (b.onclick = () => { const i = +b.dataset.s; if (st.picked[i] == null) return; st.picked.splice(i).forEach((p) => (st.letters[p].used = false)); rr(); }));
    main.querySelector('[data-x="hint"]').onclick = () => {
      st.hinted = true; const n = st.picked.length; if (n >= target.length) return;
      // gỡ chữ sai rồi đặt đúng chữ kế tiếp
      let k = 0; while (k < st.picked.length && st.letters[st.picked[k]].c === target[k]) k++;
      st.picked.splice(k).forEach((p) => (st.letters[p].used = false));
      const idx = st.letters.findIndex((l) => !l.used && l.c === target[k]); if (idx >= 0) { st.letters[idx].used = true; st.picked.push(idx); }
      rr(); check();
    };
    main.querySelector('[data-x="skip"]').onclick = () => { A.toast('Đáp án: ' + w.en); st.i++; if (st.i < st.ws.length) newRound(); rr(); };
  }

  function gBlank(main) {
    if (!G.st) {
      const pool = uniqBy(poolOf(G.topic), (w) => w.en).filter((w) => new RegExp('\\b' + w.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i').test(w.ex));
      const qs = pick(pool, 8).map((w) => {
        const others = pick(uniqBy(A.ALLW.filter((x) => x.en !== w.en && (G.topic === 'all' || x.topic === w.topic || Math.random() < .3)), (x) => x.en), 3);
        return { w, opts: shuffle([w.en, ...others.map((x) => x.en)]) };
      });
      G.st = { qs, i: 0, right: 0, answered: false };
    }
    const st = G.st;
    if (st.i >= st.qs.length) { const rec = setBest('blank', st.right, false); return endCard(main, 'Điền từ còn thiếu', st.right + '/' + st.qs.length, st.right * 5, rec ? 'Kỷ lục mới!' : ''); }
    const q = st.qs[st.i], re = new RegExp('\\b' + q.w.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
    const parts = q.w.ex.split(re);
    main.innerHTML = `<div class="view">${gHead('Điền từ còn thiếu', `<div class="hud">${pill('📝', 'Câu ' + (st.i + 1) + '/' + st.qs.length)}${pill('⭐', 'Đúng ' + st.right, 'ok')}</div>`)}
      ${arena(`<div class="acol">
        <div class="aboard"><p class="asent">${esc(parts[0])}<span class="blank" data-x="blank">&nbsp;</span>${esc(parts.slice(1).join(q.w.en))}</p>
        <p class="avi">${esc(q.w.exvi)}</p></div>
        <div class="opts">${q.opts.map((o, i) => `<button class="opt aopt" data-o="${i}"><span class="ak" aria-hidden="true">${KEYS[i]}</span>${esc(o)}</button>`).join('')}</div>
        <div class="fb"></div>
        <div class="row" style="justify-content:flex-end"><button class="btn primary" data-x="next" hidden>Câu tiếp</button></div>
      </div>`, st.i, st.qs.length)}</div>`;
    bindBack(main);
    main.querySelectorAll('[data-o]').forEach((b) => (b.onclick = () => {
      if (st.answered) return; st.answered = true; const ok = q.opts[+b.dataset.o] === q.w.en;
      main.querySelectorAll('[data-o]').forEach((x) => { x.disabled = true; if (q.opts[+x.dataset.o] === q.w.en) x.classList.add('right'); });
      A.answer(ok); if (!ok) b.classList.add('wrong'); else st.right++;
      main.querySelector('[data-x="blank"]').textContent = q.w.en;
      const fb = main.querySelector('.fb'); fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.textContent = ok ? 'Đúng rồi!' : 'Đáp án: ' + q.w.en + ' (' + q.w.vi + ')';
      A.speak(q.w.ex); const n = main.querySelector('[data-x="next"]'); n.hidden = false; n.focus();
    }));
    main.querySelector('[data-x="next"]').onclick = () => { st.i++; st.answered = false; gBlank(main); };
  }

  const ABSTRACT = ['dai-tu', 'trang-tu', 'gioi-tu', 'giao-tiep-y-kien'];
  function gPic(main) {
    if (!G.st) {
      let pool = poolOf(G.topic).filter((w) => w.img && w.img[0] !== '#');
      if (G.topic === 'all') pool = pool.filter((w) => !ABSTRACT.includes(w.topic));
      pool = uniqBy(uniqBy(pool, (w) => w.img), (w) => w.en);
      const qs = pick(pool, 8).map((w) => ({ w, opts: shuffle([w.en, ...pick(pool.filter((x) => x.en !== w.en), 3).map((x) => x.en)]) }));
      G.st = { qs, i: 0, right: 0, answered: false };
    }
    const st = G.st;
    if (st.i >= st.qs.length) { const rec = setBest('pic', st.right, false); return endCard(main, 'Nhìn hình đoán từ', st.right + '/' + st.qs.length, st.right * 5, rec ? 'Kỷ lục mới!' : ''); }
    const q = st.qs[st.i];
    main.innerHTML = `<div class="view">${gHead('Nhìn hình đoán từ', `<div class="hud">${pill('🖼️', 'Hình ' + (st.i + 1) + '/' + st.qs.length)}${pill('⭐', 'Đúng ' + st.right, 'ok')}</div>`)}
      ${arena(`<div class="acol">
        <div class="ahalo big">${A.pic(q.w, 'xl')}</div>
        <div class="opts">${q.opts.map((o, i) => `<button class="opt aopt" data-o="${i}"><span class="ak" aria-hidden="true">${KEYS[i]}</span>${esc(o)}</button>`).join('')}</div>
        <div class="fb"></div>
        <div class="row" style="justify-content:flex-end"><button class="btn primary" data-x="next" hidden>${st.i === st.qs.length - 1 ? 'Xem kết quả' : 'Hình tiếp'}</button></div>
      </div>`, st.i, st.qs.length)}</div>`;
    bindBack(main);
    main.querySelectorAll('[data-o]').forEach((b) => (b.onclick = () => {
      if (st.answered) return; st.answered = true; const ok = q.opts[+b.dataset.o] === q.w.en;
      main.querySelectorAll('[data-o]').forEach((x) => { x.disabled = true; if (q.opts[+x.dataset.o] === q.w.en) x.classList.add('right'); });
      A.answer(ok); if (!ok) b.classList.add('wrong'); else st.right++;
      const fb = main.querySelector('.fb'); fb.className = 'fb ' + (ok ? 'ok' : 'no');
      fb.innerHTML = (ok ? 'Đúng rồi! ' : 'Đáp án: ') + `<b>${esc(q.w.en)}</b> <span class="ipa">${esc(q.w.ipa)}</span> <span class="muted" style="font-weight:400">= ${esc(q.w.vi)}</span>`;
      A.speak(q.w.en); const n = main.querySelector('[data-x="next"]'); n.hidden = false; n.focus();
    }));
    main.querySelector('[data-x="next"]').onclick = () => { st.i++; st.answered = false; gPic(main); };
  }

  /* Tai thính: nghe từ rồi bấm đúng hình trong 4 hình. Mỗi lượt 8 giây (đếm sau khi đọc xong);
     điểm = 10 + số giây còn lại, chuỗi đúng từ 3 trở lên thêm 5. */
  const EAR_N = 10, EAR_T = 8;
  function gEar(main) {
    if (!G.st) {
      let pool = poolOf(G.topic).filter((w) => w.img && w.img[0] !== '#');
      if (G.topic === 'all') pool = pool.filter((w) => !ABSTRACT.includes(w.topic));
      pool = uniqBy(uniqBy(pool, (w) => w.img), (w) => w.en);
      if (pool.length < 4) { A.toast('Chủ đề này chưa đủ hình để chơi, chọn chủ đề khác nhé'); G.game = null; return A.R['tro-choi'](main); }
      const qs = pick(pool, Math.min(EAR_N, pool.length)).map((w) => ({ w, opts: shuffle([w, ...pick(pool.filter((x) => x.en !== w.en), 3)]) }));
      G.st = { qs, i: 0, right: 0, score: 0, combo: 0, bestCombo: 0, answered: false };
    }
    const st = G.st;
    clearInterval(tick);
    if (st.i >= st.qs.length) {
      const rec = setBest('ear', st.score, false);
      return endCard(main, 'Tai thính', st.score + ' điểm', st.right * 4 + (st.bestCombo >= 5 ? 5 : 0),
        (rec ? 'Kỷ lục mới! ' : '') + st.right + '/' + st.qs.length + ' đúng · chuỗi dài nhất ' + st.bestCombo);
    }
    const q = st.qs[st.i];
    main.innerHTML = `<div class="view">${gHead('Tai thính', `<div class="hud">${pill('👂', 'Lượt ' + (st.i + 1) + '/' + st.qs.length)}${pill('⭐', '<b>' + st.score + '</b> điểm', 'ok')}${pill('🔥', 'Chuỗi <b>' + st.combo + '</b>')}</div>`)}
      ${arena(`<div class="acol">
        <div class="row" style="justify-content:center"><button class="btn primary ear-play" data-x="say">🔊 Nghe lại</button></div>
        <div class="ear-time" aria-hidden="true"><i data-x="bar"></i></div>
        <div class="ear-grid">${q.opts.map((w, i) => `<button class="ear-tile" data-o="${i}" aria-label="Hình ${i + 1}">${A.pic(w, 'xl')}<span class="ear-cap" hidden>${esc(w.en)}</span></button>`).join('')}</div>
        <div class="fb"></div>
        <div class="row" style="justify-content:flex-end"><button class="btn primary" data-x="next" hidden>${st.i === st.qs.length - 1 ? 'Xem kết quả' : 'Lượt tiếp'}</button></div>
      </div>`, st.i, st.qs.length)}</div>`;
    bindBack(main);
    const bar = main.querySelector('[data-x="bar"]');
    let left = EAR_T * 10; // phần mười giây
    const finish = (b) => {
      if (st.answered) return; st.answered = true; clearInterval(tick);
      const ok = !!b && q.opts[+b.dataset.o] === q.w;
      main.querySelectorAll('[data-o]').forEach((x) => { x.disabled = true; x.querySelector('.ear-cap').hidden = false; if (q.opts[+x.dataset.o] === q.w) x.classList.add('right'); });
      A.answer(ok);
      const fb = main.querySelector('.fb');
      if (ok) {
        st.right++; st.combo++; st.bestCombo = Math.max(st.bestCombo, st.combo);
        const pts = 10 + Math.ceil(left / 10) + (st.combo >= 3 ? 5 : 0); st.score += pts;
        fb.className = 'fb ok'; fb.innerHTML = `+${pts} điểm${st.combo >= 3 ? ' · chuỗi ' + st.combo + ' 🔥' : ''}: <b>${esc(q.w.en)}</b> <span class="muted" style="font-weight:400">= ${esc(q.w.vi)}</span>`;
      } else {
        st.combo = 0; if (b) b.classList.add('wrong');
        fb.className = 'fb no'; fb.innerHTML = (b ? 'Chưa đúng. ' : 'Hết giờ! ') + `Đó là <b>${esc(q.w.en)}</b> <span class="ipa">${esc(q.w.ipa)}</span> <span class="muted" style="font-weight:400">= ${esc(q.w.vi)}</span>`;
        A.speak(q.w.en);
      }
      const n = main.querySelector('[data-x="next"]'); n.hidden = false; n.focus();
    };
    const run = () => {
      clearInterval(tick); if (st.answered) return;
      tick = setInterval(() => { left--; bar.style.width = Math.max(0, left / (EAR_T * 10) * 100) + '%'; if (left <= 0) finish(null); }, 100);
    };
    const say = () => A.speak(q.w.en);
    main.querySelector('[data-x="say"]').onclick = () => say();
    main.querySelectorAll('[data-o]').forEach((b) => (b.onclick = () => finish(b)));
    main.querySelector('[data-x="next"]').onclick = () => { st.i++; st.answered = false; gEar(main); };
    // đọc xong mới tính giờ (máy không có giọng đọc thì tính giờ luôn)
    setTimeout(() => { if (G.st === st && !st.answered) Promise.race([say(), new Promise((r) => setTimeout(r, 2500))]).then(run); }, 250);
  }

  /* ---------- Chính tả ---------- */
  const D = { mode: 'cau', topic: 'all', items: null, i: 0, scores: [], checked: null };
  const tok = (s) => s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]+/g, ' ').split(/\s+/).filter(Boolean);
  function diff(target, input) {
    const T = tok(target), U = tok(input), m = T.length, n = U.length;
    const L = [...Array(m + 1)].map(() => new Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) L[i][j] = T[i] === U[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const out = []; let i = 0, j = 0;
    while (i < m && j < n) { if (T[i] === U[j]) { out.push(['ok', T[i]]); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) { out.push(['miss', T[i]]); i++; } else { out.push(['extra', U[j]]); j++; } }
    while (i < m) out.push(['miss', T[i++]]); while (j < n) out.push(['extra', U[j++]]);
    const ok = out.filter((x) => x[0] === 'ok').length, extra = out.filter((x) => x[0] === 'extra').length;
    return { out, pct: m ? Math.max(0, Math.round((ok - extra * 0.5) / m * 100)) : 0 };
  }
  function buildDict() {
    if (D.mode === 'tu') return pick(uniqBy(poolOf(D.topic), (w) => w.en), 8).map((w) => ({ en: w.en, vi: w.vi }));
    const fromWords = poolOf(D.topic).map((w) => ({ en: w.ex, vi: w.exvi }));
    const fromStories = D.topic === 'all' ? A.STORIES.flatMap((s) => s.s.map(([en, vi]) => ({ en, vi }))) : [];
    return pick(uniqBy([...fromWords, ...fromStories].filter((x) => x.en.split(' ').length <= 9), (x) => x.en), 5);
  }
  A.R['chinh-ta'] = (main) => {
    const rr = () => A.R['chinh-ta'](main);
    const start = () => { D.items = buildDict(); D.i = 0; D.scores = []; D.checked = null; rr(); A.speak(D.items[0].en); };
    if (!D.items) {
      main.innerHTML = `<div class="view"><div class="sec-h"><div><div class="eyebrow">Nghe chép chính tả</div><h2>Nghe rồi gõ lại</h2></div></div>
      <section class="card" style="display:grid;gap:14px"><p>AI đọc một từ hoặc một câu, bạn gõ lại. Máy so từng từ và chỉ ra chỗ thiếu, chỗ sai. Đúng từ 90% được <b>+8 XP</b>.</p>
        <div class="seg" style="max-width:320px"><button data-m="tu" aria-pressed="${D.mode === 'tu'}">Từng từ (8)</button><button data-m="cau" aria-pressed="${D.mode === 'cau'}">Cả câu (5)</button></div>
        ${topicSel(D.topic)}
        <div><button class="btn primary" data-x="start">Bắt đầu</button></div></section></div>`;
      main.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => { D.mode = b.dataset.m; rr(); }));
      onTopic(main, (v) => { D.topic = v; rr(); });
      main.querySelector('[data-x="start"]').onclick = start; return;
    }
    if (D.i >= D.items.length) {
      const avg = Math.round(D.scores.reduce((a, b) => a + b, 0) / D.scores.length);
      main.innerHTML = `<div class="view"><section class="card result">${A.mascot(avg >= 60 ? 'yay' : 'think', 110)}<div class="eyebrow">Độ chính xác trung bình</div><div class="score-big">${avg}%</div>
        <p class="muted">${avg >= 90 ? 'Tai và tay đều rất tốt!' : avg >= 60 ? 'Khá tốt. Để ý âm cuối của từ nhé.' : 'Hãy nghe chậm hơn và thử lại.'}</p>
        <div class="row" style="justify-content:center;margin-top:10px"><button class="btn primary" data-x="again">Lượt mới</button><button class="btn" data-x="menu">Đổi kiểu</button></div></section></div>`;
      main.querySelector('[data-x="again"]').onclick = start; main.querySelector('[data-x="menu"]').onclick = () => { D.items = null; rr(); }; return;
    }
    const it = D.items[D.i];
    main.innerHTML = `<div class="view">
      <div class="sec-h"><div><div class="eyebrow">${D.mode === 'tu' ? 'Từ' : 'Câu'} ${D.i + 1} / ${D.items.length}</div><h2>Nghe và gõ lại</h2></div><button class="back" data-x="quit">Dừng</button></div>
      <section class="card" style="display:grid;gap:14px">
        <div class="q-say"><button class="big-play" data-say="${esc(it.en)}" aria-label="Nghe lại">${A.IC_PLAY}</button>
          <div class="row"><button class="play slow" data-say="${esc(it.en)}" data-rate="0.55">Nghe rất chậm</button>${D.checked ? '' : `<span class="note">Gợi ý nghĩa: ${esc(it.vi)}</span>`}</div></div>
        <input type="text" class="dict-in" id="ta1-dict" placeholder="Gõ điều bạn nghe được…" autocomplete="off" autocapitalize="off" spellcheck="false" ${D.checked ? 'disabled' : ''} value="${D.checked ? esc(D.checked.input) : ''}">
        ${D.checked ? `<div><div class="diff" style="font-size:1.1rem">${D.checked.out.map(([t, w]) => `<span class="${t}">${esc(w)}</span>`).join(' ')}</div>
          <p style="margin-top:8px"><b>${D.checked.pct}%</b> · Câu đúng: ${esc(it.en)} <span class="muted">(${esc(it.vi)})</span></p>
          <p class="note">Xanh: đúng · Đỏ gạch chân: bạn bỏ sót · Đỏ gạch ngang: bạn gõ thừa hoặc sai</p></div>` : ''}
        <div class="row" style="justify-content:flex-end">${D.checked ? `<button class="btn primary" data-x="next">${D.i === D.items.length - 1 ? 'Xem kết quả' : 'Tiếp'}</button>` : '<button class="btn primary" data-x="check">Kiểm tra</button>'}</div>
      </section></div>`;
    main.querySelector('[data-x="quit"]').onclick = () => { D.items = null; rr(); };
    const inp = main.querySelector('#ta1-dict');
    const doCheck = () => { const v = inp.value.trim(); if (!v) { A.toast('Hãy gõ điều bạn nghe được'); return; }
      const r = diff(it.en, v); D.checked = { ...r, input: v }; D.scores.push(r.pct);
      A.answer(r.pct >= 90); A.track('dict'); if (r.pct === 100) A.S.flags.dict100 = 1;
      if (r.pct >= 90) A.addXp(8, 'chính tả'); else if (r.pct >= 60) A.addXp(4);
      if (D.scores.length === D.items.length) A.bump(A.LK('dict'));
      rr(); };
    if (!D.checked) { inp.focus(); inp.onkeydown = (e) => { if (e.key === 'Enter') doCheck(); }; main.querySelector('[data-x="check"]').onclick = doCheck; }
    else main.querySelector('[data-x="next"]').onclick = () => { D.i++; D.checked = null; rr(); if (D.i < D.items.length) A.speak(D.items[D.i].en); };
  };

  /* ---------- Phát âm ---------- */
  const P = { cur: null, ear: null };
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let srBlocked = false;
  A.R['phat-am'] = (main) => {
    const l = A.PRON.find((x) => x.id === P.cur) || A.PRON[0]; P.cur = l.id;
    const rr = () => A.R['phat-am'](main);
    let earHtml = '';
    if (P.ear) { const e = P.ear;
      if (e.i >= e.rounds.length) earHtml = `<div style="text-align:center"><div class="score-big">${e.right}/${e.rounds.length}</div><p class="muted">Bạn phân biệt đúng ${e.right} lần.</p><button class="btn primary" data-x="ear">Làm lại</button></div>`;
      else { const r = e.rounds[e.i]; earHtml = `<div class="q-say"><button class="big-play" data-say="${esc(r.say)}" aria-label="Nghe">${A.IC_PLAY}</button><div><b>Lượt ${e.i + 1}/${e.rounds.length}:</b> bạn nghe thấy từ nào?</div></div>
        <div class="opts" style="margin-top:12px">${r.pair.map((w) => `<button class="opt" data-ear="${esc(w)}">${esc(w)}</button>`).join('')}</div><div class="fb"></div>
        <div class="row" style="justify-content:flex-end"><button class="btn primary" data-x="enext" hidden>Tiếp</button></div>`; } }
    else earHtml = '<p>AI đọc ngẫu nhiên một trong hai từ của cặp, bạn chọn từ mình nghe thấy. Mỗi lần đúng <b>+5 XP</b>.</p><button class="btn primary" data-x="ear" style="margin-top:10px">Bắt đầu kiểm tra tai</button>';
    const canRec = SR && !srBlocked;
    main.innerHTML = `<div class="view">
    <div class="sec-h"><div><div class="eyebrow">Luyện phát âm</div><h2>Âm khó với người Việt</h2></div></div>
    <div class="chips">${A.PRON.map((p) => `<button class="chip" data-pr="${p.id}" aria-pressed="${p.id === l.id}">${esc(p.title)}</button>`).join('')}</div>
    <section class="card"><h3 style="font-size:1.15rem;margin-bottom:6px">${esc(l.title)} ${A.ref('P' + (A.PRON.indexOf(l) + 1), l.title)}</h3><p>${esc(l.tip)}</p></section>
    <section class="card"><div class="eyebrow" style="margin-bottom:10px">Cặp từ dễ nhầm · nghe và nhắc lại</div>
      <div class="pairs">${l.pairs.map(([a, b]) => `<div class="pair"><span class="w">${playBtn(a)}<b>${esc(a)}</b></span><span class="vs">hay</span><span class="w"><b>${esc(b)}</b>${playBtn(b)}</span></div>`).join('')}</div></section>
    <section class="card"><div class="eyebrow" style="margin-bottom:10px">Kiểm tra tai</div>${earHtml}</section>
    <section class="card"><div class="eyebrow">Đọc theo (shadowing)</div>
      <p class="note" style="margin:4px 0 6px">Nghe câu mẫu, đọc to lại ngay. ${canRec ? 'Bấm "Chấm điểm" để máy nghe bạn nói (trình duyệt sẽ xin quyền dùng micro).' : 'Đọc xong tự đánh giá rồi bấm "Tôi đã đọc".'}</p>
      ${l.sents.map((s, i) => `<div class="sent"><span class="t">${esc(s)}</span>${playBtn(s)}${playBtn(s, { slow: 1 })}${canRec ? `<button class="btn" data-rec="${i}">Chấm điểm</button>` : ''}<button class="btn ghost" data-self="${i}">Tôi đã đọc</button><div class="note" data-heard="${i}" style="flex-basis:100%"></div></div>`).join('')}
    </section></div>`;
    main.querySelectorAll('[data-pr]').forEach((b) => (b.onclick = () => { P.cur = b.dataset.pr; P.ear = null; rr(); }));
    const startEar = () => { const rounds = shuffle([...l.pairs, ...l.pairs]).slice(0, 8).map((pair) => ({ pair: Math.random() < 0.5 ? pair : [pair[1], pair[0]], say: pair[(Math.random() * 2) | 0] }));
      P.ear = { rounds, i: 0, right: 0, done: false }; rr(); A.speak(rounds[0].say); };
    const eb = main.querySelector('[data-x="ear"]'); if (eb) eb.onclick = startEar;
    main.querySelectorAll('[data-ear]').forEach((b) => (b.onclick = () => { const e = P.ear, r = e.rounds[e.i]; if (e.done) return; e.done = true; const ok = b.dataset.ear === r.say;
      main.querySelectorAll('[data-ear]').forEach((x) => { x.disabled = true; if (x.dataset.ear === r.say) x.classList.add('right'); }); if (!ok) b.classList.add('wrong');
      const f = main.querySelector('.fb'); f.className = 'fb ' + (ok ? 'ok' : 'no'); f.textContent = ok ? 'Đúng rồi!' : 'AI đã đọc: ' + r.say; A.answer(ok); if (ok) { e.right++; A.addXp(5); }
      main.querySelector('[data-x="enext"]').hidden = false; }));
    const en = main.querySelector('[data-x="enext"]'); if (en) en.onclick = () => { P.ear.i++; P.ear.done = false; rr(); if (P.ear.i < P.ear.rounds.length) A.speak(P.ear.rounds[P.ear.i].say); };
    main.querySelectorAll('[data-self]').forEach((b) => (b.onclick = () => { const s = l.sents[+b.dataset.self]; if (A.onceToday('sh:' + s)) A.addXp(3, 'đọc theo'); else A.toast('Câu này hôm nay đã tính XP'); }));
    main.querySelectorAll('[data-rec]').forEach((b) => (b.onclick = () => recognize(l.sents[+b.dataset.rec], main.querySelector(`[data-heard="${b.dataset.rec}"]`), b, rr)));
  };
  function recognize(target, out, btn, rr) {
    let rec; try { rec = new SR(); } catch (e) { srBlocked = true; rr(); return; }
    rec.lang = 'en-US'; rec.interimResults = false; rec.maxAlternatives = 3;
    btn.disabled = true; btn.textContent = 'Đang nghe…'; out.textContent = '';
    rec.onresult = (ev) => { const heard = ev.results[0][0].transcript; const tw = tok(target), hw = new Set(tok(heard)); const pct = Math.round(tw.filter((w) => hw.has(w)).length / tw.length * 100);
      out.innerHTML = `Máy nghe được: <b>${esc(heard)}</b> · khớp <b>${pct}%</b> ${pct >= 80 ? '· rất tốt!' : '· thử lại chậm và rõ hơn.'}`; if (pct >= 80 && A.onceToday('sr:' + target)) A.addXp(5, 'phát âm tốt'); };
    rec.onerror = (ev) => { if (/not-allowed|service-not-allowed|audio-capture/.test(ev.error)) { srBlocked = true; out.textContent = 'Không dùng được micro. Hãy tự đánh giá rồi bấm "Tôi đã đọc".'; } else out.textContent = 'Chưa nghe rõ, bạn thử lại nhé.'; };
    rec.onend = () => { btn.disabled = false; btn.textContent = 'Chấm điểm'; };
    try { rec.start(); } catch (e) { srBlocked = true; out.textContent = 'Trình duyệt không cho ghi âm ở đây.'; btn.disabled = false; btn.textContent = 'Chấm điểm'; }
  }
})(window.TA1APP);
