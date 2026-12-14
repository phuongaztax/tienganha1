/* Màn hình: Ngữ pháp. Mục lục chia nhóm (A.GRAMMAR_SECS: Present and past, Present perfect and past, Future, …),
   đánh số liên tục; mỗi bài: giải thích, ví dụ có giọng đọc, 6 câu luyện tập */
(function (A) {
  'use strict';
  const { esc, playBtn, shuffle } = A;
  const PASS = 5; // đúng từ 5/6 câu thì tính là xong bài
  const GR = { cur: null, ans: {}, order: null };
  // **đậm** trong lời giải thích → <b>
  const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const done = (g) => !!A.S.fin['gram:' + g.id];
  const plain = (s) => s.replace(/\*\*/g, '');
  // lọc bài theo trình độ (nhãn lv từ data/ngu-phap/grammar-levels.js), nhớ lựa chọn trên máy
  const GLVS = ['a1', 'a2', 'b1', 'b2'];
  const LVKEY = 'ta1-gram-lv';
  const getLv = () => { try { const v = localStorage.getItem(LVKEY); return GLVS.includes(v) ? v : 'all'; } catch (e) { return 'all'; } };
  const setLv = (v) => { try { localStorage.setItem(LVKEY, v); } catch (e) { /* bỏ qua */ } };
  const lvTag = (x) => `<span class="glv glv-${x.lv}">${x.lv.toUpperCase()}</span>`;
  // câu luyện tập: bỏ ghi chú tiếng Việt trong ngoặc ở cuối (để hiện riêng, không đọc lên)
  const note = (s) => (s.match(/\s*(\([^)]*\))\s*$/) || [, ''])[1];
  const bare = (s) => s.replace(/\s*\([^)]*\)\s*$/, '');

  A.R['ngu-phap'] = (main) => {
    const L = A.GRAMMAR, rr = () => A.R['ngu-phap'](main);
    if (A.pref.gram) { GR.cur = A.pref.gram; GR.ans = {}; GR.order = null; A.pref.gram = null; }
    const g = L.find((x) => x.id === GR.cur);
    const flv = getLv(), inLv = (x) => flv === 'all' || x.lv === flv, FL = L.filter(inLv);
    if (!g) {
      GR.cur = null;
      const n = FL.filter(done).length;
      main.innerHTML = `<div class="view"><a class="back" href="#khoa-hoc">← Khóa học</a><div class="sec-h"><div><div class="eyebrow">Ngữ pháp</div><h2>${L.length} bài theo chủ điểm</h2></div><span class="pill">✅ ${n}/${FL.length} bài${flv === 'all' ? '' : ' ' + flv.toUpperCase()}</span></div>
        <div class="glvbar" role="group" aria-label="Lọc theo trình độ"><span class="muted">Trình độ:</span>${['all', ...GLVS].map((v) => `<button class="chip${v === flv ? ' on' : ''}" data-glv="${v}" aria-pressed="${v === flv}">${v === 'all' ? 'Tất cả' : v.toUpperCase()} <small>${v === 'all' ? L.length : L.filter((x) => x.lv === v).length}</small></button>`).join('')}</div>
        <div class="prog big"><i style="width:${FL.length ? n / FL.length * 100 : 0}%"></i></div>
        <p class="muted">Mỗi bài: đọc giải thích, nghe câu ví dụ, rồi làm 6 câu luyện tập. Đúng từ ${PASS}/6 câu là xong bài, nhận <b>+20 XP</b>.</p>
        ${A.GRAMMAR_SECS.map((sec) => [sec, sec.units.filter(inLv)]).filter(([, us]) => us.length).map(([sec, us]) => `<section class="card gsec"><h3 class="gsec-h"><i>${esc(sec.t)}</i><span class="muted">${esc(sec.vi)}</span><span class="note">${us.filter(done).length}/${us.length}</span></h3>
          <ol class="gtoc">${us.map((x) => `<li><button data-gr="${x.id}"${done(x) ? ' class="ok"' : ''}><span class="gn">${L.indexOf(x) + 1}</span><span class="gt"><span>${rich(x.title)}</span><span class="muted">${esc(x.sum)}</span></span>${lvTag(x)}<span class="gd">${done(x) ? '✓<span class="sr"> Đã xong</span>' : ''}</span></button></li>`).join('')}</ol></section>`).join('')}</div>`;
      main.querySelectorAll('[data-glv]').forEach((b) => (b.onclick = () => { setLv(b.dataset.glv); rr(); }));
      main.querySelectorAll('[data-gr]').forEach((b) => (b.onclick = () => { GR.cur = b.dataset.gr; GR.ans = {}; GR.order = null; rr(); }));
      return;
    }
    // trộn thứ tự đáp án một lần cho mỗi lượt làm
    if (!GR.order) GR.order = g.q.map((q) => shuffle(q[1].map((_, i) => i)));
    const nAns = Object.keys(GR.ans).length, nOk = g.q.filter((q, i) => GR.ans[i] === q[2]).length, fin = nAns === g.q.length;
    const idx = L.indexOf(g), next = L.slice(idx + 1).find(inLv);
    const qHtml = g.q.map((q, i) => {
      const a = GR.ans[i], answered = a != null;
      const sent = esc(bare(q[0])).replace('___', answered ? `<span class="gblank${a === q[2] ? ' ok' : ' no'}">${esc(q[1][q[2]])}</span>` : '<span class="gblank">_____</span>') + (note(q[0]) ? ` <span class="muted">${esc(note(q[0]))}</span>` : '');
      return `<div class="gq${answered ? (a === q[2] ? ' ok' : ' no') : ''}"><div class="gq-s"><span class="gq-n">${i + 1}</span><span>${sent}</span></div>
        <div class="gopts">${GR.order[i].map((k) => `<button class="opt sm${answered && k === q[2] ? ' right' : ''}${answered && k === a && a !== q[2] ? ' wrong' : ''}" data-q="${i}" data-k="${k}"${answered ? ' disabled' : ''}>${esc(q[1][k])}</button>`).join('')}</div>
        ${answered ? `<div class="fb ${a === q[2] ? 'ok' : 'no'}">${a === q[2] ? 'Đúng rồi! ' : 'Chưa đúng. '}<span class="gexp">${esc(q[3])}</span></div>` : ''}</div>`;
    }).join('');
    main.innerHTML = `<div class="view">
      <div class="sec-h"><div><button class="back" data-x="back">← Tất cả bài ngữ pháp</button><div class="eyebrow">Unit ${idx + 1} · ${esc((A.GRAMMAR_SECS.find((x) => x.units.includes(g)) || {}).t || '')} ${lvTag(g)}</div><h2>${g.ic} ${rich(g.title)}</h2><span class="muted">${esc(g.sum)}</span></div>${done(g) ? '<span class="pill">✅ Đã xong</span>' : ''}</div>
      <section class="card grule"><div class="eyebrow" style="margin-bottom:8px">Ghi nhớ</div><ul>${g.rules.map((r) => `<li>${rich(r)}</li>`).join('')}</ul>
        ${g.table ? `<div class="gtable-w"><table class="gtable"><thead><tr>${g.table[0].map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${g.table.slice(1).map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}</section>
      <section class="card"><div class="eyebrow" style="margin-bottom:8px">Câu ví dụ · bấm loa để nghe</div>
        ${g.ex.map(([en, vi]) => `<div class="sent gex">${playBtn(en)}<span class="t"><b>${esc(en)}</b><br><span class="muted">${esc(vi)}</span></span></div>`).join('')}</section>
      <section class="card"><div class="sec-h" style="margin-bottom:6px"><div><div class="eyebrow">Luyện tập</div><h3 style="font-size:1.1rem">Chọn từ đúng điền vào chỗ trống</h3>${g.q.some((q) => q[1].includes('—')) ? '<span class="muted" style="font-size:.88rem">Chọn — nếu không cần điền từ nào.</span>' : ''}</div><span class="pill">${nOk}/${g.q.length} đúng</span></div>
        ${qHtml}
        ${fin ? `<div class="banner ${nOk >= PASS ? 'good' : ''}" style="margin-top:12px"><span aria-hidden="true">${nOk >= PASS ? '🎉' : '💪'}</span><span>${nOk >= PASS ? `Bạn đúng ${nOk}/${g.q.length} câu. Xong bài!` : `Bạn đúng ${nOk}/${g.q.length} câu. Cần ${PASS} câu để xong bài, đọc lại phần Ghi nhớ rồi làm lại nhé.`}</span></div>
          <div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn" data-x="again">Làm lại</button>${next ? `<button class="btn primary" data-x="next">Bài tiếp: ${esc(plain(next.title))} →</button>` : ''}</div>` : ''}
      </section></div>`;
    const $ = (s) => main.querySelector(s);
    $('[data-x="back"]').onclick = () => { GR.cur = null; rr(); };
    main.querySelectorAll('[data-q]').forEach((b) => (b.onclick = () => {
      const i = +b.dataset.q, k = +b.dataset.k; if (GR.ans[i] != null) return;
      GR.ans[i] = k; const q = g.q[i]; A.answer(k === q[2]);
      if (k === q[2]) A.speak(bare(q[0]).replace(/\s*___\s*/, (m) => q[1][q[2]] === '—' ? ' ' : m.replace('___', q[1][q[2]])).trim());
      if (Object.keys(GR.ans).length === g.q.length) {
        const ok = g.q.filter((x, j) => GR.ans[j] === x[2]).length;
        if (ok >= PASS) {
          A.sfx('win');
          if (A.finish('gram:' + g.id)) { A.confetti && A.confetti(); A.addXp(20, 'xong bài ngữ pháp'); }
          else if (A.onceToday('gram:' + g.id)) A.addXp(5, 'ôn ngữ pháp');
        }
      }
      const y = window.scrollY; rr(); window.scrollTo(0, y);
    }));
    if ($('[data-x="again"]')) $('[data-x="again"]').onclick = () => { GR.ans = {}; GR.order = null; rr(); main.querySelector('.gq')?.scrollIntoView({ block: 'center' }); };
    if ($('[data-x="next"]')) $('[data-x="next"]').onclick = () => { GR.cur = next.id; GR.ans = {}; GR.order = null; rr(); window.scrollTo(0, 0); };
  };
})(window.TA1APP);
