/* Màn hình: Hôm nay, Lộ trình, Từ vựng, Ôn tập */
(function (A) {
  'use strict';
  const { esc, dkey, addDays, weekDays, shuffle, playBtn } = A;
  A.pref = { topic: null };
  A.onTopicLink = (tid) => { A.pref.topic = tid; };
  A.bump = (k) => { A.S.flags[k] = (A.S.flags[k] || 0) + 1; A.save(); };
  const cnt = (k) => A.S.flags[k] || 0;

  /* ---------- Lộ trình A1 ---------- */
  // Thứ tự học: từ cơ bản nhất (chào hỏi, đại từ, số) tới mở rộng; xen 3 ngày ôn tập và 1 ngày tổng kết.
  const ORDER = ['chao-hoi', 'dai-tu', 'so-dem', 'mau-sac', 'gia-dinh', 'quoc-gia', 'thoi-gian', 'thang-nam', 'co-the', 'quan-ao', '#1',
    'do-an', 'do-uong', 'nha-cua', 'dong-tu-1', 'thoi-tiet', 'thanh-pho', 'giao-thong', 'nghe-nghiep', 'truong-hoc', 'van-phong', '#2',
    'mua-sam', 'so-thich', 'dong-tu-2', 'dong-vat', 'thien-nhien', 'cam-xuc', 'suc-khoe', 'tinh-tu', 'gioi-tu', 'trang-tu', '#3',
    'giai-tri', 'hoc-tap-2', 'cuoc-song', 'dong-tu-3', 'tinh-tu-2', 'giao-tiep-y-kien', 'do-an-2', '#4'];
  A.TOPICS.forEach((t) => { if (!ORDER.includes(t.id)) ORDER.splice(ORDER.length - 1, 0, t.id); });
  const usedStories = new Set();
  const PATH = [];
  let dlgI = 0;
  ORDER.forEach((id) => {
    if (id[0] === '#') { const n = +id.slice(1); PATH.push({ day: PATH.length + 1, review: n, title: n === 4 ? 'Tổng kết A1' : 'Ôn tập tổng hợp ' + n }); return; }
    const t = A.TMAP[id]; if (!t) return;
    let extra;
    const st = A.STORIES.find((s) => s.topics.includes(t.id) && !usedStories.has(s.id));
    if (st) { usedStories.add(st.id); extra = { type: 'story', id: st.id, title: st.title }; }
    else { const d = A.DIALOGUES[dlgI++ % A.DIALOGUES.length]; extra = { type: 'dlg', id: d.id, title: d.title }; }
    PATH.push({ day: PATH.length + 1, topic: t.id, title: t.name, extra });
  });
  A.PATH = PATH;

  function tasksOf(p) {
    if (p.review) {
      const n = p.review;
      return [
        { label: `Nghe hiểu tổng hợp (lần ${n})`, desc: 'Một lượt Nghe hiểu chủ đề "Tất cả", đúng từ 7/10', ok: cnt('quizAll') >= n, go: 'nghe', topic: 'all' },
        { label: `Trò chơi tổng hợp (lần ${n})`, desc: 'Chơi một trò bất kỳ với chủ đề "Tất cả"', ok: cnt('gameAll') >= n, go: 'tro-choi', topic: 'all' },
        { label: `Chép chính tả (lần ${n})`, desc: 'Hoàn thành một lượt chép chính tả', ok: cnt('dict') >= n, go: 'chinh-ta' },
        { label: 'Ôn hết từ đến hạn', desc: 'Không còn từ nào chờ ôn trong hộp Leitner', ok: Object.keys(A.S.learned).length > 0 && A.dueWords().length === 0, go: 'on-tap' }
      ];
    }
    const t = A.TMAP[p.topic], n = A.topicLearned(p.topic);
    return [
      { label: `Học thuộc ${t.words.length} từ "${t.name}"`, desc: `Đã thuộc ${n}/${t.words.length}`, ok: n === t.words.length, go: 'tu-vung', topic: p.topic },
      { label: 'Nghe hiểu chủ đề này', desc: 'Đúng từ 7/10 câu', ok: !!A.S.flags['quiz:' + p.topic], go: 'nghe', topic: p.topic },
      { label: 'Chơi một trò chơi từ vựng', desc: 'Ghép cặp, xếp chữ hoặc điền từ', ok: !!A.S.flags['game:' + p.topic], go: 'tro-choi', topic: p.topic },
      p.extra.type === 'story'
        ? { label: `Đọc truyện "${p.extra.title}"`, desc: 'Đọc và trả lời câu hỏi', ok: !!A.S.fin['story:' + p.extra.id], go: 'truyen', story: p.extra.id }
        : { label: `Luyện hội thoại "${p.extra.title}"`, desc: 'Nghe hoặc nhập vai rồi bấm "Tôi đã luyện xong"', ok: !!A.S.fin['dlg:' + p.extra.id], go: 'giao-tiep', dlg: p.extra.id }
    ];
  }
  const dayDone = (p) => tasksOf(p).every((t) => t.ok);
  A.currentDay = () => { const i = PATH.findIndex((p) => !dayDone(p)); return i === -1 ? PATH.length + 1 : i + 1; };
  let openDay = null;

  A.R['lo-trinh'] = (main) => {
    const cur = A.currentDay();
    if (openDay) {
      const p = PATH[openDay - 1], ts = tasksOf(p);
      main.innerHTML = `<div class="view">
        <div><button class="back" data-x="back">← Toàn bộ lộ trình</button></div>
        <div class="today-day"><div class="daynum">${p.day}</div><div><div class="eyebrow">Ngày ${p.day} / ${PATH.length}</div><h2 style="font-size:1.4rem">${esc(p.title)}</h2></div></div>
        <div style="display:grid;gap:10px">${ts.map((t, i) => `<div class="task${t.ok ? ' ok' : ''}"><span class="ck">${t.ok ? '✓' : ''}</span><div class="tx"><b>${esc(t.label)}</b><span>${esc(t.desc)}</span></div><button class="btn${t.ok ? '' : ' primary'}" data-task="${i}">${t.ok ? 'Làm lại' : 'Làm ngay'}</button></div>`).join('')}</div>
        ${dayDone(p) ? `<div class="banner">Xong ngày ${p.day}! ${p.day < PATH.length ? 'Ngày tiếp theo đã mở.' : 'Bạn đã hoàn thành lộ trình A1.'}</div>` : ''}
      </div>`;
      main.querySelector('[data-x="back"]').onclick = () => { openDay = null; A.route(); };
      main.querySelectorAll('[data-task]').forEach((b) => (b.onclick = () => {
        const t = ts[+b.dataset.task];
        if (t.topic) A.pref.topic = t.topic;
        if (t.story) A.pref.story = t.story;
        if (t.dlg) A.pref.dlg = t.dlg;
        A.go(t.go);
      }));
      return;
    }
    const doneN = PATH.filter(dayDone).length;
    main.innerHTML = `<div class="view">
      <div class="sec-h"><div><div class="eyebrow">Lộ trình ${PATH.length} ngày</div><h2>Từ con số 0 đến A1</h2></div><span class="muted">${doneN}/${PATH.length} ngày hoàn thành</span></div>
      <div class="prog"><i style="width:${doneN / PATH.length * 100}%"></i></div>
      <p class="muted">Mỗi ngày gồm 4 việc nhỏ, khoảng 15 phút. Xong ngày này thì ngày sau mở ra. Bạn vẫn có thể học tự do ở các mục khác.</p>
      <div class="path">${PATH.map((p) => { const ts = tasksOf(p), lock = p.day > cur, d = dayDone(p);
        return `<button class="pday${d ? ' done' : ''}${p.day === cur ? ' cur' : ''}${lock ? ' lock' : ''}" data-day="${p.day}" ${lock ? 'aria-disabled="true"' : ''}>
          <span class="d">NGÀY ${p.day}${lock ? ' · khóa' : ''}</span><b>${p.topic ? A.TMAP[p.topic].icon + ' ' : ''}${esc(p.title)}</b>
          <span class="dots">${ts.map((t) => `<i class="${t.ok ? 'on' : ''}"></i>`).join('')}</span></button>`; }).join('')}</div>
    </div>`;
    main.querySelectorAll('[data-day]').forEach((b) => (b.onclick = () => { const d = +b.dataset.day; if (d > cur) { A.toast('Hoàn thành ngày ' + cur + ' để mở khóa'); return; } openDay = d; A.route(); }));
  };
  A.openPathDay = (d) => { openDay = d; };

  /* ---------- Hôm nay ---------- */
  A.R['hom-nay'] = (main) => {
    const S = A.S, t = dkey(), today = S.day[t] || 0, goal = S.goal || 50, pct = Math.min(1, today / goal), C = 2 * Math.PI * 46;
    const due = A.dueWords().length, learned = Object.keys(S.learned).length;
    const wd = weekDays(), names = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
    const cd = A.currentDay(), p = PATH[cd - 1];
    main.innerHTML = `<div class="view">
    ${A.guestBanner()}
    <div class="home-grid">
      <section class="card">
        <div class="eyebrow">Mục tiêu hôm nay</div>
        <div class="goal" style="margin-top:8px">
          <svg class="ring" viewBox="0 0 110 110" role="img" aria-label="${today} trên ${goal} XP"><circle class="bg" cx="55" cy="55" r="46"/><circle class="fg" cx="55" cy="55" r="46" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pct)}" transform="rotate(-90 55 55)"/><text x="55" y="53" text-anchor="middle" font-size="22">${today}</text><text x="55" y="72" text-anchor="middle" font-size="11" style="fill:var(--muted)">/ ${goal} XP</text></svg>
          <div style="flex:1;min-width:200px"><h2 style="font-size:1.35rem">${today >= goal ? 'Xong mục tiêu rồi. <span class="mark">Giỏi lắm!</span>' : today ? 'Đang học tốt, cố thêm chút nữa.' : `Chào ${esc(A.CFG.userName || 'bạn')}, học <span class="mark">15 phút</span> nhé.`}</h2>
          <div class="row" style="margin-top:12px">${p ? `<button class="btn primary" data-x="today">Học ngày ${cd}</button>` : ''}${due ? `<button class="btn hl" data-go="on-tap">Ôn ${due} từ</button>` : ''}<button class="btn" data-go="gia-su">Chat với gia sư AI</button></div></div>
        </div>
        <div class="stats">
          <div class="stat"><b>${A.curStreak()}</b><span>ngày liên tiếp</span></div>
          <div class="stat"><b>${learned}</b><span>/ ${A.ALLW.length} từ đã thuộc</span></div>
          <div class="stat"><b>${A.weekXp()}</b><span>XP tuần này</span></div>
        </div>
        <div class="week">${wd.map((k, i) => `<div class="wd${S.day[k] ? ' on' : ''}${k === t ? ' today' : ''}"><i title="${S.day[k] || 0} XP"></i>${names[i]}</div>`).join('')}</div>
      </section>
      <section class="card">
        <div class="eyebrow">Lộ trình hôm nay</div>
        ${p ? `<div class="today-day" style="margin-top:10px"><div class="daynum">${cd}</div><div><b style="font-size:1.05rem">${esc(p.title)}</b><div class="muted" style="font-size:.88rem">Ngày ${cd} / ${PATH.length}</div></div></div>
        <div style="display:grid;gap:6px;margin-top:12px">${tasksOf(p).map((x) => `<div class="row" style="flex-wrap:nowrap"><span class="dots"><i class="${x.ok ? 'on' : ''}"></i></span><span style="font-size:.92rem${x.ok ? ';text-decoration:line-through;color:var(--muted)' : ''}">${esc(x.label)}</span></div>`).join('')}</div>`
        : '<p style="margin-top:10px">Bạn đã xong lộ trình A1. Hãy tiếp tục ôn tập và chat với gia sư AI mỗi ngày.</p>'}
        <div class="prog" style="margin-top:14px"><i style="width:${(cd - 1) / PATH.length * 100}%"></i></div>
      </section>
    </div>
    ${A.syncNote ? `<div class="warn">${esc(A.syncNote)}</div>` : ''}
    <section class="view" style="gap:12px">
      <div class="sec-h"><h2>Mẹo học ít nhớ nhiều</h2></div>
      <div class="tips">${A.TIPS.map((x, i) => `<article class="tip"><div class="n">Mẹo ${i + 1}</div><h3>${esc(x[0])}</h3><p>${esc(x[1])}</p></article>`).join('')}</div>
    </section>
    ${A.synth ? '' : '<div class="warn">Trình duyệt này không hỗ trợ giọng đọc. Hãy dùng Chrome, Edge hoặc Safari bản mới.</div>'}
    </div>`;
    const b = main.querySelector('[data-x="today"]'); if (b) b.onclick = () => { openDay = cd; A.go('lo-trinh'); };
  };

  /* ---------- Từ vựng ---------- */
  const FC = { topic: null, i: 0, flip: false, q: '' };
  A.R['tu-vung'] = (main) => {
    if (A.pref.topic && A.pref.topic !== 'all') { FC.topic = A.pref.topic; FC.i = 0; FC.flip = false; } A.pref.topic = null;
    if (!FC.topic) return topicGrid(main);
    const tp = A.TMAP[FC.topic], w = tp.words[FC.i] || tp.words[0], n = A.topicLearned(tp.id);
    main.innerHTML = `<div class="view">
    <div class="sec-h"><div><button class="back" data-x="back">← Tất cả chủ đề</button><h2>${tp.icon} ${esc(tp.name)}</h2></div><span class="muted">${n}/${tp.words.length} từ đã thuộc</span></div>
    <div class="fc-wrap">
      <section class="card flash">
        <div>
          <div class="row" style="justify-content:space-between"><span class="muted" style="font-size:.85rem">Thẻ ${FC.i + 1} / ${tp.words.length}</span>${A.S.learned[w.key] ? '<span class="muted" style="font-size:.85rem">Đã thuộc</span>' : ''}</div>
          <div style="margin-top:6px">${A.pic(w, 'xl')}</div>
          <div class="word" style="margin-top:6px">${esc(w.en)}</div>
          <div class="row" style="margin-top:4px"><span class="ipa">${esc(w.ipa)}</span>${playBtn(w.en)}${playBtn(w.en, { slow: 1 })}</div>
        </div>
        ${FC.flip ? `<div class="backside"><div class="vi"><span class="mark">${esc(w.vi)}</span></div>
          <div class="ex">${playBtn(w.ex)}<p><span class="t">${esc(w.ex)}</span><br><span class="muted">${esc(w.exvi)}</span></p></div></div>`
          : '<button class="btn" data-x="flip" style="justify-content:center">Cố nhớ nghĩa, rồi lật thẻ</button>'}
        <div class="row" style="justify-content:space-between">
          <button class="btn ghost" data-x="prev" ${FC.i === 0 ? 'disabled' : ''}>Trước</button>
          <div class="row">${A.S.learned[w.key] ? '' : '<button class="btn good" data-x="know">Đã thuộc</button>'}<button class="btn primary" data-x="next">${FC.i === tp.words.length - 1 ? 'Xong chủ đề' : 'Tiếp'}</button></div>
        </div>
      </section>
      <section class="card"><div class="row" style="justify-content:space-between;margin-bottom:8px"><span class="eyebrow">Danh sách từ</span>${n < tp.words.length ? '<button class="btn ghost" data-x="all" style="padding:4px 8px;font-size:.82rem">Đánh dấu thuộc hết</button>' : ''}</div>
        <div class="wlist">${tp.words.map((x, i) => `<div class="row" style="flex-wrap:nowrap;gap:4px"><button class="wi${i === FC.i ? ' cur' : ''}" data-wi="${i}"><span class="dot${A.S.learned[x.key] ? ' on' : ''}"></span>${A.pic(x, 'sm')}<span class="en">${esc(x.en)}</span><span class="vv">${esc(x.vi)}</span></button>${playBtn(x.en)}</div>`).join('')}</div>
      </section>
    </div>
    <div class="row"><button class="btn" data-go="tro-choi" data-topic="${tp.id}">Chơi trò chơi với chủ đề này</button><button class="btn" data-go="nghe" data-topic="${tp.id}">Kiểm tra nghe</button></div>
    </div>`;
    const $ = (s) => main.querySelector(s), rerender = () => A.R['tu-vung'](main);
    $('[data-x="back"]').onclick = () => { FC.topic = null; rerender(); };
    main.querySelectorAll('[data-wi]').forEach((b) => (b.onclick = () => { FC.i = +b.dataset.wi; FC.flip = false; rerender(); A.speak(tp.words[FC.i].en); }));
    if ($('[data-x="flip"]')) $('[data-x="flip"]').onclick = () => { FC.flip = true; rerender(); A.speak(w.ex); };
    $('[data-x="prev"]').onclick = () => { FC.i--; FC.flip = false; rerender(); A.speak(tp.words[FC.i].en); };
    $('[data-x="next"]').onclick = () => {
      if (FC.i < tp.words.length - 1) { FC.i++; FC.flip = false; rerender(); A.speak(tp.words[FC.i].en); }
      else { A.toast('Xong chủ đề! Kiểm tra nghe nhé'); A.pref.topic = tp.id; A.go('nghe'); }
    };
    if ($('[data-x="know"]')) $('[data-x="know"]').onclick = () => { if (A.learn(w.key)) A.addXp(5, 'từ mới'); A.renderTabs('tu-vung'); $('[data-x="next"]').click(); };
    if ($('[data-x="all"]')) $('[data-x="all"]').onclick = () => { let k = 0; tp.words.forEach((x) => { if (A.learn(x.key)) k++; }); if (k) A.addXp(k * 2, k + ' từ'); A.renderTabs('tu-vung'); rerender(); };
  };
  function topicGrid(main) {
    const q = FC.q.trim().toLowerCase();
    const res = q ? A.ALLW.filter((w) => w.en.toLowerCase().includes(q) || w.vi.toLowerCase().includes(q)).slice(0, 30) : [];
    main.innerHTML = `<div class="view">
      <div class="sec-h"><div><div class="eyebrow">Từ vựng A1</div><h2>${A.TOPICS.length} chủ đề · ${A.ALLW.length} từ</h2></div><span class="muted">${Object.keys(A.S.learned).length} từ đã thuộc</span></div>
      <div class="card search"><label class="eyebrow" for="ta1-q">Tra từ nhanh</label><input id="ta1-q" type="text" placeholder="Gõ tiếng Anh hoặc tiếng Việt, ví dụ: coffee, bệnh viện" value="${esc(FC.q)}" style="margin-top:6px">
        ${q ? `<div class="results">${res.length ? res.map((w) => `<div class="row" style="flex-wrap:nowrap;gap:4px"><button class="wi" data-open="${esc(w.key)}"><span class="dot${A.S.learned[w.key] ? ' on' : ''}"></span>${A.pic(w, 'sm')}<span class="en">${esc(w.en)}</span><span class="ipa" style="font-size:.85rem">${esc(w.ipa)}</span><span class="vv">${esc(w.vi)} · ${esc(A.TMAP[w.topic].name)}</span></button>${playBtn(w.en)}</div>`).join('') : '<p class="muted">Không tìm thấy từ này trong bộ A1.</p>'}</div>` : ''}
      </div>
      <div class="topics">${A.TOPICS.map((t) => { const n = A.topicLearned(t.id);
        return `<button class="topic" data-tp="${t.id}"><span class="ic" aria-hidden="true">${t.icon}</span><b>${esc(t.name)}</b><span>${n}/${t.words.length} từ</span><span class="prog"><i style="width:${n / t.words.length * 100}%"></i></span></button>`; }).join('')}</div>
    </div>`;
    const inp = main.querySelector('#ta1-q');
    inp.oninput = () => { FC.q = inp.value; const pos = inp.selectionStart; topicGrid(main); const n = main.querySelector('#ta1-q'); n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} };
    main.querySelectorAll('[data-tp]').forEach((b) => (b.onclick = () => { FC.topic = b.dataset.tp; FC.i = 0; FC.flip = false; A.R['tu-vung'](main); }));
    main.querySelectorAll('[data-open]').forEach((b) => (b.onclick = () => { const w = A.WMAP[b.dataset.open]; FC.topic = w.topic; FC.i = A.TMAP[w.topic].words.indexOf(w); FC.flip = true; FC.q = ''; A.R['tu-vung'](main); A.speak(w.en); }));
  }

  /* ---------- Ôn tập Leitner ---------- */
  const RV = { queue: null, show: false, n: 0 };
  A.R['on-tap'] = (main) => {
    const counts = [1, 2, 3, 4, 5].map((b) => Object.values(A.S.learned).filter((v) => v.b === b).length);
    const due = A.dueWords();
    let body;
    if (RV.queue && RV.queue.length) {
      const w = A.WMAP[RV.queue[0]];
      body = `<div class="rv"><span class="muted">Còn ${RV.queue.length} từ</span>${A.pic(w, 'lg')}<div class="word">${esc(w.en)}</div><div class="row">${playBtn(w.en)}<span class="ipa">${esc(w.ipa)}</span></div>
        ${RV.show ? `<div style="font-size:1.2rem;font-weight:600"><span class="mark">${esc(w.vi)}</span></div><p class="muted">${esc(w.ex)}<br>${esc(w.exvi)}</p>
        <div class="row"><button class="btn" data-x="forgot" style="color:var(--bad)">Quên rồi</button><button class="btn good" data-x="remember">Nhớ</button></div>`
        : '<p class="muted">Cố nhớ nghĩa trước khi lật.</p><button class="btn primary" data-x="reveal">Xem nghĩa</button>'}</div>`;
    } else if (RV.queue) body = `<div class="rv"><h3 style="font-size:1.3rem">Xong lượt ôn hôm nay!</h3><p class="muted">Bạn đã ôn ${RV.n} từ. Hẹn gặp lại vào lịch ôn tiếp theo.</p><button class="btn primary" data-go="tu-vung">Học thêm từ mới</button></div>`;
    else if (due.length) body = `<div class="rv"><h3 style="font-size:1.3rem">Có <span class="mark">${due.length} từ</span> đến hạn ôn</h3><p class="muted">Mỗi từ nhớ đúng +5 XP.</p><button class="btn primary" data-x="start">Bắt đầu ôn</button></div>`;
    else body = `<div class="empty">${Object.keys(A.S.learned).length ? 'Chưa có từ nào đến hạn. Quay lại vào ngày mai nhé.' : 'Chưa có từ để ôn. Ở mục Từ vựng, bấm "Đã thuộc" để thêm từ vào hộp ôn tập.'}</div>`;
    main.innerHTML = `<div class="view">
      <div class="sec-h"><div><div class="eyebrow">Ôn tập ngắt quãng</div><h2>Hộp ghi nhớ Leitner</h2></div></div>
      <section class="card"><div class="boxes">${counts.map((c, i) => `<div class="box"><span>Hộp ${i + 1}</span><b>${c}</b><span>ôn sau ${A.INTERVALS[i + 1]} ngày</span></div>`).join('')}</div>
      <p class="note" style="margin-top:10px">Nhớ đúng thì từ lên hộp cao hơn và lâu hơn mới phải ôn. Quên thì quay về Hộp 1.</p></section>
      <section class="card">${body}</section></div>`;
    const $ = (s) => main.querySelector(s), rr = () => A.R['on-tap'](main);
    const next = () => { RV.show = false; RV.n++; A.renderTabs('on-tap'); rr(); if (RV.queue.length) A.speak(A.WMAP[RV.queue[0]].en); };
    if ($('[data-x="start"]')) $('[data-x="start"]').onclick = () => { RV.queue = shuffle(due); RV.show = false; RV.n = 0; rr(); A.speak(A.WMAP[RV.queue[0]].en); };
    if ($('[data-x="reveal"]')) $('[data-x="reveal"]').onclick = () => { RV.show = true; rr(); };
    if ($('[data-x="remember"]')) $('[data-x="remember"]').onclick = () => { const k = RV.queue.shift(), v = A.S.learned[k]; v.b = Math.min(5, v.b + 1); v.due = addDays(dkey(), A.INTERVALS[v.b]); A.addXp(5); next(); };
    if ($('[data-x="forgot"]')) $('[data-x="forgot"]').onclick = () => { const k = RV.queue.shift(), v = A.S.learned[k]; v.b = 1; v.due = addDays(dkey(), 1); RV.queue.push(k); A.save(); RV.n--; next(); };
  };
})(window.TA1APP);
