/* Khóa Phonics Easy (#phonics, đặc tả 06), dùng chung mọi trình độ.
   Dữ liệu: data/phonics/phonics-lands.js (26 vùng đất), phonics.js (ga, bài), phonics-img.js (tranh Codex, bản đồ), phonics-audio.js (âm Kokoro).
   Mọi bài đều mở, không cần học theo thứ tự; trong bài các bước là thẻ bấm tự do.
   - Ga 1 Alphabet World (bài pl-<chữ>): chọn trên bản đồ (img/phonics/ban-do.webp, vị trí từng chữ ở MAP, % theo ảnh 1536×1024)
     → Truyện 10 trang dạng slide (máy đọc, tự lật) → Bảng đọc chữ + 4 hình → trò chơi (nghe chọn hình, âm đầu, bắt hình theo âm).
   - Ga 2 (ph-<nguyên âm>): thẻ âm, nghe chọn, ghép âm, tách âm, quái vật đọc tên, truyện + vè.
   Chơi xong mọi trò của bài: A.S.fin['ph:<bài>'] (+10 XP). Thử thách mật thư mỗi ga: 8 câu, đúng ≥ 6 ghi phg:<ga> (+30 XP).
   Một phiên bản chung cho mọi người học (bé nhỏ nên có người lớn ngồi cạnh): trò chơi 3 lựa chọn, chọn sai được chọn lại,
   đúng thì tự sang câu; thử thách mật thư chọn sai thì hiện đáp án. localStorage['ta1-ph'] = {seen, played:{bài:[trò]}}. */
