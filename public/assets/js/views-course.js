/* Màn hình: Khóa học (#khoa-hoc): danh mục mọi khóa học (trình độ) chia theo nhóm, có lọc và tìm kiếm.
   Thêm khóa mới: khai báo dữ liệu + LEVELS/LVDESC trong core.js như cũ, rồi thêm một dòng vào COURSE bên dưới (biểu tượng, nhãn).
   Khóa chưa có dữ liệu tự ẩn. SOON: các khóa đang chuẩn bị (chỉ để giới thiệu, không bấm được). */
(function (A) {
  'use strict';
  const esc = A.esc || ((s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));
  // Nhóm khóa học: tên, mô tả ngắn, màu
  const FAMS = [
    { id: 'adult', ic: '🧑', name: 'Người lớn', desc: 'Lộ trình chuẩn châu Âu CEFR từ A1 đến C2', c: '#3D5AFE', s: '#ECEFFF' },
    { id: 'kid', ic: '🧒', name: 'Trẻ em', desc: 'Từ 3 tuổi, theo khung Cambridge Pre-A1 đến Flyers', c: '#F0742E', s: '#FFF1E8' },
    { id: 'exam', ic: '🎯', name: 'Luyện thi', desc: 'Ôn thi chứng chỉ, có đề thi thử', c: '#8B5CF6', s: '#F3EDFF' },
    { id: 'prof', ic: '💼', name: 'Chuyên ngành', desc: 'Tiếng Anh cho công việc cụ thể', c: '#0E9F8E', s: '#E6F7F4' }
  ];
  // Thông tin hiển thị từng khóa: biểu tượng, nhãn (độ tuổi / chuẩn)
  const COURSE = {
    a1: ['🌱', 'CEFR A1 · Mới bắt đầu'], a2: ['🌿', 'CEFR A2'], b1: ['🌳', 'CEFR B1'], b2: ['🏔️', 'CEFR B2'], c1: ['🚀', 'CEFR C1'], c2: ['👑', 'CEFR C2'],
    pre: ['🐣', '3–5 tuổi · học cùng bố mẹ'], st: ['⭐', '6–8 tuổi · Cambridge Starters'], mv: ['🚲', '8–10 tuổi · Cambridge Movers'], fl: ['✈️', '10–12 tuổi · Cambridge Flyers'],
    toeic: ['🎯', 'Mục tiêu 990 điểm'], kt: ['🧮', 'Đầu vào A2 · 11 chặng'], it: ['💻', 'Đầu vào A2 · cơ bản'], dl: ['🧳', 'Đầu vào A2 · điểm đến Việt Nam'], gt: ['💬', 'Đầu vào A1 · tình huống đời sống']
  };
  // A1–C2: 6 giai đoạn cây đậu xanh (hình chung với cây Bé Mầm, img/pre/chu/grow-<i>.webp; chưa có thì emoji)
  const CEFR = ['a1', 'a2', 'b1', 'b2', 'c1', 'c2'], GROWN = new Set((window.PRE_IMG || {})._chu || []);
  const cic = (x) => { const i = CEFR.indexOf(x.k);
    return i >= 0 && GROWN.has('grow-' + i) ? `<img class="kreal" src="/assets/img/pre/chu/grow-${i}.webp" alt="" draggable="false">` : (A.emo ? A.emo(x.ic) : x.ic); };
  const SOON = [];
  const fold = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  const CS = { fam: 'all', q: '', test: null };

  const list = () => Object.keys(A.LEVELS).filter((k) => A.BYLV[k] && A.BYLV[k].length).map((k) => {
    const ts = A.BYLV[k], words = ts.flatMap((t) => t.words), learned = words.filter((w) => A.S.learned[w.key]).length;
    const [ic, tag] = COURSE[k] || ['📘', ''];
    return { k, name: A.LEVELS[k], desc: A.LVDESC[k] || '', ic, tag, fam: A.famOf(k), topics: ts.length, words: words.length, learned, pct: words.length ? Math.round((learned / words.length) * 100) : 0 };
  });

  const card = (x, f) => `<div class="crs${x.k === A.LV ? ' on' : ''}" style="--cc:${f.c};--cs:${f.s}">
      <span class="crs-ic" aria-hidden="true">${cic(x)}</span>
      <span class="crs-b"><b>${esc(x.name)}</b><small class="crs-tag">${esc(x.tag)}</small><span class="crs-d">${esc(x.desc)}</span>
        <small class="muted">${x.topics} chủ đề · ${x.words} từ${x.learned ? ` · đã học ${x.learned}` : ''}</small>
        ${x.learned ? `<span class="crs-bar" aria-label="Đã học ${x.pct}%"><i style="width:${Math.max(3, x.pct)}%"></i></span>` : ''}</span>
      ${LAST[x.k] ? `<small class="crs-last">🧪 Test lần trước: nên học <b>${esc(A.LEVELS[LAST[x.k]] || '')}</b></small>` : ''}
      <span class="crs-acts"><button class="crs-go" data-crs="${x.k}">${x.k === A.LV ? 'Đang học' : x.learned ? 'Học tiếp →' : 'Bắt đầu →'}</button>
        <button class="crs-test" data-test="${x.k}">🧪 Test trình độ</button></span></div>`;

  /* ---------- Test trình độ ----------
     Thang trình độ theo nhóm; khóa luyện thi/chuyên ngành dùng thang người lớn, bắt đầu từ trình độ đầu vào (NEED).
     Mỗi trình độ 4 câu từ vựng của chính trình độ đó, đúng ≥ 3 là "vững". Vững thì lên trình độ trên, chưa vững thì xuống trình độ dưới,
     tối đa 4 trình độ (16 câu). Trình độ nên học = trình độ thấp nhất chưa vững (ngay trên trình độ cuối cùng còn vững). */
  const NEED = { toeic: 'b1', kt: 'a2', it: 'a2', dl: 'a2', gt: 'a1' };
  const PER = 4, PASS = 3, MAXLV = 4;
  let LAST = {}; try { LAST = JSON.parse(localStorage.getItem('ta1-placement') || '{}'); } catch (e) {}
  const ladderOf = (k) => { const fam = A.famOf(k) === 'kid' ? 'kid' : 'adult';
    return Object.keys(A.LEVELS).filter((x) => A.famOf(x) === fam && A.BYLV[x] && A.BYLV[x].length); };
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
  const startTest = (course) => {
    const ladder = ladderOf(course), start = ladder.indexOf(NEED[course] || course);
    CS.test = { course, ladder, i: start < 0 ? 0 : start, dir: 0, n: 0, res: {}, qs: [], qi: 0, right: 0, pick: null, rec: null };
    nextBlock();
  };
  const nextBlock = () => { const T = CS.test; T.qs = makeQs(T.ladder[T.i]); T.qi = 0; T.right = 0; T.pick = null; T.n++; };
  const endBlock = () => {
    const T = CS.test, lv = T.ladder[T.i], ok = T.right >= PASS; T.res[lv] = [T.right, T.qs.length];
    if (!T.dir) T.dir = ok ? 1 : -1;
    const step = T.i + T.dir, more = step >= 0 && step < T.ladder.length && T.n < MAXLV;
    if (T.dir > 0) { if (ok && more) { T.i = step; return nextBlock(); } T.rec = ok ? T.ladder[Math.min(T.i + 1, T.ladder.length - 1)] : lv; T.top = ok && T.i === T.ladder.length - 1; }
    else { if (!ok && more) { T.i = step; return nextBlock(); } T.rec = ok ? T.ladder[T.i + 1] : lv; }
    LAST[T.course] = T.rec; try { localStorage.setItem('ta1-placement', JSON.stringify(LAST)); } catch (e) {}
    if (A.sfx) A.sfx('win');
  };
  function advice(T) {
    const N = (k) => esc(A.LEVELS[k]), c = T.course, r = T.rec, L = T.ladder;
    if (NEED[c]) { const need = NEED[c];
      return L.indexOf(r) > L.indexOf(need)
        ? { t: `Bạn đủ nền để học ${N(c)}`, d: `Khóa ${N(c)} cần đầu vào khoảng ${N(need)}, bạn đã vững mức này. Muốn học thêm tiếng Anh tổng quát thì hợp với ${N(r)}.`, go: [c, r] }
        : { t: `Nên học ${N(r)} trước`, d: `Khóa ${N(c)} cần đầu vào khoảng ${N(need)}. Bạn học ${N(r)} trước, xong rồi vào ${N(c)} sẽ dễ theo hơn.`, go: [r, c] }; }
    if (T.top) return { t: `Bạn đã rất vững, có thể học ${N(r)}`, d: 'Bạn trả lời tốt cả trình độ cao nhất. Học khóa này để giữ phong độ và mở rộng vốn từ.', go: [r] };
    if (r === c) return { t: `Khóa ${N(c)} vừa sức bạn`, d: 'Bạn biết một phần từ vựng của khóa này, học tiếp sẽ tiến bộ nhanh. Bắt đầu thôi!', go: [c] };
    return L.indexOf(r) > L.indexOf(c)
      ? { t: `Bạn có thể học khóa cao hơn: ${N(r)}`, d: `Bạn đã nắm khá tốt từ vựng ${N(c)}. Khóa ${N(r)} sẽ giúp bạn tiến bộ hơn; vẫn có thể học ${N(c)} để ôn chắc.`, go: [r, c] }
      : { t: `Nên bắt đầu từ ${N(r)}`, d: `Khóa ${N(c)} hơi khó lúc này. Học ${N(r)} trước rồi lên dần sẽ đỡ nản hơn.`, go: [r, c] };
  }
  function renderTest(main) {
    const T = CS.test, c = T.course;
    const head = `<div class="sec-h"><div><button class="back" data-x="t-back">← Khóa học</button><div class="eyebrow">Test trình độ</div><h2>${esc(A.LEVELS[c])}</h2>
      <span class="muted">Bài test nhanh bằng từ vựng, khoảng 2–4 phút, chỉ để tham khảo. Không tính điểm, không ảnh hưởng tiến độ.</span></div></div>`;
    if (T.rec) { const a = advice(T);
      main.innerHTML = `<div class="view crs-view">${head}<section class="card crs-res"><div class="eyebrow">Kết quả</div><h3>${a.t}</h3><p>${a.d}</p>
        <div class="crs-lvres">${T.ladder.filter((k) => T.res[k]).map((k) => { const [r, n] = T.res[k]; return `<div class="${r >= PASS ? 'ok' : 'no'}"><b>${esc(A.LEVELS[k])}</b><span>${r}/${n}</span><small>${r >= PASS ? 'Vững' : 'Chưa vững'}</small></div>`; }).join('')}</div>
        <div class="row">${a.go.map((k, i) => `<button class="btn${i ? '' : ' primary'}" data-crs="${k}">${k === A.LV ? 'Học tiếp' : 'Học'} ${esc(A.LEVELS[k])} →</button>`).join('')}<button class="btn ghost" data-x="t-again">Làm lại</button></div>
        <p class="note">Kết quả dựa trên một số ít câu từ vựng nên chỉ là gợi ý. Học thử vài ngày, thấy quá dễ hay quá khó thì đổi khóa bất cứ lúc nào.</p></section></div>`;
      return; }
    const q = T.qs[T.qi]; if (!q) { endBlock(); return renderTest(main); }
    const total = Math.min(MAXLV, T.ladder.length) * PER, done = (T.n - 1) * PER + T.qi;
    const opt = (o, j) => { const st = T.pick == null ? '' : o === q.w ? ' right' : j === T.pick ? ' wrong' : '';
      return q.kind === 'pic' ? `<button class="opt crs-pic${st}" data-o="${j}" ${T.pick != null ? 'disabled' : ''} aria-label="Hình ${j + 1}">${A.pic(o, 'lg')}</button>`
        : `<button class="opt${st}" data-o="${j}" ${T.pick != null ? 'disabled' : ''}>${esc(q.label(o))}</button>`; };
    main.innerHTML = `<div class="view crs-view">${head}<section class="card crs-q-card">
      <div class="crs-prog"><span class="crs-bar"><i style="width:${Math.max(4, Math.round(done / total * 100))}%"></i></span><small class="muted">Câu ${T.qi + 1}/${T.qs.length} · mức ${esc(A.LEVELS[q.lv])}</small></div>
      ${q.kind === 'pic' ? `<p class="crs-ask">Nghe và chọn hình đúng ${A.playBtn(q.say)}</p>${A.PRE || q.lv === 'pre' ? '' : `<p class="crs-word">${esc(q.say)}</p>`}`
        : q.kind === 'gap' ? `<p class="crs-ask">Chọn từ điền vào chỗ trống</p><p class="crs-word sm">${esc(q.text)}</p>`
        : `<p class="crs-ask">Từ này nghĩa là gì? ${A.playBtn(q.text)}</p><p class="crs-word">${esc(q.text)}</p>`}
      <div class="opts${q.kind === 'pic' ? ' crs-pics' : ''}">${q.opts.map(opt).join('')}</div>
      <div class="row" style="justify-content:space-between;margin-top:12px"><button class="btn ghost" data-x="t-skip" ${T.pick != null ? 'hidden' : ''}>Không biết, bỏ qua</button>
        ${T.pick != null ? '<button class="btn primary" data-x="t-next">Tiếp →</button>' : ''}</div></section></div>`;
    if (q.kind === 'pic' && T.pick == null && !q.said) { q.said = 1; A.speak(q.say); }
  }

  A.R['khoa-hoc'] = (main) => {
    if (CS.test) {
      renderTest(main);
      const T = CS.test, rr = () => A.R['khoa-hoc'](main);
      main.querySelector('[data-x="t-back"]').onclick = () => { CS.test = null; A.stopSpeak(); rr(); };
      const ag = main.querySelector('[data-x="t-again"]'); if (ag) ag.onclick = () => { startTest(T.course); rr(); };
      main.querySelectorAll('[data-o]').forEach((b) => (b.onclick = () => { const q = T.qs[T.qi]; T.pick = +b.dataset.o; const ok = q.opts[T.pick] === q.w; if (ok) T.right++; if (A.sfx) A.sfx(ok ? 'ok' : 'no'); rr(); }));
      const sk = main.querySelector('[data-x="t-skip"]'); if (sk) sk.onclick = () => { T.pick = -1; rr(); };
      const nx = main.querySelector('[data-x="t-next"]'); if (nx) nx.onclick = () => { T.qi++; T.pick = null; rr(); };
      main.querySelectorAll('[data-crs]').forEach((b) => (b.onclick = () => { const k = b.dataset.crs; CS.test = null; if (k === A.LV) A.go(A.PRE ? 'be-mam' : 'hom-nay'); else A.setLevel(k); }));
      return;
    }
    const all = list(), cur = all.find((x) => x.k === A.LV), cf = FAMS.find((f) => f.id === (cur && cur.fam)) || FAMS[0];
    const q = fold(CS.q.trim());
    const match = (x) => (CS.fam === 'all' || x.fam === CS.fam) && (!q || fold(x.name + ' ' + x.desc + ' ' + x.tag).includes(q));
    const fams = FAMS.map((f) => ({ f, items: all.filter((x) => x.fam === f.id && match(x)), soon: SOON.filter((s) => s[2] === f.id && (CS.fam === 'all' || CS.fam === f.id) && (!q || fold(s[1]).includes(q))) }))
      .filter((g) => g.items.length || g.soon.length);
    main.innerHTML = `<div class="view crs-view">
      <div class="sec-h"><div><div class="eyebrow">Khóa học</div><h2>Chọn khóa học phù hợp</h2>
        <span class="muted">${all.length} khóa học miễn phí. Đổi khóa bất cứ lúc nào: XP, chuỗi ngày và từ đã thuộc vẫn giữ nguyên.</span></div></div>
      <ol class="crs-how" aria-label="Cách bắt đầu"><li><b>Chọn khóa</b><span>Chưa biết trình độ? Bấm 🧪 Test trình độ.</span></li>
        <li><b>Bấm Bắt đầu</b><span>Web mở màn <i>Hôm nay</i> với bài của ngày.</span></li>
        <li><b>Làm lần lượt từng bước</b><span>Xong bước nào, thanh xanh phía trên chỉ bước tiếp theo.</span></li></ol>
      ${cur ? `<section class="crs-now" style="--cc:${cf.c};--cs:${cf.s}"><span class="crs-ic big" aria-hidden="true">${cic(cur)}</span>
        <div><div class="eyebrow">Đang học</div><h3>${esc(cur.name)}</h3><p class="muted">${esc(cur.desc)}</p>
          <span class="crs-bar"><i style="width:${Math.max(3, cur.pct)}%"></i></span><small class="muted">Đã học ${cur.learned}/${cur.words} từ (${cur.pct}%)</small></div>
        <button class="btn primary" data-go="${A.PRE ? 'be-mam' : 'hom-nay'}">Học tiếp →</button></section>` : ''}
      <div class="crs-tools">
        <div class="chips" role="group" aria-label="Lọc theo nhóm"><button class="chip" data-cf="all" aria-pressed="${CS.fam === 'all'}">Tất cả</button>${FAMS.filter((f) => all.some((x) => x.fam === f.id)).map((f) => `<button class="chip" data-cf="${f.id}" aria-pressed="${CS.fam === f.id}"><span aria-hidden="true">${f.ic}</span> ${f.name}</button>`).join('')}</div>
        <input class="crs-q" type="search" placeholder="Tìm khóa học: trẻ em, TOEIC, B1…" aria-label="Tìm khóa học" value="${esc(CS.q)}">
      </div>
      ${CS.fam === 'all' && A.GRAMMAR && A.GRAMMAR.length && (!q || fold('ngu phap grammar thi cau bi dong menh de quan he gioi tu phrasal verbs a1 a2 b1 b2').includes(q)) ? ((G, gd) => `<section class="crs-fam">
        <div class="crs-fh" style="--cc:#6C4FD8"><h3><span aria-hidden="true">📐</span> Ngữ pháp</h3><span class="muted">Chương trình riêng, học song song với mọi khóa</span></div>
        <div class="crs-grid"><div class="crs" style="--cc:#6C4FD8;--cs:#EFEAFF"><span class="crs-ic" aria-hidden="true">${A.emo ? A.emo('📐') : '📐'}</span>
          <span class="crs-b"><b>Ngữ pháp tiếng Anh</b><small class="crs-tag">${G.length} bài · A1 → B2 · ${A.GRAMMAR_SECS.length} nhóm chủ điểm</small><span class="crs-d">Từ các thì cơ bản đến câu bị động, câu tường thuật, mệnh đề quan hệ, giới từ, cụm động từ. Mỗi bài có giải thích tiếng Việt, câu ví dụ có đọc mẫu và 6 câu luyện tập.</span>
          <span class="crs-bar"><i style="width:${Math.max(3, Math.round(gd / G.length * 100))}%"></i></span><small class="muted">Đã xong ${gd}/${G.length} bài</small></span>
          <span class="crs-acts"><button class="crs-go" data-go="ngu-phap">${gd ? 'Học tiếp →' : 'Bắt đầu →'}</button></span></div></div></section>`)(A.GRAMMAR, A.GRAMMAR.filter((x) => A.S.fin['gram:' + x.id]).length) : ''}
      ${CS.fam === 'all' && (!q || fold('phonics easy doc theo am chu cai phien am ipa bang chu cai danh van dong tu bat quy tac irregular verbs v2 v3 be tre em nguoi lon').includes(q)) ? `<section class="crs-fam">
        <div class="crs-fh" style="--cc:#2FA34A"><h3><span aria-hidden="true">🔤</span> Kỹ năng đọc</h3><span class="muted">Học song song với mọi khóa, không đổi khóa đang học</span></div>
        <div class="crs-grid">${window.PH_STATIONS ? `<div class="crs" style="--cc:#2FA34A;--cs:#E9FFD9"><span class="crs-ic" aria-hidden="true">${A.emo ? A.emo('🚂') : '🚂'}</span>
          <span class="crs-b"><b>Phonics Easy</b><small class="crs-tag">Đọc theo âm · 5 chặng · ${Object.keys(window.PH_LESSONS || {}).length} bài đã mở</small><span class="crs-d">Học đọc theo âm cùng Bé Mầm và chuyến tàu Easy Express: nhìn chữ đọc được từ. Cho bé từ 4 tuổi và người lớn mới bắt đầu.</span></span>
          <span class="crs-acts"><button class="crs-go" data-go="phonics">Lên tàu →</button></span></div>` : ''}
          <div class="crs" style="--cc:#2FA34A;--cs:#E9FFD9"><span class="crs-ic" aria-hidden="true">${A.emo ? A.emo('🔤') : '🔤'}</span>
          <span class="crs-b"><b>Chữ cái & phiên âm</b><small class="crs-tag">26 chữ cái · 44 âm IPA · luyện tập</small><span class="crs-d">Bảng chữ cái, đánh vần tên và email, đọc phiên âm IPA, đuôi -s/-es, -ed. Dùng chung cho mọi khóa.</span></span>
          <span class="crs-acts"><button class="crs-go" data-go="bang-chu-cai">Mở bảng →</button></span></div>
          <div class="crs" style="--cc:#2FA34A;--cs:#E9FFD9"><span class="crs-ic" aria-hidden="true">${A.emo ? A.emo('📋') : '📋'}</span>
          <span class="crs-b"><b>Động từ bất quy tắc</b><small class="crs-tag">${(window.A1_IRR || '').trim().split('\n').length} động từ · V1, V2, V3 · luyện tập</small><span class="crs-d">Bảng đầy đủ có nghĩa tiếng Việt, nghe phát âm, học theo nhóm dễ nhớ (cut – cut – cut, buy – bought – bought…) và luyện gõ V2, V3.</span></span>
          <span class="crs-acts"><button class="crs-go" data-go="dong-tu-bat-quy-tac">Mở bảng →</button></span></div></div></section>` : ''}
      ${fams.length ? fams.map(({ f, items, soon }) => `<section class="crs-fam">
        <div class="crs-fh" style="--cc:${f.c}"><h3><span aria-hidden="true">${f.ic}</span> ${f.name}</h3><span class="muted">${f.desc}</span></div>
        <div class="crs-grid">${items.map((x) => card(x, f)).join('')}${soon.map(([ic, n]) => `<div class="crs soon" style="--cc:${f.c};--cs:${f.s}"><span class="crs-ic" aria-hidden="true">${A.emo ? A.emo(ic) : ic}</span><span class="crs-b"><b>${esc(n)}</b><span class="crs-d">Đang chuẩn bị</span></span><span class="crs-go">Sắp có</span></div>`).join('')}</div>
      </section>`).join('') : '<p class="muted">Không tìm thấy khóa học phù hợp.</p>'}
    </div>`;
    main.querySelectorAll('[data-cf]').forEach((b) => (b.onclick = () => { CS.fam = b.dataset.cf; A.R['khoa-hoc'](main); }));
    const inp = main.querySelector('.crs-q');
    inp.oninput = () => { CS.q = inp.value; const pos = inp.selectionStart; A.R['khoa-hoc'](main); const n = main.querySelector('.crs-q'); n.focus(); n.setSelectionRange(pos, pos); };
    main.querySelectorAll('[data-crs]').forEach((b) => (b.onclick = () => { if (b.dataset.crs === A.LV) A.go(A.PRE ? 'be-mam' : 'hom-nay'); else A.setLevel(b.dataset.crs); }));
    main.querySelectorAll('[data-test]').forEach((b) => (b.onclick = () => { startTest(b.dataset.test); A.R['khoa-hoc'](main); scrollTo(0, 0); }));
  };
})(window.TA1APP);
