/* Màn hình: Truyện ngắn, Giao tiếp, Gia sư AI, Xếp hạng + khởi động app */
(function (A) {
  'use strict';
  const { esc, playBtn } = A;
  const CFG = A.CFG;

  /* ---------- Tra nghĩa khi bấm vào từ ---------- */
  function lookup(raw) {
    const w = raw.toLowerCase().replace(/[^a-z']/g, '');
    const tries = [w, w.replace(/'s$/, ''), w.replace(/ies$/, 'y'), w.replace(/es$/, ''), w.replace(/s$/, ''), w.replace(/ed$/, ''), w.replace(/ed$/, 'e'), w.replace(/ing$/, ''), w.replace(/ing$/, 'e')];
    for (const t of tries) if (A.BY_EN[t]) return A.BY_EN[t][0];
    const irregular = { is: 'be', am: 'be', are: 'be', was: 'be', has: 'have', does: 'do', goes: 'go', children: 'children', men: 'man', women: 'woman', feet: 'feet', teeth: 'teeth' };
    if (irregular[w] && A.BY_EN[irregular[w]]) return A.BY_EN[irregular[w]][0];
    return null;
  }
  let glossEl = null;
  function showGloss(target, word) {
    hideGloss();
    const w = lookup(word);
    glossEl = document.createElement('div'); glossEl.className = 'gloss';
    glossEl.innerHTML = w ? `${A.pic(w, 'md')} <b>${esc(w.en)}</b> <span style="opacity:.75">${esc(w.ipa)}</span><br>${esc(w.vi)}` : `<b>${esc(word)}</b><br>Từ này chưa có trong bộ từ vựng.`;
    document.getElementById('ta1-app').appendChild(glossEl);
    const r = target.getBoundingClientRect();
    glossEl.style.left = Math.max(8, Math.min(window.innerWidth - 270, r.left)) + 'px';
    glossEl.style.top = (r.bottom + 6) + 'px';
    A.speak(w ? w.en : word);
    setTimeout(() => document.addEventListener('click', hideGloss, { once: true }), 0);
  }
  function hideGloss() { if (glossEl) { glossEl.remove(); glossEl = null; } }
  // Tách từ trên chữ gốc rồi mới escape, để không bọc nhầm "quot" trong &quot;
  const wrapWords = (s) => s.split(/([A-Za-z][A-Za-z']*)/).map((p, i) => i % 2 ? `<span class="w" data-w="${esc(p)}">${esc(p)}</span>` : esc(p)).join('');

  /* ---------- Truyện ngắn ---------- */
  const ST = { cur: null, vi: false, ans: {}, checked: false, tok: 0, filter: 'all', page: 0, mode: 'book' };
  const isRead = (s) => !!A.S.fin['story:' + s.id];
  const open = (id) => { ST.cur = id; ST.ans = {}; ST.checked = false; ST.page = 0; ST.tok++; A.stopSpeak(); };
  // Tranh minh họa: hình 3D (Fluent Emoji) đứng trên nền SVG. Dữ liệu: data/story-pics.js, scene-bg.js, emoji-img.js
  const PICS = window.A1_STORY_PICS || {}, BG = window.A1_SCENE_BG || {}, EIMG = window.A1_EMOJI_IMG || {};
  // Truyện có tranh vẽ thật (ChatGPT/Gemini…, cắt bằng `npm run tranh`): id → tỉ lệ từng trang
  const SIMG = window.A1_STORY_IMG || {};
  const photo = (s, i) => SIMG[s.id] && SIMG[s.id][i] ? `/assets/img/stories/${s.id}/${i + 1}.webp` : '';
  const SEG = window.Intl && Intl.Segmenter ? new Intl.Segmenter('en', { granularity: 'grapheme' }) : null;
  const graphemes = (t) => SEG ? [...SEG.segment(t)].map((x) => x.segment) : [t];
  // Một "token" (vd 🐈‍⬛ hoặc 2️⃣5️⃣) thành hình; emoji chưa có hình thì dùng emoji của máy
  const emo = (t) => graphemes(t).map((g) => EIMG[g] ? `<img src="/assets/img/emoji/${EIMG[g]}" alt="" draggable="false">` : `<i class="et">${g}</i>`).join('');
  const quoteOf = (en) => { const m = en.match(/"([^"]+)"/); if (!m) return ''; const q = m[1].trim().replace(/[,;:]$/, ''); return q.length > 46 ? q.slice(0, 44).replace(/\s+\S*$/, '') + '…' : q; };
  function scene(s, i, mini) {
    const ph = photo(s, i);
    if (ph) return mini ? `<div class="scene mini photo" aria-hidden="true"><img src="${ph}" alt="" loading="lazy"></div>`
      : `<div class="scene photo" style="--ar:${SIMG[s.id][i]}" aria-hidden="true"><img class="ph-bg" src="${ph}" alt=""><img class="ph" src="${ph}" alt=""></div>`;
    const raw = (PICS[s.id] || [])[i]; if (!raw) return '';
    const [bg, big, sm] = raw.split('|'); const bigs = big.split(' ').filter(Boolean), sms = (sm || '').split(' ').filter(Boolean);
    const back = BG[bg] ? `<div class="sbg">${BG[bg]}</div>` : '';
    if (mini) return `<div class="scene mini sc-${bg}${back ? ' svg' : ''}" aria-hidden="true">${back}<span>${emo(bigs[0] || '')}</span></div>`;
    const q = quoteOf(s.s[i][0]);
    return `<div class="scene sc-${bg}${back ? ' svg' : ''}" aria-hidden="true">${back}<div class="sbig">${bigs.map((e, k) => `<span style="animation-delay:${k * 140}ms">${emo(e)}</span>`).join('')}</div>${sms.map((e, k) => `<span class="sp p${k}" style="animation-delay:${350 + k * 160}ms">${emo(e)}</span>`).join('')}${q ? `<div class="bubble">${esc(q)}</div>` : ''}</div>`;
  }
  // Dùng chung cho màn khác (đề thi thử, đổi quà): emoji → hình 3D; tranh ghép từ chuỗi "nền|hình chính|hình phụ"
  A.emo = emo;
  A.sceneRaw = (raw) => { const id = '__raw'; PICS[id] = [raw]; const h = scene({ id, s: [['']] }, 0); delete PICS[id]; return h; };
  // Bản in / PDF: dựng trang in ngoài app rồi gọi hộp thoại in của trình duyệt ("Lưu thành PDF")
  A.buildPrint = (list) => {
    document.getElementById('ta1-print')?.remove();
    const root = document.createElement('div'); root.id = 'ta1-print'; root.className = 'ta1 pr';
    root.innerHTML = list.map((s) => `<article class="pr-story">
      <header class="pr-head"><div class="pr-ic">${emo(s.ic || '📖')}</div><div><h1>${esc(s.title)}</h1><p>${esc(s.vi)}</p><small>Truyện ngắn ${A.LVN} · Tiếng Anh mỗi ngày</small></div></header>
      <div class="pr-grid">${s.s.map(([en, vi], i) => `<figure class="pr-panel">${scene(s, i)}<figcaption><b>${i + 1}.</b> ${esc(en)}<span>${esc(vi)}</span></figcaption></figure>`).join('')}</div>
      <section class="pr-q"><h2>Câu hỏi đọc hiểu</h2>${s.q.map(([q, opts], i) => `<p><b>${i + 1}. ${esc(q)}</b><br>${opts.map((o, j) => `<span>☐ ${'abc'[j]}. ${esc(o)}</span>`).join('')}</p>`).join('')}
        <p class="pr-key">Đáp án: ${s.q.map((q, i) => `${i + 1}${'abc'[q[2]]}`).join(' · ')}</p></section></article>`).join('');
    document.body.appendChild(root); document.body.classList.add('ta1-printing');
    const done = Promise.all([...root.querySelectorAll('img')].map((im) => im.decode().catch(() => {})));
    return { root, done, remove: () => { root.remove(); document.body.classList.remove('ta1-printing'); } };
  };
  async function printStories(list, name) {
    A.toast('Đang chuẩn bị bản in…');
    const p = A.buildPrint(list); await p.done;
    const old = document.title; document.title = name;
    const cleanup = () => { document.title = old; p.remove(); window.removeEventListener('afterprint', cleanup); };
    window.addEventListener('afterprint', cleanup);
    setTimeout(() => window.print(), 50);
  }
  const slug = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '');
  A.R['truyen'] = (main) => {
    hideGloss();
    if (A.pref.story) { open(A.pref.story); A.pref.story = null; }
    const rr = () => { A.R['truyen'](main); };
    if (!ST.cur) {
      const nRead = A.STORIES.filter(isRead).length, total = A.STORIES.length;
      const list = A.STORIES.filter((s) => ST.filter === 'all' || (ST.filter === 'new') !== isRead(s));
      const FL = [['all', 'Tất cả'], ['new', 'Chưa đọc'], ['read', 'Đã đọc']];
      main.innerHTML = `<div class="view"><div class="sec-h"><div><div class="eyebrow">Truyện ngắn ${A.LVN}</div><h2>Đọc, nghe và hiểu</h2></div>
        <div class="story-prog"><b>${nRead}/${total}</b> truyện đã đọc<div class="bar"><i style="width:${Math.round(nRead / total * 100)}%"></i></div></div></div>
      <p class="muted">Mỗi truyện có giọng đọc AI. Bấm vào bất kỳ từ nào để xem nghĩa. Trả lời đúng câu hỏi cuối truyện được <b>+15 XP</b>.</p>
      <div class="row" style="justify-content:space-between;margin:4px 0 14px"><div class="seg" style="max-width:360px;flex:1">${FL.map(([k, l]) => `<button data-f="${k}" aria-pressed="${ST.filter === k}">${l}</button>`).join('')}</div>
        <button class="btn" data-x="pdfall">⬇️ Tải PDF cả bộ (${total} truyện)</button></div>
      <div class="list">${list.map((s) => `<button class="lcard scard${isRead(s) ? ' read' : ''}" data-st="${s.id}" style="${A.tstyle(s.topics[0])}">
        <span class="sic${photo(s, 0) ? ' sic-ph' : ''}">${photo(s, 0) ? `<img src="${photo(s, 0)}" alt="" loading="lazy">` : emo(s.ic || '📖')}</span>
        <b>${esc(s.title)}</b><span class="muted" style="font-size:.88rem">${esc(s.vi)}</span>
        <span class="smeta">${s.s.length} câu · ${s.bonus ? 'Đọc thêm' : 'Trong lộ trình'}${isRead(s) ? ' · <span class="done">✓ Đã đọc</span>' : ''}</span></button>`).join('')
        || `<p class="muted">${ST.filter === 'new' ? '🎉 Bạn đã đọc hết các truyện!' : 'Chưa đọc truyện nào. Chọn một truyện để bắt đầu nhé.'}</p>`}</div></div>`;
      main.querySelector('[data-x="pdfall"]').onclick = () => printStories(A.STORIES, 'Truyen-ngan-' + A.LVN + '-tron-bo');
      main.querySelectorAll('[data-f]').forEach((b) => (b.onclick = () => { ST.filter = b.dataset.f; rr(); }));
      main.querySelectorAll('[data-st]').forEach((b) => (b.onclick = () => { open(b.dataset.st); rr(); scrollTo(0, 0); })); return;
    }
    const s = A.STORIES.find((x) => x.id === ST.cur);
    if (!s) { ST.cur = null; rr(); return; }
    const right = s.q.filter((q, i) => ST.ans[i] === q[2]).length;
    const next = A.STORIES.find((x) => x.id !== s.id && !isRead(x));
    main.innerHTML = `<div class="view">
      <div class="sec-h"><div><button class="back" data-x="back">← Tất cả truyện</button><h2>${s.ic || '📖'} ${esc(s.title)}</h2><span class="muted">${esc(s.vi)}</span></div>
        <div class="row"><div class="seg"><button data-m="book" aria-pressed="${ST.mode === 'book'}">🖼️ Sách tranh</button><button data-m="text" aria-pressed="${ST.mode === 'text'}">📄 Cả bài</button></div>
          <button class="chip" data-x="vi" aria-pressed="${ST.vi}">Hiện tiếng Việt</button><button class="btn" data-x="pdf">⬇️ Tải PDF</button><button class="btn primary" data-x="all">▶ Nghe cả truyện</button></div></div>
      ${ST.mode === 'book' ? '<section class="card book"></section>'
        : `<section class="card story">${s.s.map(([en, vi], i) => `<div class="sline" data-line="${i}">${scene(s, i, true)}${playBtn(en)}<p><span>${wrapWords(en)}</span>${ST.vi ? `<br><span class="vi">${esc(vi)}</span>` : ''}</p></div>`).join('')}</section>`}
      <section class="card qcard" style="display:grid;gap:14px"><div class="eyebrow">Câu hỏi đọc hiểu</div>
        ${s.q.map(([q, opts, a], i) => `<div><b>${i + 1}. ${esc(q)}</b> ${playBtn(q)}<div class="chips" style="margin-top:6px">${opts.map((o, j) => `<button class="chip" data-q="${i}" data-a="${j}" aria-pressed="${ST.ans[i] === j}" ${ST.checked ? 'disabled' : ''} style="${ST.checked && j === a ? 'border-color:var(--good);background:var(--good-soft);color:var(--good)' : ST.checked && ST.ans[i] === j ? 'border-color:var(--bad);background:var(--bad-soft);color:var(--bad)' : ''}">${esc(o)}</button>`).join('')}</div></div>`).join('')}
        <div class="row">${ST.checked ? `<b>${right}/${s.q.length} câu đúng.</b> ${right === s.q.length ? '' : '<button class="btn" data-x="retry">Làm lại</button>'}${next ? `<button class="btn primary" data-x="next">Truyện tiếp: ${next.ic || '📖'} ${esc(next.title)} →</button>` : ''}` : '<button class="btn primary" data-x="check">Nộp bài</button>'}</div>
      </section></div>`;
    main.querySelector('[data-x="back"]').onclick = () => { ST.cur = null; ST.tok++; A.stopSpeak(); rr(); };
    main.querySelector('[data-x="vi"]').onclick = () => { ST.vi = !ST.vi; rr(); };
    main.querySelector('[data-x="pdf"]').onclick = () => { ST.tok++; A.stopSpeak(); printStories([s], 'Truyen-' + A.LVN + '-' + slug(s.title)); };
    main.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => { ST.mode = b.dataset.m; ST.tok++; A.stopSpeak(); rr(); }));
    const bindWords = (root) => root.querySelectorAll('[data-w]').forEach((el) => (el.onclick = (e) => { e.stopPropagation(); showGloss(el, el.dataset.w); }));
    bindWords(main);
    // Sách tranh: mỗi trang một câu + một cảnh
    const book = main.querySelector('.book');
    const paint = (say) => {
      if (!book) return;
      const p = ST.page, [en, vi] = s.s[p], last = p === s.s.length - 1;
      book.innerHTML = `${scene(s, p)}
        <div class="bk-text">${playBtn(en)}<div><p class="bk-en">${wrapWords(en)}</p>${ST.vi ? `<p class="vi">${esc(vi)}</p>` : ''}</div></div>
        <div class="bk-nav"><button class="btn" data-x="prev" ${p ? '' : 'disabled'} aria-label="Trang trước">◀</button>
          <div class="dots">${s.s.map((x, i) => `<button data-pg="${i}" class="${i === p ? 'on' : i < p ? 'past' : ''}" aria-label="Trang ${i + 1}"></button>`).join('')}</div>
          ${last ? '<button class="btn primary" data-x="toq">Câu hỏi ↓</button>' : '<button class="btn primary" data-x="nextp" aria-label="Trang sau">▶</button>'}</div>`;
      bindWords(book);
      const go = (i) => { ST.tok++; ST.page = i; paint(true); };
      book.querySelector('[data-x="prev"]').onclick = () => go(p - 1);
      const np = book.querySelector('[data-x="nextp"]'); if (np) np.onclick = () => go(p + 1);
      const tq = book.querySelector('[data-x="toq"]'); if (tq) tq.onclick = () => main.querySelector('.qcard').scrollIntoView({ behavior: 'smooth', block: 'start' });
      book.querySelectorAll('[data-pg]').forEach((b) => (b.onclick = () => go(+b.dataset.pg)));
      if (say) A.speak(en);
    };
    paint(false);
    main.querySelector('[data-x="all"]').onclick = async () => { const t = ++ST.tok;
      for (let i = 0; i < s.s.length; i++) { if (t !== ST.tok || A.currentView() !== 'truyen' || ST.cur !== s.id) return;
        if (book) { ST.page = i; paint(false); book.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
        else { main.querySelectorAll('.sline').forEach((x) => x.classList.remove('active')); const el = main.querySelector(`[data-line="${i}"]`); if (el) { el.classList.add('active'); el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } }
        await A.speak(s.s[i][0]); await new Promise((r) => setTimeout(r, book ? 700 : 300)); }
      main.querySelectorAll('.sline').forEach((x) => x.classList.remove('active')); };
    main.querySelectorAll('[data-q]').forEach((b) => (b.onclick = () => { ST.ans[+b.dataset.q] = +b.dataset.a; rr(); }));
    const ck = main.querySelector('[data-x="check"]');
    if (ck) ck.onclick = () => { if (Object.keys(ST.ans).length < s.q.length) { A.toast('Trả lời hết các câu nhé'); return; }
      ST.checked = true; const r = s.q.filter((q, i) => ST.ans[i] === q[2]).length;
      A.sfx(r === s.q.length ? 'win' : r >= s.q.length - 1 ? 'ok' : 'no'); if (r === s.q.length) A.confetti(80);
      if (r >= s.q.length - 1) A.track('read');
      if (r >= s.q.length - 1 && A.finish('story:' + s.id)) A.addXp(15, 'đọc truyện'); rr(); };
    const rt = main.querySelector('[data-x="retry"]'); if (rt) rt.onclick = () => { ST.ans = {}; ST.checked = false; rr(); };
    const nx = main.querySelector('[data-x="next"]'); if (nx) nx.onclick = () => { open(next.id); rr(); scrollTo(0, 0); };
  };

  /* ---------- Giao tiếp ---------- */
  const DL = { cur: null, vi: true, role: false, step: -1, tok: 0 };
  A.R['giao-tiep'] = (main) => {
    if (A.pref.dlg) { DL.cur = A.pref.dlg; DL.step = -1; DL.role = false; A.pref.dlg = null; }
    const rr = () => A.R['giao-tiep'](main);
    if (!DL.cur) {
      main.innerHTML = `<div class="view"><div class="sec-h"><div><div class="eyebrow">Mẫu câu giao tiếp</div><h2>Chọn một tình huống</h2></div></div>
      <p class="muted">Nghe hội thoại với hai giọng AI, rồi nhập vai: AI đọc lượt người kia, bạn đọc to lượt của mình.</p>
      <div class="list">${A.DIALOGUES.map((d) => `<button class="lcard" data-dl="${d.id}"><b>${esc(d.title)}</b><span class="muted" style="font-size:.88rem">${esc(d.en)} · ${d.lines.length} câu</span>${A.S.fin['dlg:' + d.id] ? '<span class="done">Đã luyện</span>' : ''}</button>`).join('')}</div></div>`;
      main.querySelectorAll('[data-dl]').forEach((b) => (b.onclick = () => { DL.cur = b.dataset.dl; DL.step = -1; DL.role = false; rr(); })); return;
    }
    const d = A.DIALOGUES.find((x) => x.id === DL.cur);
    const lines = d.lines.map((l, i) => { const hide = DL.role && l[0] === 'B' && i > DL.step;
      return `<div class="ln ${l[0]}${i === DL.step ? ' active' : ''}${hide ? ' hidden-text' : ''}" data-ln="${i}">${playBtn(l[1], { alt: l[0] === 'B' })}<div class="bub"><div class="who">${esc(l[0] === 'A' ? d.a : d.b)}${DL.role && l[0] === 'B' ? ' (bạn)' : ''}</div><div class="en">${esc(l[1])}</div>${DL.vi ? `<div class="vi">${esc(l[2])}</div>` : ''}</div></div>`; }).join('');
    const sl = d.lines[DL.step];
    main.innerHTML = `<div class="view">
    <div class="sec-h"><div><button class="back" data-x="back">← Tất cả tình huống</button><h2>${esc(d.title)}</h2><span class="muted">${esc(d.en)}</span></div>
      <div class="row"><button class="chip" data-x="vi" aria-pressed="${DL.vi}">Hiện tiếng Việt</button><button class="chip" data-x="role" aria-pressed="${DL.role}">Nhập vai ${esc(d.b)}</button></div></div>
    <section class="card">
      ${DL.role ? `<div class="turn" style="margin-bottom:14px">${DL.step < 0 ? `Bạn đóng vai <span class="mark">${esc(d.b)}</span>. Bấm "Bắt đầu", AI đọc lượt ${esc(d.a)}; đến lượt bạn thì đọc to câu được tô sáng.` : DL.step >= d.lines.length - 1 ? 'Hoàn thành!' : sl && sl[0] === 'B' ? 'Đến lượt bạn: đọc to câu được tô sáng, rồi bấm "Tiếp".' : 'AI đang đọc…'}</div>` : ''}
      <div class="lines">${lines}</div>
      <div class="row" style="margin-top:16px;justify-content:flex-end">
        ${DL.role ? `<button class="btn primary" data-x="step">${DL.step < 0 ? 'Bắt đầu' : DL.step >= d.lines.length - 1 ? 'Làm lại' : 'Tiếp'}</button>` : '<button class="btn primary" data-x="all">Nghe cả bài</button>'}
        <button class="btn good" data-x="done">Tôi đã luyện xong</button>
      </div>
    </section></div>`;
    const $ = (s) => main.querySelector(s);
    $('[data-x="back"]').onclick = () => { DL.cur = null; DL.tok++; A.stopSpeak(); rr(); };
    $('[data-x="vi"]').onclick = () => { DL.vi = !DL.vi; rr(); };
    $('[data-x="role"]').onclick = () => { DL.role = !DL.role; DL.step = -1; DL.tok++; A.stopSpeak(); rr(); };
    $('[data-x="done"]').onclick = () => { A.finish('dlg:' + d.id); if (A.onceToday('dlg:' + d.id)) { A.sfx('win'); A.track('read'); A.addXp(15, 'hội thoại'); } else A.toast('Hôm nay bạn đã nhận XP cho bài này'); };
    if ($('[data-x="all"]')) $('[data-x="all"]').onclick = async () => { const t = ++DL.tok;
      for (let i = 0; i < d.lines.length; i++) { if (t !== DL.tok || DL.cur !== d.id || A.currentView() !== 'giao-tiep') return;
        main.querySelectorAll('.ln').forEach((x) => x.classList.remove('active')); const el = $(`[data-ln="${i}"]`); if (el) { el.classList.add('active'); el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
        await A.speak(d.lines[i][1], { alt: d.lines[i][0] === 'B' }); await new Promise((r) => setTimeout(r, 350)); }
      main.querySelectorAll('.ln').forEach((x) => x.classList.remove('active')); };
    if ($('[data-x="step"]')) $('[data-x="step"]').onclick = async () => {
      const t = ++DL.tok;
      if (DL.step >= d.lines.length - 1) DL.step = -1;
      DL.step++;
      while (DL.step < d.lines.length && d.lines[DL.step][0] === 'A') { rr(); await A.speak(d.lines[DL.step][1]); if (t !== DL.tok) return; if (DL.step >= d.lines.length - 1) break; DL.step++; }
      rr(); const el = main.querySelector(`[data-ln="${DL.step}"]`); if (el) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
  };

  /* ---------- Gia sư AI ---------- */
  const SCEN = [
    ['tu-do', 'Trò chuyện tự do', 'Free chat about daily life'],
    ['gioi-thieu', 'Giới thiệu bản thân', 'Introduce yourself: name, age, job, family, hometown'],
    ['ca-phe', 'Gọi đồ ở quán cà phê', 'Role-play: the AI is a waiter at a café, the learner orders'],
    ['cong-viec', 'Nói về công việc', 'Talk about the learner\'s job and daily work routine'],
    ['mua-sam', 'Đi mua sắm', 'Role-play: the AI is a shop assistant, the learner buys clothes'],
    ['hoi-duong', 'Hỏi đường', 'Role-play: the learner is a tourist asking for directions'],
    ['so-thich', 'Sở thích & cuối tuần', 'Talk about hobbies, sports and weekend plans']
  ];
  const T = { scen: 'tu-do', chats: {}, busy: false, err: '', remaining: null };
  const splitReply = (txt) => { const i = txt.indexOf('\n---'); return i < 0 ? [txt.trim(), ''] : [txt.slice(0, i).trim(), txt.slice(i + 4).replace(/^-+/, '').trim()]; };
  A.R['gia-su'] = (main) => {
    const rr = () => A.R['gia-su'](main);
    const head = `<div class="sec-h"><div><div class="eyebrow">Gia sư AI</div><h2>Nói chuyện tiếng Anh, được sửa lỗi bằng tiếng Việt</h2></div></div>`;
    const viaClaude = !A.REMOTE && A.ext && A.ext.tutor;
    if (!A.REMOTE && A.ext && !A.ext.ready) { main.innerHTML = `<div class="view">${head}<div class="empty">Đang kết nối gia sư AI…</div></div>`; return; }
    if (!A.REMOTE && !viaClaude) { main.innerHTML = `<div class="view">${head}<div class="empty">Gia sư AI chỉ chạy khi mở app qua máy chủ.</div></div>`; return; }
    if (!viaClaude && !CFG.tutor) { main.innerHTML = `<div class="view">${head}<div class="empty">Gia sư AI sẽ có trong phiên bản sau.</div></div>`; return; }
    if (!viaClaude && !CFG.loggedIn) { main.innerHTML = `<div class="view">${head}<div class="empty">Đăng nhập để chat với gia sư AI.<div class="row" style="justify-content:center;margin-top:12px"><button class="btn primary" data-auth="login">Đăng nhập</button><button class="btn" data-auth="register">Đăng ký</button></div></div></div>`; return; }
    const msgs = T.chats[T.scen] = T.chats[T.scen] || [];
    main.innerHTML = `<div class="view">${head}
      <div class="chips">${SCEN.map(([id, n]) => `<button class="chip" data-sc="${id}" aria-pressed="${id === T.scen}">${esc(n)}</button>`).join('')}</div>
      <section class="card">
        <div class="chat" data-x="chat">${msgs.length ? msgs.map((m, i) => { if (m.role === 'user') return `<div class="msg me">${esc(m.content)}</div>`; const [en, vi] = splitReply(m.content);
            return `<div class="msg ai"><div class="row" style="flex-wrap:nowrap;align-items:flex-start">${playBtn(en)}<span>${esc(en)}</span></div>${vi ? `<span class="fix">${esc(vi)}</span>` : ''}</div>`; }).join('')
          : `<div class="empty">Bấm "Bắt đầu" để gia sư mở lời, hoặc gõ câu đầu tiên của bạn. Viết sai cũng không sao, gia sư sẽ sửa và giải thích.</div>`}
          ${T.busy ? '<div class="msg ai muted">Gia sư đang trả lời…</div>' : ''}</div>
        ${T.err ? `<div class="warn" style="margin-top:10px">${esc(T.err)}</div>` : ''}
        <div class="composer"><textarea id="ta1-msg" placeholder="Gõ tiếng Anh, ví dụ: Hello, my name is Lan." maxlength="400" ${T.busy ? 'disabled' : ''}></textarea><button class="btn primary" data-x="send" ${T.busy ? 'disabled' : ''}>${msgs.length ? 'Gửi' : 'Bắt đầu'}</button></div>
        <div class="row" style="justify-content:space-between;margin-top:8px"><span class="note">${T.remaining != null ? `Hôm nay còn ${T.remaining} lượt chat.` : 'Mỗi tin nhắn +3 XP (tối đa 10 tin/ngày).'}</span>${msgs.length ? '<button class="btn ghost" data-x="clear" style="font-size:.85rem;padding:4px 8px">Cuộc trò chuyện mới</button>' : ''}</div>
      </section></div>`;
    const chat = main.querySelector('[data-x="chat"]'); chat.scrollTop = chat.scrollHeight;
    main.querySelectorAll('[data-sc]').forEach((b) => (b.onclick = () => { T.scen = b.dataset.sc; T.err = ''; rr(); }));
    const ta = main.querySelector('#ta1-msg');
    const send = async () => {
      const text = ta.value.trim(); if (!text && msgs.length) return;
      if (text) msgs.push({ role: 'user', content: text });
      T.busy = true; T.err = ''; rr();
      try {
        const sc = SCEN.find((s) => s[0] === T.scen);
        const r = viaClaude ? { reply: await A.ext.tutor(sc[2], msgs.slice(-12)) } : await A.api('tutor', { method: 'POST', body: { scenario: sc[2], messages: msgs.slice(-12) } });
        msgs.push({ role: 'assistant', content: r.reply });
        if (r.remaining != null) T.remaining = r.remaining;
        if (text) { const k = 'tutor:' + A.dkey(); A.S.flags[k] = (A.S.flags[k] || 0) + 1; if (A.S.flags[k] <= 10) A.addXp(3, 'gia sư'); A.bump('tutor'); }
        T.busy = false; rr(); A.speak(splitReply(r.reply)[0]);
      } catch (e) { if (text) msgs.pop(); T.busy = false; T.err = e.status === 429 ? 'Bạn đã dùng hết lượt chat hôm nay. Quay lại vào ngày mai nhé.' : 'Gia sư chưa trả lời được: ' + e.message; rr(); }
    };
    main.querySelector('[data-x="send"]').onclick = send;
    ta.onkeydown = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } };
    if (!T.busy) ta.focus();
    const cl = main.querySelector('[data-x="clear"]'); if (cl) cl.onclick = () => { T.chats[T.scen] = []; rr(); };
  };

  /* ---------- Xếp hạng + giải đấu tuần ---------- */
  const LEAGUES = [['Đồng', '🥉', '#B87333'], ['Bạc', '🥈', '#8A94A6'], ['Vàng', '🥇', '#D99A00'], ['Kim cương', '💎', '#2E9BD6']];
  A.LEAGUES = LEAGUES;
  const LB = { mode: CFG.loggedIn ? 'league' : 'week', rows: null, me: null, info: null, err: '', loading: false, at: 0, key: '' };
  const avatar = (name) => { const n = String(name || '?').trim(); let h = 0; for (const c of n) h = (h * 31 + c.charCodeAt(0)) % 360;
    return `<span class="av" style="background:hsl(${h} 70% 88%);color:hsl(${h} 55% 30%)" aria-hidden="true">${esc(n[0] ? n[0].toUpperCase() : '?')}</span>`; };
  const daysToMonday = () => { const d = new Date().getDay(); return d === 1 ? 7 : (8 - d) % 7 || 7; };
  A.R['xep-hang'] = (main) => {
    const rr = () => A.R['xep-hang'](main);
    if (LB.mode === 'league' && !CFG.loggedIn) LB.mode = 'week';
    const key = LB.mode + A.weekId();
    const lbSrc = A.REMOTE ? () => A.api('leaderboard', { query: { period: LB.mode, week: A.weekId() } }) : (A.ext && A.ext.leaderboard ? () => A.ext.leaderboard(LB.mode) : null);
    if (lbSrc && !LB.loading && (LB.key !== key || Date.now() - LB.at > 30000)) {
      LB.loading = true; LB.key = key;
      lbSrc()
        .then((r) => { LB.rows = r.rows || []; LB.me = r.me || null; LB.info = r; LB.err = ''; })
        .catch((e) => { LB.err = 'Không tải được bảng xếp hạng: ' + e.message; })
        .finally(() => { LB.loading = false; LB.at = Date.now(); if (A.currentView() === 'xep-hang') rr(); });
    }
    const inf = LB.info || {}, isL = LB.mode === 'league', lg = LEAGUES[inf.league || 0];
    const up = isL ? (inf.promote || 0) : 0, down = isL ? (inf.demote || 0) : 0, n = LB.rows ? LB.rows.length : 0;
    let list;
    if (!lbSrc && A.ext && !A.ext.ready) list = '<div class="empty">Đang kết nối…</div>';
    else if (!lbSrc) list = `<div class="empty">Bảng xếp hạng chung cần đăng nhập. Điểm của bạn: ${A.S.xp} XP.</div>`;
    else if (LB.rows == null) list = '<div class="empty">Đang tải bảng xếp hạng…</div>';
    else if (!LB.rows.length) list = `<div class="empty">${A.mascot('think', 72)}<br>Chưa ai có điểm ${LB.mode === 'all' ? '' : 'trong tuần này'}. Học một bài để là người đầu tiên lên bảng!</div>`;
    else list = `<div class="lb">${LB.rows.map((r, i) => { const zone = isL && i < up ? ' up' : isL && down && i >= n - down && (inf.total || n) >= 5 ? ' down' : '';
      return `<div class="lb-row${r.me ? ' me' : ''}${i < 3 ? ' top' + (i + 1) : ''}${zone}"><span class="rk">${i < 3 ? ['🥇', '🥈', '🥉'][i] : i + 1}</span>${avatar(r.name)}<div style="min-width:0"><div class="nm">${esc(r.name || 'Học viên')}${r.me ? ' <small>(bạn)</small>' : ''}</div><div class="sub">🔥 ${r.streak || 0} ngày${zone === ' up' ? ' · vùng lên hạng' : zone === ' down' ? ' · vùng xuống hạng' : ''}</div></div><span class="xp">${(+r.score || 0).toLocaleString('vi-VN')} XP</span></div>`; }).join('')}</div>`;
    const leagueCard = isL ? `<section class="card league" style="--lc:${lg[2]}"><span class="lgi" aria-hidden="true">${lg[1]}</span><div style="flex:1;min-width:200px"><div class="eyebrow">Giải đấu tuần này</div><h2>Giải ${lg[0]}</h2>
      <p class="note">${inf.league < LEAGUES.length - 1 ? `Top ${up || 1} lên giải ${LEAGUES[(inf.league || 0) + 1][0]}` : 'Giải cao nhất, hãy giữ vững vị trí!'}${down ? ` · ${down} người cuối xuống giải ${LEAGUES[(inf.league || 0) - 1][0]}` : ''}. Kết thúc sau ${daysToMonday()} ngày (sáng thứ Hai).</p></div>
      <div class="lgs">${LEAGUES.map((x, i) => `<span class="lgdot${i === (inf.league || 0) ? ' on' : ''}" title="Giải ${x[0]}">${x[1]}</span>`).join('')}</div></section>` : '';
    main.innerHTML = `<div class="view">${A.guestBanner()}<div class="sec-h"><div><div class="eyebrow">Bảng xếp hạng</div><h2>Ai chăm học nhất? 🏆</h2></div>
      <div class="seg" style="min-width:260px">${CFG.loggedIn ? `<button data-lm="league" aria-pressed="${LB.mode === 'league'}">Giải đấu</button>` : ''}<button data-lm="week" aria-pressed="${LB.mode === 'week'}">Tuần này</button><button data-lm="all" aria-pressed="${LB.mode === 'all'}">Tổng</button></div></div>
      ${leagueCard}
      <section class="card">${list}${LB.err ? `<p class="note" style="margin-top:10px">${esc(LB.err)}</p>` : ''}</section>
      <p class="note">Điểm của bạn: <b>${A.S.xp.toLocaleString('vi-VN')} XP</b> tổng, <b>${A.weekXp()} XP</b> tuần này${LB.me && LB.me.rank ? `, đứng thứ <b>${LB.me.rank}</b>` : ''}. ${CFG.loggedIn ? 'Đổi tên hiển thị trong Cài đặt.' : ''}</p></div>`;
    main.querySelectorAll('[data-lm]').forEach((b) => (b.onclick = () => { LB.mode = b.dataset.lm; LB.rows = null; LB.info = null; rr(); }));
  };

  /* ---------- Khởi động ---------- */
  const boot = () => { A.mount(); setTimeout(() => { if (A.onboard) A.onboard(); }, CFG.loggedIn ? 1500 : 400); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})(window.TA1APP);
