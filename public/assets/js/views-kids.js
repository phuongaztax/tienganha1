/* Bé Mầm Tí Hon (Pre-Starters, bé 3–5 tuổi). Đặc tả: docs/specs/04-chuong-trinh-be-3-5-tuoi.md
   - Màn #be-mam (Góc phụ huynh): nút "Cho bé học", cài đặt thời lượng, tiến độ, lời vè, gợi ý chơi ngoài màn hình.
   - Chế độ bé: lớp phủ toàn màn hình, không cần biết chữ; thoát hoặc học thêm phải qua khóa phụ huynh; hết giờ thì nghỉ.
   Dữ liệu: data/pre/vocab-pre.js (PRE_RAW → A.BYLV.pre), data/pre/content-pre.js (PRE_UNITS, PRE_STAGES).
   Mỗi chủ đề chỉ 4 từ, 3 bài theo PLAN (Từ mới, Ôn từ, Bé khoe), mỗi bài kết thúc bằng một mẫu hỏi đáp (PRE_QA, hoạt động qa); xong bài ghi A.S.fin['kid:<chủ đề>:<số bài>'], +5 XP, A.track('kid'). Cài đặt: localStorage 'ta1-kid'. */
(function (A) {
  'use strict';
  const { esc, shuffle } = A;
  const UNITS = window.PRE_UNITS || {}, STAGES = window.PRE_STAGES || [];
  // mỗi chủ đề 4 từ, 3 bài, mỗi bài 3 hoạt động kết thúc bằng hỏi đáp
  const PLAN = [['explore', 'pick', 'qa'], ['memory', 'tpr', 'qa'], ['chant', 'pick', 'qa']];
  const LNAME = ['Từ mới', 'Ôn từ', 'Bé khoe'];
  const ANAME = { explore: 'Khám phá tranh', pick: 'Nghe và chọn', chant: 'Vè có nhịp', tpr: 'Làm theo Bé Mầm', memory: 'Lật hình', qa: 'Hỏi đáp' };
  const QA = window.PRE_QA || {};
  const lessonWords = (u) => u.words.slice(0, 4); // phòng khi dữ liệu có chủ đề hơn 4 từ
  const GROW = [['🫘', 'Hạt giống'], ['🌱', 'Nảy mầm'], ['🌿', 'Cây con'], ['🪴', 'Cây lớn'], ['🌼', 'Ra hoa'], ['🌾', 'Quả chín']]; // cây đậu xanh, cùng hình với biểu tượng A1–C2
  const SHOW = ['pre-hello', 'pre-colours', 'pre-family', 'pre-numbers', 'pre-actions', 'pre-size']; // từ không đi với "the"
  const PLURAL = new Set(['shoes', 'socks', 'grapes']); // từ số nhiều: "Where are the …?"
  const UNLOCK = 2; // học 2 bài của chủ đề trước thì mở chủ đề sau
  const KP = 'ta1-kid', TP = 'ta1-kid-time';
  const K = Object.assign({ min: 8, rate: 0.8, all: false }, (() => { try { return JSON.parse(localStorage.getItem(KP)) || {}; } catch (e) { return {}; } })());
  const saveK = () => { try { localStorage.setItem(KP, JSON.stringify(K)); } catch (e) {} };
  const emo = (e) => (A.emo ? A.emo(e) : esc(e));
  const PIMG = window.PRE_IMG || {};
  // Dùng tranh chân thật nếu đã có; từ còn thiếu vẫn dùng emoji như cũ.
  const TPRI = new Set(PIMG._tpr || []), tslug = (en) => en.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
  // Hình Vận động: Kim làm động tác (img/pre/tpr/<khóa>.webp), chưa có thì dùng emoji
  const tpic = (en, e) => TPRI.has(tslug(en)) ? `<img class="kreal" src="/assets/img/pre/tpr/${tslug(en)}.webp" alt="" draggable="false">` : emo(e);
  const wpic = (w) => PIMG[w.en] ? `<img class="kreal" src="/assets/img/pre/${encodeURIComponent(w.en)}.webp" alt="" draggable="false">` : emo(w.img);
  // Hình chủ đề (img/pre/chu/<id>.webp), cây Bé Mầm đang lớn (grow-<i>), vè (img/pre/ve/<chủ đề gốc>-<câu>.webp): chưa có thì emoji
  const CHU = new Set(PIMG._chu || []), VE = new Set(PIMG._ve || []);
  const rpic = (d, k) => `<img class="kreal" src="/assets/img/pre/${d}/${k}.webp" alt="" draggable="false">`;
  const upic = (u) => CHU.has(u.id) ? rpic('chu', u.id) : emo(u.icon);
  const gpic = (i) => CHU.has('grow-' + i) ? rpic('chu', 'grow-' + i) : emo(GROW[i][0]);
  const vpic = (u, i, e) => { const k = u.id.replace(/^pre-|-2$/g, '') + '-' + (i + 1); return VE.has(k) ? rpic('ve', k) : emo(e); };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const pick1 = (a) => a[Math.floor(Math.random() * a.length)];

  const units = () => (A.BYLV.pre || []).filter((t) => UNITS[t.id]);
  const lkey = (u, i) => 'kid:' + u.id + ':' + i;
  const lessonsDone = (u) => PLAN.filter((_, i) => A.S.fin[lkey(u, i)]).length;
  const totalDone = () => units().reduce((s, u) => s + lessonsDone(u), 0);
  const unlocked = (i) => { const us = units(); return K.all || i === 0 || lessonsDone(us[i - 1]) >= UNLOCK; };
  const nextLesson = (u) => { const i = PLAN.findIndex((_, k) => !A.S.fin[lkey(u, k)]); return i >= 0 ? i : Math.floor(Math.random() * PLAN.length); };
  const growIdx = () => { const L = totalDone(), max = units().length * PLAN.length || 1; return L === 0 ? 0 : Math.min(GROW.length - 1, 1 + Math.floor((L / max) * (GROW.length - 1))); };
  const phrase = (u, w, kind) => SHOW.includes(u.id.replace(/-2$/, '')) ? (kind === 'find' ? `Find ${w}!` : `Show me ${w}!`) : (kind === 'find' ? `Find the ${w}!` : `Where ${PLURAL.has(w) ? 'are' : 'is'} the ${w}?`);

  // thời gian học hôm nay (giây)
  const today = () => new Date().toISOString().slice(0, 10);
  const getT = () => { try { const t = JSON.parse(localStorage.getItem(TP)) || {}; return t.d === today() ? t.s || 0 : 0; } catch (e) { return 0; } };
  const addT = (s) => { try { localStorage.setItem(TP, JSON.stringify({ d: today(), s: getT() + s })); } catch (e) {} };

  /* ---------- lớp phủ Chế độ bé ---------- */
  let ov = null, left = 0, tick = 0, run = 0; // run: mã phiên hoạt động, đổi khi rời màn để dừng các vòng chờ
  const say = (t, rate) => A.speak(t, { rate: rate || K.rate });
  const alive = (r) => ov && r === run;

  function open() {
    if (ov) return;
    ov = document.createElement('div'); ov.className = 'kid'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Bé Mầm Tí Hon');
    ov.innerHTML = `<div class="kid-top"></div><div class="kid-main"></div>`;
    (document.getElementById('ta1-app') || document.body).appendChild(ov);
    document.documentElement.classList.add('kid-on');
    try { const d = document.documentElement; if (d.requestFullscreen && !document.fullscreenElement) d.requestFullscreen().catch(() => {}); } catch (e) {}
    left = K.min * 60; clearInterval(tick);
    tick = setInterval(() => { if (!ov || document.hidden || ov.dataset.rest) return; left--; addT(1); ring(); if (left <= 0) rest(); }, 1000);
    home(); say("Hello! Let's play!");
  }
  function close() {
    run++; clearInterval(tick); A.stopSpeak();
    if (ov) ov.remove(); ov = null; document.documentElement.classList.remove('kid-on');
    try { if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {}); } catch (e) {}
    if (location.hash === '#be-mam' || !location.hash) A.route();
    A.flushCelebrate && A.flushCelebrate();
  }
  const ringSvg = () => { const f = Math.max(0, left) / (K.min * 60), c = 2 * Math.PI * 16;
    return `<svg viewBox="0 0 40 40" width="46" height="46" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="#fff" stroke="#E6EBF5" stroke-width="5"/><circle cx="20" cy="20" r="16" fill="none" stroke="${f < 0.2 ? '#FF8A3D' : '#4ADE80'}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - f)}" transform="rotate(-90 20 20)"/></svg>`; };
  function ring() { const r = ov && ov.querySelector('.kid-time'); if (r) r.innerHTML = ringSvg(); }
  function top(html) { const t = ov.querySelector('.kid-top'); t.innerHTML = html + `<div class="kid-time" title="Thời gian còn lại">${ringSvg()}</div>`; return t; }

  // khóa phụ huynh: bấm đúng hai số được đọc bằng chữ
  const NUMW = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
  function gate(ok, title) {
    const a = 1 + Math.floor(Math.random() * 9); let b; do { b = 1 + Math.floor(Math.random() * 9); } while (b === a);
    const g = document.createElement('div'); g.className = 'kid-gate';
    g.innerHTML = `<div class="kid-gate-card"><div class="eyebrow">Dành cho bố mẹ</div><h3>${esc(title || 'Mở khóa')}</h3>
      <p>Bấm lần lượt số <b>${NUMW[a]}</b> rồi số <b>${NUMW[b]}</b>.</p>
      <div class="kid-keys">${shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).map((n) => `<button data-n="${n}">${n}</button>`).join('')}</div>
      <button class="btn sm" data-x="no">Hủy</button></div>`;
    ov.appendChild(g); let step = 0;
    g.querySelectorAll('[data-n]').forEach((x) => (x.onclick = () => {
      if (+x.dataset.n === (step ? b : a)) { x.classList.add('ok'); if (++step === 2) { g.remove(); ok(); } }
      else { step = 0; g.querySelectorAll('.ok').forEach((y) => y.classList.remove('ok')); g.querySelector('.kid-keys').classList.add('bad'); setTimeout(() => g.querySelector('.kid-keys') && g.querySelector('.kid-keys').classList.remove('bad'), 400); }
    }));
    g.querySelector('[data-x="no"]').onclick = () => g.remove();
  }

  /* ---------- màn chính của bé ---------- */
  function home() {
    run++; delete ov.dataset.rest; const us = units(), gi = growIdx(), nowI = us.findIndex((x, i) => unlocked(i) && lessonsDone(x) < PLAN.length);
    top(`<button class="kid-btn" data-k="lock" aria-label="Dành cho bố mẹ">${emo('🔒')}</button>
      <div class="kid-grow" title="Bé Mầm đang lớn">${gpic(gi)}<span>${GROW[gi][1]}</span></div>
      <button class="kid-btn" data-k="book" aria-label="Sổ sticker">${emo('📒')}</button>`);
    const m = ov.querySelector('.kid-main');
    m.innerHTML = `<div class="kid-hi">${A.mascot('hi', 92)}<div class="kid-say">Hello! Let's play!</div></div>
      <div class="kid-units">${us.map((u, i) => { const ok = unlocked(i), d = lessonsDone(u);
        return `<button class="kid-u${ok ? '' : ' lock'}${i === nowI ? ' now' : ''}" data-u="${i}" style="--tc:${u.c[0]};--tcs:${u.c[1]}" aria-label="${ok ? esc(u.name) : 'Chưa mở'}">
          <span class="kid-ui">${upic(u)}</span><span class="kid-st">${PLAN.map((_, k) => `<i class="${A.S.fin[lkey(u, k)] ? 'on' : ''}"></i>`).join('')}</span></button>`; }).join('')}</div>`;
    ov.querySelector('[data-k="lock"]').onclick = () => gate(close, 'Thoát Chế độ bé');
    ov.querySelector('[data-k="book"]').onclick = () => book();
    m.querySelector('.kid-say').onclick = () => say("Hello! Let's play!");
    m.querySelectorAll('[data-u]').forEach((b) => (b.onclick = () => {
      const i = +b.dataset.u, u = us[i];
      if (!unlocked(i)) { b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 500); say('Not yet!'); return; }
      lesson(u, nextLesson(u));
    }));
  }

  // sổ sticker: mỗi chủ đề 5 ô, xong bài nào dán sticker bài đó
  const stickerOf = (u, i) => wpic(u.words[i % u.words.length]);
  function book() {
    run++; const us = units();
    top(`<button class="kid-btn" data-k="home" aria-label="Về màn chính">${emo('🏠')}</button><div class="kid-grow">${emo('📒')}<span>Sticker</span></div>`);
    ov.querySelector('.kid-main').innerHTML = `<div class="kid-book">${us.map((u) => `<div class="kid-page" style="--tc:${u.c[0]};--tcs:${u.c[1]}"><span class="kid-pi">${upic(u)}</span>
      ${PLAN.map((_, i) => A.S.fin[lkey(u, i)] ? `<button class="kid-stk" data-w="${esc(u.words[i % u.words.length].en)}">${stickerOf(u, i)}</button>` : '<span class="kid-stk empty"></span>').join('')}</div>`).join('')}</div>`;
    ov.querySelector('[data-k="home"]').onclick = home;
    ov.querySelectorAll('.kid-stk[data-w]').forEach((b) => (b.onclick = () => { say(b.dataset.w); b.classList.add('pop'); setTimeout(() => b.classList.remove('pop'), 400); }));
  }

  /* ---------- một bài học: chạy lần lượt các hoạt động ---------- */
  async function lesson(u, li) {
    const r = ++run, acts = PLAN[li], lu = Object.assign({}, u, { words: lessonWords(u, li) });
    for (let k = 0; k < acts.length; k++) {
      if (!alive(r)) return;
      top(`<button class="kid-btn" data-k="home" aria-label="Về màn chính">${emo('🏠')}</button>
        <div class="kid-dots">${acts.map((a, j) => `<i class="${j < k ? 'on' : j === k ? 'cur' : ''}"></i>`).join('')}</div>`);
      ov.querySelector('[data-k="home"]').onclick = home;
      const box = ov.querySelector('.kid-main'); box.innerHTML = '';
      await ACT[acts[k]](box, lu, li, r);
    }
    if (!alive(r)) return;
    finishLesson(u, li, r, lu.words);
  }
  function finishLesson(u, li, r, ws) {
    const first = A.finish(lkey(u, li));
    if (first) { if (li === 0 || li === 2) ws.forEach((w) => A.learn(w.key)); A.addXp(5, 'Bé Mầm Tí Hon'); A.track('kid'); }
    A.sfx && A.sfx('win'); A.confetti && A.confetti(90);
    const st = stickerOf(u, li);
    top(`<div class="kid-grow">${emo('⭐')}<span>Great job!</span></div>`);
    ov.querySelector('.kid-main').innerHTML = `<div class="kid-end">${A.mascot('yay', 120)}<div class="kid-sticker">${st}</div>
      <div class="kid-big">Great job!</div><button class="kid-go" data-k="home" aria-label="Về màn chính">${emo('🏠')}</button></div>`;
    say('Great job! Here is your sticker!');
    ov.querySelector('.kid-end [data-k="home"]').onclick = home;
    void r;
  }

  /* ---------- các hoạt động: mỗi hàm trả Promise, xong thì resolve ---------- */
  const bubble = (u, text) => `<div class="kid-ask">${A.mascot('hi', 64)}<button class="kid-q" data-k="again">${esc(text)} <span class="kid-sp">${emo('🔊')}</span></button></div>`;
  function sparkle(el) { const r = el.getBoundingClientRect();
    for (let i = 0; i < 10; i++) { const s = document.createElement('i'); s.className = 'kid-spark'; const a = Math.PI * 2 * i / 10, d = 50 + Math.random() * 30;
      s.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;background:${['#FFD43B', '#FF7A8C', '#4ADE80', '#60A5FA'][i % 4]};--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d}px`;
      ov.appendChild(s); setTimeout(() => s.remove(), 800); } }

  const ACT = {
    // Khám phá tranh: chạm đồ vật để nghe; tìm 4 đồ vật theo yêu cầu
    explore: (box, u, li, r) => new Promise((done) => {
      const sc = UNITS[u.id].scene, ws = u.words, SLOT = [[20, 22], [50, 14], [80, 24], [32, 48], [68, 46], [18, 76], [50, 82], [82, 74]];
      const pos = shuffle(SLOT.slice(0, Math.max(ws.length, 5))).slice(0, ws.length);
      const targets = shuffle(ws.slice()).slice(0, Math.min(4, ws.length)); let ti = 0;
      const spots = sc ? ws.map((w) => [w, sc.spots[w.en]]).filter((x) => x[1]) : ws.map((w, i) => [w, pos[i]]);
      box.innerHTML = `${bubble(u, '')}<div class="kx${sc ? ' photo' : ''}" style="--tc:${u.c[0]};--tcs:${u.c[1]}${sc ? `;background-image:url(${sc.img})` : ''}">
        ${sc ? '' : '<span class="kx-deco" style="left:1%;top:44%">' + emo('☁️') + '</span><span class="kx-deco" style="left:87%;top:40%">' + emo('☁️') + '</span>'}
        ${spots.map(([w, p], i) => `<button class="kx-it${sc ? ' hs' : ''}" data-i="${i}" style="left:${p[0]}%;top:${p[1]}%;${sc ? `width:${p[2] * 2}%;height:${p[2] * 2}%` : `--d:${(i % 4) * 0.4}s`}" aria-label="${esc(w.en)}">${sc ? '' : wpic(w)}<span class="kx-lab">${esc(w.en)}</span></button>`).join('')}</div>
        <div class="kid-stars">${targets.map((w) => `<span>${wpic(w)}</span>`).join('')}</div>`;
      const q = box.querySelector('.kid-q');
      const ask = () => { const t = phrase(u, targets[ti].en, 'find'); q.firstChild.textContent = t + ' '; say(t); };
      q.onclick = ask;
      box.querySelectorAll('.kx-it').forEach((b) => (b.onclick = async () => {
        if (!alive(r) || ti >= targets.length) return;
        const w = spots[+b.dataset.i][0]; b.classList.add('seen');
        if (w === targets[ti]) {
          b.classList.add('ok'); sparkle(b); A.sfx && A.sfx('ok'); box.querySelectorAll('.kid-stars span')[ti].classList.add('on'); ti++;
          await say('Yes! ' + w.en + '!'); if (!alive(r)) return;
          if (ti >= targets.length) { await sleep(300); done(); } else ask();
        } else { b.classList.add('nope'); setTimeout(() => b.classList.remove('nope'), 500); await say(w.en); if (alive(r)) ask(); }
      }));
      setTimeout(() => alive(r) && ask(), 300);
    }),

    // Nghe và chọn: 5 lượt, 2 tranh (bài đầu) hoặc 3 tranh
    pick: (box, u, li, r) => new Promise((done) => {
      const n = li < 1 ? 2 : 3, rounds = 5; let k = 0, last = null;
      const round = () => {
        if (!alive(r)) return;
        let t; do { t = pick1(u.words); } while (t === last && u.words.length > 1); last = t;
        const opts = shuffle([t, ...shuffle(u.words.filter((w) => w !== t && w.img !== t.img)).slice(0, n - 1)]);
        const p = phrase(u, t.en, 'pick');
        box.innerHTML = `${bubble(u, p)}<div class="kp kp${n}">${opts.map((w, i) => `<button class="kp-c" data-i="${i}" style="--tc:${u.c[0]};--tcs:${u.c[1]}" aria-label="${esc(w.en)}">${wpic(w)}</button>`).join('')}</div>
          <div class="kid-prog">${Array.from({ length: rounds }, (_, j) => `<i class="${j < k ? 'on' : ''}"></i>`).join('')}</div>`;
        box.querySelector('.kid-q').onclick = () => say(p);
        let busy = false;
        box.querySelectorAll('.kp-c').forEach((b) => (b.onclick = async () => {
          if (busy || !alive(r)) return; const w = opts[+b.dataset.i];
          if (w === t) { busy = true; b.classList.add('ok'); sparkle(b); A.sfx && A.sfx('ok'); A.answer && A.answer(true);
            await say('Yes! ' + t.en + '!'); if (!alive(r)) return; k++; if (k >= rounds) done(); else round(); }
          else { busy = true; b.classList.add('nope'); await say("That's " + w.en + '.'); if (!alive(r)) return; b.classList.remove('nope'); busy = false; say(p); }
        }));
        say(p);
      };
      round();
    }),

    // Làm theo Bé Mầm: 4 câu lệnh, bố mẹ hoặc bé bấm ✓ khi đã làm
    tpr: (box, u, li, r) => new Promise((done) => {
      const cmds = shuffle(UNITS[u.id].tpr.slice()).slice(0, 4); let k = 0;
      const show = () => {
        if (!alive(r)) return; const [en, vi, e, an] = cmds[k];
        box.innerHTML = `<div class="kt"><div class="kt-m kt-${an}">${A.mascot('yay', 150)}</div><div class="kt-e${TPRI.has(tslug(en)) ? ' pic' : ''}">${tpic(en, e)}</div></div>
          <button class="kid-q big" data-k="again">${esc(en)} <span class="kid-sp">${emo('🔊')}</span></button><div class="kid-vi">${esc(vi)}</div>
          <button class="kid-go ok" data-k="did" aria-label="Bé làm rồi">✓</button>
          <div class="kid-prog">${cmds.map((_, j) => `<i class="${j < k ? 'on' : ''}"></i>`).join('')}</div>`;
        const go = async () => { await say(en); if (alive(r)) { await sleep(700); if (alive(r)) say(en); } };
        box.querySelector('[data-k="again"]').onclick = go;
        box.querySelector('[data-k="did"]').onclick = async (ev) => { sparkle(ev.currentTarget); A.sfx && A.sfx('ok'); await say(pick1(['Good job!', 'Well done!', 'Great!', 'Super!'])); if (!alive(r)) return; k++; if (k >= cmds.length) done(); else show(); };
        go();
      };
      show();
    }),

    // Hỏi đáp: với mỗi từ của bài, Bé Mầm hỏi một câu, bé chọn câu trả lời đúng (2 thẻ có hình, bấm là nghe), rồi nói theo
    qa: (box, u, li, r) => new Promise((done) => {
      const qa = QA[u.id]; if (!qa) return done();
      const [q, qvi, ans] = qa, ws = shuffle(u.words.filter((w) => ans[w.en])); let k = 0;
      const round = () => {
        if (!alive(r)) return; const t = ws[k];
        const other = pick1(u.words.filter((w) => w !== t && ans[w.en] && w.img !== t.img)) || pick1(u.words.filter((w) => w !== t));
        const opts = shuffle([t, other]);
        box.innerHTML = `${bubble(u, q)}<div class="kq-pic">${wpic(t)}</div>
          <div class="kq-opts">${opts.map((w, i) => `<button class="kq-a" data-i="${i}" style="--tc:${u.c[0]};--tcs:${u.c[1]}"><span class="kq-ai">${wpic(w)}</span><span>${esc(ans[w.en][0])}</span><span class="kid-sp">${emo('🔊')}</span></button>`).join('')}</div>
          <div class="kid-vi">${esc(qvi)} · ${esc(ans[t.en][1])}</div>
          <div class="kid-prog">${ws.map((_, j) => `<i class="${j < k ? 'on' : ''}"></i>`).join('')}</div>`;
        box.querySelector('.kid-q').onclick = () => say(q);
        let busy = false;
        box.querySelectorAll('.kq-a').forEach((b) => (b.onclick = async () => {
          if (busy || !alive(r)) return; const w = opts[+b.dataset.i]; busy = true;
          await say(ans[w.en][0]); if (!alive(r)) return;
          if (w === t) { b.classList.add('ok'); sparkle(b); A.sfx && A.sfx('ok'); A.answer && A.answer(true);
            await say('Yes! Say it with me!'); if (!alive(r)) return; await sleep(200); await say(q); await sleep(300); await say(ans[t.en][0], Math.max(0.6, K.rate - 0.15));
            if (!alive(r)) return; await sleep(900); k++; if (k >= ws.length) done(); else round(); }
          else { b.classList.add('nope'); await sleep(500); if (!alive(r)) return; b.classList.remove('nope'); busy = false; say(q); }
        }));
        say(q);
      };
      round();
    }),

    // Vè có nhịp: đọc 2 lượt (lượt 2 chậm hơn để bé đọc theo), sáng từng câu
    chant: (box, u, li, r) => new Promise((done) => {
      const all = UNITS[u.id].chant, has = all.filter(([t]) => u.words.some((w) => new RegExp('\\b' + w.en + '\\b', 'i').test(t)));
      const lines = has.length >= 2 ? has : all;
      box.innerHTML = `<div class="kc">${lines.map(([t, e], i) => `<div class="kc-l" data-i="${i}"><span class="kc-e">${vpic(u, all.findIndex((x) => x[0] === t), e)}</span><span>${esc(t)}</span></div>`).join('')}</div>
        <div class="kid-row"><button class="kid-go" data-k="play" aria-label="Nghe lại vè">${emo('🎵')}</button><button class="kid-go ok" data-k="next" aria-label="Xong" hidden>✓</button></div>`;
      const ls = box.querySelectorAll('.kc-l'); let playing = false;
      const play = async (rate) => {
        if (playing) return; playing = true;
        for (let i = 0; i < lines.length; i++) { if (!alive(r)) return; ls.forEach((x) => x.classList.remove('cur')); ls[i].classList.add('cur'); await say(lines[i][0], rate); await sleep(250); }
        ls.forEach((x) => x.classList.remove('cur')); playing = false;
      };
      box.querySelector('[data-k="play"]').onclick = () => play();
      box.querySelector('[data-k="next"]').onclick = () => done();
      (async () => { await play(); if (!alive(r)) return; await say('Your turn! Say it with me!'); if (!alive(r)) return; await play(Math.max(0.6, K.rate - 0.15)); if (alive(r)) box.querySelector('[data-k="next"]').hidden = false; })();
    }),

    // Lật hình: 3 cặp (6 thẻ), lật thẻ nào nghe từ đó
    memory: (box, u, li, r) => new Promise((done) => {
      const ws = shuffle(u.words.filter((w, i, a) => a.findIndex((x) => x.img === w.img) === i)).slice(0, 3);
      const cards = shuffle([...ws, ...ws]); let open = [], got = 0, lock = false;
      box.innerHTML = `${bubble(u, 'Find the pairs!')}<div class="km">${cards.map((w, i) => `<button class="km-c" data-i="${i}" style="--tc:${u.c[0]};--tcs:${u.c[1]}" aria-label="Thẻ ${i + 1}"><span class="km-f">${wpic(w)}</span><span class="km-b">${emo('❓')}</span></button>`).join('')}</div>`;
      box.querySelector('.kid-q').onclick = () => say('Find the pairs!');
      box.querySelectorAll('.km-c').forEach((b) => (b.onclick = async () => {
        if (lock || b.classList.contains('up') || !alive(r)) return;
        const w = cards[+b.dataset.i]; b.classList.add('up'); open.push(b); say(w.en);
        if (open.length < 2) return;
        lock = true; await sleep(800); if (!alive(r)) return;
        const [x, y] = open; open = [];
        if (cards[+x.dataset.i] === cards[+y.dataset.i]) { x.classList.add('ok'); y.classList.add('ok'); sparkle(y); A.sfx && A.sfx('ok'); got++;
          if (got >= ws.length) { await say('Yes! All done!'); if (alive(r)) done(); return; } }
        else { x.classList.remove('up'); y.classList.remove('up'); }
        lock = false;
      }));
      say('Find the pairs!');
    })
  };

  /* ---------- hết giờ: nghỉ, gợi ý chơi ngoài màn hình ---------- */
  function rest() {
    if (!ov || ov.dataset.rest) return; run++; ov.dataset.rest = '1'; left = 0; ring();
    const u = pick1(units()), tip = u ? pick1(UNITS[u.id].tips) : '';
    top(`<div class="kid-grow">${emo('😴')}<span>Bye-bye!</span></div>`);
    ov.querySelector('.kid-main').innerHTML = `<div class="kid-end">${A.mascot('hi', 120)}<div class="kid-big">Time to rest! Bye-bye!</div>
      <div class="kid-tip"><b>Gợi ý cho bố mẹ: chơi ngoài màn hình</b>${esc(tip)}</div>
      <div class="kid-row"><button class="btn" data-k="more">🔒 Học thêm 5 phút</button><button class="btn primary" data-k="exit">🔒 Thoát</button></div></div>`;
    say('Time to rest! Bye-bye!');
    ov.querySelector('[data-k="more"]').onclick = () => gate(() => { left = 5 * 60; delete ov.dataset.rest; home(); }, 'Cho bé học thêm 5 phút');
    ov.querySelector('[data-k="exit"]').onclick = () => gate(close, 'Thoát Chế độ bé');
  }

  /* ---------- Góc phụ huynh (#be-mam) ---------- */
  A.R['be-mam'] = (main) => {
    const us = units(), mins = Math.round(getT() / 60), L = totalDone();
    const seg = (k, opts) => opts.map(([v, n]) => `<button class="chip" data-set="${k}" data-v="${v}" aria-pressed="${K[k] === v}">${n}</button>`).join('');
    main.innerHTML = `<div class="view">
      <div class="sec-h"><div><div class="eyebrow">Pre-Starters · bé 3–5 tuổi</div><h2>Bé Mầm Tí Hon</h2></div></div>
      <section class="card kh-hero">${A.mascot('yay', 110)}<div>
        <p>Bé học qua hình, âm thanh và vận động. Mỗi buổi ngắn, bé không cần biết chữ. <b>Bố mẹ ngồi cùng bé</b> và khen bé thật nhiều nhé!</p>
        <button class="btn primary big" data-x="start">▶ Cho bé học</button>
        <p class="note">Mỗi buổi ${K.min} phút · Hôm nay bé đã học ${mins} phút · Đã xong ${L} bài · Bé Mầm: ${GROW[growIdx()][0]} ${GROW[growIdx()][1]}</p></div></section>
      <section class="card"><h3>Cài đặt</h3>
        <div class="kh-set"><span>Thời lượng mỗi buổi</span><div class="chips">${seg('min', [[5, '5 phút'], [8, '8 phút'], [10, '10 phút'], [15, '15 phút']])}</div></div>
        <div class="kh-set"><span>Tốc độ đọc</span><div class="chips">${seg('rate', [[0.7, 'Chậm'], [0.8, 'Vừa'], [0.95, 'Bình thường']])}</div></div>
        <label class="kh-set kh-chk"><input type="checkbox" data-x="all" ${K.all ? 'checked' : ''}> Mở tất cả chủ đề (mặc định: học ${UNLOCK} bài của chủ đề trước mới mở chủ đề sau)</label>
        <p class="note">Thoát Chế độ bé hoặc học thêm khi hết giờ: bấm 🔒 rồi bấm hai số theo chữ. Trẻ 3–4 tuổi không nên xem màn hình quá 1 giờ mỗi ngày (WHO).</p></section>
      <section class="card"><h3>Bố mẹ đồng hành cùng bé</h3><ul class="kh-ul">
        <li><b>Ngồi cùng bé</b>, chỉ vào hình, nói theo, làm động tác cùng bé.</li>
        <li><b>Không ép bé nói.</b> Bé cần nghe rất nhiều trước khi nói; bé chỉ đúng hình là đã hiểu rồi.</li>
        <li><b>Khen cụ thể</b>: "Con tìm được con bò rồi, giỏi quá!". Sai thì cùng thử lại, không chê.</li>
        <li><b>Ít mà đều</b>: 5–10 phút mỗi ngày tốt hơn một buổi dài.</li>
        <li><b>Mang tiếng Anh ra đời thật</b>: mỗi chủ đề có gợi ý "Chơi ngoài màn hình" bên dưới.</li></ul></section>
      <h3 class="kh-st">Giai đoạn 1 · ${esc((STAGES[0] || {}).name || '')} <span class="note">${esc((STAGES[0] || {}).desc || '')}</span></h3>
      <div class="kh-units">${us.map((u, i) => { const x = UNITS[u.id], d = lessonsDone(u);
        return `<details class="card kh-u" style="--tc:${u.c[0]};--tcs:${u.c[1]}"><summary><span class="kh-ic">${upic(u)}</span><span><b>${esc(u.name)}</b><small>${unlocked(i) ? `${d}/${PLAN.length} bài` : '🔒 Chưa mở'}</small></span>
          <span class="kh-dots">${PLAN.map((_, k) => `<i class="${A.S.fin[lkey(u, k)] ? 'on' : ''}"></i>`).join('')}</span></summary>
          <div class="kh-body"><div class="kh-words">${u.words.map((w) => `<button class="kh-w" data-say="${esc(w.en)}">${wpic(w)}<b>${esc(w.en)}</b><small>${esc(w.vi)}</small></button>`).join('')}</div>
          <h4>🎵 Vè <button class="play" data-chant="${u.id}" aria-label="Nghe vè">${A.IC_PLAY}</button></h4><p class="kh-chant">${x.chant.map((l) => esc(l[0])).join('<br>')}</p>
          <h4>🤸 Vận động</h4><ul class="kh-ul">${x.tpr.map((t) => `<li><b>${esc(t[0])}</b> ${esc(t[1])}</li>`).join('')}</ul>
          <h4>🏡 Chơi ngoài màn hình</h4><ul class="kh-ul">${x.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
          ${QA[u.id] ? `<h4>💬 Hỏi đáp</h4><p class="kh-chant"><b>${esc(QA[u.id][0])}</b> (${esc(QA[u.id][1])})<br>${u.words.filter((w) => QA[u.id][2][w.en]).map((w) => esc(QA[u.id][2][w.en][0])).join(' · ')}</p>` : ''}
          <p class="note">Chủ đề 4 từ (${u.words.map((w) => w.en).join(', ')}), 3 bài: ${LNAME.map((n, k) => `${k + 1}. ${n}${A.S.fin[lkey(u, k)] ? ' ✓' : ''}`).join(' · ')}</p></div></details>`; }).join('')}</div>
      <p class="note">Giai đoạn 2 (Nghe và làm) và 3 (Âm và chữ) sẽ có sau. Bé học xong có thể chuyển sang Starters.</p></div>`;
    main.querySelector('[data-x="start"]').onclick = open;
    main.querySelectorAll('[data-set]').forEach((b) => (b.onclick = () => { K[b.dataset.set] = +b.dataset.v; saveK(); A.R['be-mam'](main); }));
    main.querySelector('[data-x="all"]').onchange = (e) => { K.all = e.target.checked; saveK(); A.R['be-mam'](main); };
    main.querySelectorAll('[data-chant]').forEach((b) => (b.onclick = async () => { for (const l of UNITS[b.dataset.chant].chant) { await say(l[0]); await sleep(200); } }));
  };
  A.kids = { open, close, ACTS: Object.keys(ANAME) };
})(window.TA1APP);
