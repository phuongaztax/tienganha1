/* Màn hình Học → Chữ cái & phiên âm (#bang-chu-cai), dùng chung mọi trình độ. Dữ liệu: data/chung/alphabet.js.
   4 phần: bảng chữ cái (+ đánh vần tên/email), bảng phiên âm IPA 44 âm, quy tắc cần nhớ (ký hiệu, đuôi -s/-ed), luyện tập
   (nghe chọn chữ cái, đọc phiên âm chọn từ; mỗi câu đúng +2 XP, gọi A.answer). Bấm vào ô nào cũng nghe được (giọng đọc AI). */
(function (A) {
  'use strict';
  const { esc, shuffle, playBtn } = A;
  const ABC = window.A1_ABC || [], CONF = window.A1_ABC_CONFUSE || [], IPA = window.A1_IPA || [];
  const RULES = window.A1_IPA_RULES || [], ENDS = window.A1_ENDINGS || [];
  const emo = (t) => (A.emo ? A.emo(t) : esc(t));
  const V = { tab: 'abc', spell: '', quiz: null };
  const TABS = [['abc', '🔤', 'Bảng chữ cái'], ['ipa', '🗣️', 'Phiên âm IPA'], ['rule', '📌', 'Cần nhớ'], ['quiz', '🎯', 'Luyện tập']];

  // Đọc tên chữ cái: viết hoa và có dấu chấm để giọng đọc không đọc "a" thành mạo từ
  const sayLetter = (L) => L + '.';
  // Đánh vần một chuỗi: từng ký tự cách nhau bằng dấu phẩy để giọng đọc ngắt nghỉ
  const SYM = { '@': 'at', '.': 'dot', '-': 'dash', '_': 'underscore', ' ': 'space' };
  const spellText = (s) => [...s.trim()].slice(0, 60).map((c) => SYM[c] || (/[a-z]/i.test(c) ? c.toUpperCase() : /\d/.test(c) ? c : '')).filter(Boolean).join(', ');

  function abcHtml() {
    return `<section class="card"><p>Tiếng Anh có <b>26 chữ cái</b>: 5 nguyên âm <b>A, E, I, O, U</b> và 21 phụ âm. Bấm vào chữ để nghe tên chữ, bấm 🔊 để nghe từ ví dụ.
      Cách đọc tiếng Việt chỉ để gợi nhớ, hãy nghe giọng đọc để phát âm cho chuẩn.</p>
      <div class="abc-grid">${ABC.map(([L, name, vi, w, ipa, mean, e]) => `<div class="abc-card${'AEIOU'.includes(L) ? ' vowel' : ''}">
        <button class="abc-l" data-say="${sayLetter(L)}" aria-label="Nghe chữ ${L}">${L}<small>${L.toLowerCase()}</small></button>
        <span class="abc-n">${esc(name)}</span><span class="abc-vi">≈ ${esc(vi)}</span>
        <span class="abc-w"><span class="abc-e" aria-hidden="true">${emo(e)}</span><b>${esc(w)}</b>${playBtn(w)}</span>
        <span class="abc-m">${esc(ipa)} · ${esc(mean)}</span></div>`).join('')}</div></section>
      <section class="card"><h3>Những chữ hay đọc nhầm</h3>
        <p class="note">Các chữ cùng nhóm có tên đọc gần giống nhau, khi nghe ai đó đánh vần qua điện thoại rất dễ nhầm. Bấm từng chữ để so sánh.</p>
        <div class="abc-conf">${[['A', 'H', 'J', 'K', 'cùng âm /eɪ/'], ['B', 'C', 'D', 'E', 'G', 'P', 'T', 'V', 'cùng âm /iː/ (Z giọng Mỹ cũng vậy)'], ['E', 'I', 'E đọc "i", I đọc "ai"'], ['G', 'J', 'G /dʒiː/, J /dʒeɪ/'], ['M', 'N', 'em / en'], ['Q', 'U', 'W', 'cùng âm /juː/']]
          .map((g) => { const t = g.pop(); return `<div class="abc-cg">${g.map((L) => `<button class="chip" data-say="${sayLetter(L)}">${L}</button>`).join('')}<span class="note">${esc(t)}</span></div>`; }).join('')}</div></section>
      <section class="card"><h3>Đánh vần tên, email của bạn</h3>
        <p class="note">Khi đặt phòng, gọi tổng đài hay điền giấy tờ, bạn thường phải đánh vần tên và email. Gõ vào đây để nghe cách đánh vần (@ = "at", dấu chấm = "dot").</p>
        <div class="row abc-sp"><input id="ta1-spell" maxlength="60" value="${esc(V.spell)}" placeholder="vd: Nguyen Van An hoặc an.nguyen@gmail.com" autocomplete="off" spellcheck="false">
          <button class="btn primary" data-x="spell">🔊 Đánh vần</button></div>
        <p class="abc-out" data-x="spell-out" aria-live="polite">${V.spell ? esc(spellText(V.spell)) : ''}</p></section>`;
  }

  function ipaHtml() {
    return `<section class="card"><p>Phiên âm quốc tế <b>IPA</b> ghi lại cách đọc của từ, có trong mọi từ điển và trong bộ từ vựng của web (ví dụ <b>cat /kæt/</b>).
      Tiếng Anh có <b>44 âm</b>: 12 nguyên âm đơn, 8 nguyên âm đôi, 24 phụ âm. Học thuộc bảng này là đọc được mọi từ mới.
      Ô có dấu <span class="ipa-hard-k">khó</span> là âm người Việt hay đọc sai. Bấm vào ô để nghe từ ví dụ.</p></section>
      ${IPA.map((g) => `<section class="card"><h3>${esc(g.name)}</h3><p class="note">${esc(g.sub)}</p>
        <div class="ipa-grid">${g.items.map(([sym, tip, ex, hard]) => `<div class="ipa-card${hard ? ' hard' : ''}">
          <button class="ipa-s" data-say="${esc(ex[0][0])}" aria-label="Âm /${esc(sym)}/, nghe từ ${esc(ex[0][0])}">/${esc(sym)}/</button>${hard ? '<span class="ipa-hard-k">khó</span>' : ''}
          <div class="ipa-ex">${ex.map(([w, ip, m]) => `<span>${playBtn(w)}<b>${esc(w)}</b> <span class="ipa">${esc(ip)}</span> <span class="muted">${esc(m)}</span></span>`).join('')}</div>
          <p class="ipa-tip">${esc(tip)}</p></div>`).join('')}</div></section>`).join('')}`;
  }

  function ruleHtml() {
    return `<section class="card"><h3>Ký hiệu trong phiên âm</h3>
      <div class="ad-tw"><table class="ad-t rule-t"><tbody>${RULES.map(([s, t, ex]) => `<tr><td class="rule-s">${esc(s)}</td><td>${esc(t)}<br><span class="ipa">${esc(ex)}</span></td></tr>`).join('')}</tbody></table></div></section>
      ${ENDS.map((g) => `<section class="card"><h3>${esc(g.t)}</h3><div class="ad-tw"><table class="ad-t rule-t"><thead><tr><th>Đọc là</th><th>Khi từ kết thúc bằng âm</th><th>Ví dụ</th></tr></thead>
        <tbody>${g.rows.map(([s, when, ex]) => `<tr><td class="rule-s">${esc(s)}</td><td>${esc(when)}</td><td>${ex.map(([w, ip]) => `<span class="rule-ex">${playBtn(w)}<b>${esc(w)}</b> <span class="ipa">${esc(ip)}</span></span>`).join('')}</td></tr>`).join('')}</tbody></table></div>
        <p class="note">${esc(g.note || '')}</p></section>`).join('')}
      <section class="card"><h3>Mẹo cho người Việt</h3><ul class="abc-tips">
        <li><b>Đừng nuốt âm cuối:</b> white /waɪt/ khác why /waɪ/; bike /baɪk/ khác buy /baɪ/. Tiếng Anh rất nhiều từ kết thúc bằng phụ âm.</li>
        <li><b>Âm dài và âm ngắn khác nghĩa:</b> sheep /ʃiːp/ (con cừu) và ship /ʃɪp/ (con tàu); full /fʊl/ và fool /fuːl/.</li>
        <li><b>Trọng âm đặt sai thì người nghe khó hiểu:</b> hotel /həʊˈtel/, banana /bəˈnɑːnə/, photograph /ˈfəʊtəɡrɑːf/. Khi học từ mới, nhìn dấu ˈ trong phiên âm.</li>
        <li><b>Âm không có trong tiếng Việt</b> (/θ/ /ð/ /æ/ /ʃ/ /ʒ/ /z/ /r/) cần tập riêng: xem mục <a href="#phat-am">Luyện → Phát âm</a>.</li></ul></section>`;
  }

  /* ---------- luyện tập ---------- */
  const WORDS = (() => { const m = new Map(); IPA.forEach((g) => g.items.forEach(([, , ex]) => ex.forEach(([w, ip, vi]) => { if (!m.has(w)) m.set(w, { w, ip, vi }); })));
    ABC.forEach((r) => { if (!m.has(r[3]) && !/\s/.test(r[3])) m.set(r[3], { w: r[3], ip: r[4], vi: r[5] }); }); return [...m.values()]; })();
  function newQuiz(kind) {
    const N = 10;
    const rounds = kind === 'letter'
      ? shuffle(ABC.map((r) => r[0])).slice(0, N).map((L) => { const grp = CONF.filter((g) => g.includes(L)).flat();
          const pool = [...new Set(grp.length > 3 ? grp : grp.concat(ABC.map((r) => r[0])))].filter((x) => x !== L);
          return { ans: L, say: sayLetter(L), opts: shuffle([L, ...shuffle(pool).slice(0, 3)]) }; })
      : shuffle(WORDS).slice(0, N).map((x) => ({ ans: x.w, ip: x.ip, vi: x.vi, opts: shuffle([x.w, ...shuffle(WORDS.filter((y) => y.w !== x.w)).slice(0, 3).map((y) => y.w)]) }));
    V.quiz = { kind, rounds, i: 0, right: 0, done: false };
  }
  function quizHtml() {
    const q = V.quiz;
    if (!q) return `<section class="card"><h3>👂 Nghe chọn chữ cái</h3><p>Giọng đọc AI đọc tên một chữ cái, bạn chọn đúng chữ. Các lựa chọn là những chữ dễ nghe nhầm. 10 câu, mỗi câu đúng <b>+2 XP</b>.</p>
        <button class="btn primary" data-q="letter">Bắt đầu</button></section>
      <section class="card"><h3>👀 Đọc phiên âm</h3><p>Nhìn phiên âm IPA, chọn từ đúng. Bài này giúp bạn tự đọc được từ mới trong từ điển. 10 câu, mỗi câu đúng <b>+2 XP</b>.</p>
        <button class="btn primary" data-q="ipa">Bắt đầu</button></section>`;
    if (q.i >= q.rounds.length) return `<section class="card" style="text-align:center"><div class="score-big">${q.right}/${q.rounds.length}</div>
      <p class="muted">${q.right >= 8 ? 'Rất tốt!' : q.right >= 5 ? 'Khá rồi, luyện thêm chút nữa nhé!' : 'Xem lại bảng rồi thử lại nhé!'}</p>
      <div class="row" style="justify-content:center"><button class="btn primary" data-q="${q.kind}">Làm lại</button><button class="btn" data-x="qback">Chọn bài khác</button></div></section>`;
    const r = q.rounds[q.i];
    const head = q.kind === 'letter'
      ? `<div class="q-say"><button class="big-play" data-say="${esc(r.say)}" aria-label="Nghe lại">${A.IC_PLAY}</button><div><b>Câu ${q.i + 1}/${q.rounds.length}:</b> bạn nghe thấy chữ nào?</div></div>`
      : `<div><b>Câu ${q.i + 1}/${q.rounds.length}:</b> phiên âm này là của từ nào?</div><div class="quiz-ipa">${esc(r.ip)}</div>`;
    return `<section class="card">${head}
      <div class="opts${q.kind === 'letter' ? ' abc-opts' : ''}" style="margin-top:12px">${r.opts.map((o) => `<button class="opt" data-a="${esc(o)}">${esc(o)}</button>`).join('')}</div>
      <div class="fb"></div><div class="row" style="justify-content:space-between"><button class="btn ghost" data-x="qback">Thoát</button><button class="btn primary" data-x="qnext" hidden>Tiếp</button></div></section>`;
  }

  A.R['bang-chu-cai'] = (main) => {
    const rr = () => { const y = window.scrollY; A.R['bang-chu-cai'](main); window.scrollTo(0, y); };
    const body = V.tab === 'ipa' ? ipaHtml() : V.tab === 'rule' ? ruleHtml() : V.tab === 'quiz' ? quizHtml() : abcHtml();
    main.innerHTML = `<div class="view abc">
      <a class="back" href="#khoa-hoc">← Kỹ năng đọc</a>
      <div class="sec-h"><div><div class="eyebrow">Kỹ năng đọc</div><h2>Bảng chữ cái & phiên âm cần nhớ</h2></div></div>
      <div class="seg shop-tabs">${TABS.map(([k, ic, n]) => `<button data-t="${k}" aria-pressed="${V.tab === k}"><span aria-hidden="true">${ic}</span> ${n}</button>`).join('')}</div>
      ${body}</div>`;
    const on = (s, f) => main.querySelectorAll(s).forEach((b) => (b.onclick = () => f(b)));
    on('[data-t]', (b) => { V.tab = b.dataset.t; rr(); });
    const sp = main.querySelector('[data-x="spell"]');
    if (sp) { const inp = main.querySelector('#ta1-spell'), out = main.querySelector('[data-x="spell-out"]');
      const go = () => { V.spell = inp.value; const t = spellText(V.spell); out.textContent = t; if (t) A.speak(t, { rate: 0.8 }); else A.toast('Hãy gõ tên hoặc email'); };
      sp.onclick = go; inp.onkeydown = (e) => { if (e.key === 'Enter') go(); }; }
    on('[data-q]', (b) => { newQuiz(b.dataset.q); rr(); const r = V.quiz.rounds[0]; if (r.say) A.speak(r.say); });
    on('[data-x="qback"]', () => { V.quiz = null; rr(); });
    on('[data-a]', (b) => { const q = V.quiz, r = q.rounds[q.i]; if (q.done) return; q.done = true; const ok = b.dataset.a === r.ans;
      main.querySelectorAll('[data-a]').forEach((x) => { x.disabled = true; if (x.dataset.a === r.ans) x.classList.add('right'); }); if (!ok) b.classList.add('wrong');
      const f = main.querySelector('.fb'); f.className = 'fb ' + (ok ? 'ok' : 'no');
      f.textContent = (ok ? 'Đúng rồi! ' : 'Chưa đúng. ') + (q.kind === 'letter' ? `Đó là chữ ${r.ans}.` : `${r.ans} ${r.ip}: ${r.vi}`);
      A.answer(ok); if (ok) { q.right++; A.addXp(2); }
      if (q.kind === 'ipa') A.speak(r.ans);
      if (q.i === q.rounds.length - 1) A.track('abc');
      main.querySelector('[data-x="qnext"]').hidden = false; });
    on('[data-x="qnext"]', () => { const q = V.quiz; q.i++; q.done = false; rr(); const r = q.rounds[q.i]; if (r && r.say) A.speak(r.say); });
  };
})(window.TA1APP);
