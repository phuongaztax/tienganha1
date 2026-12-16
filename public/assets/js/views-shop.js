/* Màn hình: Đổi quà (nút 🎁 Đổi điểm cạnh ô điểm trên đầu trang, không nằm trong menu), dùng chung cho mọi trình độ. Dùng XP để: lật thẻ xếp hình, trồng cây, phối đồ cho linh vật (views-dress.js), hình nền học từ vựng (views-wall.js).
   Điểm đổi quà = tổng XP đã kiếm + thưởng (thu hoạch, xong tranh) − đã tiêu. Không trừ vào XP nên bảng xếp hạng, cấp độ không đổi.
   Trạng thái lưu trong A.S.shop = {spent, bonus, pz:{done:[], got:[]}, gd:{plots:[], can, inv:{}, basket:{}}, od:{own:[], wear:{}}} */
(function (A) {
  'use strict';
  const { esc, shuffle, dkey } = A;
  const emo = (t) => (A.emo ? A.emo(t) : esc(t));
  const SH = () => {
    const s = (A.S.shop = A.S.shop || {});
    s.spent = s.spent || 0; s.bonus = s.bonus || 0;
    s.pz = s.pz || { done: [], got: [] }; s.gd = s.gd || { plots: [], can: 0, inv: {}, basket: {} }; s.od = s.od || { own: [], wear: {} };
    return s;
  };
  A.coins = () => { const s = SH(); return Math.max(0, A.S.xp + s.bonus - s.spent); };
  const spend = (n) => { if (A.coins() < n) { A.toast(`Cần ${n} điểm, bạn còn ${A.coins()}. Học thêm để có XP nhé!`); A.sfx && A.sfx('no'); return false; } SH().spent += n; A.sfx && A.sfx('coin'); return true; };
  A.spend = spend; // dùng chung cho Tô màu (views-color.js)
  const gain = (n) => { SH().bonus += n; };
  const T = { tab: 'pz', view: null, flip: -1 };

  /* ---------- 1. Lật thẻ xếp hình: tranh truyện của mọi trình độ, mỗi tranh 9 mảnh ----------
     Truyện có tranh vẽ thật (A1_STORY_IMG) dùng mọi trang (id "truyện/số trang"); truyện chưa có tranh vẽ thật
     dùng 3 cảnh tranh ghép (nền SVG + hình 3D, id "truyện/s số câu"). Tranh của trình độ đang học xếp lên đầu. */
  const PZ_COST = 20, PZ_BONUS = 30, PZ_SCENE_AR = 2;
  const pictures = () => {
    const SIMG = window.A1_STORY_IMG || {}, PICS = window.A1_STORY_PICS || {}, out = [], seen = new Set();
    const lvs = Object.keys(A.LEVELS || {}); lvs.sort((a, b) => (b === A.LV) - (a === A.LV));
    const real = (id) => { seen.add(id); SIMG[id].forEach((ar, i) => out.push({ id: id + '/' + (i + 1), src: `/assets/img/stories/${id}/${i + 1}.webp`, ar })); };
    lvs.forEach((lv) => (window[lv.toUpperCase() + '_STORIES'] || []).forEach((st) => {
      if (seen.has(st.id)) return;
      if (SIMG[st.id]) return real(st.id);
      const p = PICS[st.id]; if (!p || !p.length) return;
      seen.add(st.id);
      [...new Set([0, Math.floor((p.length - 1) / 2), p.length - 1])].forEach((i) => out.push({ id: st.id + '/s' + (i + 1), raw: p[i], ar: PZ_SCENE_AR }));
    }));
    Object.keys(SIMG).sort().forEach((id) => { if (!seen.has(id)) real(id); });
    return out;
  };
  // Tranh ghép: dựng cả cảnh trong từng mảnh rồi dịch cho đúng phần của mảnh đó
  const sceneOf = (p) => (A.sceneRaw ? A.sceneRaw(p.raw) : '');
  const pieceFront = (p, k) => p.src
    ? `<div class="pz-front" style="background-image:url('${p.src}');background-position:${(k % 3) * 50}% ${Math.floor(k / 3) * 50}%"></div>`
    : `<div class="pz-front pz-sc"><div class="pz-scw" style="left:-${(k % 3) * 100}%;top:-${Math.floor(k / 3) * 100}%">${sceneOf(p)}</div></div>`;
  // tranh đang ghép dở được giữ nguyên dù người học đổi trình độ (thứ tự danh sách đổi theo trình độ)
  const current = (s, all) => (s.pz.got.length && all.find((p) => p.id === s.pz.cur && !s.pz.done.includes(p.id))) || all.find((p) => !s.pz.done.includes(p.id));
  const bigPic = (p) => p.src ? `<img src="${p.src}" alt="" style="max-width:100%;max-height:260px;border-radius:14px;display:block;margin:8px auto">` : `<div class="pz-big">${sceneOf(p)}</div>`;
  function puzzleHtml() {
    const s = SH(), all = pictures();
    if (!all.length) return '<p class="muted">Chưa có tranh để xếp.</p>';
    const cur = current(s, all);
    const board = cur ? `<div class="pz-wrap"><div class="pz" style="--ar:${cur.ar}">${[...Array(9)].map((_, k) => {
      const open = s.pz.got.includes(k);
      return `<div class="pz-c${open ? ' open' : ''}${T.flip === k ? ' flip' : ''}"><div class="pz-in"><div class="pz-back" aria-hidden="true">?</div>
        ${pieceFront(cur, k)}</div></div>`; }).join('')}</div>
      <div class="pz-side"><p><b>Tranh ${s.pz.done.length + 1}/${all.length}</b> · đã mở ${s.pz.got.length}/9 mảnh</p>
        <p class="muted">Mỗi lần lật mở một mảnh ngẫu nhiên. Đủ 9 mảnh thì tranh vào bộ sưu tập và bạn được thưởng <b>+${PZ_BONUS} điểm</b>.</p>
        <button class="btn primary" data-x="pz-flip">🃏 Lật thẻ · ${PZ_COST} điểm</button></div></div>`
      : '<div class="banner good"><span aria-hidden="true">🏆</span><span>Bạn đã ghép xong tất cả tranh! Tranh mới sẽ được thêm sau.</span></div>';
    const done = all.filter((p) => s.pz.done.includes(p.id));
    return board + `<h3 class="shop-h">Bộ sưu tập · ${done.length}/${all.length}</h3>
      ${done.length ? `<div class="pz-col">${done.map((p) => `<button class="pz-th" data-pzv="${esc(p.id)}" aria-label="Xem tranh đã ghép">${p.src ? `<img src="${p.src}" alt="Tranh đã ghép" loading="lazy">` : sceneOf(p)}</button>`).join('')}</div>` : '<p class="muted">Chưa có tranh nào. Lật thẻ để bắt đầu!</p>'}`;
  }
  function flipCard(rr) {
    const s = SH(), all = pictures(), cur = current(s, all); if (!cur) return;
    if (!spend(PZ_COST)) return;
    const left = [...Array(9).keys()].filter((k) => !s.pz.got.includes(k)), k = shuffle(left)[0];
    s.pz.got.push(k); s.pz.cur = cur.id; T.flip = k;
    if (s.pz.got.length === 9) {
      s.pz.done.push(cur.id); s.pz.got = []; delete s.pz.cur; gain(PZ_BONUS); A.save(); T.flip = -1;
      A.celebrate ? A.celebrate({ mood: 'yay', eyebrow: 'Lật thẻ xếp hình', title: 'Ghép xong một bức tranh!', text: `${bigPic(cur)}Thưởng +${PZ_BONUS} điểm đổi quà.`, btn: 'Tuyệt!' }) : A.toast('Ghép xong tranh! +' + PZ_BONUS);
    } else A.save();
    rr(); setTimeout(() => { T.flip = -1; }, 700);
  }

  /* ---------- 2. Vườn cây: mua hạt giống, tưới mỗi ngày (sau khi học ≥ 10 XP), thu hoạch ---------- */
  const SEEDS = [
    { k: 'sun', n: 'Hoa hướng dương', e: '🌻', cost: 30, days: 3, rw: 15 },
    { k: 'car', n: 'Cà rốt', e: '🥕', cost: 40, days: 3, rw: 20 },
    { k: 'tom', n: 'Cà chua', e: '🍅', cost: 60, days: 4, rw: 30 },
    { k: 'str', n: 'Dâu tây', e: '🍓', cost: 80, days: 4, rw: 40 },
    { k: 'wat', n: 'Dưa hấu', e: '🍉', cost: 120, days: 5, rw: 60 },
    { k: 'app', n: 'Cây táo', e: '🍎', cost: 200, days: 6, rw: 100 }
  ];
  const SEED = Object.fromEntries(SEEDS.map((x) => [x.k, x]));
  const PLOTS = 6, CAN_COST = 20, FERT_COST = 25, WATER_NEED = 10;
  // hạt → mầm → cây non → nụ → chín
  const stageEmo = (sd, g) => g >= sd.days ? sd.e : ['🌰', '🌱', '🌿', '🪴'][g === 0 ? 0 : Math.min(3, Math.ceil(g / sd.days * 3))];
  function gardenHtml() {
    const s = SH(), gd = s.gd, today = dkey(), todayXp = A.S.day[today] || 0;
    while (gd.plots.length < PLOTS) gd.plots.push(null);
    const plots = gd.plots.map((p, i) => {
      if (!p) return `<div class="gplot empty"><span class="gsoil" aria-hidden="true"></span><span class="gempty">Ô đất trống</span>${Object.values(gd.inv).some((n) => n > 0) ? `<button class="btn sm" data-plant="${i}">Gieo hạt</button>` : ''}</div>`;
      const sd = SEED[p.k], g = (p.w || 0) + (p.f || 0), ready = g >= sd.days, wet = p.last === today;
      return `<div class="gplot${ready ? ' ready' : ''}${wet ? ' wet' : ''}"><span class="gsoil" aria-hidden="true"></span><span class="gstage" aria-hidden="true">${emo(stageEmo(sd, g))}</span><b>${esc(sd.n)}</b>
        <span class="gbar"><i style="width:${Math.min(100, g / sd.days * 100)}%"></i></span><span class="note">${ready ? 'Đã chín!' : `Lớn ${g}/${sd.days} ngày${wet ? ' · đã tưới hôm nay 💧' : ''}`}</span>
        <div class="row">${ready ? `<button class="btn sm primary" data-harvest="${i}">🧺 Thu hoạch +${sd.rw}</button>` : `${!wet ? `<button class="btn sm" data-water="${i}">💧 Tưới</button>` : ''}${(gd.inv.fert || 0) > 0 ? `<button class="btn sm" data-fert="${i}">🧪 Bón phân</button>` : ''}`}</div></div>`;
    }).join('');
    const inv = SEEDS.filter((x) => gd.inv[x.k]).map((x) => `${emo(x.e)} ${x.n} ×${gd.inv[x.k]}`).join(' · ');
    const basket = SEEDS.filter((x) => gd.basket[x.k]).map((x) => `<span class="gb">${emo(x.e)}<b>${gd.basket[x.k]}</b></span>`).join('');
    return `<p class="muted">Mỗi ngày học được ít nhất <b>${WATER_NEED} XP</b> thì tưới cây được một lần, cây lớn thêm một ngày. Phân bón giúp cây lớn ngay một ngày. Cây chín thì thu hoạch để nhận thưởng.</p>
      ${todayXp < WATER_NEED ? `<div class="banner"><span aria-hidden="true">📚</span><span>Hôm nay bạn mới có ${todayXp} XP. Học thêm ${WATER_NEED - todayXp} XP nữa để tưới cây nhé!</span><button class="btn sm" data-go="hom-nay">Học ngay</button></div>` : ''}
      <div class="gfield"><div class="gplots">${plots}</div></div>
      <h3 class="shop-h">Cửa hàng hạt giống & dụng cụ</h3>
      <div class="shop-grid">${!gd.can ? `<div class="sitem"><span class="sic">${emo('🚿')}</span><b>Bình tưới</b><span class="note">Cần có để tưới cây</span><button class="btn sm primary" data-buy="can">${CAN_COST} điểm</button></div>` : ''}
        <div class="sitem"><span class="sic">${emo('🧪')}</span><b>Phân bón</b><span class="note">Cây lớn ngay 1 ngày${gd.inv.fert ? ` · đang có ${gd.inv.fert}` : ''}</span><button class="btn sm" data-buy="fert">${FERT_COST} điểm</button></div>
        ${SEEDS.map((x) => `<div class="sitem"><span class="sic">${emo(x.e)}</span><b>${esc(x.n)}</b><span class="note">${x.days} ngày · thu hoạch +${x.rw}</span><button class="btn sm" data-buy="${x.k}">${x.cost} điểm</button></div>`).join('')}</div>
      ${inv ? `<p class="note">Túi hạt giống: ${inv}</p>` : ''}
      <h3 class="shop-h">Giỏ thu hoạch</h3>${basket ? `<div class="gbasket">${basket}</div>` : '<p class="muted">Chưa thu hoạch gì. Gieo hạt và chăm cây mỗi ngày nhé!</p>'}`;
  }
  function plantDialog(i, rr) {
    const gd = SH().gd, have = SEEDS.filter((x) => gd.inv[x.k] > 0);
    if (have.length === 1) { plant(i, have[0].k); rr(); return; }
    T.view = { plant: i }; rr();
  }
  function plant(i, k) { const gd = SH().gd; gd.inv[k]--; gd.plots[i] = { k, w: 0, f: 0, last: null, at: dkey() }; A.save(); A.toast('Đã gieo ' + SEED[k].n + ' 🌱'); }

  /* ---------- 3. Thời trang Bé Mầm: xem views-dress.js (A.dress) ---------- */

  /* ---------- khung màn hình ---------- */
  A.R['doi-qua'] = (main) => {
    const rr = () => { const y = window.scrollY; A.R['doi-qua'](main); window.scrollTo(0, y); };
    const s = SH();
    const TABS = [['pz', '🧩', 'Lật thẻ xếp hình'], ['gd', '🌱', 'Vườn cây'], ['od', '👒', 'Thời trang Bé Mầm']];
    const WALL = A.wall && A.wall.has(); // tab Hình nền chỉ hiện khi đã có ảnh (views-wall.js)
    if (WALL) TABS.push(['wp', '🖼️', 'Hình nền']); else if (T.tab === 'wp') T.tab = 'pz';
    // Tô màu (views-color.js, #to-mau) là màn riêng, mở từ tab này; chỉ có khi đã có tranh
    if (Object.keys(window.A1_COLOR_IMG || {}).length) TABS.push(['tm', '🎨', 'Tô màu']);
    let body = T.tab === 'gd' ? gardenHtml() : T.tab === 'od' && A.dress ? A.dress.html() : T.tab === 'wp' ? A.wall.html() : puzzleHtml();
    if (T.view && T.view.plant != null) {
      const gd = s.gd;
      body = `<section class="card"><h3>Chọn hạt để gieo</h3><div class="shop-grid">${SEEDS.filter((x) => gd.inv[x.k] > 0).map((x) => `<button class="sitem" data-seed="${x.k}"><span class="sic">${emo(x.e)}</span><b>${esc(x.n)}</b><span class="note">còn ${gd.inv[x.k]}</span></button>`).join('')}</div>
        <div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn" data-x="cancel">Thôi</button></div></section>`;
    }
    main.innerHTML = `<div class="view">
      <div class="sec-h"><div><div class="eyebrow">Đổi quà</div><h2>Dùng XP đổi quà vui</h2></div><span class="pill coins" title="Điểm đổi quà">💰 ${A.coins().toLocaleString('vi-VN')} điểm</span></div>
      <p class="note">Điểm đổi quà = XP bạn đã kiếm + thưởng − đã tiêu. Đổi quà <b>không làm giảm</b> XP, cấp độ hay thứ hạng.</p>
      <div class="seg shop-tabs">${TABS.map(([k, ic, n]) => `<button data-tab="${k}" aria-pressed="${T.tab === k}"><span aria-hidden="true">${ic}</span> ${n}</button>`).join('')}</div>
      <section class="card shop-body">${body}</section></div>`;
    const $$ = (q) => main.querySelectorAll(q), on = (q, f) => $$(q).forEach((b) => (b.onclick = () => f(b)));
    on('[data-tab]', (b) => { if (b.dataset.tab === 'tm') { A.go('to-mau'); return; } T.tab = b.dataset.tab; T.view = null; rr(); });
    on('[data-x="pz-flip"]', () => flipCard(rr));
    on('[data-pzv]', (b) => { const p = pictures().find((x) => x.id === b.dataset.pzv); if (p && A.celebrate) A.celebrate({ mood: 'hi', eyebrow: 'Bộ sưu tập', title: 'Tranh đã ghép', text: bigPic(p), btn: 'Đóng' }); });
    on('[data-x="cancel"]', () => { T.view = null; rr(); });
    // vườn
    on('[data-buy]', (b) => { const k = b.dataset.buy, gd = s.gd;
      const cost = k === 'can' ? CAN_COST : k === 'fert' ? FERT_COST : SEED[k].cost;
      if (!spend(cost)) return;
      if (k === 'can') gd.can = 1; else gd.inv[k] = (gd.inv[k] || 0) + 1;
      A.save(); A.toast(k === 'can' ? 'Đã mua bình tưới 🚿' : k === 'fert' ? 'Đã mua phân bón' : 'Đã mua hạt ' + SEED[k].n); rr(); });
    on('[data-plant]', (b) => plantDialog(+b.dataset.plant, rr));
    on('[data-seed]', (b) => { plant(T.view.plant, b.dataset.seed); T.view = null; rr(); });
    on('[data-water]', (b) => { const gd = s.gd, p = gd.plots[+b.dataset.water], t = dkey();
      if (!gd.can) { A.toast('Bạn cần mua bình tưới trước 🚿'); return; }
      if ((A.S.day[t] || 0) < WATER_NEED) { A.toast(`Học thêm để đủ ${WATER_NEED} XP hôm nay rồi tưới nhé!`); return; }
      p.w = (p.w || 0) + 1; p.last = t; A.save(); A.sfx && A.sfx('ok'); A.toast('Đã tưới cây 💧'); rr(); });
    on('[data-fert]', (b) => { const gd = s.gd, p = gd.plots[+b.dataset.fert]; gd.inv.fert--; p.f = (p.f || 0) + 1; A.save(); A.toast('Cây lớn thêm một ngày 🌿'); rr(); });
    on('[data-harvest]', (b) => { const gd = s.gd, i = +b.dataset.harvest, sd = SEED[gd.plots[i].k];
      gd.basket[sd.k] = (gd.basket[sd.k] || 0) + 1; gd.plots[i] = null; gain(sd.rw); A.save(); A.sfx && A.sfx('win'); A.confetti && A.confetti(60);
      A.toast(`Thu hoạch ${sd.n}! +${sd.rw} điểm`); rr(); });
    // thời trang
    if (T.tab === 'od' && A.dress) A.dress.bind(main, rr, spend);
    if (T.tab === 'wp') A.wall.bind(main, rr, spend);
  };
})(window.TA1APP);
