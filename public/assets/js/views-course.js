/* Màn hình: Chọn khóa học (#khoa-hoc). Từ trên xuống: khóa đang học → ô test trình độ (bỏ qua được) → lọc theo nhóm
   → các nhóm khóa học → "Học thêm" (chương trình dùng chung: Ngữ pháp, Phonics, Chữ cái & phiên âm, Động từ bất quy tắc).
   Thêm khóa mới: khai báo dữ liệu + LEVELS/LVDESC trong core.js như cũ, rồi thêm một dòng vào COURSE bên dưới (biểu tượng, nhãn).
   Khóa chưa có dữ liệu tự ẩn. SOON: các khóa đang chuẩn bị (chỉ để giới thiệu, không bấm được). */
(function (A) {
  'use strict';
  const esc = A.esc || ((s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));
  const E = (e) => (A.emo ? A.emo(e) : e);
  // Nhóm khóa học: tên, mô tả ngắn, màu
  const FAMS = [
    { id: 'adult', ic: '🧑', name: 'Người lớn', desc: 'Chuẩn châu Âu CEFR từ A1 đến C2', c: '#3D5AFE', s: '#ECEFFF' },
    { id: 'kid', ic: '🧒', name: 'Trẻ em', desc: 'Từ 3 tuổi, theo khung Cambridge', c: '#F0742E', s: '#FFF1E8' },
    { id: 'exam', ic: '🎯', name: 'Luyện thi', desc: 'Ôn thi chứng chỉ, có đề thi thử', c: '#8B5CF6', s: '#F3EDFF' },
    { id: 'prof', ic: '💼', name: 'Chuyên ngành', desc: 'Tiếng Anh cho công việc và đời sống', c: '#0E9F8E', s: '#E6F7F4' }
  ];
  const XF = { id: 'extra', ic: '📚', name: 'Học thêm', desc: 'Dùng chung cho mọi khóa, không đổi khóa đang học', c: '#2FA34A', s: '#E9FFD9' };
  // Thông tin hiển thị từng khóa: biểu tượng, nhãn (độ tuổi / chuẩn)
  const COURSE = {
    a1: ['🌱', 'CEFR A1 · Mới bắt đầu'], a2: ['🌿', 'CEFR A2'], b1: ['🌳', 'CEFR B1'], b2: ['🏔️', 'CEFR B2'], c1: ['🚀', 'CEFR C1'], c2: ['👑', 'CEFR C2'],
    pre: ['🐣', '3–5 tuổi · học cùng bố mẹ'], st: ['⭐', '6–8 tuổi · Cambridge Starters'], mv: ['🚲', '8–10 tuổi · Cambridge Movers'], fl: ['✈️', '10–12 tuổi · Cambridge Flyers'],
    toeic: ['🎯', 'Mục tiêu 990 điểm · đầu vào B1'], kt: ['🧮', 'Đầu vào A2 · 11 chặng'], it: ['💻', 'Đầu vào A2 · cơ bản'], dl: ['🧳', 'Đầu vào A2 · điểm đến Việt Nam'], gt: ['💬', 'Đầu vào A1 · tình huống đời sống']
  };
  // A1–C2: 6 giai đoạn cây đậu xanh (hình chung với cây Bé Mầm, img/pre/chu/grow-<i>.webp; chưa có thì emoji)
  const CEFR = ['a1', 'a2', 'b1', 'b2', 'c1', 'c2'], GROWN = new Set((window.PRE_IMG || {})._chu || []);
  const cic = (x) => { const i = CEFR.indexOf(x.k);
    return i >= 0 && GROWN.has('grow-' + i) ? `<img class="kreal" src="/assets/img/pre/chu/grow-${i}.webp" alt="" draggable="false">` : E(x.ic); };
  const SOON = [];
  const CS = { fam: 'all', test: null };
  const home = () => A.go(A.PRE ? 'be-mam' : 'hom-nay');

  const list = () => Object.keys(A.LEVELS).filter((k) => A.BYLV[k] && A.BYLV[k].length).map((k) => {
    const ts = A.BYLV[k], words = ts.flatMap((t) => t.words), learned = words.filter((w) => A.S.learned[w.key]).length;
    const [ic, tag] = COURSE[k] || ['📘', ''];
    return { k, name: A.LEVELS[k], desc: A.LVDESC[k] || '', ic, tag, fam: A.famOf(k), learned, words: words.length, pct: words.length ? Math.round((learned / words.length) * 100) : 0 };
  });

  /* ---------- Test trình độ: làm một lần cho cả web ----------
     Chọn Người lớn (A1 → C2) hoặc Trẻ em (Bé Mầm → Flyers). Đi từ trình độ thấp nhất lên: mỗi trình độ 4 câu từ vựng của chính trình độ đó,
     đúng ≥ 3 là "vững" thì lên tiếp; gặp trình độ chưa vững thì dừng, đó là trình độ nên học (vững hết thì nên học trình độ cao nhất).
     Kết quả lưu localStorage['ta1-placement'] = {fam, rec, res, at}; bấm "Bỏ qua" lưu {skip: 1} để ẩn ô gợi ý (vẫn làm được sau). */
  const NEED = { toeic: 'b1', kt: 'a2', it: 'a2', dl: 'a2', gt: 'a1' }; // trình độ đầu vào nên có của khóa luyện thi/chuyên ngành
  const PER = 4, PASS = 3;
  let PT = {}; try { PT = JSON.parse(localStorage.getItem('ta1-placement') || '{}'); } catch (e) {}
  if (!PT.rec && !PT.skip) PT = {}; // bản cũ (mỗi khóa một kết quả) bỏ qua
  const savePT = () => { try { localStorage.setItem('ta1-placement', JSON.stringify(PT)); } catch (e) {} };
  const ladderOf = (fam) => Object.keys(A.LEVELS).filter((x) => A.famOf(x) === fam && A.BYLV[x] && A.BYLV[x].length);
  const isKid = (lv) => A.famOf(lv) === 'kid';
  const goodPic = (w) => w.img && w.img[0] !== '#';
  function makeQs(lv) {
    const pool = A.shuffle(A.BYLV[lv].flatMap((t) => t.words)), out = [], used = new Set();
    for (const w of pool) {
      if (out.length >= PER) break;
      const key = w.en.toLowerCase(); if (used.has(key)) continue;
      if (isKid(lv)) { // nghe (và đọc) rồi chọn hình
        if (!goodPic(w)) continue;
        const ds = A.shuffle(pool.filter((d) => goodPic(d) && d.img !== w.img && d.en.toLowerCase() !== key));
        const opts = []; ds.forEach((d) => { if (opts.length < 3 && !opts.some((o) => o.img === d.img)) opts.push(d); });
        if (opts.length < 3) continue;
        out.push({ lv, kind: 'pic', w, say: w.en, opts: A.shuffle([w, ...opts]) });
      } else {
        const re = new RegExp('\\b' + w.en.replace(/[.*+?^${}()|[\]\\]/g, (m) => '\\' + m) + '\\b', 'i');
        const gap = out.length % 2 === 1 && w.ex && re.test(w.ex) && w.en.split(' ').length <= 2;
        if (gap) {
          const ds = A.shuffle(pool.filter((d) => d.en.toLowerCase() !== key && !re.test(d.en))).slice(0, 3);
          if (ds.length < 3) continue;
          out.push({ lv, kind: 'gap', w, text: w.ex.replace(re, '_____'), opts: A.shuffle([w, ...ds]), label: (o) => o.en });
        } else {
          const ds = []; A.shuffle(pool).forEach((d) => { if (ds.length < 3 && d.vi !== w.vi && d.en.toLowerCase() !== key && !ds.some((o) => o.vi === d.vi)) ds.push(d); });
          if (ds.length < 3) continue;
          out.push({ lv, kind: 'mean', w, text: w.en, opts: A.shuffle([w, ...ds]), label: (o) => o.vi });
        }
      }
      used.add(key);
    }
    return out;
  }
  const startTest = (fam) => { CS.test = { fam, ladder: ladderOf(fam), i: 0, res: {}, qs: [], qi: 0, right: 0, pick: null, rec: null }; nextBlock(); };
  const nextBlock = () => { const T = CS.test; T.qs = makeQs(T.ladder[T.i]); T.qi = 0; T.right = 0; T.pick = null; };
  const endBlock = () => {
    const T = CS.test, lv = T.ladder[T.i], ok = T.right >= PASS; T.res[lv] = [T.right, T.qs.length];
    if (ok && T.i < T.ladder.length - 1) { T.i++; return nextBlock(); }
    T.rec = lv; T.top = ok;
    PT = { fam: T.fam, rec: lv, top: ok ? 1 : 0, res: T.res, at: new Date().toISOString().slice(0, 10) }; savePT();
    if (A.sfx) A.sfx('win');
  };
  // Mở bài test từ nơi khác (màn chào người mới…)
  A.placement = () => { CS.test = { who: 1 }; A.go('khoa-hoc'); };

  function renderTest(main) {
    const T = CS.test, N = (k) => esc(A.LEVELS[k]);
    const head = `<div class="sec-h"><div><button class="back" data-x="t-back">← Chọn khóa học</button><div class="eyebrow">Test trình độ</div>
      <h2>${T.who ? 'Ai sẽ học?' : T.fam === 'kid' ? 'Trẻ em' : 'Người lớn'}</h2>
      <span class="muted">Bài test nhanh bằng từ vựng, 3–5 phút, chỉ để gợi ý khóa vừa sức. Không tính điểm, không ảnh hưởng tiến độ.</span></div></div>`;
    if (T.who) {
      main.innerHTML = `<div class="view crs-view">${head}<div class="crs-who">
        <button class="crs-whob" data-fam="adult" style="--cc:${FAMS[0].c};--cs:${FAMS[0].s}"><span class="crs-ic" aria-hidden="true">${E('🧑')}</span><b>Người lớn</b><small>Từ mới bắt đầu (A1) đến thành thạo (C2)</small></button>
        <button class="crs-whob" data-fam="kid" style="--cc:${FAMS[1].c};--cs:${FAMS[1].s}"><span class="crs-ic" aria-hidden="true">${E('🧒')}</span><b>Trẻ em</b><small>Bé nghe và chọn hình, bố mẹ ngồi cạnh</small></button></div></div>`;
      return;
    }
    if (T.rec) {
      const r = T.rec, L = T.ladder, ri = L.indexOf(r), prev = ri > 0 ? L[ri - 1] : null;
      const d = T.top ? 'Bạn trả lời tốt cả trình độ cao nhất. Học khóa này để giữ phong độ và mở rộng vốn từ.'
        : prev ? `Bạn đã vững ${N(prev)}. Học ${N(r)} sẽ vừa sức và tiến bộ nhanh nhất.` : `Bắt đầu từ ${N(r)} là vừa sức nhất, đi từ từng bước nhỏ.`;
      // khóa luyện thi/chuyên ngành đủ nền: trình độ đầu vào đã vững
      const solid = (k) => T.res[k] && T.res[k][0] >= PASS;
      const more = T.fam === 'adult' ? Object.keys(NEED).filter((c) => A.LEVELS[c] && A.BYLV[c] && A.BYLV[c].length && solid(NEED[c]) && NEED[c] !== 'a1') : [];
      main.innerHTML = `<div class="view crs-view">${head}<section class="card crs-res"><div class="eyebrow">Kết quả</div><h3>Bạn nên học: ${N(r)}</h3><p>${d}</p>
        <div class="crs-lvres">${L.filter((k) => T.res[k]).map((k) => { const [n, t] = T.res[k]; return `<div class="${n >= PASS ? 'ok' : 'no'}"><b>${N(k)}</b><span>${n}/${t}</span><small>${n >= PASS ? 'Vững' : 'Chưa vững'}</small></div>`; }).join('')}</div>
        ${more.length ? `<p class="muted">Bạn cũng đủ nền để học: ${more.map((c) => `<button class="chip" data-crs="${c}">${N(c)}</button>`).join(' ')}</p>` : ''}
        <div class="row"><button class="btn primary" data-crs="${r}">${r === A.LV ? 'Học tiếp' : 'Học'} ${N(r)} →</button><button class="btn" data-x="t-back">Xem tất cả khóa học</button><button class="btn ghost" data-x="t-again">Làm lại</button></div>
        <p class="note">Kết quả dựa trên một số ít câu từ vựng nên chỉ là gợi ý. Học thử vài ngày, thấy quá dễ hay quá khó thì đổi khóa bất cứ lúc nào.</p></section></div>`;
      return;
    }
    const q = T.qs[T.qi]; if (!q) { endBlock(); return renderTest(main); }
    const opt = (o, j) => { const st = T.pick == null ? '' : o === q.w ? ' right' : j === T.pick ? ' wrong' : '';
      return q.kind === 'pic' ? `<button class="opt crs-pic${st}" data-o="${j}" ${T.pick != null ? 'disabled' : ''} aria-label="Hình ${j + 1}">${A.pic(o, 'lg')}</button>`
        : `<button class="opt${st}" data-o="${j}" ${T.pick != null ? 'disabled' : ''}>${esc(q.label(o))}</button>`; };
    main.innerHTML = `<div class="view crs-view">${head}<section class="card crs-q-card">
      <div class="crs-prog"><span class="crs-steps">${T.ladder.map((k, i) => `<i class="${i < T.i ? 'ok' : i === T.i ? 'now' : ''}">${N(k)}</i>`).join('')}</span><small class="muted">Câu ${T.qi + 1}/${T.qs.length} · mức ${N(q.lv)}</small></div>
      ${q.kind === 'pic' ? `<p class="crs-ask">Nghe và chọn hình đúng ${A.playBtn(q.say)}</p>${q.lv === 'pre' ? '' : `<p class="crs-word">${esc(q.say)}</p>`}`
        : q.kind === 'gap' ? `<p class="crs-ask">Chọn từ điền vào chỗ trống</p><p class="crs-word sm">${esc(q.text)}</p>`
        : `<p class="crs-ask">Từ này nghĩa là gì? ${A.playBtn(q.text)}</p><p class="crs-word">${esc(q.text)}</p>`}
      <div class="opts${q.kind === 'pic' ? ' crs-pics' : ''}">${q.opts.map(opt).join('')}</div>
      <div class="row" style="justify-content:space-between;margin-top:12px"><button class="btn ghost" data-x="t-skip" ${T.pick != null ? 'hidden' : ''}>Không biết, bỏ qua</button>
        ${T.pick != null ? '<button class="btn primary" data-x="t-next">Tiếp →</button>' : ''}</div></section></div>`;
    if (q.kind === 'pic' && T.pick == null && !q.said) { q.said = 1; A.speak(q.say); }
  }

  /* ---------- Thẻ ---------- */
  const card = (x, f) => `<div class="crs${x.k === A.LV ? ' on' : ''}" style="--cc:${f.c};--cs:${f.s}">
      <span class="crs-ic" aria-hidden="true">${cic(x)}</span>
      <span class="crs-b"><b>${esc(x.name)}${PT.rec === x.k ? ' <span class="crs-rec">Hợp với bạn</span>' : ''}</b><small class="crs-tag">${esc(x.tag)}</small><span class="crs-d">${esc(x.desc)}</span>
        ${x.learned ? `<span class="crs-bar" aria-label="Đã học ${x.pct}%"><i style="width:${Math.max(3, x.pct)}%"></i></span><small class="muted">Đã học ${x.learned}/${x.words} từ</small>` : ''}</span>
      <button class="crs-go" data-crs="${x.k}">${x.k === A.LV ? 'Đang học ✓' : x.learned ? 'Học tiếp →' : 'Bắt đầu →'}</button></div>`;
  const xcard = ([ic, name, tag, desc, go, btn, done, total], f = XF) => `<div class="crs" style="--cc:${f.c};--cs:${f.s}"><span class="crs-ic" aria-hidden="true">${E(ic)}</span>
      <span class="crs-b"><b>${name}</b><small class="crs-tag">${tag}</small><span class="crs-d">${desc}</span>
        ${done ? `<span class="crs-bar"><i style="width:${Math.max(3, Math.round(done / total * 100))}%"></i></span><small class="muted">Đã xong ${done}/${total} bài</small>` : ''}</span>
      <button class="crs-go" data-go="${go}">${btn}</button></div>`;
  // Đề thi thử của mọi khóa (#luyen-thi, views-exam.js): đứng đầu nhóm Luyện thi
  const examCard = () => A.EXAM_TOTAL && A.EXAM_TOTAL() ? ['📝', 'Đề thi thử', `${A.EXAM_TOTAL()} đề · mọi khóa`, 'Đề mô phỏng Cambridge A1–C2, Starters, Movers, Flyers, TOEIC và bài kiểm tra các khóa chuyên ngành. Có đáp án, lời thoại, điểm ước tính.', 'luyen-thi', 'Vào làm đề →'] : null;
  const extras = () => {
    const G = A.GRAMMAR || [], gd = G.filter((x) => A.S.fin['gram:' + x.id]).length;
    return [
      G.length && ['📐', 'Ngữ pháp tiếng Anh', `${G.length} bài · A1 → B2`, 'Từ các thì cơ bản đến câu bị động, câu tường thuật, mệnh đề quan hệ, cụm động từ. Giải thích tiếng Việt, ví dụ có đọc mẫu, 6 câu luyện tập mỗi bài.', 'ngu-phap', gd ? 'Học tiếp →' : 'Bắt đầu →', gd, G.length],
      window.PH_STATIONS && ['🚂', 'Phonics Easy', 'Đọc theo âm · cho bé từ 4 tuổi và người mới bắt đầu', 'Nhìn chữ đọc được từ cùng chuyến tàu Easy Express.', 'phonics', 'Lên tàu →'],
      ['🔤', 'Chữ cái & phiên âm', '26 chữ cái · 44 âm IPA', 'Bảng chữ cái, đánh vần tên và email, đọc phiên âm, đuôi -s/-es, -ed.', 'bang-chu-cai', 'Mở →'],
      ['📋', 'Động từ bất quy tắc', `${(window.A1_IRR || '').trim().split('\n').length} động từ · V1, V2, V3`, 'Bảng đầy đủ có nghĩa, nghe phát âm, học theo nhóm dễ nhớ và luyện gõ.', 'dong-tu-bat-quy-tac', 'Mở →']
    ].filter(Boolean);
  };

  A.R['khoa-hoc'] = (main) => {
    const rr = () => A.R['khoa-hoc'](main);
    if (CS.test) {
      renderTest(main);
      const T = CS.test;
      main.querySelectorAll('[data-x="t-back"]').forEach((b) => (b.onclick = () => { CS.test = null; A.stopSpeak(); rr(); scrollTo(0, 0); }));
      main.querySelectorAll('[data-fam]').forEach((b) => (b.onclick = () => { startTest(b.dataset.fam); rr(); }));
      const ag = main.querySelector('[data-x="t-again"]'); if (ag) ag.onclick = () => { startTest(T.fam); rr(); };
      main.querySelectorAll('[data-o]').forEach((b) => (b.onclick = () => { const q = T.qs[T.qi]; T.pick = +b.dataset.o; const ok = q.opts[T.pick] === q.w; if (ok) T.right++; if (A.sfx) A.sfx(ok ? 'ok' : 'no'); rr(); }));
      const sk = main.querySelector('[data-x="t-skip"]'); if (sk) sk.onclick = () => { T.pick = -1; rr(); };
      const nx = main.querySelector('[data-x="t-next"]'); if (nx) nx.onclick = () => { T.qi++; T.pick = null; rr(); };
      main.querySelectorAll('[data-crs]').forEach((b) => (b.onclick = () => { const k = b.dataset.crs; CS.test = null; if (k === A.LV) home(); else A.setLevel(k); }));
      return;
    }
    const all = list(), cur = all.find((x) => x.k === A.LV), cf = FAMS.find((f) => f.id === (cur && cur.fam)) || FAMS[0];
    const show = (id) => CS.fam === 'all' || CS.fam === id;
    const fams = FAMS.filter((f) => show(f.id)).map((f) => ({ f, items: all.filter((x) => x.fam === f.id), soon: SOON.filter((s) => s[2] === f.id) })).filter((g) => g.items.length || g.soon.length);
    const recName = PT.rec && A.LEVELS[PT.rec];
    const testBox = PT.rec && recName
      ? `<section class="crs-pt done"><span class="crs-ic" aria-hidden="true">${E('🧪')}</span><div><b>Kết quả test: nên học ${esc(recName)}</b><small class="muted">Làm ngày ${esc(PT.at.split('-').reverse().join('/'))}</small></div>
          <div class="crs-pt-acts">${PT.rec !== A.LV ? `<button class="btn sm primary" data-crs="${PT.rec}">Học ${esc(recName)} →</button>` : ''}<button class="btn sm ghost" data-x="pt">Làm lại</button></div></section>`
      : PT.skip ? ''
      : `<section class="crs-pt"><span class="crs-ic" aria-hidden="true">${E('🧪')}</span><div><b>Chưa biết nên học khóa nào?</b><small class="muted">Làm bài test 3–5 phút để web gợi ý khóa vừa sức. Không bắt buộc.</small></div>
          <div class="crs-pt-acts"><button class="btn sm primary" data-x="pt">Làm bài test</button><button class="btn sm ghost" data-x="pt-skip">Bỏ qua</button></div></section>`;
    main.innerHTML = `<div class="view crs-view">
      <div class="sec-h"><div><div class="eyebrow">Chọn khóa học</div><h2>Bạn muốn học gì?</h2>
        <span class="muted">${all.length} khóa miễn phí. Đổi khóa lúc nào cũng được: điểm, chuỗi ngày và từ đã thuộc vẫn giữ nguyên.</span></div></div>
      ${cur ? `<section class="crs-now" style="--cc:${cf.c};--cs:${cf.s}"><span class="crs-ic big" aria-hidden="true">${cic(cur)}</span>
        <div><div class="eyebrow">Đang học</div><h3>${esc(cur.name)}</h3>
          <span class="crs-bar"><i style="width:${Math.max(3, cur.pct)}%"></i></span><small class="muted">Đã học ${cur.learned}/${cur.words} từ (${cur.pct}%)</small></div>
        <button class="btn primary" data-x="home">Học tiếp →</button></section>` : ''}
      ${testBox}
      <div class="chips crs-chips" role="group" aria-label="Lọc theo nhóm"><button class="chip" data-cf="all" aria-pressed="${CS.fam === 'all'}">Tất cả</button>${[...FAMS.filter((f) => all.some((x) => x.fam === f.id)), XF].map((f) => `<button class="chip" data-cf="${f.id}" aria-pressed="${CS.fam === f.id}"><span aria-hidden="true">${E(f.ic)}</span> ${f.name}</button>`).join('')}${PT.skip ? `<button class="chip" data-x="pt"><span aria-hidden="true">${E('🧪')}</span> Test trình độ</button>` : ''}</div>
      ${fams.map(({ f, items, soon }) => `<section class="crs-fam">
        <div class="crs-fh" style="--cc:${f.c}"><h3><span aria-hidden="true">${E(f.ic)}</span> ${f.name}</h3><span class="muted">${f.desc}</span></div>
        <div class="crs-grid">${f.id === 'exam' && examCard() ? xcard(examCard(), f) : ''}${items.map((x) => card(x, f)).join('')}${soon.map(([ic, n]) => `<div class="crs soon" style="--cc:${f.c};--cs:${f.s}"><span class="crs-ic" aria-hidden="true">${E(ic)}</span><span class="crs-b"><b>${esc(n)}</b><span class="crs-d">Đang chuẩn bị</span></span><span class="crs-go">Sắp có</span></div>`).join('')}</div>
      </section>`).join('')}
      ${show('extra') ? `<section class="crs-fam"><div class="crs-fh" style="--cc:${XF.c}"><h3><span aria-hidden="true">${E(XF.ic)}</span> ${XF.name}</h3><span class="muted">${XF.desc}</span></div>
        <div class="crs-grid">${extras().map(xcard).join('')}</div></section>` : ''}
    </div>`;
    main.querySelectorAll('[data-cf]').forEach((b) => (b.onclick = () => { CS.fam = b.dataset.cf; rr(); }));
    main.querySelectorAll('[data-crs]').forEach((b) => (b.onclick = () => { if (b.dataset.crs === A.LV) home(); else A.setLevel(b.dataset.crs); }));
    main.querySelectorAll('[data-x="pt"]').forEach((b) => (b.onclick = () => { CS.test = { who: 1 }; rr(); scrollTo(0, 0); }));
    const sk = main.querySelector('[data-x="pt-skip"]'); if (sk) sk.onclick = () => { PT = { skip: 1 }; savePT(); rr(); };
    const hm = main.querySelector('[data-x="home"]'); if (hm) hm.onclick = home;
  };
})(window.TA1APP);
