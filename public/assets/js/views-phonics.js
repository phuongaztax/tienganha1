/* Khóa Phonics Easy (#phonics, đặc tả 06), dùng chung mọi trình độ. Dữ liệu: data/phonics/phonics.js, danh sách âm thanh phonics-audio.js.
   Câu chuyện: Bé Mầm (hạt đậu xanh) cùng Kim, ông ngoại đi tàu Easy Express qua 5 ga trồng lại "hạt âm"; mỗi ga mở cổng xong
   được một chữ của mật thư "You can read this now!".
   Mỗi bài 6 bước (STEPS): thẻ âm, nghe chọn, ghép âm, tách âm, trò chơi âm, truyện + vè. Xong bài: A.S.fin['ph:<bài>'], +10 XP.
   Cổng ga: 8 câu trộn từ các bài của ga, đúng ≥ 6 thì mở (A.S.fin['phg:<ga>'], +30 XP). Kiểu hiển thị bé / người lớn lưu ở
   localStorage['ta1-ph'] (người lớn: truyện gọn một dòng, hiện mẹo khẩu hình, IPA). */
(function (A) {
  'use strict';
  const { esc, shuffle } = A;
  const ST = window.PH_STATIONS || [], LS = window.PH_LESSONS || {}, SND = window.PH_SOUND || {};
  const HAVE = new Set(window.PH_AUDIO || []);
  const emo = (e) => (A.emo ? A.emo(e) : esc(e));
  const P = (() => { try { return JSON.parse(localStorage.getItem('ta1-ph')) || {}; } catch (e) { return {}; } })();
  if (!P.mode) P.mode = A.KID ? 'kid' : 'adult';
  P.seen = P.seen || {};
  const saveP = () => { try { localStorage.setItem('ta1-ph', JSON.stringify(P)); } catch (e) { /* bỏ qua */ } };
  const V = { st: null, les: null, step: 0, q: null, intro: -1, gate: null, done: null };
  const STEPS = [['🃏', 'Thẻ âm'], ['👂', 'Nghe chọn'], ['🧩', 'Ghép âm'], ['✂️', 'Tách âm'], ['🎲', 'Trò chơi'], ['📖', 'Truyện & vè']];
  const fin = (k) => !!(A.S.fin && A.S.fin[k]);
  const lessonDone = (id) => fin('ph:' + id);
  const gateDone = (st) => fin('phg:' + st.id);
  const stOpen = (i) => i === 0 || (gateDone(ST[i - 1]) && !ST[i].soon);
  const isG1 = (les) => les.st === 'g1';

  /* ---------- âm thanh: file Kokoro nếu có, không thì giọng đọc của máy ---------- */
  let cur = null;
  const stopAll = () => { A.stopSpeak && A.stopSpeak(); if (cur) { cur.pause(); cur = null; } };
  const play = (key, fallback) => new Promise((res) => {
    stopAll();
    if (!HAVE.has(key)) return A.speak(fallback, { rate: 0.8 }).then(res);
    const a = new Audio('/assets/audio/phonics/' + key + '.mp3'); cur = a;
    a.onended = a.onerror = () => res(); a.play().catch(() => A.speak(fallback, { rate: 0.8 }).then(res));
  });
  const wkey = (w) => 'w-' + w.toLowerCase().replace(/[^a-z]/g, '');
  const sayS = (c) => play('s-' + c, (SND[c] || [, c])[1]);
  const sayW = (w) => play(wkey(w), w);
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const sayBlend = async (w) => { for (const c of w) { await sayS(c); await wait(120); } await wait(250); await sayW(w); };

  /* ---------- tạo câu hỏi cho từng bước ---------- */
  const words = (les) => les.items.flatMap((it) => it.w.map(([w, e, vi]) => ({ w, e, vi, k: it.k })));
  const letters = (les) => les.items.map((it) => it.k);
  const ALLW = Object.values(LS).flatMap(words);
  const pickN = (arr, n, not) => shuffle(arr.filter((x) => !not || !not(x))).slice(0, n);
  const LETTERS = Object.keys(SND);
  const optsLetters = (ans, pool) => shuffle([ans, ...pickN([...new Set(pool.concat(LETTERS))], 2, (c) => c === ans)]);
  const pic = (x) => ({ v: x.w, html: `<span class="ph-pic">${emo(x.e)}</span>${P.mode === 'adult' ? `<small>${esc(x.w)}</small>` : ''}` });
  const optsPics = (x, pool) => shuffle([pic(x), ...pickN(pool, 2, (y) => y.w === x.w || y.w[0] === x.w[0] && pool.length > 6).map(pic)]);
  const L = (c) => ({ v: c, html: `<span class="ph-let">${esc(c)}</span>` });

  function rounds(les, step) {
    const ws = words(les), ls = letters(les), g1 = isG1(les);
    if (step === 1) return g1
      ? shuffle(ls.concat(ls)).map((c) => ({ ask: 'Nghe âm rồi chọn chữ cái đúng', play: () => sayS(c), opts: optsLetters(c, ls).map(L), ans: c, fb: `Âm /${SND[c][0]}/ là chữ ${c}.` }))
      : pickN(ws, 6).map((x) => ({ ask: 'Nghe từ rồi chọn hình đúng', play: () => sayW(x.w), opts: optsPics(x, ws), ans: x.w, fb: `${x.w}: ${x.vi}` }));
    if (step === 2) return g1
      ? pickN(ws, 6).map((x) => ({ ask: 'Từ này bắt đầu bằng âm nào?', show: `<span class="ph-pic big">${emo(x.e)}</span>`, play: () => sayW(x.w), opts: optsLetters(x.k, ls).map(L), ans: x.k, fb: `${x.w} bắt đầu bằng ${x.k}: ${x.vi}` }))
      : pickN(ws, 6).map((x) => ({ ask: 'Bấm từng chữ để nghe âm, rồi ghép lại và chọn hình đúng', tiles: x.w, play: () => sayBlend(x.w), opts: optsPics(x, ws), ans: x.w, fb: `${x.w.split('').join(' · ')} → ${x.w}: ${x.vi}` }));
    if (step === 3) {
      if (g1) { const sim = { b: 'dpq', d: 'bpq', p: 'bdq', q: 'pbd', m: 'nw', n: 'mh', u: 'nv', w: 'mv', i: 'jl', j: 'ig' };
        return shuffle(ls.concat(ls)).map((c) => ({ ask: 'Chọn chữ thường của chữ hoa này', show: `<span class="ph-up">${c.toUpperCase()}</span>`, play: () => sayS(c), opts: optsLetters(c, (sim[c] || '').split('').concat(ls)).map(L), ans: c, fb: `${c.toUpperCase()} viết thường là ${c}.` })); }
      return pickN(ws, 6).map((x) => { const i = (Math.random() * 3) | 0, ch = x.w[i];
        const pool = i === 1 ? ['a', 'e', 'i', 'o', 'u'] : LETTERS.filter((c) => !'aeiouqx'.includes(c));
        return { ask: 'Nghe từ, chọn chữ còn thiếu', show: `<span class="ph-pic big">${emo(x.e)}</span><span class="ph-gap">${x.w.split('').map((c, k) => k === i ? '<i>_</i>' : esc(c)).join('')}</span>`,
          play: () => sayW(x.w), opts: optsLetters(ch, pool).map(L), ans: ch, fb: `${x.w}: ${x.vi}` }; });
    }
    if (step === 4) {
      if (g1) return ls.flatMap((c) => [0, 1].map(() => { const x = pickN(ws.filter((y) => y.k === c), 1)[0];
        return { ask: 'Nghe âm rồi bắt hình có âm đầu đó', play: () => sayS(c), opts: optsPics(x, ALLW.filter((y) => y.w[0] !== c)), ans: x.w, fb: `${x.w} bắt đầu bằng ${c}.` }; })).slice(0, 6);
      const fakes = les.items.flatMap((it) => (it.fake || []).map((f) => ({ f, it })));
      return shuffle(fakes).slice(0, 6).map(({ f }) => { const ends = [...new Set(les.items.map((it) => it.k[1]))], vs = ['a', 'e', 'i', 'o', 'u'];
        const alt = shuffle([...ends.filter((e) => e !== f[2]).map((e) => f.slice(0, 2) + e), ...vs.filter((v) => v !== f[1]).map((v) => f[0] + v + f[2])]).slice(0, 2);
        return { ask: 'Quái vật nói tên mình. Tên nào đúng?', show: `<span class="ph-pic big">${emo(['👾', '👹', '👻'][f.charCodeAt(0) % 3])}</span>`, play: () => sayW(f), opts: shuffle([f, ...alt]).map((v) => ({ v, html: `<span class="ph-let">${esc(v)}</span>` })), ans: f, fb: `Tên quái vật là "${f}". Từ không có nghĩa, nhưng ghép âm là đọc được!` }; });
    }
    return [];
  }
  function gateRounds(st) {
    const les = st.lessons.map((id) => LS[id]).filter(Boolean);
    return shuffle(les.flatMap((l) => [1, 2, 3, 4].flatMap((s) => rounds(l, s)))).slice(0, 8);
  }

  /* ---------- giao diện ---------- */
  const msgHtml = () => `<div class="ph-msg" aria-label="Mật thư">${ST.map((s) => gateDone(s) ? `<b>${esc(s.msg)}</b>` : '<i>___</i>').join(' ')}<span>!</span></div>`;
  const bm = (mood, t) => `<div class="ph-say">${A.mascot ? A.mascot(mood, 64) : '🌱'}<p>${t}</p></div>`;

  function homeHtml() {
    const tot = Object.keys(LS).length, done = Object.keys(LS).filter(lessonDone).length;
    return `<section class="ph-hero card"><div class="ph-train" aria-hidden="true">${emo('🚂')}${ST.map((s, i) => `<span class="ph-car${gateDone(s) ? ' on' : ''}">${gateDone(s) || stOpen(i) ? emo(s.ic) : '❔'}</span>`).join('')}</div>
        <h3>Bé Mầm và chuyến tàu đi tìm Âm Thanh</h3>
        ${P.mode === 'adult' ? `<p class="muted">Học đọc tiếng Anh theo âm (phonics): nhìn chữ đọc được từ, nghe từ viết được chữ. 5 chặng: chữ cái → âm ngắn → âm dài → phụ âm ghép → tổ hợp chữ. Mỗi chặng mở một chữ của mật thư.</p>`
          : `<p>Một chú chim nhỏ đã mang đi túi <b>hạt âm</b>, chữ trong làng không ai đọc được nữa! Cùng Bé Mầm lên tàu Easy Express trồng lại từng âm nhé, Trưởng toa!</p>`}
        <div class="eyebrow">Mật thư bí ẩn</div>${msgHtml()}
        <div class="row"><span class="muted">Đã trồng ${done}/${tot} bài</span>
          <span class="seg ph-mode"><button data-mode="kid" aria-pressed="${P.mode === 'kid'}">🧒 Bé</button><button data-mode="adult" aria-pressed="${P.mode === 'adult'}">🧑 Người lớn</button></span></div></section>
      <div class="ph-map">${ST.map((s, i) => { const open = stOpen(i), ls = s.lessons || [], d = ls.filter(lessonDone).length;
        return `<button class="ph-st${open ? '' : ' lock'}${gateDone(s) ? ' ok' : ''}" ${open ? `data-st="${s.id}"` : 'disabled'}>
          <span class="ph-st-n">Ga ${i + 1}</span><span class="ph-st-ic" aria-hidden="true">${open ? emo(s.ic) : '🔒'}</span>
          <b>${esc(s.name)}</b><small>${esc(s.sub)}</small>
          <small class="muted">${s.soon ? 'Sắp mở' : gateDone(s) ? '✅ Đã mở cổng' : open ? `${d}/${ls.length} bài` : 'Mở cổng ga trước để đi tiếp'}</small></button>`; }).join('')}</div>`;
  }

  function introHtml(st) {
    if (P.mode === 'adult') return '';
    const k = V.intro, [e, t] = st.intro[k];
    return `<section class="card ph-intro"><div class="ph-panel"><span class="ph-pic big">${emo(e)}</span><p>${esc(t)}</p></div>
      <div class="row" style="justify-content:space-between"><span class="muted">${k + 1}/${st.intro.length}</span>
      <span class="row"><button class="btn ghost" data-x="intro-skip">Bỏ qua</button><button class="btn primary" data-x="intro-next">${k + 1 < st.intro.length ? 'Tiếp →' : 'Lên tàu! 🚂'}</button></span></div></section>`;
  }

  function stationHtml(st) {
    if (V.intro >= 0 && st.intro) return introHtml(st);
    const ls = st.lessons || [];
    const allDone = ls.every(lessonDone);
    return `${P.mode === 'adult' ? `<p class="muted ph-line">🚂 ${esc(st.intro[1][1])}</p>` : bm('hi', esc(st.intro[3][1]))}
      <div class="ph-les">${ls.map((id, i) => { const l = LS[id], open = P.mode === 'adult' || i === 0 || lessonDone(ls[i - 1]);
        return `<button class="ph-l${lessonDone(id) ? ' ok' : ''}" ${open ? `data-les="${id}"` : 'disabled'}><span class="ph-l-n">${lessonDone(id) ? '🌱' : open ? i + 1 : '🔒'}</span>
          <b>${esc(l.t)}</b><span class="ph-l-w" aria-hidden="true">${l.items.map((it) => emo(it.w[0][1])).join('')}</span></button>`; }).join('')}</div>
      <section class="card ph-gate"><h3>🚪 Cổng ${esc(st.name)}</h3>
        ${gateDone(st) ? `<p>✅ Cổng đã mở. Chữ mật thư nhận được: <b class="ph-word">${esc(st.msg)}</b></p><p>${emo(st.clue[0])} ${esc(st.clue[1])}</p><p class="ph-hook">${esc(st.hook)}</p>`
          : `<p>Cổng chỉ mở khi bạn đọc đúng ít nhất 6/8 câu đố, chỉ dùng những âm đã học ở ga này.${allDone ? '' : ' <span class="muted">Đã biết hết rồi? Thử mở cổng luôn!</span>'}</p>`}
        <button class="btn${allDone && !gateDone(st) ? ' primary' : ''}" data-x="gate">${gateDone(st) ? 'Mở lại cổng' : 'Mở cổng'}</button>
        ${st.intro ? '<button class="btn ghost" data-x="intro">📖 Xem lại truyện</button>' : ''}</section>`;
  }

  function quizHtml(title) {
    const q = V.q, r = q.list[q.i];
    return `<section class="card ph-q"><div class="row" style="justify-content:space-between"><b>${esc(title)}</b><span class="muted">Câu ${q.i + 1}/${q.list.length}</span></div>
      <p class="ph-ask">${esc(r.ask)}</p>
      <div class="ph-stage">${r.show || ''}${r.tiles ? `<div class="ph-tiles">${r.tiles.split('').map((c) => `<button class="ph-tile${'aeiou'.includes(c) ? ' v' : ''}" data-tile="${c}">${c}</button>`).join('')}</div>` : ''}
        <button class="big-play" data-x="play" aria-label="Nghe">${A.IC_PLAY}</button></div>
      <div class="ph-opts">${r.opts.map((o) => `<button class="opt" data-a="${esc(o.v)}">${o.html}</button>`).join('')}</div>
      <div class="fb"></div><div class="row" style="justify-content:flex-end"><button class="btn primary" data-x="qnext" hidden>Tiếp →</button></div></section>`;
  }

  function cardHtml(les) {
    return `${bm('hi', esc(les.say))}<div class="ph-cards">${les.items.map((it) => `<section class="card ph-card">
      <button class="ph-big" data-s="${esc(it.k)}" aria-label="Nghe âm ${esc(it.g)}">${esc(it.g)}</button>
      ${P.mode === 'adult' ? `<div class="ipa">${esc(it.ip)}</div><p class="note">${esc(it.tip)}</p>` : ''}
      <div class="ph-ws">${it.w.map(([w, e, vi]) => `<button class="ph-w" data-w="${esc(w)}"><span class="ph-pic">${emo(e)}</span><b>${isG1(les) ? `<u>${esc(w[0])}</u>${esc(w.slice(1))}` : `${esc(w.slice(0, w.length - 2))}<u>${esc(w.slice(-2))}</u>`}</b><small>${esc(vi)}</small></button>`).join('')}</div></section>`).join('')}</div>
      <div class="row" style="justify-content:flex-end"><button class="btn primary" data-x="snext">Đã nghe hết, tiếp →</button></div>`;
  }

  function storyHtml(les) {
    return `<section class="card"><h3>📖 Truyện nhỏ</h3><button class="btn" data-x="readall">▶ Nghe cả truyện</button>
      <div class="ph-story">${les.story.map(([en, vi]) => `<p>${A.playBtn(en)}<span><b>${esc(en)}</b><br><span class="muted">${esc(vi)}</span></span></p>`).join('')}</div></section>
      <section class="card"><h3>🎵 Vè âm</h3><p class="muted">Bấm nghe rồi đọc theo, vừa đọc vừa vỗ tay theo nhịp.</p>
      <div class="ph-chant">${les.chant.map((c) => `<p>${A.playBtn(c, { slow: true, label: '🐢' })}${A.playBtn(c)}<b>${esc(c)}</b></p>`).join('')}</div></section>
      <div class="row" style="justify-content:flex-end"><button class="btn primary" data-x="lesdone">🌱 Trồng hạt âm, xong bài!</button></div>`;
  }

  function lessonHtml(les) {
    const s = V.step;
    const body = V.done ? `<section class="card ph-done">${A.mascot ? A.mascot('yay', 110) : ''}<h3>Hạt âm đã nảy mầm!</h3><p>${les.items.map((it) => `<b>${esc(it.g)}</b>`).join(' · ')} đã trở lại làng. Tàu được nối thêm một toa chữ 🚃</p>
        <div class="row" style="justify-content:center">${V.done.next ? `<button class="btn primary" data-les="${V.done.next}">Bài tiếp →</button>` : `<button class="btn primary" data-x="gate">🚪 Ra cổng ga</button>`}<button class="btn" data-x="back">Về ga</button></div></section>`
      : s === 0 ? cardHtml(les) : s === 5 ? storyHtml(les) : V.q && V.q.i >= V.q.list.length
        ? `<section class="card" style="text-align:center"><div class="score-big">${V.q.right}/${V.q.list.length}</div><p class="muted">${V.q.right >= V.q.list.length - 1 ? 'Xuất sắc!' : 'Tốt lắm, cố thêm chút nữa nhé!'}</p><button class="btn primary" data-x="snext">Bước tiếp →</button></section>`
        : quizHtml(STEPS[s][1]);
    return `<div class="ph-steps">${STEPS.map(([ic, n], i) => `<span class="${i < s || V.done ? 'ok' : i === s ? 'on' : ''}"><span aria-hidden="true">${ic}</span><small>${n}</small></span>`).join('')}</div>${body}`;
  }

  function gateHtml(st) {
    const g = V.gate;
    if (g.i < g.list.length) return quizHtml('Câu đố cổng ' + st.name);
    const ok = g.right >= 6;
    return `<section class="card ph-done">${A.mascot ? A.mascot(ok ? 'yay' : 'think', 110) : ''}<div class="score-big">${g.right}/${g.list.length}</div>
      ${ok ? `<h3>Cổng đã mở!</h3><p>Bạn nhận được một chữ của mật thư: <b class="ph-word">${esc(st.msg)}</b></p>${msgHtml()}
        <p>${emo(st.clue[0])} ${esc(st.clue[1])}</p><p class="ph-hook">${esc(st.hook)}</p>`
        : '<h3>Cổng vẫn còn khóa</h3><p>Cần đúng ít nhất 6 câu. Ôn lại các bài rồi thử lần nữa nhé!</p>'}
      <div class="row" style="justify-content:center">${ok ? '' : '<button class="btn primary" data-x="gate">Thử lại</button>'}<button class="btn${ok ? ' primary' : ''}" data-x="back">Về ga</button></div></section>`;
  }

  A.R['phonics'] = (main) => {
    const rr = () => { A.R['phonics'](main); };
    const st = V.st && ST.find((s) => s.id === V.st), les = V.les && LS[V.les];
    const title = les ? les.t : st ? `Ga ${ST.indexOf(st) + 1}: ${st.name}` : 'Phonics Easy';
    const body = V.gate && st ? gateHtml(st) : les ? lessonHtml(les) : st ? stationHtml(st) : homeHtml();
    main.innerHTML = `<div class="view ph">
      <div class="sec-h"><div><div class="eyebrow">${st ? `Phonics Easy · ${esc(st.chrName)}` : 'Khóa học đọc theo âm'}</div><h2>${esc(title)}</h2></div>
        ${st ? `<button class="btn ghost" data-x="${les || V.gate ? 'back' : 'home'}">← ${les || V.gate ? 'Về ga' : 'Bản đồ'}</button>` : ''}</div>${body}</div>`;
    const on = (s, f) => main.querySelectorAll(s).forEach((b) => (b.onclick = (e) => f(b, e)));
    const top = () => window.scrollTo(0, 0);
    on('[data-mode]', (b) => { P.mode = b.dataset.mode; saveP(); rr(); });
    on('[data-st]', (b) => { V.st = b.dataset.st; const s = ST.find((x) => x.id === V.st); V.intro = s.intro && !P.seen[V.st] && P.mode === 'kid' ? 0 : -1; rr(); top(); });
    on('[data-x="home"]', () => { stopAll(); V.st = null; rr(); top(); });
    on('[data-x="back"]', () => { stopAll(); V.les = null; V.gate = null; V.q = null; V.done = null; rr(); top(); });
    on('[data-x="intro"]', () => { V.intro = 0; rr(); top(); });
    on('[data-x="intro-next"]', () => { V.intro++; if (V.intro >= st.intro.length) { V.intro = -1; P.seen[st.id] = 1; saveP(); } rr(); top(); });
    on('[data-x="intro-skip"]', () => { V.intro = -1; P.seen[st.id] = 1; saveP(); rr(); top(); });
    on('[data-les]', (b) => { stopAll(); V.les = b.dataset.les; V.st = LS[V.les].st; V.step = 0; V.q = null; V.done = null; V.gate = null; rr(); top(); });
    on('[data-x="gate"]', () => { stopAll(); V.les = null; V.done = null; V.gate = { list: gateRounds(st), i: 0, right: 0, ans: false }; V.q = V.gate; rr(); top(); const q = V.q; setTimeout(() => V.q === q && q.i === 0 && q.list[0] && q.list[0].play(), 300); });
    on('[data-s]', (b) => sayS(b.dataset.s));
    on('[data-w]', (b) => { const it = les && les.items.find((x) => x.w.some((w) => w[0] === b.dataset.w)); if (it && isG1(les)) sayS(it.k).then(() => wait(150)).then(() => sayW(b.dataset.w)); else sayW(b.dataset.w); });
    on('[data-tile]', (b) => sayS(b.dataset.tile));
    on('[data-x="snext"]', () => { stopAll(); V.step++; V.q = V.step < 5 ? { list: rounds(les, V.step), i: 0, right: 0 } : null; rr(); top(); const q = V.q; if (q && q.list[0]) setTimeout(() => V.q === q && q.i === 0 && q.list[0].play(), 300); });
    on('[data-x="play"]', () => { const q = V.q, r = q && q.list[q.i]; if (r) r.play(); });
    on('[data-a]', (b) => { const q = V.q, r = q.list[q.i]; if (q.ans) return; q.ans = true; const ok = b.dataset.a === r.ans;
      main.querySelectorAll('[data-a]').forEach((x) => { x.disabled = true; if (x.dataset.a === r.ans) x.classList.add('right'); }); if (!ok) b.classList.add('wrong');
      const f = main.querySelector('.fb'); f.className = 'fb ' + (ok ? 'ok' : 'no'); f.textContent = (ok ? 'Đúng rồi! ' : 'Chưa đúng. ') + r.fb;
      A.answer(ok); if (ok) { q.right++; A.addXp(1); }
      main.querySelector('[data-x="qnext"]').hidden = false; });
    on('[data-x="qnext"]', () => { const q = V.q; q.i++; q.ans = false;
      if (V.gate && q.i >= q.list.length && q.right >= 6 && A.finish('phg:' + st.id)) { A.addXp(30, 'Mở cổng ' + st.name + '!'); A.track('phonics'); }
      rr(); const r = q.list[q.i]; if (r) setTimeout(() => V.q === q && q.list[q.i] === r && r.play(), 250); });
    on('[data-x="readall"]', async (b) => { b.disabled = true; for (const [en] of les.story) { await A.speak(en, { rate: 0.85 }); await wait(300); } b.disabled = false; });
    on('[data-x="lesdone"]', () => { const ls = st.lessons, i = ls.indexOf(V.les);
      if (A.finish('ph:' + V.les)) { A.addXp(10, 'Trồng xong hạt âm!'); A.track('phonics'); }
      V.done = { next: ls[i + 1] || null }; rr(); top(); });
  };
})(window.TA1APP);
