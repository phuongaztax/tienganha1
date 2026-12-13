/* Màn hình Kỹ năng đọc → Động từ bất quy tắc (#dong-tu-bat-quy-tac), dùng chung mọi trình độ, mở từ thẻ trong màn Khóa học.
   Dữ liệu: data/chung/irregular-verbs.js (A1_IRR). 3 phần: bảng đầy đủ (tìm kiếm, lọc thường gặp, bấm để nghe),
   học theo nhóm (AAA, ABB, ABA, ABC), mẹo nhớ (A1_IRR_TIPS), luyện tập (nhìn V1 + nghĩa, gõ V2 và V3; đúng cả hai +2 XP, gọi A.answer). */
(function (A) {
  'use strict';
  const { esc, shuffle } = A;
  const VERBS = (window.A1_IRR || '').trim().split('\n').map((l) => {
    const top = l[0] === '*', [v1, v2, v3, vi] = (top ? l.slice(1) : l).split('|');
    const a = v1, b = v2.split('/')[0], c = v3.split('/')[0];
    const g = a === b && b === c ? 'aaa' : b === c ? 'abb' : a === c ? 'aba' : 'abc';
    return { v1, v2, v3, vi, top, g };
  });
  const GROUPS = [
    ['aaa', 'A – A – A', 'Ba dạng giống nhau', 'Dễ nhất: không đổi gì (cut – cut – cut). Nhiều từ kết thúc bằng -t hoặc -d.'],
    ['abb', 'A – B – B', 'V2 giống V3', 'Học một dạng là dùng được cho cả quá khứ và phân từ (buy – bought – bought). Hay gặp đuôi -ought, -aught, -t.'],
    ['aba', 'A – B – A', 'V3 giống V1', 'Chỉ cần nhớ V2 (come – came – come, run – ran – run).'],
    ['abc', 'A – B – C', 'Ba dạng khác nhau', 'Khó nhất, nên học theo vần: sing – sang – sung, drink – drank – drunk; write – wrote – written; know – knew – known.']];
  const V = { tab: 'table', q: '', top: true, quiz: null };
  const TABS = [['table', '📋', 'Bảng đầy đủ'], ['group', '🧩', 'Học theo nhóm'], ['tips', '💡', 'Mẹo nhớ'], ['quiz', '🎯', 'Luyện tập']];
  const BYV = Object.fromEntries(VERBS.map((v) => [v.v1, v]));
  const fold = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
  const sayOf = (v) => [v.v1, v.v2.split('/')[0], v.v3.split('/')[0]].join(', ');
  const row = (v) => `<tr${v.top ? ' class="irr-top"' : ''}><td><button class="irr-say" data-say="${esc(sayOf(v))}" aria-label="Nghe ${esc(sayOf(v))}">${A.IC_PLAY}</button></td>
    <td><b>${esc(v.v1)}</b><small class="irr-vi2">${esc(v.vi)}</small></td><td>${esc(v.v2)}</td><td>${esc(v.v3)}</td><td class="irr-vi">${esc(v.vi)}</td></tr>`;
  const table = (list) => list.length ? `<div class="gtable-w"><table class="gtable irr-t"><thead><tr><th aria-label="Nghe"></th><th>V1</th><th>V2</th><th>V3</th><th class="irr-vi">Nghĩa</th></tr></thead>
    <tbody>${list.map(row).join('')}</tbody></table></div>` : '<p class="muted">Không tìm thấy động từ nào.</p>';
  const pool = () => VERBS.filter((v) => !V.top || v.top);

  function tableHtml() {
    const q = fold(V.q.trim());
    const list = pool().filter((v) => !q || fold([v.v1, v.v2, v.v3, v.vi].join(' ')).includes(q));
    return `<div class="card irr-tools"><input class="xin irr-in" id="ta1-irr-q" type="search" placeholder="Tìm: go, went, ăn, bắt đầu…" aria-label="Tìm động từ" value="${esc(V.q)}">
      <div class="chips" role="group" aria-label="Lọc"><button class="chip" data-top="1" aria-pressed="${V.top}">⭐ Thường gặp (${VERBS.filter((v) => v.top).length})</button><button class="chip" data-top="0" aria-pressed="${!V.top}">Tất cả (${VERBS.length})</button></div>
      <p class="muted irr-note"><b>V1</b> nguyên mẫu · <b>V2</b> quá khứ đơn · <b>V3</b> quá khứ phân từ. V2 dùng cho thì quá khứ đơn (I <b>went</b>). V3 dùng cho thì hoàn thành và câu bị động (I have <b>gone</b>, it was <b>written</b>). Dạng có dấu "/": cả hai đều đúng, dạng đầu thường dùng hơn (kiểu Anh <i>learnt</i>, kiểu Mỹ <i>learned</i>). Bấm nút loa để nghe ba dạng.</p></div>
      <div id="ta1-irr-list">${table(list)}</div>`;
  }
  function groupHtml() {
    return GROUPS.map(([g, name, sub, tip]) => { const list = pool().filter((v) => v.g === g);
      return `<section class="card irr-g"><h3>${name} <small class="muted">· ${sub} · ${list.length} từ</small></h3><p class="note">${esc(tip)}</p>${table(list)}</section>`; }).join('')
      + `<p class="muted">Đang hiện ${V.top ? 'động từ thường gặp' : 'tất cả động từ'}; đổi ở tab Bảng đầy đủ.</p>`;
  }
  function tipsHtml() {
    return (window.A1_IRR_TIPS || []).map((t, i) => { const list = t.ex.split(' ').map((k) => BYV[k]).filter(Boolean);
      return `<section class="card irr-g"><h3>${A.emo ? A.emo(t.ic) : t.ic} ${i + 1}. ${esc(t.t)}</h3><p class="note">${esc(t.note)}</p>${list.length ? table(list) : ''}</section>`; }).join('');
  }
  const alts = (s) => s.split('/').map((x) => x.trim().toLowerCase());
  function newQuiz(set) {
    const src = set === 'all' ? VERBS : VERBS.filter((v) => v.top);
    V.quiz = { rounds: shuffle(src.slice()).slice(0, 10), i: 0, right: 0, done: false, set };
  }
  function quizHtml() {
    const q = V.quiz;
    if (!q) return `<div class="card"><h3>Luyện V2, V3</h3><p class="muted">Mỗi lượt 10 động từ: nhìn V1 và nghĩa, gõ V2 và V3. Đúng cả hai được +2 XP.</p>
      <div class="row"><button class="btn primary" data-q="top">⭐ Động từ thường gặp</button><button class="btn" data-q="all">Tất cả động từ</button></div></div>`;
    if (q.i >= q.rounds.length) return `<div class="card"><h3>Xong lượt luyện!</h3><p>Đúng <b>${q.right}/${q.rounds.length}</b> động từ.</p>
      <div class="row"><button class="btn primary" data-q="${q.set}">Luyện lượt mới</button><button class="btn" data-x="qback">Về trang luyện tập</button></div></div>`;
    const v = q.rounds[q.i];
    return `<div class="card irr-q"><div class="muted">Câu ${q.i + 1}/${q.rounds.length}</div>
      <div class="irr-qv"><b>${esc(v.v1)}</b> <span class="muted">(${esc(v.vi)})</span></div>
      <label>V2 · quá khứ <input class="xin" id="ta1-irr-2" autocomplete="off" autocapitalize="off" spellcheck="false" ${q.done ? 'disabled' : ''}></label>
      <label>V3 · phân từ <input class="xin" id="ta1-irr-3" autocomplete="off" autocapitalize="off" spellcheck="false" ${q.done ? 'disabled' : ''}></label>
      <div class="fb" aria-live="polite"></div>
      <div class="row"><button class="btn primary" data-x="check">Kiểm tra</button><button class="btn" data-x="qnext" hidden>Câu tiếp →</button></div></div>`;
  }

  A.R['dong-tu-bat-quy-tac'] = (main) => {
    const rr = () => { const y = window.scrollY; A.R['dong-tu-bat-quy-tac'](main); window.scrollTo(0, y); };
    const body = V.tab === 'group' ? groupHtml() : V.tab === 'tips' ? tipsHtml() : V.tab === 'quiz' ? quizHtml() : tableHtml();
    main.innerHTML = `<div class="view irr">
      <a class="back" href="#khoa-hoc">← Kỹ năng đọc</a>
      <div class="sec-h"><div><div class="eyebrow">Kỹ năng đọc</div><h2>Bảng động từ bất quy tắc</h2></div></div>
      <div class="seg shop-tabs">${TABS.map(([k, ic, n]) => `<button data-t="${k}" aria-pressed="${V.tab === k}"><span aria-hidden="true">${ic}</span> ${n}</button>`).join('')}</div>
      ${body}</div>`;
    const on = (s, f) => main.querySelectorAll(s).forEach((b) => (b.onclick = () => f(b)));
    on('[data-t]', (b) => { V.tab = b.dataset.t; rr(); });
    on('[data-top]', (b) => { V.top = b.dataset.top === '1'; rr(); });
    const inp = main.querySelector('#ta1-irr-q');
    if (inp) inp.oninput = () => { V.q = inp.value; const q = fold(V.q.trim());
      main.querySelector('#ta1-irr-list').innerHTML = table(pool().filter((v) => !q || fold([v.v1, v.v2, v.v3, v.vi].join(' ')).includes(q))); };
    on('[data-q]', (b) => { newQuiz(b.dataset.q); rr(); const f = main.querySelector('#ta1-irr-2'); if (f) f.focus(); });
    on('[data-x="qback"]', () => { V.quiz = null; rr(); });
    const check = () => { const q = V.quiz; if (!q || q.done) return; const v = q.rounds[q.i];
      const a2 = main.querySelector('#ta1-irr-2').value.trim().toLowerCase(), a3 = main.querySelector('#ta1-irr-3').value.trim().toLowerCase();
      if (!a2 || !a3) { A.toast('Hãy gõ cả V2 và V3'); return; }
      const ok = alts(v.v2).includes(a2) && alts(v.v3).includes(a3); q.done = true;
      const f = main.querySelector('.fb'); f.className = 'fb ' + (ok ? 'ok' : 'no');
      f.innerHTML = `${ok ? 'Đúng rồi!' : 'Chưa đúng.'} <b>${esc(v.v1)} – ${esc(v.v2)} – ${esc(v.v3)}</b>`;
      A.answer(ok); if (ok) { q.right++; A.addXp(2); } A.speak(sayOf(v));
      main.querySelectorAll('#ta1-irr-2,#ta1-irr-3').forEach((x) => (x.disabled = true));
      main.querySelector('[data-x="check"]').hidden = true; const n = main.querySelector('[data-x="qnext"]'); n.hidden = false; n.focus();
      if (q.i === q.rounds.length - 1) A.track('abc'); };
    on('[data-x="check"]', check);
    main.querySelectorAll('#ta1-irr-2,#ta1-irr-3').forEach((x) => (x.onkeydown = (e) => { if (e.key !== 'Enter') return;
      if (x.id === 'ta1-irr-2') main.querySelector('#ta1-irr-3').focus(); else check(); }));
    on('[data-x="qnext"]', () => { const q = V.quiz; q.i++; q.done = false; rr(); const f = main.querySelector('#ta1-irr-2'); if (f) f.focus(); });
  };
})(window.TA1APP);
