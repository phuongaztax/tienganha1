/* Màn hình: Đề thi thử (#luyen-thi, Luyện → Đề thi thử, thẻ đầu nhóm Luyện thi trong Chọn khóa học). Gom đề thi thử của MỌI khóa: màn chính chia nhóm
   (Cambridge người lớn, trẻ em, TOEIC, kiểm tra cuối khóa), chọn một khóa thì vào danh sách đề của khóa đó mà không đổi khóa đang học.
   #thi-thu (link cũ) mở thẳng đề của khóa đang học. Dữ liệu: window.<MÃ>_EXAMS (định dạng ghi ở đầu data/starters/exam-st.js, data/a1/exam-a1.js).
   Làm từng phần, bấm "Kiểm tra" để xem đúng/sai, hết đề thì chấm điểm theo kỹ năng (1–5 sao) và lưu điểm cao nhất vào A.S.exams. */
(function (A) {
  'use strict';
  const { esc, shuffle } = A;
  const EX = { cur: null, pi: 0, ans: {}, checked: {}, tiles: {}, rec: null };
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  // Đề trẻ em: hình vẽ thay emoji (data/chung/exam-img.js, tools/de-thi-tam.py): hình câu hỏi theo emoji, tranh theo "<đề>/<phần>"
  const XI = window.EXAM_IMG || {}, nE = (t) => String(t).replace(/\uFE0F/g, '').trim();
  // C = khóa đang xem đề (mặc định khóa đang học); XS.lv = khóa chọn ở màn Luyện thi (null = màn chính)
  const examsOf = (lv) => window[lv.toUpperCase() + '_EXAMS'] || [];
  const ctxOf = (lv) => ({ lv, exams: examsOf(lv), kid: A.famOf(lv) === 'kid', toeic: lv === 'toeic', prof: A.famOf(lv) === 'prof', name: A.LEVELS[lv] });
  const XS = { lv: null };
  let C, SK, EPIC;
  const setCtx = (lv) => { C = ctxOf(lv); EPIC = (XI.pic || {})[lv] || {}; SK = { L: ['🎧', 'Nghe'], R: ['📖', C.kid ? 'Đọc & Viết' : 'Đọc'], W: ['✍️', 'Viết'], S: ['🗣️', 'Nói'] }; };
  setCtx(A.LV);
  // "img:<đường dẫn trong /assets/img/>" = dùng thẳng hình đó, vd quả bóng đen trắng "img:exam/ball-black-white.webp"
  const wimg = (p) => `<img class="wimg" src="/assets/img/${esc(p)}" alt="" draggable="false" loading="lazy">`;
  const SEG = window.Intl && Intl.Segmenter ? new Intl.Segmenter('en', { granularity: 'grapheme' }) : null;
  // Nhiều emoji trong một ô (vd "🍎🍎🍎" câu đếm, "🐘🐭" câu so sánh): tra hình vẽ từng emoji, emoji chưa có hình thì dùng hình 3D
  const emo = (t) => /^img:/.test(t) ? wimg(String(t).slice(4)) : EPIC[nE(t)] ? wimg(EPIC[nE(t)])
    : SEG && [...SEG.segment(String(t))].length > 1 ? [...SEG.segment(String(t))].map(({ segment: g }) => EPIC[nE(g)] ? wimg(EPIC[nE(g)]) : (A.emo ? A.emo(g) : esc(g))).join('')
    : (A.emo ? A.emo(t) : esc(t));
  // Phần "Listen and colour": lựa chọn là emoji màu → hình vệt màu (img/exam/mau/), hình bên loa vẽ thành tranh tô màu (nét viền),
  // chọn màu nào thì canvas tô hình bằng màu đó (giữ nét và bóng). 🩶 = màu xám.
  const COL = { '🔴': ['red', '#E53935'], '🟠': ['orange', '#FB8C00'], '🟡': ['yellow', '#FDD835'], '🟢': ['green', '#43A047'], '🔵': ['blue', '#1E88E5'], '🟣': ['purple', '#8E24AA'],
    '🩷': ['pink', '#F06292'], '🟤': ['brown', '#8D5524'], '⚫': ['black', '#3A3A3A'], '🩶': ['grey', '#9E9E9E'], '⚪': ['white', '#FFFFFF'] };
  const colOf = (o) => COL[nE(o)];
  const srcOf = (t) => { const m = /src="([^"]+)"/.exec(emo(t)); return m ? m[1] : ''; };
  const PAINT = new Map();
  function paint(img) {
    const src = img.dataset.src, hex = img.dataset.hex || '', key = src + '|' + hex;
    if (PAINT.has(key)) { img.src = PAINT.get(key); img.classList.add('done'); return; }
    const im = new Image();
    im.onload = () => {
      const n = Math.min(256, im.naturalWidth || 256), cv = document.createElement('canvas'); cv.width = cv.height = n;
      const x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, n, n); x.drawImage(im, 0, 0, n, n);
      const d = x.getImageData(0, 0, n, n), p = d.data, g = new Float32Array(n * n), sat = new Float32Array(n * n);
      for (let i = 0; i < n * n; i++) { const r = p[i * 4], gg = p[i * 4 + 1], b = p[i * 4 + 2]; g[i] = (0.299 * r + 0.587 * gg + 0.114 * b) / 255; sat[i] = (Math.max(r, gg, b) - Math.min(r, gg, b)) / 255; }
      const c = hex ? [1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16)) : null;
      for (let y = 0; y < n; y++) for (let xx = 0; xx < n; xx++) {
        const i = y * n + xx, at = (a, b2) => g[Math.min(n - 1, Math.max(0, y + b2)) * n + Math.min(n - 1, Math.max(0, xx + a))];
        const gx = at(1, -1) + 2 * at(1, 0) + at(1, 1) - at(-1, -1) - 2 * at(-1, 0) - at(-1, 1), gy = at(-1, 1) + 2 * at(0, 1) + at(1, 1) - at(-1, -1) - 2 * at(0, -1) - at(1, -1);
        const edge = Math.min(1, Math.max(0, (Math.hypot(gx, gy) - 0.12) * 2.2)), bg = g[i] > 0.93 && sat[i] < 0.08, o = i * 4;
        for (let k = 0; k < 3; k++) {
          const v = bg ? 255 : c ? c[k] * Math.min(1, 0.45 + g[i] * 0.75) : 255 - (1 - g[i]) * 40;
          p[o + k] = v * (1 - edge * 0.85);
        }
      }
      x.putImageData(d, 0, 0); const url = cv.toDataURL('image/png'); PAINT.set(key, url); img.src = url; img.classList.add('done');
    };
    im.src = src;
  }
  const xscene = (k, raw) => (XI.scene || {})[k] ? `<div class="xsimg"><img src="/assets/img/${XI.scene[k]}" alt="" loading="lazy"></div>` : (A.sceneRaw ? A.sceneRaw(raw) : '');
  // Đề viết đáp án đúng ở đầu cho dễ soạn: xoay thứ tự lựa chọn read-pick theo vị trí câu (cố định, không ngẫu nhiên)
  // (read-pick và các dạng TOEIC photo, listen-resp, passage: lựa chọn ở it[1], đáp án it[2]; listen-q: lựa chọn it[2], đáp án it[3])
  const ROT = { 'read-pick': 1, photo: 1, 'listen-resp': 1, passage: 1, 'listen-q': 2, 'read-q': 2 };
  Object.keys(A.LEVELS).forEach((lv) => examsOf(lv).forEach((e) => e.parts.forEach((p, pi) => { const oi = ROT[p.kind]; if (!oi || p._rot) return; p._rot = 1;
    p.items.forEach((it, ii) => { const n = it[oi].length, r = (pi + ii * 2) % n; if (!r) return;
      const o = it[oi].map((_, k) => it[oi][(k + r) % n]); it[oi + 1] = (it[oi + 1] - r + n) % n; it[oi] = o; }); })));
  const ABC = 'ABCD';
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
  const words = (t) => (String(t || '').match(/[A-Za-z0-9'’-]+/g) || []).length;
  const hasKey = (t, keys) => { const v = ' ' + norm(t) + ' '; return String(keys).split('|').some((k) => k === '#' ? /\d/.test(v) : v.includes(' ' + norm(k) + ' ')); };
  // bài viết [đề, gợi ý, số từ tối thiểu, [[ý cần có, từ khóa|…]…], bài mẫu, tranh?] → [số tiêu chí đạt, tổng]
  const wScore = (it, v) => { const ok = it[3].filter(([, k]) => hasKey(v, k)).length + (words(v) >= it[2] ? 1 : 0); return [ok, it[3].length + 1]; };
  const isRight = (part, it, v) => {
    switch (part.kind) {
      case 'listen-pick': case 'read-pick': case 'photo': case 'listen-resp': case 'passage': return v === it[2];
      case 'listen-q': case 'read-q': return v === it[3];
      case 'write': { const [a, b] = wScore(it, v); return a === b; }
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
    const r = {};
    ex.parts.forEach((p, pi) => p.items.forEach((it, ii) => { const x = (r[p.sk] = r[p.sk] || [0, 0]), v = (EX.ans[pi] || {})[ii];
      if (p.kind === 'write') { const [a, b] = wScore(it, v); x[0] += a; x[1] += b; } else { x[1]++; if (isRight(p, it, v)) x[0]++; } }));
    return r;
  };
  const stars = (c, t) => t ? Math.max(1, Math.round(c / t * 5)) : 0;
  const starHtml = (n) => `<span class="xstars" aria-label="${n} trên 5 sao">${'★'.repeat(n)}<i>${'★'.repeat(5 - n)}</i></span>`;
  const store = () => (A.S.exams = A.S.exams || {});

  function exam(main) {
    const rr = () => { const y = window.scrollY; A.R['luyen-thi'](main); window.scrollTo(0, y); };
    const ex = C.exams.find((e) => e.id === EX.cur);
    if (!ex) return list(main, rr);
    if (EX.pi >= ex.parts.length) return result(main, ex, rr);
    const part = ex.parts[EX.pi], pi = EX.pi, ans = (EX.ans[pi] = EX.ans[pi] || {}), chk = !!EX.checked[pi];
    const nDone = part.items.filter((_, i) => ans[i] != null && ans[i] !== '').length;
    const mark = (ii) => chk ? (isRight(part, part.items[ii], ans[ii]) ? ' ok' : ' no') : '';
    const fb = (ii, right) => chk && !isRight(part, part.items[ii], ans[ii]) ? `<div class="xfix">Đáp án: <b>${esc(right)}</b></div>` : '';
    const sel = (ii, v) => ans[ii] === v ? ' sel' : '';
    let body = '';
    const sc = part.scene ? `<div class="xscene">${xscene(part.img || ex.id + '/' + pi, part.scene)}</div>` : '';
    switch (part.kind) {
      case 'listen-pick':
        body = part.items.map((it, ii) => { const col = it[1].every(colOf), cs = col && it[3] ? srcOf(it[3]) : '', pk = ans[ii] != null && colOf(it[1][ans[ii]]);
          return `<div class="xq${mark(ii)}"><span class="xn">${ii + 1}</span>
          <button class="big-play sm" data-say="${esc(it[0])}" aria-label="Nghe câu ${ii + 1}">${A.IC_PLAY}</button>${it[3] ? `<span class="xpic${cs ? ' xtomau' : ''}">${cs ? `<img class="wimg" src="${esc(cs)}" data-src="${esc(cs)}" data-hex="${pk ? pk[1] : ''}" alt="" draggable="false">` : emo(it[3])}</span>` : ''}
          <div class="xopts">${it[1].map((o, k) => `<button class="xopt pic${col ? ' mau' : ''}${sel(ii, k)}${chk && k === it[2] ? ' right' : ''}" data-i="${ii}" data-v="${k}" ${chk ? 'disabled' : ''} aria-label="${col ? 'Màu ' + colOf(o)[0] : 'Hình ' + (k + 1)}">${col ? `<img src="/assets/img/exam/mau/${colOf(o)[0]}.webp" alt="" draggable="false">` : emo(o)}</button>`).join('')}</div></div>`; }).join('');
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
      // TOEIC phần 1 (photo: nhìn tranh, nghe 4 câu A–D) và phần 2 (listen-resp: nghe câu hỏi và 3 câu đáp). Chữ chỉ hiện sau khi kiểm tra.
      case 'photo': case 'listen-resp':
        body = part.items.map((it, ii) => { const ph = part.kind === 'photo';
          const say = (ph ? '' : it[0] + ' ... ') + it[1].map((o, k) => ABC[k] + '. ' + o).join(' ... ');
          return `<div class="xq${mark(ii)}"><span class="xn">${ii + 1}</span>${ph ? `<div class="xscene sm">${A.sceneRaw ? A.sceneRaw(it[0]) : ''}</div>` : ''}
          <button class="big-play sm" data-say="${esc(say)}" aria-label="Nghe câu ${ii + 1}">${A.IC_PLAY}</button>
          <div class="xopts">${it[1].map((o, k) => `<button class="xopt${sel(ii, k)}${chk && k === it[2] ? ' right' : ''}" data-i="${ii}" data-v="${k}" ${chk ? 'disabled' : ''}>${ABC[k]}</button>`).join('')}</div>
          ${chk ? `<div class="xtrans">${ph ? '' : `<div><b>${esc(it[0])}</b></div>`}${it[1].map((o, k) => `<div class="${k === it[2] ? 'good' : 'muted'}">${ABC[k]}. ${esc(o)}</div>`).join('')}</div>` : ''}</div>`; }).join('');
        break;
      // TOEIC phần 3–4: nghe hội thoại/bài nói, đọc câu hỏi và chọn đáp án
      case 'listen-q':
        body = part.items.map((it, ii) => `<div class="xq${mark(ii)}"><span class="xn">${ii + 1}</span>
          <button class="big-play sm" data-say="${esc(it[0])}" aria-label="Nghe đoạn ${ii + 1}">${A.IC_PLAY}</button><span class="xsent"><b>${esc(it[1])}</b></span>
          <div class="xchoices">${it[2].map((o, k) => `<button class="xopt${sel(ii, k)}${chk && k === it[3] ? ' right' : ''}" data-i="${ii}" data-v="${k}" ${chk ? 'disabled' : ''}>${ABC[k]}. ${esc(o)}</button>`).join('')}</div>
          ${chk ? `<div class="xtrans muted">${esc(it[0])}</div>` : ''}</div>`).join('');
        break;
      // Cambridge: đọc thông báo, tin nhắn ngắn rồi chọn đáp án
      case 'read-q':
        body = part.items.map((it, ii) => `<div class="xq${mark(ii)}"><span class="xn">${ii + 1}</span>
          <div class="xnotice">${esc(it[0]).replace(/\n/g, '<br>')}</div><span class="xsent"><b>${esc(it[1])}</b></span>
          <div class="xchoices">${it[2].map((o, k) => `<button class="xopt${sel(ii, k)}${chk && k === it[3] ? ' right' : ''}" data-i="${ii}" data-v="${k}" ${chk ? 'disabled' : ''}>${ABC[k]}. ${esc(o)}</button>`).join('')}</div></div>`).join('');
        break;
      // Viết: tự chấm theo số từ và các ý cần có, xem bài mẫu sau khi kiểm tra
      case 'write':
        body = part.items.map((it, ii) => { const v = ans[ii] || '', wc = words(v);
          return `<div class="xq xw${chk ? (isRight(part, it, v) ? ' ok' : ' no') : ''}"><span class="xn">${ii + 1}</span>
          <div class="xwrite">${it[5] && A.sceneRaw ? `<div class="xscene sm">${A.sceneRaw(it[5])}</div>` : ''}<div class="xnotice">${esc(it[0]).replace(/\n/g, '<br>')}</div>
          <p class="muted">${esc(it[1])} Viết ít nhất <b>${it[2]} từ</b>.</p>
          <textarea class="xin xta" data-i="${ii}" rows="7" spellcheck="true" ${chk ? 'disabled' : ''} placeholder="Viết bài bằng tiếng Anh ở đây…">${esc(v)}</textarea>
          <div class="xwc" data-wc="${ii}">${wc} từ</div>
          ${chk ? `<ul class="xcheck">${it[3].map(([l, k]) => `<li class="${hasKey(v, k) ? 'good' : 'bad'}">${hasKey(v, k) ? '✓' : '✗'} ${esc(l)}</li>`).join('')}
            <li class="${wc >= it[2] ? 'good' : 'bad'}">${wc >= it[2] ? '✓' : '✗'} Đủ ${it[2]} từ (bạn viết ${wc} từ)</li></ul>
            <div class="xsbox"><b>Bài mẫu</b> ${A.playBtn(it[4])}<div class="xsample">${esc(it[4]).replace(/\n/g, '<br>')}</div></div>
            <p class="note">Máy chỉ kiểm tra số từ và các ý chính (theo từ khóa). Giám khảo thật còn chấm ngữ pháp, từ vựng, cách sắp xếp ý.</p>` : ''}</div></div>`; }).join('');
        break;
      // TOEIC phần 6–7: đọc đoạn văn (part.text) rồi trả lời
      case 'passage':
        body = `<div class="xpassage">${esc(part.text).replace(/\n/g, '<br>')}</div>` + part.items.map((it, ii) => `<div class="xq${mark(ii)}"><span class="xn">${ii + 1}</span><span class="xsent"><b>${esc(it[0])}</b></span>
          <div class="xchoices">${it[1].map((o, k) => `<button class="xopt${sel(ii, k)}${chk && k === it[2] ? ' right' : ''}" data-i="${ii}" data-v="${k}" ${chk ? 'disabled' : ''}>${ABC[k]}. ${esc(o)}</button>`).join('')}</div></div>`).join('');
        break;
    }
    const [ic, skn] = SK[part.sk];
    const nOk = part.items.filter((it, i) => isRight(part, it, ans[i])).length;
    main.innerHTML = `<div class="view">
      <div class="sec-h"><div><button class="back" data-x="quit">← Thoát đề</button><div class="eyebrow">${esc(C.name)} · ${esc(ex.title)} · Phần ${pi + 1}/${ex.parts.length}</div>
        <h2><span aria-hidden="true">${ic}</span> ${skn}: ${esc(part.title)} ${C.lv === A.LV ? A.ref('K' + (C.exams.indexOf(ex) + 1) + '.' + (pi + 1), part.title + ', ghi thêm số câu') : ''}</h2><span class="muted">${esc(part.vi)}</span></div>${chk ? `<span class="pill">${nOk}/${part.items.length} đúng</span>` : `<span class="pill">${nDone}/${part.items.length}</span>`}</div>
      <div class="prog"><i style="width:${(pi / ex.parts.length) * 100}%"></i></div>
      <section class="card xpart">${body}</section>
      <div class="row" style="justify-content:flex-end;margin-top:12px">${chk
        ? `<button class="btn primary" data-x="next">${pi + 1 < ex.parts.length ? 'Phần tiếp →' : 'Xem kết quả 🏁'}</button>`
        : `<button class="btn primary" data-x="check" ${nDone < part.items.length ? 'disabled' : ''}>Kiểm tra</button>`}</div></div>`;

    const $ = (s) => main.querySelector(s), $$ = (s) => main.querySelectorAll(s);
    $$('.xtomau img').forEach(paint);
    $('[data-x="quit"]').onclick = () => { EX.cur = null; A.stopSpeak(); rr(); };
    $$('[data-v]').forEach((b) => (b.onclick = () => { ans[+b.dataset.i] = +b.dataset.v; rr(); }));
    $$('[data-b]').forEach((b) => (b.onclick = () => { ans[+b.dataset.i] = b.dataset.b === 'true'; rr(); }));
    $$('.xin').forEach((inp) => (inp.oninput = () => {
      ans[+inp.dataset.i] = inp.value;
      const wcEl = main.querySelector(`[data-wc="${inp.dataset.i}"]`); if (wcEl) wcEl.textContent = words(inp.value) + ' từ';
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
    const n = $('[data-x="next"]'); if (n) n.onclick = () => { EX.pi++; A.R['luyen-thi'](main); window.scrollTo(0, 0); };
    // phần đang trả lời chính tả: ô chữ cái đã điền đủ
    if (part.kind === 'spell' && !chk) {
      const full = part.items.every((it, ii) => ans[ii] && ans[ii].u && ans[ii].u.length === it[1].length);
      if (c) c.disabled = !full;
      const pill = main.querySelector('.sec-h .pill'); if (pill) pill.textContent = part.items.filter((it, ii) => ans[ii] && ans[ii].u && ans[ii].u.length === it[1].length).length + '/' + part.items.length;
    }
  }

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

  // Thông tin kỳ thi thật (data/chung/exam-info.js), mỗi kỳ thi một khối gập/mở
  function infoHtml(open) {
    const inf = window.EXAM_INFO && window.EXAM_INFO[C.lv]; if (!inf) return '';
    return `<section class="card xinfo"><div class="eyebrow">Về kỳ thi thật</div>
      ${inf.note ? `<p class="xinote">${esc(inf.note)}</p>` : ''}
      ${inf.exams.map((e, i) => `<details class="xinfo-ex"${open && i === 0 ? ' open' : ''}><summary><span aria-hidden="true">${e.ic}</span> ${esc(e.name)}</summary>
        <dl class="xinfo-dl">${e.rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
        ${e.links && e.links.length ? `<p class="xinfo-links">${e.links.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)} ↗</a>`).join('')}</p>` : ''}</details>`).join('')}
      <p class="note">Thông tin tham khảo, cập nhật ${esc(window.EXAM_INFO_DATE || '')}. Lệ phí và lịch thi thay đổi theo từng trung tâm: hãy kiểm tra lại với nơi tổ chức trước khi đăng ký.</p></section>`;
  }

  function list(main, rr) {
    if (!C.exams.length) {
      main.innerHTML = `<div class="view">
        <div class="sec-h"><div><button class="back" data-x="hub">← Đề thi thử</button><div class="eyebrow">Đề thi thử ${esc(C.name)}</div><h2>Kỳ thi cho trình độ ${esc(C.name)}</h2></div></div>
        <p class="muted">Đề thi thử cho trình độ này đang được soạn. Trong lúc chờ, hãy tìm hiểu kỳ thi thật bên dưới và luyện đều Ôn tập, Nghe hiểu, Ngữ pháp.</p>
        ${infoHtml(true)}</div>`;
      hubBack(main); return;
    }
    const st = store();
    main.innerHTML = `<div class="view">
      <div class="sec-h"><div><button class="back" data-x="hub">← Đề thi thử</button><div class="eyebrow">Đề thi thử ${esc(C.name)}</div><h2>Làm bài thi như thật</h2></div></div>
      <p class="muted">${C.toeic ? 'Mỗi đề mô phỏng đủ 7 phần của bài thi TOEIC: 🎧 Nghe (phần 1–4) và 📖 Đọc (phần 5–7), ít câu hơn đề thật. Làm xong từng phần thì bấm <b>Kiểm tra</b> để xem đáp án và lời thoại. Hết đề có <b>điểm ước tính</b> theo thang 990.' : C.prof ? 'Mỗi giai đoạn (cơ bản, tiêu chuẩn, nâng cao) có một bài kiểm tra gồm các tình huống công việc thật: 🎧 nghe cuộc gọi, 📖 đọc chứng từ và email, ✍️ viết email, 🗣️ trả lời câu hỏi. Làm xong từng phần thì bấm <b>Kiểm tra</b> để xem đáp án. Đây là bài tự luyện, không phải kỳ thi cấp chứng chỉ.' : C.kid ? 'Mỗi đề có 3 kỹ năng: 🎧 Nghe, 📖 Đọc & Viết, 🗣️ Nói. Làm xong từng phần thì bấm <b>Kiểm tra</b> để xem đáp án. Hết đề, mỗi kỹ năng được chấm từ 1 đến 5 sao.' : 'Mỗi đề mô phỏng bài thi Cambridge ' + (C.exams[0] && C.exams[0].cam ? '' : '(mức dễ hơn, để làm quen) ') + 'với 4 kỹ năng: 🎧 Nghe, 📖 Đọc, ✍️ Viết, 🗣️ Nói, ít câu hơn đề thật. Làm xong từng phần thì bấm <b>Kiểm tra</b> để xem đáp án, lời thoại và bài mẫu.' + (C.exams[0] && C.exams[0].cam ? ' Hết đề có <b>điểm ước tính</b> theo thang Cambridge English Scale.' : '')} Làm xong đề lần đầu được <b>+40 XP</b>.</p>
      <div class="xlist">${C.exams.map((e) => { const b = st[e.id];
        return `<button class="card xcard" data-ex="${e.id}"><span class="xcic" aria-hidden="true">📝</span><span class="xct"><b>${esc(e.title)}</b>
          <span class="muted">${e.parts.length} phần · ${e.parts.reduce((s, p) => s + p.items.length, 0)} câu</span>
          ${b ? `<span class="xbest">${Object.keys(SK).map((k) => b[k] ? `<span>${SK[k][0]} ${starHtml(stars(b[k][0], b[k][1]))}</span>` : '').join('')}</span>` : '<span class="note">Chưa làm</span>'}</span>
          <span class="btn sm primary">${b ? 'Làm lại' : 'Bắt đầu'}</span></button>`; }).join('')}</div>
      ${infoHtml(false)}
      ${C.toeic ? '<section class="card"><div class="eyebrow" style="margin-bottom:6px">Mẹo làm bài</div><p class="muted" style="margin:0">Phần 1–2 trong đề thật chỉ được nghe một lần: hãy cố không bấm nghe lại. Phần 3–4 đọc câu hỏi trước khi bấm nghe. Phần 5–7 đừng dừng quá lâu ở một câu: bài thật có 100 câu đọc trong 75 phút.</p></section>' : !C.kid ? '<section class="card"><div class="eyebrow" style="margin-bottom:6px">Mẹo làm bài</div><p class="muted" style="margin:0">Phần Nghe trong đề thật được nghe 2 lần: lần đầu nắm ý, lần hai kiểm tra đáp án. Phần Viết: đọc kỹ đề, trả lời <b>đủ mọi ý</b> được hỏi và viết đủ số từ, vì thiếu ý là mất điểm nhiều nhất. Phần Nói: trả lời thành câu đầy đủ, thêm lý do hoặc ví dụ thay vì chỉ nói Yes/No.</p></section>' : '<section class="card"><div class="eyebrow" style="margin-bottom:6px">Mẹo cho phụ huynh</div><p class="muted" style="margin:0">Ngồi cạnh con khi làm bài Nghe và Nói. Phần Nói dùng micro của máy (Chrome, Edge trên máy tính hoặc Android); nếu máy không hỗ trợ, con có thể gõ câu trả lời.</p></section>'}</div>`;
    hubBack(main);
    main.querySelectorAll('[data-ex]').forEach((b) => (b.onclick = () => { EX.cur = b.dataset.ex; EX.pi = 0; EX.ans = {}; EX.checked = {}; EX.tiles = {}; rr(); window.scrollTo(0, 0); }));
  }

  function result(main, ex, rr) {
    const r = scored(ex), st = store(), old = st[ex.id];
    if (!EX.saved) {
      EX.saved = true;
      const best = {}; Object.keys(r).forEach((k) => { best[k] = !old || !old[k] || r[k][0] / r[k][1] > old[k][0] / old[k][1] ? r[k] : old[k]; });
      st[ex.id] = Object.assign(best, { at: A.dkey() });
      if (A.finish('exam:' + ex.id)) { A.addXp(40, 'làm xong đề thi thử'); A.confetti && A.confetti(); }
      else if (A.onceToday('exam:' + ex.id)) A.addXp(10, 'thi thử'); else A.save();
      A.sfx && A.sfx('win');
    }
    const total = Object.values(r).reduce((s, x) => s + stars(x[0], x[1]), 0), maxS = Object.keys(r).length * 5, hi = total >= maxS * 0.8, mid = total >= maxS * 0.6;
    // TOEIC: quy tỷ lệ đúng mỗi kỹ năng ra thang 5–495 (làm tròn 5 điểm), chỉ để tham khảo
    const sc5 = (x) => Math.max(5, Math.round(x[0] / x[1] * 99) * 5), est = C.toeic ? Object.values(r).reduce((s, x) => s + sc5(x), 0) : 0;
    // Cambridge (ex.cam = key | pet | fce | cae | cpe): quy tỷ lệ đúng ra thang Cambridge English Scale theo các mốc gần đúng, chỉ để tham khảo
    const CAM = { key: { pts: [[0, 82], [0.45, 100], [0.7, 120], [0.85, 140], [1, 150]], need: 120, lv: [[140, 'B1 (Grade A)'], [133, 'A2 (Grade B)'], [120, 'A2 (Grade C)'], [100, 'A1'], [0, 'dưới A1']] },
      pet: { pts: [[0, 102], [0.45, 120], [0.7, 140], [0.85, 160], [1, 170]], need: 140, lv: [[160, 'B2 (Grade A)'], [153, 'B1 (Grade B)'], [140, 'B1 (Grade C)'], [120, 'A2'], [0, 'dưới A2']] },
      fce: { pts: [[0, 122], [0.45, 140], [0.6, 160], [0.8, 180], [1, 190]], need: 160, lv: [[180, 'C1 (Grade A)'], [173, 'B2 (Grade B)'], [160, 'B2 (Grade C)'], [140, 'B1'], [0, 'dưới B1']] },
      cae: { pts: [[0, 142], [0.45, 160], [0.6, 180], [0.8, 200], [1, 210]], need: 180, lv: [[200, 'C2 (Grade A)'], [193, 'C1 (Grade B)'], [180, 'C1 (Grade C)'], [160, 'B2'], [0, 'dưới B2']] },
      cpe: { pts: [[0, 162], [0.45, 180], [0.6, 200], [0.8, 220], [1, 230]], need: 200, lv: [[220, 'C2 (Grade A)'], [213, 'C2 (Grade B)'], [200, 'C2 (Grade C)'], [180, 'C1'], [0, 'dưới C1']] } }[ex.cam];
    const camSc = (x) => { const p = x[0] / x[1], P = CAM.pts; for (let i = 1; i < P.length; i++) if (p <= P[i][0]) return Math.round(P[i - 1][1] + (p - P[i - 1][0]) / (P[i][0] - P[i - 1][0]) * (P[i][1] - P[i - 1][1])); return P[P.length - 1][1]; };
    const camAll = CAM ? Math.round(Object.values(r).reduce((s, x) => s + camSc(x), 0) / Object.keys(r).length) : 0;
    const camLv = CAM ? CAM.lv.find(([m]) => camAll >= m)[1] : '';
    main.innerHTML = `<div class="view">
      <div class="sec-h"><div><div class="eyebrow">${esc(ex.title)} · Kết quả</div><h2>${hi ? 'Xuất sắc! 🏆' : mid ? 'Giỏi lắm! 🎉' : 'Cố gắng thêm nhé! 💪'}</h2></div></div>
      <section class="card xres">${Object.entries(SK).filter(([k]) => r[k]).map(([k, [ic, n]]) => `<div class="xrow"><span class="xric" aria-hidden="true">${ic}</span><b>${C.toeic && k === 'R' ? 'Đọc' : n}</b>
        <span class="muted">${r[k][0]}/${r[k][1]} ${k === 'W' ? 'tiêu chí đạt' : 'câu đúng'}${C.toeic ? ' · khoảng ' + sc5(r[k]) + ' điểm' : CAM ? ' · khoảng ' + camSc(r[k]) + ' điểm' : ''}</span>${starHtml(stars(r[k][0], r[k][1]))}</div>`).join('')}
        ${CAM ? `<div class="xtoeic"><span>Điểm ước tính thang Cambridge</span><b>${camAll}</b><span>→ ${camLv} · cần ${CAM.need} để đạt</span></div>` : ''}
        ${C.toeic ? `<div class="xtoeic"><span>Điểm ước tính</span><b>${est}</b><span>/ 990</span></div>` : ''}
        <p class="muted" style="margin:10px 0 0">Tổng ${total}/${maxS} sao. ${C.toeic ? (est >= 900 ? 'Xuất sắc, bạn đã ở mức 900+. ' : est >= 750 ? 'Bạn đã vượt mốc 750, cố lên để chạm 900+. ' : est >= 600 ? 'Bạn đã qua mốc 600, học tiếp các chặng nâng cao để lên 750+. ' : 'Ôn lại từ vựng ở Lộ trình, xem lại lời thoại những câu sai rồi làm lại đề. ') + 'Điểm chỉ để tham khảo vì đề ngắn hơn đề thật.' : CAM ? (camAll >= CAM.need ? 'Bạn đã đạt mức qua của kỳ thi thật. ' : 'Xem lại câu sai và bài mẫu phần Viết rồi làm lại đề. ') + 'Điểm chỉ để tham khảo: đề ngắn hơn đề thật và phần Viết, Nói chỉ được máy chấm sơ bộ.' : hi ? (C.kid ? 'Con' : 'Bạn') + ' đã sẵn sàng cho kỳ thi thật!' : 'Ôn lại từ vựng ở Lộ trình rồi làm lại đề để được nhiều sao hơn.'}</p></section>
      <div class="row" style="justify-content:flex-end;gap:8px;margin-top:12px"><button class="btn" data-x="list">Danh sách đề</button><button class="btn primary" data-x="again">Làm lại đề này</button></div></div>`;
    main.querySelector('[data-x="list"]').onclick = () => { EX.cur = null; EX.saved = false; rr(); };
    main.querySelector('[data-x="again"]').onclick = () => { EX.pi = 0; EX.ans = {}; EX.checked = {}; EX.tiles = {}; EX.saved = false; rr(); window.scrollTo(0, 0); };
  }

  // ---------- Màn chính Luyện thi: mọi khóa có đề hoặc có thông tin kỳ thi ----------
  const HUB = [['🎓', 'Người lớn · Cambridge English', ['a1', 'a2', 'b1', 'b2', 'c1', 'c2']], ['🧒', 'Trẻ em · Cambridge Young Learners', ['st', 'mv', 'fl']],
    ['💼', 'TOEIC', ['toeic']], ['🧩', 'Kiểm tra cuối khóa', ['gt', 'kt', 'it', 'dl']]];
  const CERT = { a1: 'Đề làm quen theo khuôn A2 Key, mức dễ', a2: 'A2 Key (KET)', b1: 'B1 Preliminary (PET)', b2: 'B2 First (FCE)', c1: 'C1 Advanced (CAE)', c2: 'C2 Proficiency (CPE)',
    st: 'Pre A1 Starters', mv: 'A1 Movers', fl: 'A2 Flyers', toeic: 'TOEIC Listening & Reading', gt: 'Bài kiểm tra khóa Giao tiếp', kt: 'Bài kiểm tra theo giai đoạn', it: 'Bài kiểm tra theo giai đoạn', dl: 'Bài kiểm tra theo giai đoạn' };
  const hasExam = (lv) => A.LEVELS[lv] && (examsOf(lv).length > 0 || !!(window.EXAM_INFO && window.EXAM_INFO[lv]));
  A.EXAM_TOTAL = () => Object.keys(A.LEVELS).reduce((s, lv) => s + examsOf(lv).length, 0);
  function hubBack(main) { const b = main.querySelector('[data-x="hub"]'); if (b) b.onclick = () => { XS.lv = null; EX.cur = null; A.R['luyen-thi'](main); window.scrollTo(0, 0); }; }
  function hub(main) {
    const st = store(), total = A.EXAM_TOTAL();
    const card = (lv) => { const ex = examsOf(lv), done = ex.filter((e) => st[e.id]).length;
      return `<button class="card xcard" data-lv="${lv}"><span class="xcic" aria-hidden="true">📝</span><span class="xct"><b>${esc(A.LEVELS[lv])}${lv === A.LV ? ' <span class="crs-rec">Khóa đang học</span>' : ''}</b>
        <span class="muted">${esc(CERT[lv] || '')}</span><span class="note">${ex.length ? `${ex.length} đề · đã làm ${done}/${ex.length}` : 'Thông tin kỳ thi thật'}</span></span>
        <span class="btn sm primary">${done ? 'Luyện tiếp' : 'Vào luyện'}</span></button>`; };
    main.innerHTML = `<div class="view">
      <div class="sec-h"><div><div class="eyebrow">Đề thi thử</div><h2>Đề thi thử cho mọi khóa</h2></div></div>
      <p class="muted">${total} đề mô phỏng đúng khuôn kỳ thi thật: Nghe, Đọc, Viết, Nói (TOEIC: Nghe và Đọc). Chọn kỳ thi bạn muốn luyện, không cần đổi khóa đang học. Mỗi đề có đáp án, lời thoại và điểm ước tính.</p>
      ${HUB.map(([ic, name, lvs]) => { const L = lvs.filter(hasExam); return L.length ? `<section class="xhub"><h3><span aria-hidden="true">${A.emo ? A.emo(ic) : ic}</span> ${esc(name)}</h3><div class="xlist">${L.map(card).join('')}</div></section>` : ''; }).join('')}</div>`;
    main.querySelectorAll('[data-lv]').forEach((b) => (b.onclick = () => { XS.lv = b.dataset.lv; EX.cur = null; A.R['luyen-thi'](main); window.scrollTo(0, 0); }));
  }
  A.R['luyen-thi'] = (main) => {
    if (!XS.lv) { A.stopSpeak && A.stopSpeak(); return hub(main); }
    if (C.lv !== XS.lv) setCtx(XS.lv);
    exam(main);
  };
  // Bấm menu / thẻ "Đề thi thử" (mọi lối vào đi qua A.go) luôn về màn chính, không mở lại khóa đã chọn lần trước.
  // Nút Quay lại của trình duyệt và các lần vẽ lại khác (đóng Cài đặt, tải tiến độ) giữ nguyên màn đang làm.
  const go0 = A.go;
  A.go = (v) => { if (v === 'luyen-thi') { XS.lv = null; EX.cur = null; } go0(v); };
  // link cũ #thi-thu: mở thẳng đề của khóa đang học
  A.R['thi-thu'] = () => { XS.lv = A.LV; EX.cur = null; go0('luyen-thi'); };
})(window.TA1APP);
