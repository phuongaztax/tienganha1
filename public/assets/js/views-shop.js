/* Màn hình: Đổi quà (Chơi → Đổi quà). Dùng XP để: lật thẻ xếp hình, trồng cây, mua trang phục cho linh vật.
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
  const gain = (n) => { SH().bonus += n; };
  const T = { tab: 'pz', view: null, flip: -1 };

  /* ---------- 1. Lật thẻ xếp hình: tranh truyện vẽ thật, mỗi tranh 9 mảnh ---------- */
  const PZ_COST = 20, PZ_BONUS = 30;
  const pictures = () => {
    const SIMG = window.A1_STORY_IMG || {}, out = [];
    Object.keys(SIMG).sort().forEach((id) => SIMG[id].forEach((ar, i) => out.push({ id: id + '/' + (i + 1), src: `/assets/img/stories/${id}/${i + 1}.webp`, ar })));
    return out;
  };
  function puzzleHtml() {
    const s = SH(), all = pictures();
    if (!all.length) return '<p class="muted">Chưa có tranh để xếp.</p>';
    const cur = all.find((p) => !s.pz.done.includes(p.id));
    const board = cur ? `<div class="pz-wrap"><div class="pz" style="--ar:${cur.ar}">${[...Array(9)].map((_, k) => {
      const open = s.pz.got.includes(k);
      return `<div class="pz-c${open ? ' open' : ''}${T.flip === k ? ' flip' : ''}"><div class="pz-in"><div class="pz-back" aria-hidden="true">?</div>
        <div class="pz-front" style="background-image:url('${cur.src}');background-position:${(k % 3) * 50}% ${Math.floor(k / 3) * 50}%"></div></div></div>`; }).join('')}</div>
      <div class="pz-side"><p><b>Tranh ${s.pz.done.length + 1}/${all.length}</b> · đã mở ${s.pz.got.length}/9 mảnh</p>
        <p class="muted">Mỗi lần lật mở một mảnh ngẫu nhiên. Đủ 9 mảnh thì tranh vào bộ sưu tập và bạn được thưởng <b>+${PZ_BONUS} điểm</b>.</p>
        <button class="btn primary" data-x="pz-flip">🃏 Lật thẻ · ${PZ_COST} điểm</button></div></div>`
      : '<div class="banner good"><span aria-hidden="true">🏆</span><span>Bạn đã ghép xong tất cả tranh! Tranh mới sẽ được thêm sau.</span></div>';
    const done = all.filter((p) => s.pz.done.includes(p.id));
    return board + `<h3 class="shop-h">Bộ sưu tập · ${done.length}/${all.length}</h3>
      ${done.length ? `<div class="pz-col">${done.map((p) => `<button class="pz-th" data-pzv="${p.src}"><img src="${p.src}" alt="Tranh đã ghép" loading="lazy"></button>`).join('')}</div>` : '<p class="muted">Chưa có tranh nào. Lật thẻ để bắt đầu!</p>'}`;
  }
  function flipCard(rr) {
    const s = SH(), all = pictures(), cur = all.find((p) => !s.pz.done.includes(p.id)); if (!cur) return;
    if (!spend(PZ_COST)) return;
    const left = [...Array(9).keys()].filter((k) => !s.pz.got.includes(k)), k = shuffle(left)[0];
    s.pz.got.push(k); T.flip = k;
    if (s.pz.got.length === 9) {
      s.pz.done.push(cur.id); s.pz.got = []; gain(PZ_BONUS); A.save(); T.flip = -1;
      A.celebrate ? A.celebrate({ mood: 'yay', eyebrow: 'Lật thẻ xếp hình', title: 'Ghép xong một bức tranh!', text: `<img src="${cur.src}" alt="" style="max-width:100%;max-height:240px;border-radius:14px;display:block;margin:8px auto">Thưởng +${PZ_BONUS} điểm đổi quà.`, btn: 'Tuyệt!' }) : A.toast('Ghép xong tranh! +' + PZ_BONUS);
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
      if (!p) return `<div class="gplot empty"><span class="gsoil" aria-hidden="true">🟫</span><span class="muted">Ô đất trống</span>${Object.values(gd.inv).some((n) => n > 0) ? `<button class="btn sm" data-plant="${i}">Gieo hạt</button>` : ''}</div>`;
      const sd = SEED[p.k], g = (p.w || 0) + (p.f || 0), ready = g >= sd.days, wet = p.last === today;
      return `<div class="gplot${ready ? ' ready' : ''}"><span class="gstage" aria-hidden="true">${emo(stageEmo(sd, g))}</span><b>${esc(sd.n)}</b>
        <span class="gbar"><i style="width:${Math.min(100, g / sd.days * 100)}%"></i></span><span class="note">${ready ? 'Đã chín!' : `Lớn ${g}/${sd.days} ngày${wet ? ' · đã tưới hôm nay 💧' : ''}`}</span>
        <div class="row">${ready ? `<button class="btn sm primary" data-harvest="${i}">🧺 Thu hoạch +${sd.rw}</button>` : `${!wet ? `<button class="btn sm" data-water="${i}">💧 Tưới</button>` : ''}${(gd.inv.fert || 0) > 0 ? `<button class="btn sm" data-fert="${i}">🧪 Bón phân</button>` : ''}`}</div></div>`;
    }).join('');
    const inv = SEEDS.filter((x) => gd.inv[x.k]).map((x) => `${emo(x.e)} ${x.n} ×${gd.inv[x.k]}`).join(' · ');
    const basket = SEEDS.filter((x) => gd.basket[x.k]).map((x) => `<span class="gb">${emo(x.e)}<b>${gd.basket[x.k]}</b></span>`).join('');
    return `<p class="muted">Mỗi ngày học được ít nhất <b>${WATER_NEED} XP</b> thì tưới cây được một lần, cây lớn thêm một ngày. Phân bón giúp cây lớn ngay một ngày. Cây chín thì thu hoạch để nhận thưởng.</p>
      ${todayXp < WATER_NEED ? `<div class="banner"><span aria-hidden="true">📚</span><span>Hôm nay bạn mới có ${todayXp} XP. Học thêm ${WATER_NEED - todayXp} XP nữa để tưới cây nhé!</span><button class="btn sm" data-go="hom-nay">Học ngay</button></div>` : ''}
      <div class="gplots">${plots}</div>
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

  /* ---------- 3. Trang phục linh vật ---------- */
  const OUTFITS = [
    { k: 'cap', s: 'head', e: '🧢', n: 'Mũ lưỡi trai', cost: 40 }, { k: 'sunhat', s: 'head', e: '👒', n: 'Mũ rộng vành', cost: 50 },
    { k: 'tophat', s: 'head', e: '🎩', n: 'Mũ ảo thuật', cost: 80 }, { k: 'grad', s: 'head', e: '🎓', n: 'Mũ tốt nghiệp', cost: 150 },
    { k: 'crown', s: 'head', e: '👑', n: 'Vương miện', cost: 300 },
    { k: 'glass', s: 'face', e: '👓', n: 'Kính cận', cost: 40 }, { k: 'sung', s: 'face', e: '🕶️', n: 'Kính râm', cost: 60 },
    { k: 'bow', s: 'neck', e: '🎀', n: 'Nơ hồng', cost: 30 }, { k: 'scarf', s: 'neck', e: '🧣', n: 'Khăn quàng', cost: 45 },
    { k: 'balloon', s: 'hand', e: '🎈', n: 'Bóng bay', cost: 25 }, { k: 'ball', s: 'hand', e: '⚽', n: 'Quả bóng', cost: 35 },
    { k: 'flower', s: 'hand', e: '🌷', n: 'Bông hoa', cost: 30 }, { k: 'book', s: 'hand', e: '📚', n: 'Chồng sách', cost: 50 }
  ];
  const OF = Object.fromEntries(OUTFITS.map((x) => [x.k, x]));
  const SLOTN = { head: 'Mũ', face: 'Kính', neck: 'Cổ', hand: 'Tay' };
  // Bọc hàm vẽ linh vật: thêm đồ đang mặc lên trên (mọi chỗ có linh vật đều thấy)
  const baseMascot = A.mascot;
  if (baseMascot) A.mascot = (mood = 'hi', size = 96) => {
    const svg = baseMascot(mood, size), w = (A.S.shop && A.S.shop.od && A.S.shop.od.wear) || {};
    const ks = Object.keys(SLOTN).filter((s) => w[s] && OF[w[s]]);
    if (!ks.length) return svg;
    return `<span class="mwrap" style="--ms:${size}px">${svg}${ks.map((s) => `<span class="macc a-${s}" aria-hidden="true">${emo(OF[w[s]].e)}</span>`).join('')}</span>`;
  };
  // vẽ lại linh vật ở thanh trên khi thay đồ
  A.renderBrand = () => { const b = document.querySelector('#ta1-app .brand'); const m = b && b.querySelector('.mwrap, .mascot'); if (m) m.outerHTML = A.mascot('hi', 38); };
  function outfitHtml() {
    const od = SH().od;
    return `<div class="od-top"><div class="od-stage">${A.mascot('yay', 150)}</div>
      <div><p class="muted">Mua đồ cho Bé Mầm rồi bấm <b>Mặc</b>. Bé Mầm sẽ mặc đồ ở mọi nơi trên trang. Mỗi chỗ (mũ, kính, cổ, tay) mặc được một món.</p>
      <p class="note">Đang mặc: ${Object.keys(SLOTN).filter((s) => od.wear[s]).map((s) => `${SLOTN[s]}: ${OF[od.wear[s]].n}`).join(' · ') || 'chưa có'}</p></div></div>
      <div class="shop-grid">${OUTFITS.map((x) => { const own = od.own.includes(x.k), on = od.wear[x.s] === x.k;
        return `<div class="sitem${on ? ' on' : ''}"><span class="sic">${emo(x.e)}</span><b>${esc(x.n)}</b><span class="note">${SLOTN[x.s]}</span>
          ${own ? `<button class="btn sm${on ? '' : ' primary'}" data-wear="${x.k}">${on ? 'Cởi ra' : 'Mặc'}</button>` : `<button class="btn sm" data-od="${x.k}">${x.cost} điểm</button>`}</div>`; }).join('')}</div>`;
  }

  /* ---------- khung màn hình ---------- */
  A.R['doi-qua'] = (main) => {
    const rr = () => { const y = window.scrollY; A.R['doi-qua'](main); window.scrollTo(0, y); };
    const s = SH();
    const TABS = [['pz', '🧩', 'Lật thẻ xếp hình'], ['gd', '🌱', 'Vườn cây'], ['od', '👒', 'Trang phục Bé Mầm']];
    let body = T.tab === 'gd' ? gardenHtml() : T.tab === 'od' ? outfitHtml() : puzzleHtml();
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
    on('[data-tab]', (b) => { T.tab = b.dataset.tab; T.view = null; rr(); });
    on('[data-x="pz-flip"]', () => flipCard(rr));
    on('[data-pzv]', (b) => A.celebrate && A.celebrate({ mood: 'hi', eyebrow: 'Bộ sưu tập', title: 'Tranh đã ghép', text: `<img src="${b.dataset.pzv}" alt="" style="max-width:100%;max-height:300px;border-radius:14px;display:block;margin:8px auto">`, btn: 'Đóng' }));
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
    // trang phục
    on('[data-od]', (b) => { const x = OF[b.dataset.od]; if (!spend(x.cost)) return; s.od.own.push(x.k); s.od.wear[x.s] = x.k; A.save(); A.toast('Bé Mầm mặc ' + x.n + '!'); A.renderBrand && A.renderBrand(); rr(); });
    on('[data-wear]', (b) => { const x = OF[b.dataset.wear]; if (s.od.wear[x.s] === x.k) delete s.od.wear[x.s]; else s.od.wear[x.s] = x.k; A.save(); A.renderBrand && A.renderBrand(); rr(); });
  };
})(window.TA1APP);
