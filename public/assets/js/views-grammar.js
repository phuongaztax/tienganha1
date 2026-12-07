/* Màn hình: Ngữ pháp (bài theo trình độ đang học: giải thích, ví dụ có giọng đọc, 6 câu luyện tập) */
(function (A) {
  'use strict';
  const { esc, playBtn, shuffle } = A;
  const PASS = 5; // đúng từ 5/6 câu thì tính là xong bài
  const GR = { cur: null, ans: {}, order: null };
  // **đậm** trong lời giải thích → <b>
  const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const done = (g) => !!A.S.fin['gram:' + g.id];

  A.R['ngu-phap'] = (main) => {
    const L = A.GRAMMAR, rr = () => A.R['ngu-phap'](main);
    if (A.pref.gram) { GR.cur = A.pref.gram; GR.ans = {}; GR.order = null; A.pref.gram = null; }
    const g = L.find((x) => x.id === GR.cur);
    if (!g) {
      GR.cur = null;
      const n = L.filter(done).length;
      main.innerHTML = `<div class="view"><div class="sec-h"><div><div class="eyebrow">Ngữ pháp ${A.LVN}</div><h2>${L.length} bài ngắn, dễ hiểu</h2></div><span class="pill">✅ ${n}/${L.length} bài</span></div>
        <div class="prog big"><i style="width:${L.length ? n / L.length * 100 : 0}%"></i></div>
        <p class="muted">Mỗi bài: đọc giải thích, nghe câu ví dụ, rồi làm 6 câu luyện tập. Đúng từ ${PASS}/6 câu là xong bài, nhận <b>+20 XP</b>.</p>
        <div class="list">${L.map((x, i) => `<button class="lcard gcard" data-gr="${x.id}"><span class="gic" aria-hidden="true">${x.ic}</span><span class="note">Bài ${i + 1}</span><b>${esc(x.title)}</b><span class="muted" style="font-size:.88rem">${esc(x.sum)}</span>${done(x) ? '<span class="done">✓ Đã xong</span>' : ''}</button>`).join('')}</div></div>`;
      main.querySelectorAll('[data-gr]').forEach((b) => (b.onclick = () => { GR.cur = b.dataset.gr; GR.ans = {}; GR.order = null; rr(); }));
      return;
    }
    // trộn thứ tự đáp án một lần cho mỗi lượt làm
    if (!GR.order) GR.order = g.q.map((q) => shuffle(q[1].map((_, i) => i)));
    const nAns = Object.keys(GR.ans).length, nOk = g.q.filter((q, i) => GR.ans[i] === q[2]).length, fin = nAns === g.q.length;
    const idx = L.indexOf(g), next = L[idx + 1];
    const qHtml = g.q.map((q, i) => {
      const a = GR.ans[i], answered = a != null;
      const sent = esc(q[0]).replace('___', answered ? `<span class="gblank${a === q[2] ? ' ok' : ' no'}">${esc(q[1][q[2]])}</span>` : '<span class="gblank">_____</span>');
      return `<div class="gq${answered ? (a === q[2] ? ' ok' : ' no') : ''}"><div class="gq-s"><span class="gq-n">${i + 1}</span><span>${sent}</span></div>
        <div class="gopts">${GR.order[i].map((k) => `<button class="opt sm${answered && k === q[2] ? ' right' : ''}${answered && k === a && a !== q[2] ? ' wrong' : ''}" data-q="${i}" data-k="${k}"${answered ? ' disabled' : ''}>${esc(q[1][k])}</button>`).join('')}</div>
        ${answered ? `<div class="fb ${a === q[2] ? 'ok' : 'no'}">${a === q[2] ? 'Đúng rồi! ' : 'Chưa đúng. '}<span class="gexp">${esc(q[3])}</span></div>` : ''}</div>`;
    }).join('');
    main.innerHTML = `<div class="view">
      <div class="sec-h"><div><button class="back" data-x="back">← Tất cả bài ngữ pháp</button><h2>${g.ic} ${esc(g.title)}</h2><span class="muted">Bài ${idx + 1}/${L.length} · ${esc(g.sum)}</span></div>${done(g) ? '<span class="pill">✅ Đã xong</span>' : ''}</div>
      <section class="card grule"><div class="eyebrow" style="margin-bottom:8px">Ghi nhớ</div><ul>${g.rules.map((r) => `<li>${rich(r)}</li>`).join('')}</ul>
        ${g.table ? `<div class="gtable-w"><table class="gtable"><thead><tr>${g.table[0].map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${g.table.slice(1).map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}</section>
      <section class="card"><div class="eyebrow" style="margin-bottom:8px">Câu ví dụ · bấm loa để nghe</div>
        ${g.ex.map(([en, vi]) => `<div class="sent gex">${playBtn(en)}<span class="t"><b>${esc(en)}</b><br><span class="muted">${esc(vi)}</span></span></div>`).join('')}</section>
      <section class="card"><div class="sec-h" style="margin-bottom:6px"><div><div class="eyebrow">Luyện tập</div><h3 style="font-size:1.1rem">Chọn từ đúng điền vào chỗ trống</h3></div><span class="pill">${nOk}/${g.q.length} đúng</span></div>
        ${qHtml}
        ${fin ? `<div class="banner ${nOk >= PASS ? 'good' : ''}" style="margin-top:12px"><span aria-hidden="true">${nOk >= PASS ? '🎉' : '💪'}</span><span>${nOk >= PASS ? `Bạn đúng ${nOk}/${g.q.length} câu. Xong bài!` : `Bạn đúng ${nOk}/${g.q.length} câu. Cần ${PASS} câu để xong bài, đọc lại phần Ghi nhớ rồi làm lại nhé.`}</span></div>
          <div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn" data-x="again">Làm lại</button>${next ? `<button class="btn primary" data-x="next">Bài tiếp: ${esc(next.title)} →</button>` : ''}</div>` : ''}
      </section></div>`;
    const $ = (s) => main.querySelector(s);
    $('[data-x="back"]').onclick = () => { GR.cur = null; rr(); };
    main.querySelectorAll('[data-q]').forEach((b) => (b.onclick = () => {
      const i = +b.dataset.q, k = +b.dataset.k; if (GR.ans[i] != null) return;
      GR.ans[i] = k; const q = g.q[i]; A.answer(k === q[2]);
      if (k === q[2]) A.speak(q[0].replace('___', q[1][q[2]]));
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
