/* Màn hình: Thi thử (Luyện → Thi thử). Đề mô phỏng 3 kỹ năng Nghe · Đọc & Viết · Nói cho trình độ trẻ em.
   Dữ liệu: window.<MÃ>_EXAMS (vd data/exam-st.js, định dạng ghi ở đầu file đó).
   Làm từng phần, bấm "Kiểm tra" để xem đúng/sai, hết đề thì chấm điểm theo kỹ năng (1–5 sao) và lưu điểm cao nhất vào A.S.exams. */
(function (A) {
  'use strict';
  const { esc, shuffle } = A;
  const SK = { L: ['🎧', 'Nghe'], R: ['📖', 'Đọc & Viết'], S: ['🗣️', 'Nói'] };
  const EX = { cur: null, pi: 0, ans: {}, checked: {}, tiles: {}, rec: null };
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const emo = (t) => (A.emo ? A.emo(t) : esc(t));
  // Đề viết đáp án đúng ở đầu cho dễ soạn: xoay thứ tự lựa chọn read-pick theo vị trí câu (cố định, không ngẫu nhiên)
  A.EXAMS.forEach((e) => e.parts.forEach((p, pi) => { if (p.kind !== 'read-pick' || p._rot) return; p._rot = 1;
    p.items.forEach((it, ii) => { const n = it[1].length, r = (pi + ii * 2) % n; if (!r) return;
      const o = it[1].map((_, k) => it[1][(k + r) % n]); it[2] = (it[2] - r + n) % n; it[1] = o; }); }));
  // so khớp câu trả lời viết/nói: bỏ dấu câu, chữ thường; "*" = câu nào cũng được
  const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
  const alts = (a) => String(a).split('|').map(norm);
  const NUMW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  const okText = (val, ans, loose) => {
    const v = norm(val); if (!v) return false;
    if (ans === '*') return true;
    const vs = [v, ...v.split(' ').map((w) => (/^\d+$/.test(w) && NUMW[+w]) || w)];
    return alts(ans).some((a) => vs.includes(a) || (loose && (' ' + v + ' ').includes(' ' + a + ' ')) || (/^\d+$/.test(a) && v === NUMW[+a]));
  };
  const isRight = (part, it, v) => {
    switch (part.kind) {
      case 'listen-pick': case 'read-pick': return v === it[2];
      case 'look-tick': return v === it[2];
      case 'yes-no': return v === it[1];
      case 'spell': return v === it[1];
      case 'listen-write': return okText(v, it[1]);
      case 'answer': return okText(v, it[1], true);
      case 'speak': return okText(v, it[2], true);
    }
    return false;
  };
  const scored = (ex) => {
    const r = { L: [0, 0], R: [0, 0], S: [0, 0] };
    ex.parts.forEach((p, pi) => p.items.forEach((it, ii) => { r[p.sk][1]++; if (isRight(p, it, (EX.ans[pi] || {})[ii])) r[p.sk][0]++; }));
    return r;
  };
  const stars = (c, t) => t ? Math.max(1, Math.round(c / t * 5)) : 0;
  const starHtml = (n) => `<span class="xstars" aria-label="${n} trên 5 sao">${'★'.repeat(n)}<i>${'★'.repeat(5 - n)}</i></span>`;
  const store = () => (A.S.exams = A.S.exams || {});

  A.R['thi-thu'] = (main) => {
    const rr = () => { const y = window.scrollY; A.R['thi-thu'](main); window.scrollTo(0, y); };
    const ex = A.EXAMS.find((e) => e.id === EX.cur);
    if (!ex) return list(main, rr);
    if (EX.pi >= ex.parts.length) return result(main, ex, rr);
    const part = ex.parts[EX.pi], pi = EX.pi, ans = (EX.ans[pi] = EX.ans[pi] || {}), chk = !!EX.checked[pi];
    const nDone = part.items.filter((_, i) => ans[i] != null && ans[i] !== '').length;
    const mark = (ii) => chk ? (isRight(part, part.items[ii], ans[ii]) ? ' ok' : ' no') : '';
    const fb = (ii, right) => chk && !isRight(part, part.items[ii], ans[ii]) ? `<div class="xfix">Đáp án: <b>${esc(right)}</b></div>` : '';
    const sel = (ii, v) => ans[ii] === v ? ' sel' : '';
    let body = '';
    const sc = part.scene && A.sceneRaw ? `<div class="xscene">${A.sceneRaw(part.scene)}</div>` : '';
    switch (part.kind) {
      case 'listen-pick':
        body = part.items.map((it, ii) => `<div class="xq${mark(ii)}"><span class="xn">${ii + 1}</span>
          <button class="big-play sm" data-say="${esc(it[0])}" aria-label="Nghe câu ${ii + 1}">${A.IC_PLAY}</button>${it[3] ? `<span class="xpic">${emo(it[3])}</span>` : ''}
          <div class="xopts">${it[1].map((o, k) => `<button class="xopt pic${sel(ii, k)}${chk && k === it[2] ? ' right' : ''}" data-i="${ii}" data-v="${k}" ${chk ? 'disabled' : ''} aria-label="Hình ${k + 1}">${emo(o)}</button>`).join('')}</div></div>`).join('');
        break;
      case 'listen-write': case 'answer':
        body = sc + part.items.map((it, ii) => `<div class="xq${mark(ii)}"><span class="xn">${ii + 1}</span>
          ${part.kind === 'listen-write' ? `<button class="big-play sm" data-say="${esc(it[0])}" aria-label="Nghe câu ${ii + 1}">${A.IC_PLAY}</button>` : ''}
          <label class="xlab"><span>${esc(part.kind === 'answer' ? it[0] : it[2])}</span><input class="xin" data-i="${ii}" value="${esc(ans[ii] || '')}" autocomplete="off" autocapitalize="off" spellcheck="false" ${chk ? 'disabled' : ''}></label>
          ${fb(ii, String(it[1]).split('|')[0])}</div>`).join('');
        break;
      case 'look-tick':
        body = part.items.map((it, ii) => `<div class="xq${mark(ii)}"><span class="xn">${ii + 1}</span><span class="xpic">${emo(it[0])}</span><b class="xword">${esc(it[1])}</b>
          <div class="xopts">${[[true, '✓', 'Đúng'], [false, '✗', 'Sai']].map(([v, s, l]) => `<button class="xopt yn${sel(ii, v)}${chk && v === it[2] ? ' right' : ''}" data-i="${ii}" data-b="${v}" ${chk ? 'disabled' : ''} aria-label="${l}">${s}</button>`).join('')}</div></div>`).join('');
        break;
      case 'yes-no':
        body = sc + part.items.map((it, ii) => `<div class="xq${mark(ii)}"><span class="xn">${ii + 1}</span><span class="xsent">${esc(it[0])}</span>
          <div class="xopts">${[[true, 'Yes'], [false, 'No']].map(([v, l]) => `<button class="xopt yn${sel(ii, v)}${chk && v === it[1] ? ' right' : ''}" data-i="${ii}" data-b="${v}" ${chk ? 'disabled' : ''}>${l}</button>`).join('')}</div></div>`).join('');
        break;
      case 'spell':
        body = part.items.map((it, ii) => {
          const word = it[1]; EX.tiles[pi + ':' + ii] = EX.tiles[pi + ':' + ii] || shuffle(word.split('').map((c, k) => [c, k]));
          const used = ans[ii] && ans[ii].u ? ans[ii].u : [];
          const typed = chk ? String(ans[ii] || '') : used.map((k) => word[k]).join('');
          return `<div class="xq${chk ? (typed === word ? ' ok' : ' no') : ''}"><span class="xn">${ii + 1}</span><span class="xpic">${emo(it[0])}</span>
            <div class="xspell"><div class="xslots">${word.split('').map((_, k) => `<span class="xslot">${esc(typed[k] || '')}</span>`).join('')}</div>
            ${chk ? fb(ii, word) : `<div class="xtiles">${EX.tiles[pi + ':' + ii].map(([c, k]) => `<button class="xtile" data-sp="${ii}" data-k="${k}" ${used.includes(k) ? 'disabled' : ''}>${esc(c)}</button>`).join('')}<button class="xtile back" data-spb="${ii}" aria-label="Xóa chữ cuối">⌫</button></div>`}</div></div>`;
        }).join('');
        break;
      case 'read-pick':
        body = part.items.map((it, ii) => `<div class="xq${mark(ii)}"><span class="xn">${ii + 1}</span><span class="xsent">${esc(it[0]).replace('___', `<span class="gblank">${ans[ii] != null ? esc(it[1][ans[ii]]) : '_____'}</span>`)}</span>
          <div class="xopts">${it[1].map((o, k) => `<button class="xopt${sel(ii, k)}${chk && k === it[2] ? ' right' : ''}" data-i="${ii}" data-v="${k}" ${chk ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div></div>`).join('');
        break;
      case 'speak':
        body = part.items.map((it, ii) => `<div class="xq${mark(ii)}"><span class="xn">${ii + 1}</span><span class="xpic big">${emo(it[0])}</span>
          <div class="xspeak"><div class="row"><button class="btn sm" data-say="${esc(it[1])}">${A.IC_PLAY} Nghe câu hỏi</button>${chk ? '' : `<span class="muted">${esc(it[1])}</span>`}</div>
          <div class="row">${SR && !chk ? `<button class="btn sm primary" data-mic="${ii}">${EX.rec === ii ? '⏺️ Đang nghe…' : '🎤 Nói'}</button>` : ''}<input class="xin" data-i="${ii}" value="${esc(ans[ii] || '')}" placeholder="${SR ? 'hoặc gõ câu trả lời' : 'Gõ câu trả lời'}" autocomplete="off" ${chk ? 'disabled' : ''}></div>
          ${chk ? `<div class="xfix">Câu mẫu: <b>${esc(it[3])}</b> ${A.playBtn(it[3])}</div>` : ''}</div></div>`).join('');
        break;
    }
    const [ic, skn] = SK[part.sk];
    const nOk = part.items.filter((it, i) => isRight(part, it, ans[i])).length;
    main.innerHTML = `<div class="view">
      <div class="sec-h"><div><button class="back" data-x="quit">← Thoát đề</button><div class="eyebrow">${esc(ex.title)} · Phần ${pi + 1}/${ex.parts.length}</div>
        <h2><span aria-hidden="true">${ic}</span> ${skn}: ${esc(part.title)}</h2><span class="muted">${esc(part.vi)}</span></div>${chk ? `<span class="pill">${nOk}/${part.items.length} đúng</span>` : `<span class="pill">${nDone}/${part.items.length}</span>`}</div>
      <div class="prog"><i style="width:${(pi / ex.parts.length) * 100}%"></i></div>
      <section class="card xpart">${body}</section>
      <div class="row" style="justify-content:flex-end;margin-top:12px">${chk
        ? `<button class="btn primary" data-x="next">${pi + 1 < ex.parts.length ? 'Phần tiếp →' : 'Xem kết quả 🏁'}</button>`
        : `<button class="btn primary" data-x="check" ${nDone < part.items.length ? 'disabled' : ''}>Kiểm tra</button>`}</div></div>`;

    const $ = (s) => main.querySelector(s), $$ = (s) => main.querySelectorAll(s);
    $('[data-x="quit"]').onclick = () => { EX.cur = null; A.stopSpeak(); rr(); };
    $$('[data-v]').forEach((b) => (b.onclick = () => { ans[+b.dataset.i] = +b.dataset.v; rr(); }));
    $$('[data-b]').forEach((b) => (b.onclick = () => { ans[+b.dataset.i] = b.dataset.b === 'true'; rr(); }));
    $$('.xin').forEach((inp) => (inp.oninput = () => {
      ans[+inp.dataset.i] = inp.value;
      const n = part.items.filter((_, i) => ans[i] != null && ans[i] !== '').length; const c = $('[data-x="check"]'); if (c) c.disabled = n < part.items.length;
      const pill = main.querySelector('.sec-h .pill'); if (pill && !chk) pill.textContent = n + '/' + part.items.length;
    }));
    $$('[data-sp]').forEach((b) => (b.onclick = () => { const ii = +b.dataset.sp, u = (ans[ii] && ans[ii].u) || []; ans[ii] = { u: [...u, +b.dataset.k] };
      const word = part.items[ii][1]; if (ans[ii].u.length < word.length) ans[ii].done = false; rr(); }));
    $$('[data-spb]').forEach((b) => (b.onclick = () => { const ii = +b.dataset.spb, u = ((ans[ii] && ans[ii].u) || []).slice(0, -1); ans[ii] = u.length ? { u } : null; rr(); }));
    $$('[data-mic]').forEach((b) => (b.onclick = () => listen(+b.dataset.mic, ans, rr)));
    const c = $('[data-x="check"]');
    if (c) c.onclick = () => {
      if (part.kind === 'spell') part.items.forEach((it, ii) => { ans[ii] = ans[ii] && ans[ii].u ? ans[ii].u.map((k) => it[1][k]).join('') : ''; });
      EX.checked[pi] = true; A.stopSpeak();
      part.items.forEach((it, ii) => A.answer(isRight(part, it, ans[ii])));
      const ok = part.items.filter((it, ii) => isRight(part, it, ans[ii])).length;
      A.sfx && A.sfx(ok >= part.items.length / 2 ? 'ok' : 'no'); rr();
    };
    const n = $('[data-x="next"]'); if (n) n.onclick = () => { EX.pi++; A.R['thi-thu'](main); window.scrollTo(0, 0); };
    // phần đang trả lời chính tả: ô chữ cái đã điền đủ
    if (part.kind === 'spell' && !chk) {
      const full = part.items.every((it, ii) => ans[ii] && ans[ii].u && ans[ii].u.length === it[1].length);
      if (c) c.disabled = !full;
      const pill = main.querySelector('.sec-h .pill'); if (pill) pill.textContent = part.items.filter((it, ii) => ans[ii] && ans[ii].u && ans[ii].u.length === it[1].length).length + '/' + part.items.length;
    }
  };

  // Nói vào micro (Chrome, Edge…): chép lời nói thành chữ vào ô trả lời
  function listen(ii, ans, rr) {
    if (!SR) return;
    try {
      const r = new SR(); r.lang = 'en-US'; r.interimResults = false; r.maxAlternatives = 3;
      EX.rec = ii; rr();
      r.onresult = (e) => { const alts = [...e.results[0]].map((x) => x.transcript); ans[ii] = alts[0]; EX.recAlt = alts; };
      r.onerror = (e) => { if (e.error === 'not-allowed' || e.error === 'service-not-allowed') A.toast('Hãy cho phép dùng micro, hoặc gõ câu trả lời'); };
      r.onend = () => { EX.rec = null; rr(); };
      r.start();
    } catch (e) { EX.rec = null; A.toast('Không mở được micro, hãy gõ câu trả lời'); rr(); }
  }

  function list(main, rr) {
    const st = store();
    main.innerHTML = `<div class="view">
      <div class="sec-h"><div><div class="eyebrow">Thi thử ${esc(A.LVN)}</div><h2>Làm bài thi như thật</h2></div></div>
      <p class="muted">Mỗi đề có 3 kỹ năng: 🎧 Nghe, 📖 Đọc & Viết, 🗣️ Nói. Làm xong từng phần thì bấm <b>Kiểm tra</b> để xem đáp án. Hết đề, mỗi kỹ năng được chấm từ 1 đến 5 sao. Làm xong đề lần đầu được <b>+40 XP</b>.</p>
      <div class="xlist">${A.EXAMS.map((e) => { const b = st[e.id];
        return `<button class="card xcard" data-ex="${e.id}"><span class="xcic" aria-hidden="true">📝</span><span class="xct"><b>${esc(e.title)}</b>
          <span class="muted">${e.parts.length} phần · ${e.parts.reduce((s, p) => s + p.items.length, 0)} câu</span>
          ${b ? `<span class="xbest">${Object.keys(SK).map((k) => b[k] ? `<span>${SK[k][0]} ${starHtml(stars(b[k][0], b[k][1]))}</span>` : '').join('')}</span>` : '<span class="note">Chưa làm</span>'}</span>
          <span class="btn sm primary">${b ? 'Làm lại' : 'Bắt đầu'}</span></button>`; }).join('')}</div>
      <section class="card"><div class="eyebrow" style="margin-bottom:6px">Mẹo cho phụ huynh</div><p class="muted" style="margin:0">Ngồi cạnh con khi làm bài Nghe và Nói. Phần Nói dùng micro của máy (Chrome, Edge trên máy tính hoặc Android); nếu máy không hỗ trợ, con có thể gõ câu trả lời.</p></section></div>`;
    main.querySelectorAll('[data-ex]').forEach((b) => (b.onclick = () => { EX.cur = b.dataset.ex; EX.pi = 0; EX.ans = {}; EX.checked = {}; EX.tiles = {}; rr(); window.scrollTo(0, 0); }));
  }

  function result(main, ex, rr) {
    const r = scored(ex), st = store(), old = st[ex.id];
    if (!EX.saved) {
      EX.saved = true;
      const best = {}; Object.keys(SK).forEach((k) => { best[k] = !old || !old[k] || r[k][0] / r[k][1] > old[k][0] / old[k][1] ? r[k] : old[k]; });
      st[ex.id] = Object.assign(best, { at: A.dkey() });
      if (A.finish('exam:' + ex.id)) { A.addXp(40, 'làm xong đề thi thử'); A.confetti && A.confetti(); }
      else if (A.onceToday('exam:' + ex.id)) A.addXp(10, 'thi thử'); else A.save();
      A.sfx && A.sfx('win');
    }
    const total = Object.values(r).reduce((s, x) => s + stars(x[0], x[1]), 0);
    main.innerHTML = `<div class="view">
      <div class="sec-h"><div><div class="eyebrow">${esc(ex.title)} · Kết quả</div><h2>${total >= 12 ? 'Xuất sắc! 🏆' : total >= 9 ? 'Giỏi lắm! 🎉' : 'Cố gắng thêm nhé! 💪'}</h2></div></div>
      <section class="card xres">${Object.entries(SK).map(([k, [ic, n]]) => `<div class="xrow"><span class="xric" aria-hidden="true">${ic}</span><b>${n}</b>
        <span class="muted">${r[k][0]}/${r[k][1]} câu đúng</span>${starHtml(stars(r[k][0], r[k][1]))}</div>`).join('')}
        <p class="muted" style="margin:10px 0 0">Tổng ${total}/15 sao. ${total >= 12 ? 'Con đã sẵn sàng cho kỳ thi thật!' : 'Ôn lại từ vựng ở Lộ trình rồi làm lại đề để được nhiều sao hơn.'}</p></section>
      <div class="row" style="justify-content:flex-end;gap:8px;margin-top:12px"><button class="btn" data-x="list">Danh sách đề</button><button class="btn primary" data-x="again">Làm lại đề này</button></div></div>`;
    main.querySelector('[data-x="list"]').onclick = () => { EX.cur = null; EX.saved = false; rr(); };
    main.querySelector('[data-x="again"]').onclick = () => { EX.pi = 0; EX.ans = {}; EX.checked = {}; EX.tiles = {}; EX.saved = false; rr(); window.scrollTo(0, 0); };
  }
})(window.TA1APP);