(function (A) {
  'use strict';
  const { esc, shuffle } = A;
  const ST = window.PH_STATIONS || [], LS = window.PH_LESSONS || {}, SND = window.PH_SOUND || {}, IMG = window.PH_IMG || {};
  const HAVE = new Set(window.PH_AUDIO || []);
  // Vị trí vùng đất trên bản đồ (tâm, % ngang, % dọc)
  const MAP = { a: [8.5, 18.6], b: [25.1, 17.6], c: [40.4, 17.6], d: [56.6, 18.1], e: [72.3, 18.1], f: [86.6, 19], g: [12, 32.7], h: [26.7, 32.7],
    i: [41.7, 32.2], j: [58.9, 33.2], k: [74.2, 33.7], l: [88.2, 33.7], m: [8.8, 47.9], n: [26.7, 47.9], o: [41.7, 47.9], p: [57.3, 47.9],
    q: [72.6, 47.9], r: [86.9, 47.9], s: [11.7, 61.5], t: [25.7, 62.5], u: [48.2, 62.5], v: [64.1, 63.5], w: [82.7, 63.5], x: [38.1, 80.1],
    y: [54.4, 80.1], z: [72.3, 80.1] };
  const emo = (e) => (A.emo ? A.emo(e) : esc(e));
  const P = (() => { try { return JSON.parse(localStorage.getItem('ta1-ph')) || {}; } catch (e) { return {}; } })();
  P.seen = P.seen || {}; P.played = P.played || {};
  const saveP = () => { try { localStorage.setItem('ta1-ph', JSON.stringify(P)); } catch (e) { /* bỏ qua */ } };
  const V = { les: null, step: 0, q: null, slide: 0, auto: true, gate: null, intro: -1, tok: 0, grid: false };
  const fin = (k) => !!(A.S.fin && A.S.fin[k]);
  const isG1 = (les) => les.st === 'g1';
  const STEPS1 = [['story', '📖', 'Truyện'], ['board', '🔤', 'Bảng đọc'], ['listen', '👂', 'Nghe chọn'], ['first', '🔎', 'Âm đầu'], ['catch', '🎯', 'Bắt hình']];
  const STEPS2 = [['card', '🃏', 'Thẻ âm'], ['listen', '👂', 'Nghe chọn'], ['blend', '🧩', 'Ghép âm'], ['gap', '✂️', 'Tách âm'], ['monster', '👾', 'Quái vật'], ['story', '📖', 'Truyện & vè']];
  const GAMES = ['listen', 'first', 'catch', 'case', 'blend', 'gap', 'monster'];
  const steps = (les) => isG1(les) ? STEPS1 : STEPS2;
  const games = (les) => steps(les).map((s) => s[0]).filter((t) => GAMES.includes(t));

  /* ---------- âm thanh: file Kokoro nếu có, không thì giọng đọc của máy ---------- */
  let cur = null;
  const stopAll = () => { V.tok++; if (A.stopSpeak) A.stopSpeak(); if (cur) { cur.pause(); cur = null; } };
  const play = (key, fallback) => new Promise((res) => {
    if (A.stopSpeak) A.stopSpeak(); if (cur) cur.pause();
    if (!HAVE.has(key)) return A.speak(fallback, { rate: 0.8 }).then(res);
    const a = new Audio('/assets/audio/phonics/' + key + '.mp3'); cur = a;
    a.onended = a.onerror = () => res(); a.play().catch(() => A.speak(fallback, { rate: 0.8 }).then(res));
  });
  const wkey = (w) => 'w-' + w.toLowerCase().replace(/[^a-z]/g, '');
  const sayS = (c) => play('s-' + c, (SND[c] || [, c])[1]);
  const sayW = (w) => play(wkey(w), w);
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const sayBlend = async (w) => { for (const c of w) { await sayS(c); await wait(120); } await wait(250); await sayW(w); };
  const sayLW = async (c, w) => { await sayS(c); await wait(120); await sayS(c); await wait(150); await sayW(w); };
  // Lời đọc một trang truyện: chuỗi = câu (giọng máy), {s: chữ} = âm của chữ, {w: từ} = từ (file Kokoro nếu có)
  const sayParts = async (parts, t) => { for (const p of parts) { if (t !== V.tok) return;
    if (typeof p === 'string') await A.speak(p, { rate: 0.85 }); else if (p.w) await sayW(p.w); else await sayS(p.s); await wait(150); } };

  /* ---------- hình ---------- */
  const slug = (w) => w.toLowerCase().replace(/[^a-z]+/g, '-');
  const vatSrc = (c, w) => IMG[c] && (IMG[c].vat || []).includes(slug(w)) ? `/assets/img/phonics/${c}/vat-${slug(w)}.webp` : '';
  const picOf = (x) => { const s = x.c && vatSrc(x.c, x.w); return s ? `<img class="ph-img" src="${s}" alt="">` : emo(x.e); };
  const words = (les) => les.items.flatMap((it) => it.w.map(([w, e, vi]) => ({ w, e, vi, k: it.k, c: isG1(les) ? it.k : '' })));
  const ALL1 = Object.values(LS).filter(isG1).flatMap(words);
  const pickN = (arr, n, not) => shuffle(arr.filter((x) => !not || !not(x))).slice(0, n);
  const LETTERS = Object.keys(SND);
  const nOpt = () => 3;
  const optsLetters = (ans, pool) => shuffle([ans, ...pickN([...new Set(pool.concat(LETTERS))], nOpt() - 1, (c) => c === ans)]);
  const pic = (x) => ({ v: x.w, html: `<span class="ph-pic">${picOf(x)}</span><small>${esc(x.w)}</small>` });
  const optsPics = (x, pool) => shuffle([pic(x), ...pickN(pool, nOpt() - 1, (y) => y.w === x.w || y.w[0] === x.w[0] && pool.length > 6).map(pic)]);
  const L = (c) => ({ v: c, html: `<span class="ph-let">${esc(c)}</span>` });
  const big = (x) => `<span class="ph-pic big">${picOf(x)}</span>`;

  /* ---------- câu hỏi ---------- */
  function rounds(les, type) {
    const ws = words(les), N = 5;
    if (isG1(les)) {
      const c = les.k;
      if (type === 'listen') return shuffle(ws.concat(ws)).slice(0, N).map((x) => ({ ask: 'Nghe từ, chọn hình đúng', vi: 'Nghe rồi chạm vào hình đúng nhé!', play: () => sayW(x.w), opts: optsPics(x, ALL1), ans: x.w, fb: `${x.w}: ${x.vi}` }));
      if (type === 'first') return shuffle(ws.concat(shuffle(ALL1.filter((y) => y.k !== c)).slice(0, 2))).slice(0, N)
        .map((x) => ({ ask: 'Từ này bắt đầu bằng chữ nào?', vi: 'Từ này bắt đầu bằng chữ nào?', show: big(x), play: () => sayW(x.w), opts: optsLetters(x.k, [c]).map(L), ans: x.k, fb: `${x.w} bắt đầu bằng ${x.k}: ${x.vi}` }));
      if (type === 'catch') return shuffle(ws).slice(0, N).map((x) => ({ ask: `Nghe âm ${les.items[0].ip}, chạm hình có âm đầu đó`, vi: 'Nghe âm, rồi bắt hình có âm đầu giống vậy!', show: `<span class="ph-up">${c.toUpperCase()}${c}</span>`, play: () => sayS(c), opts: optsPics(x, ALL1.filter((y) => y.k !== c)), ans: x.w, fb: `${x.w} bắt đầu bằng ${c}.` }));
      if (type === 'case') { const sim = { b: 'dpq', d: 'bpq', p: 'bdq', q: 'pbd', m: 'nw', n: 'mh', u: 'nv', w: 'mv', i: 'jl', j: 'ig' };
        return [0, 1, 2].map(() => ({ ask: 'Chọn chữ thường của chữ hoa này', show: `<span class="ph-up">${c.toUpperCase()}</span>`, play: () => sayS(c), opts: optsLetters(c, (sim[c] || '').split('')).map(L), ans: c, fb: `${c.toUpperCase()} viết thường là ${c}.` })); }
      return [];
    }
    const ls = les.items.map((it) => it.k);
    if (type === 'listen') return pickN(ws, N).map((x) => ({ ask: 'Nghe từ rồi chọn hình đúng', vi: 'Nghe rồi chạm vào hình đúng nhé!', play: () => sayW(x.w), opts: optsPics(x, ws), ans: x.w, fb: `${x.w}: ${x.vi}` }));
    if (type === 'blend') return pickN(ws, N).map((x) => ({ ask: 'Bấm từng chữ để nghe âm, ghép lại rồi chọn hình đúng', vi: 'Nghe từng âm, ghép lại thành từ, rồi chọn hình!', tiles: x.w, play: () => sayBlend(x.w), opts: optsPics(x, ws), ans: x.w, fb: `${x.w.split('').join(' · ')} → ${x.w}: ${x.vi}` }));
    if (type === 'gap') return pickN(ws, N).map((x) => { const i = (Math.random() * 3) | 0, ch = x.w[i];
      const pool = i === 1 ? ['a', 'e', 'i', 'o', 'u'] : LETTERS.filter((c) => !'aeiouqx'.includes(c));
      return { ask: 'Nghe từ, chọn chữ còn thiếu', vi: 'Từ này còn thiếu chữ nào?', show: `${big(x)}<span class="ph-gap">${x.w.split('').map((c, k) => k === i ? '<i>_</i>' : esc(c)).join('')}</span>`,
        play: () => sayW(x.w), opts: optsLetters(ch, pool).map(L), ans: ch, fb: `${x.w}: ${x.vi}` }; });
    if (type === 'monster') { const fakes = les.items.flatMap((it) => it.fake || []);
      return shuffle(fakes).slice(0, N).map((f) => { const ends = [...new Set(ls.map((k) => k[1]))], vs = ['a', 'e', 'i', 'o', 'u'];
        const alt = shuffle([...ends.filter((e) => e !== f[2]).map((e) => f.slice(0, 2) + e), ...vs.filter((v) => v !== f[1]).map((v) => f[0] + v + f[2])]).slice(0, nOpt() - 1);
        return { ask: 'Quái vật nói tên mình. Tên nào đúng?', vi: 'Quái vật nói tên mình, tên nào đúng?', show: `<span class="ph-pic big">${emo(['👾', '👹', '👻'][f.charCodeAt(0) % 3])}</span>`, play: () => sayW(f), opts: shuffle([f, ...alt]).map((v) => ({ v, html: `<span class="ph-let">${esc(v)}</span>` })), ans: f, fb: `Tên quái vật là "${f}". Từ không có nghĩa, nhưng ghép âm là đọc được!` }; }); }
    return [];
  }
  function gateRounds(st) {
    const les = st.lessons.map((id) => LS[id]).filter(Boolean);
    return shuffle(shuffle(les).slice(0, 8).flatMap((l) => games(l).filter((t) => t !== 'case').flatMap((t) => rounds(l, t)))).slice(0, 8);
  }

  /* ---------- giao diện ---------- */
  const msgHtml = () => `<div class="ph-msg" aria-label="Mật thư">${ST.map((s) => fin('phg:' + s.id) ? `<b>${esc(s.msg)}</b>` : '<i>___</i>').join(' ')}<span>!</span></div>`;
  const bm = (mood, t) => `<div class="ph-say">${A.mascot ? A.mascot(mood, 64) : '🌱'}<p>${t}</p></div>`;
  const done = (id) => fin('ph:' + id);

  function landsHtml(s) {
    if (IMG._map && !V.grid) return `<div class="ph-map-img"><img src="/assets/img/phonics/ban-do.webp" alt="Bản đồ Alphabet World: 26 vùng đất từ A đến Z">
      ${s.lessons.map((id) => { const l = LS[id], p = l && MAP[l.k]; if (!p) return '';
        return `<button class="ph-pin${done(id) ? ' ok' : ''}" style="left:${p[0]}%;top:${p[1]}%" data-les="${id}" aria-label="${l.k.toUpperCase()}: ${esc(l.land)} (${esc(l.landVi)})${done(id) ? ', đã xong' : ''}">${done(id) ? '<span class="ph-tick">✅</span>' : ''}</button>`; }).join('')}</div>
      <p class="muted ph-map-tip">Bấm vào một vùng đất trên bản đồ để học chữ đó. <button class="linkish" data-x="grid">Xem dạng danh sách</button></p>`;
    return `<div class="ph-lands">${s.lessons.map((id) => { const l = LS[id]; if (!l) return '';
      const im = IMG[l.k] && IMG[l.k].n ? `<img src="/assets/img/phonics/${l.k}/01.webp" alt="" loading="lazy">` : `<span class="ph-land-ic">${emo(l.ic)}</span>`;
      return `<button class="ph-land${done(id) ? ' ok' : ''}" data-les="${id}">${im}<span class="ph-land-l">${l.k.toUpperCase()}${l.k}</span><b>${esc(l.land)}</b><small>${esc(l.landVi)}</small>${done(id) ? '<span class="ph-tick">✅</span>' : ''}</button>`; }).join('')}</div>
      ${IMG._map ? '<p class="muted ph-map-tip"><button class="linkish" data-x="grid">Xem bản đồ</button></p>' : ''}`;
  }

  function homeHtml() {
    const ids = Object.keys(LS), d = ids.filter(done).length;
    if (V.intro >= 0) { const st = ST[0], [e, t] = st.intro[V.intro];
      return `<section class="card ph-intro"><div class="ph-panel"><span class="ph-pic big">${emo(e)}</span><p>${esc(t)}</p></div>
        <div class="row" style="justify-content:space-between"><span class="muted">${V.intro + 1}/${st.intro.length}</span>
        <span class="row"><button class="btn ghost" data-x="intro-skip">Bỏ qua</button><button class="btn primary" data-x="intro-next">${V.intro + 1 < st.intro.length ? 'Tiếp →' : 'Lên tàu! 🚂'}</button></span></div></section>`; }
    return `<section class="ph-hero card"><div class="ph-hero-top"><h3>🚂 Chuyến tàu Easy Express</h3>
          <p>Ông ngoại của Kim lái tàu Easy Express. Kim đưa ông tấm bản đồ <b>Alphabet World</b> với 26 vùng đất bí ẩn, và hai ông cháu lên đường khám phá. Mỗi vùng đất là một chữ cái: xem truyện 10 trang, rồi học bảng đọc và chơi trò chơi.
            Học đọc tiếng Anh theo âm (phonics): nhìn chữ đọc được từ, nghe từ viết được chữ. Chọn vùng đất bất kỳ, không cần theo thứ tự.</p>
          <p class="ph-adult">👨‍👩‍👧 Bé nhỏ tuổi học: nên có bố mẹ hoặc người lớn ngồi bên cạnh để đọc lời tiếng Việt, bấm giúp và cùng đọc to theo.</p></div>
        <div class="row ph-hero-row"><span class="eyebrow">Mật thư</span>${msgHtml()}<span class="muted">Đã xong ${d}/${ids.length} bài</span><button class="btn ghost" data-x="intro">📖 Truyện mở đầu</button></div></section>
      ${ST.map((s, i) => `<section class="ph-sec"><div class="ph-sec-h"><h3><span aria-hidden="true">${emo(s.ic)}</span> Chặng ${i + 1}: ${esc(s.name)}</h3><span class="muted">${esc(s.sub)}</span>
          ${s.soon ? '<span class="chip">Sắp mở</span>' : `<button class="btn ghost" data-gate="${s.id}">${fin('phg:' + s.id) ? '✅' : '🔐'} Thử thách mật thư</button>`}</div>
        ${s.soon ? '' : s.id === 'g1' ? landsHtml(s)
          : `<div class="ph-les">${s.lessons.map((id, k) => { const l = LS[id];
            return `<button class="ph-l${done(id) ? ' ok' : ''}" data-les="${id}"><span class="ph-l-n">${done(id) ? '✅' : k + 1}</span><b>${esc(l.t)}</b><span class="ph-l-w" aria-hidden="true">${l.items.map((it) => emo(it.w[0][1])).join('')}</span></button>`; }).join('')}</div>`}
        ${fin('phg:' + s.id) && s.clue ? `<p class="ph-hook">${emo(s.clue[0])} ${esc(s.clue[1])} ${esc(s.hook)}</p>` : ''}</section>`).join('')}`;
  }

  function slideHtml(les) {
    const sl = les.slides[V.slide], n = les.slides.length, c = les.k, has = IMG[c] && IMG[c].n >= V.slide + 1;
    const pic = has ? `<img class="ph-slide-img" src="/assets/img/phonics/${c}/${String(V.slide + 1).padStart(2, '0')}.webp" alt="">`
      : sl.big && V.slide === n - 2 ? `<div class="ph-slide-big">${esc(sl.big)}</div>` : A.sceneRaw ? A.sceneRaw(sl.sc) : '';
    return `<section class="card ph-slide"><div class="ph-slide-pic">${pic}<span class="ph-slide-n">${V.slide + 1}/${n}</span></div>
      <p class="ph-slide-en">${esc(sl.en)}</p><p class="muted">${esc(sl.vi)}</p>
      ${sl.ws ? `<div class="ph-slide-ws">${sl.ws.map((w) => `<button class="chip" data-lw="${esc(w)}">🔊 <b><u>${esc(w[0])}</u>${esc(w.slice(1))}</b></button>`).join('')}</div>` : ''}
      <div class="row ph-slide-ctl"><button class="btn" data-x="sprev" ${V.slide ? '' : 'disabled'} aria-label="Trang trước">◀</button>
        <button class="btn" data-x="sread">🔊 Đọc lại</button>
        <label class="ph-auto"><input type="checkbox" data-x="sauto" ${V.auto ? 'checked' : ''}> Tự lật trang</label>
        ${V.slide + 1 < n ? '<button class="btn primary" data-x="snextp" aria-label="Trang sau">▶</button>' : `<button class="btn primary" data-step="1">🔤 Bảng đọc chữ ${c.toUpperCase()} →</button>`}</div>
      <div class="ph-dots">${les.slides.map((_, i) => `<span class="${i === V.slide ? 'on' : ''}"></span>`).join('')}</div></section>`;
  }

  function boardHtml(les) {
    const it = les.items[0], c = les.k;
    return `${bm('hi', `Chữ <b>${c.toUpperCase()}</b> đọc là <b>${esc(it.ip)}</b>. Bấm vào chữ để nghe âm, bấm từng hình để nghe "${c}, ${c}, ${esc(it.w[0][0])}".`)}
      <section class="card ph-board"><div class="ph-board-top"><button class="ph-big" data-s="${c}" aria-label="Nghe âm ${c}">${c.toUpperCase()}${c}</button>
        <div><div class="ipa">${esc(it.ip)}</div><p class="note">${esc(it.tip)}</p>${les.note ? `<p class="note">💡 ${esc(les.note)}</p>` : ''}
        <button class="btn" data-x="readboard">▶ Đọc cả bảng</button></div></div>
        <div class="ph-ws big">${words(les).map((x) => `<button class="ph-w" data-lw="${esc(x.w)}"><span class="ph-pic">${picOf(x)}</span><b><u>${esc(x.w[0])}</u>${esc(x.w.slice(1))}</b><small>${esc(x.vi)}</small></button>`).join('')}</div></section>
      <section class="card"><h3>🎵 Vè chữ ${c.toUpperCase()}</h3><div class="ph-chant">${les.chant.map((t) => `<p>${A.playBtn(t, { slow: true, label: '🐢' })}${A.playBtn(t)}<b>${esc(t)}</b></p>`).join('')}</div></section>
      <div class="row" style="justify-content:flex-end"><button class="btn primary" data-step="2">🎮 Chơi thôi →</button></div>`;
  }

  function cardHtml(les) {
    return `${bm('hi', esc(les.say || ''))}<div class="ph-cards">${les.items.map((it) => `<section class="card ph-card">
      <button class="ph-big" data-fam="${esc(it.k)}" aria-label="Nghe vần ${esc(it.g)}">${esc(it.g)}</button>
      <div class="ipa">${esc(it.ip)}</div><p class="note">${esc(it.tip)}</p>
      <div class="ph-ws">${it.w.map(([w, e, vi]) => `<button class="ph-w" data-w="${esc(w)}"><span class="ph-pic">${emo(e)}</span><b>${esc(w.slice(0, w.length - 2))}<u>${esc(w.slice(-2))}</u></b><small>${esc(vi)}</small></button>`).join('')}</div></section>`).join('')}</div>
      <div class="row" style="justify-content:flex-end"><button class="btn primary" data-step="1">Chơi thôi →</button></div>`;
  }

  function storyHtml(les) {
    return `<section class="card"><h3>📖 Truyện nhỏ</h3><button class="btn" data-x="readall">▶ Nghe cả truyện</button>
      <div class="ph-story">${les.story.map(([en, vi]) => `<p>${A.playBtn(en)}<span><b>${esc(en)}</b><br><span class="muted">${esc(vi)}</span></span></p>`).join('')}</div></section>
      <section class="card"><h3>🎵 Vè âm</h3><p class="muted">Bấm nghe rồi đọc theo, vừa đọc vừa vỗ tay theo nhịp.</p>
      <div class="ph-chant">${les.chant.map((c) => `<p>${A.playBtn(c, { slow: true, label: '🐢' })}${A.playBtn(c)}<b>${esc(c)}</b></p>`).join('')}</div></section>`;
  }

  function quizHtml(title) {
    const q = V.q, r = q.list[q.i];
    return `<section class="card ph-q"><div class="row" style="justify-content:space-between"><b>${esc(title)}</b><span class="ph-prog" aria-label="Câu ${q.i + 1}/${q.list.length}">${q.list.map((_, i) => `<i class="${i < q.i ? 'ok' : i === q.i ? 'on' : ''}"></i>`).join('')}</span></div>
      <p class="ph-ask">${esc(r.ask)}</p>
      <div class="ph-stage">${r.show || ''}${r.tiles ? `<div class="ph-tiles">${r.tiles.split('').map((c) => `<button class="ph-tile${'aeiou'.includes(c) ? ' v' : ''}" data-tile="${c}">${c}</button>`).join('')}</div>` : ''}
        <button class="big-play" data-x="play" aria-label="Nghe">${A.IC_PLAY}</button></div>
      <div class="ph-opts n${r.opts.length}">${r.opts.map((o) => `<button class="opt" data-a="${esc(o.v)}">${o.html}</button>`).join('')}</div>
      <div class="fb"></div><div class="row" style="justify-content:flex-end"><button class="btn primary" data-x="qnext" hidden>Tiếp →</button></div></section>`;
  }

  function resultHtml(les) {
    const q = V.q, all = q.list.length, S = steps(les), gs = games(les), type = S[V.step][0], nx = gs[gs.indexOf(type) + 1];
    const nxi = nx ? S.findIndex((s) => s[0] === nx) : -1, left = gs.filter((t) => !(P.played[V.les] || []).includes(t));
    return `<section class="card ph-done">${A.mascot ? A.mascot(q.right >= all - 1 ? 'yay' : 'hi', 100) : ''}<div class="score-big">${q.right}/${all}</div>
      <p>${q.right >= all - 1 ? 'Giỏi quá!' : 'Tốt lắm! Chơi lại để giỏi hơn nhé.'}${done(V.les) ? ' Bài này đã hoàn thành ✅' : left.length ? ` Còn ${left.length} trò nữa là xong bài.` : ''}</p>
      <div class="row" style="justify-content:center"><button class="btn" data-step="${V.step}">↻ Chơi lại</button>
        ${nxi >= 0 ? `<button class="btn primary" data-step="${nxi}">Trò tiếp →</button>` : '<button class="btn primary" data-x="home">🗺️ Chọn vùng đất khác</button>'}</div></section>`;
  }

  function lessonHtml(les) {
    const S = steps(les), type = S[V.step][0], pl = P.played[V.les] || [];
    let body;
    if (GAMES.includes(type)) body = V.q && V.q.i >= V.q.list.length ? resultHtml(les) : quizHtml(S[V.step][2]);
    else if (type === 'story') body = isG1(les) ? slideHtml(les) : storyHtml(les);
    else if (type === 'board') body = boardHtml(les);
    else body = cardHtml(les);
    return `<div class="ph-steps" role="tablist">${S.map(([t, ic, n], i) => `<button role="tab" data-step="${i}" aria-selected="${i === V.step}" class="${i === V.step ? 'on' : ''}${pl.includes(t) ? ' ok' : ''}"><span aria-hidden="true">${pl.includes(t) ? '✅' : ic}</span><small>${n}</small></button>`).join('')}</div>${body}`;
  }

  function gateHtml(st) {
    const g = V.q;
    if (g.i < g.list.length) return quizHtml('Thử thách mật thư · ' + st.name);
    const ok = g.right >= 6;
    return `<section class="card ph-done">${A.mascot ? A.mascot(ok ? 'yay' : 'think', 110) : ''}<div class="score-big">${g.right}/${g.list.length}</div>
      ${ok ? `<h3>Bạn mở được một chữ của mật thư!</h3><p class="ph-word">${esc(st.msg)}</p>${msgHtml()}${st.clue ? `<p>${emo(st.clue[0])} ${esc(st.clue[1])}</p><p class="ph-hook">${esc(st.hook)}</p>` : ''}`
        : '<h3>Chưa mở được</h3><p>Cần đúng ít nhất 6 câu. Ôn lại vài bài rồi thử lần nữa nhé!</p>'}
      <div class="row" style="justify-content:center">${ok ? '' : `<button class="btn primary" data-gate="${st.id}">Thử lại</button>`}<button class="btn${ok ? ' primary' : ''}" data-x="home">Về bản đồ</button></div></section>`;
  }

  /* ---------- điều khiển ---------- */
  const startQuiz = (list) => { V.q = { list, i: 0, right: 0, tries: 0, lock: false }; };
  function ask() { const q = V.q, r = q && q.list[q.i], t = V.tok; if (!r) return;
    setTimeout(() => { if (t === V.tok) r.play(); }, 300); }
  function readSlide(rr) {
    const les = LS[V.les], sl = les.slides[V.slide], t = V.tok;
    setTimeout(async () => { if (t !== V.tok) return;
      if (sl.say) await sayParts(sl.say, t); else await A.speak(sl.en, { rate: 0.85 });
      if (t !== V.tok || !V.auto || V.slide + 1 >= les.slides.length) return;
      await wait(900); if (t !== V.tok || !V.auto) return; V.slide++; V.tok++; rr(); readSlide(rr); }, 250);
  }
  function markPlayed(type) {
    const id = V.les, pl = P.played[id] = P.played[id] || [];
    if (!pl.includes(type)) pl.push(type); saveP();
    if (games(LS[id]).every((t) => pl.includes(t)) && A.finish('ph:' + id)) { A.addXp(10, 'Xong bài ' + LS[id].t + '!'); A.track('phonics'); }
  }

  A.R['phonics'] = (main) => {
    const rr = () => { A.R['phonics'](main); };
    const les = V.les && LS[V.les], st = V.gate && ST.find((s) => s.id === V.gate);
    const title = st ? 'Thử thách mật thư' : les ? (isG1(les) ? `${les.k.toUpperCase()}${les.k} · ${les.land}` : les.t) : 'Phonics Easy';
    const body = st ? gateHtml(st) : les ? lessonHtml(les) : homeHtml();
    main.innerHTML = `<div class="view ph">
      <div class="sec-h"><div><div class="eyebrow">${les ? (isG1(les) ? esc(les.landVi) : 'Rừng Vần Ngắn') : 'Khóa học đọc theo âm'}</div><h2>${esc(title)}</h2></div>
        ${les || st ? '<button class="btn ghost" data-x="home">🗺️ Bản đồ</button>' : ''}</div>${body}</div>`;
    const on = (s, f) => main.querySelectorAll(s).forEach((b) => (b.onclick = (e) => f(b, e)));
    const top = () => window.scrollTo(0, 0);
    const goStep = (i) => { stopAll(); V.step = i; V.q = null; const type = steps(les)[i][0];
      if (GAMES.includes(type)) startQuiz(rounds(les, type));
      if (type === 'story' && isG1(les)) V.slide = 0;
      rr(); top(); if (V.q) ask(); else if (type === 'story' && isG1(les)) readSlide(rr); };
    on('[data-x="home"]', () => { stopAll(); V.les = null; V.gate = null; V.q = null; rr(); top(); });
    on('[data-x="grid"]', () => { V.grid = !V.grid; rr(); });
    on('[data-x="intro"]', () => { V.intro = 0; rr(); top(); });
    on('[data-x="intro-next"]', () => { V.intro++; if (V.intro >= ST[0].intro.length) { V.intro = -1; P.seen.g1 = 1; saveP(); } rr(); top(); });
    on('[data-x="intro-skip"]', () => { V.intro = -1; P.seen.g1 = 1; saveP(); rr(); top(); });
    on('[data-les]', (b) => { stopAll(); V.les = b.dataset.les; V.gate = null; V.step = 0; V.q = null; V.slide = 0; V.auto = true;
      rr(); top(); if (isG1(LS[V.les])) readSlide(rr); });
    on('[data-step]', (b) => goStep(+b.dataset.step));
    on('[data-gate]', (b) => { stopAll(); V.les = null; V.gate = b.dataset.gate; startQuiz(gateRounds(ST.find((s) => s.id === V.gate))); rr(); top(); ask(); });
    // truyện dạng slide
    on('[data-x="sprev"]', () => { stopAll(); V.slide--; rr(); readSlide(rr); });
    on('[data-x="snextp"]', () => { stopAll(); V.slide++; rr(); readSlide(rr); });
    on('[data-x="sread"]', () => { stopAll(); V.auto = false; rr(); readSlide(rr); });
    const au = main.querySelector('[data-x="sauto"]'); if (au) au.onchange = () => { V.auto = au.checked; if (V.auto) { stopAll(); readSlide(rr); } };
    // bảng đọc, thẻ âm
    on('[data-s]', (b) => sayS(b.dataset.s));
    on('[data-lw]', (b) => sayLW(les.k, b.dataset.lw));
    on('[data-w]', (b) => sayW(b.dataset.w));
    on('[data-fam]', (b) => sayBlend(b.dataset.fam));
    on('[data-tile]', (b) => sayS(b.dataset.tile));
    on('[data-x="readboard"]', async (b) => { stopAll(); const t = V.tok; b.disabled = true; await sayS(les.k); for (const x of words(les)) { if (t !== V.tok) break; await wait(300); await sayLW(les.k, x.w); } b.disabled = false; });
    on('[data-x="readall"]', async (b) => { stopAll(); const t = V.tok; b.disabled = true; for (const [en] of les.story) { if (t !== V.tok) break; await A.speak(en, { rate: 0.85 }); await wait(300); } b.disabled = false; });
    // câu hỏi
    on('[data-x="play"]', () => { const q = V.q, r = q && q.list[q.i]; if (r) r.play(); });
    const next = () => { const q = V.q; q.i++; q.tries = 0; q.lock = false;
      if (q.i >= q.list.length) { stopAll();
        if (V.gate) { if (q.right >= 6 && A.finish('phg:' + V.gate)) { A.addXp(30, 'Mở một chữ của mật thư!'); A.track('phonics'); } }
        else markPlayed(steps(les)[V.step][0]); }
      rr(); if (q.i < q.list.length) ask(); };
    on('[data-a]', (b) => { const q = V.q, r = q.list[q.i]; if (q.lock) return; const ok = b.dataset.a === r.ans, first = q.tries === 0; q.tries++;
      const f = main.querySelector('.fb');
      if (first) A.answer(ok);
      if (ok) { q.lock = true; if (first) { q.right++; A.addXp(1); }
        main.querySelectorAll('[data-a]').forEach((x) => { x.disabled = true; }); b.classList.add('right');
        f.className = 'fb ok'; f.textContent = '🎉 Đúng rồi! ' + r.fb;
        const t = V.tok; setTimeout(() => { if (t === V.tok && V.q === q) next(); }, 1500);
        return; }
      b.classList.add('wrong'); b.disabled = true;
      if (!V.gate) { f.className = 'fb no'; f.textContent = 'Chưa đúng, thử lại nào!'; setTimeout(() => r.play(), 500); return; }
      q.lock = true; main.querySelectorAll('[data-a]').forEach((x) => { x.disabled = true; if (x.dataset.a === r.ans) x.classList.add('right'); });
      f.className = 'fb no'; f.textContent = 'Chưa đúng. ' + r.fb; main.querySelector('[data-x="qnext"]').hidden = false; });
    on('[data-x="qnext"]', () => next());
  };
})(window.TA1APP);
