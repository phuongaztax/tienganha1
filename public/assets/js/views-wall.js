/* Hình nền học từ vựng (Chơi → Đổi quà → Hình nền): mở khóa hình nền bằng điểm, chọn từ rồi tải ảnh PNG đúng cỡ điện thoại/máy tính.
   Ảnh nền (không chữ) do Codex vẽ: danh sách ở data/chung/wallpapers.js, ảnh đã có ở wallpaper-img.js (npm run hinh-nen).
   Web ghép thẻ từ vựng (hình 3D, từ, phiên âm, nghĩa) vào vùng yên tĩnh của ảnh bằng canvas:
   điện thoại 1080×1920: ngang 7–93%, dọc 50–82% (chừa đồng hồ phía trên, biểu tượng phía dưới); máy tính 1920×1080: ngang 58–94%, dọc 15–85%.
   Trạng thái: A.S.shop.wp = {own:[id]}. views-shop.js gọi A.wall.has / A.wall.html / A.wall.bind. */
(function (A) {
  'use strict';
  const { esc, shuffle } = A;
  const STY = window.A1_WALLPAPER_STYLES || {}, IMGS = window.A1_WALLPAPER_IMG || {}, EIMG = window.A1_EMOJI_IMG || {};
  const LIST = (window.A1_WALLPAPERS || []).filter((p) => IMGS[p.id] && STY[p.style]);
  const COST = 50, MAXN = { phone: 4, desktop: 5 };
  const ZONE = { phone: [0.07, 0.5, 0.93, 0.82], desktop: [0.58, 0.15, 0.94, 0.85] };
  const W = { style: 'all', cur: null, dev: 'phone', mode: 'pic', mine: '', words: null, busy: 0 };
  const WS = () => { const s = A.S.shop; s.wp = s.wp || { own: [] }; return s.wp; };
  const src = (id, k) => `/assets/img/wallpapers/${id}/${k}.webp`;
  const thumb = (p) => IMGS[p.id].includes('phone') ? src(p.id, 'thumb') : src(p.id, 'desktop');

  // từ tiếng Anh → mục từ vựng (ưu tiên trình độ đang học)
  const find = (en) => { const a = A.BY_EN[String(en).trim().toLowerCase()] || []; return a.find((w) => w.lv === A.LV) || a[0] || null; };
  function pickWords(p) {
    const n = MAXN[W.dev];
    if (W.mode === 'due') { const ks = shuffle(A.dueWords()).slice(0, n); return ks.map((k) => A.WMAP[k]).filter(Boolean); }
    if (W.mode === 'mine') return W.mine.split(/[,;\n]+/).map(find).filter(Boolean).slice(0, n);
    return p.words.map(find).filter(Boolean).slice(0, n);
  }

  /* ---------- vẽ ảnh ---------- */
  const imgCache = {};
  const load = (u) => imgCache[u] || (imgCache[u] = new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => { delete imgCache[u]; res(null); }; im.src = u; }));
  const SEG = window.Intl && Intl.Segmenter ? new Intl.Segmenter('en', { granularity: 'grapheme' }) : null;
  const firstEmo = (w) => { const v = (w.img || '').trim(); if (!v || v[0] === '#') return ''; return SEG ? [...SEG.segment(v)][0].segment : v; };
  const FONT = '"Segoe UI", system-ui, -apple-system, Roboto, "Helvetica Neue", Arial, sans-serif';
  const fit = (x, text, weight, size, maxw) => { let s = size; do { x.font = `${weight} ${s}px ${FONT}`; if (x.measureText(text).width <= maxw) break; s -= 2; } while (s > size * 0.55); return s; };
  const clip = (x, text, maxw) => { if (x.measureText(text).width <= maxw) return text; let t = text; while (t.length > 1 && x.measureText(t + '…').width > maxw) t = t.slice(0, -1); return t.trimEnd() + '…'; };
  function rrect(x, l, t, w, h, r) { x.beginPath(); x.moveTo(l + r, t); x.arcTo(l + w, t, l + w, t + h, r); x.arcTo(l + w, t + h, l, t + h, r); x.arcTo(l, t + h, l, t, r); x.arcTo(l, t, l + w, t, r); x.closePath(); }

  async function draw(cv, p, words) {
    const bg = await load(src(p.id, W.dev)); if (!bg) return false;
    const x = cv.getContext('2d'), CW = bg.naturalWidth, CH = bg.naturalHeight; cv.width = CW; cv.height = CH;
    x.drawImage(bg, 0, 0, CW, CH);
    if (!words.length) return true;
    const dark = p.style === 'dem-sao', u = Math.min(CW, CH) / 1080; // đơn vị theo cạnh ngắn
    const [zl, zt, zr, zb] = ZONE[W.dev], L = CW * zl, T = CH * zt, Wd = CW * (zr - zl), Hz = CH * (zb - zt);
    const pad = 34 * u, rowH = Math.min(150 * u, (Hz - pad * 2) / words.length), H = rowH * words.length + pad * 2, top = T + (Hz - H) / 2;
    // nền thẻ: ảnh làm mờ (nếu trình duyệt hỗ trợ) + lớp màu trong
    x.save(); rrect(x, L, top, Wd, H, 40 * u); x.clip();
    if ('filter' in x) { x.filter = `blur(${Math.round(24 * u)}px)`; x.drawImage(bg, 0, 0, CW, CH); x.filter = 'none'; }
    x.fillStyle = dark ? 'rgba(14,16,40,.58)' : 'rgba(255,255,255,.66)'; x.fillRect(L, top, Wd, H); x.restore();
    x.save(); rrect(x, L, top, Wd, H, 40 * u); x.lineWidth = 2 * u; x.strokeStyle = dark ? 'rgba(255,255,255,.22)' : 'rgba(255,255,255,.85)'; x.stroke(); x.restore();
    const ink = dark ? '#FFFFFF' : '#1B1F3B', soft = dark ? 'rgba(255,255,255,.72)' : 'rgba(27,31,59,.66)', acc = dark ? '#FFD66B' : '#E0661A';
    const ic = Math.min(rowH * 0.7, 96 * u), tx = L + pad + ic + 26 * u, tw = L + Wd - pad - tx;
    for (const [i, w] of words.entries()) {
      const cy = top + pad + rowH * i + rowH / 2;
      if (i) { x.fillStyle = dark ? 'rgba(255,255,255,.14)' : 'rgba(27,31,59,.1)'; x.fillRect(tx, top + pad + rowH * i, tw, Math.max(1, 2 * u)); }
      const e = firstEmo(w);
      const ek = EIMG[e] ? e : e.replace(/^(\u{1F469}|\u{1F468})/u, '\u{1F9D1}'); // 👩‍🚀/👨‍🚀 chưa có hình 3D thì dùng 🧑‍🚀
      const ei = e && EIMG[ek] ? await load('/assets/img/emoji/' + EIMG[ek]) : null;
      if (ei) x.drawImage(ei, L + pad, cy - ic / 2, ic, ic);
      else if (e) { x.font = `${ic * 0.82}px ${FONT}`; x.textBaseline = 'middle'; x.textAlign = 'left'; x.fillText(e, L + pad, cy); }
      // dòng 1: từ + phiên âm; dòng 2: nghĩa
      x.textBaseline = 'alphabetic'; x.textAlign = 'left';
      const big = fit(x, w.en, 800, Math.min(60 * u, rowH * 0.4), tw * 0.62); x.fillStyle = ink; x.fillText(w.en, tx, cy - 4 * u);
      const ww = x.measureText(w.en).width;
      x.font = `500 ${Math.round(big * 0.62)}px ${FONT}`; x.fillStyle = acc; x.fillText(clip(x, w.ipa || '', tw - ww - 16 * u), tx + ww + 16 * u, cy - 4 * u);
      const vi = (w.vi || '').split(';')[0].trim();
      fit(x, vi, 600, Math.min(42 * u, rowH * 0.28), tw); x.fillStyle = soft; x.fillText(clip(x, vi, tw), tx, cy + big * 0.78);
    }
    return true;
  }

  /* ---------- giao diện ---------- */
  function html() {
    const own = WS().own, p = W.cur && LIST.find((q) => q.id === W.cur);
    if (p) {
      if (!IMGS[p.id].includes(W.dev)) W.dev = IMGS[p.id][0];
      const devs = IMGS[p.id].map((k) => `<button class="chip" data-wdev="${k}" aria-pressed="${W.dev === k}">${k === 'phone' ? '📱 Điện thoại' : '💻 Máy tính'}</button>`).join('');
      const due = A.dueWords().length;
      const modes = [['pic', 'Từ trong tranh'], ['due', `Từ cần ôn (${due})`], ['mine', 'Tự chọn từ']].map(([k, n]) => `<button class="chip" data-wmode="${k}" aria-pressed="${W.mode === k}">${n}</button>`).join('');
      return `<div class="wp-studio"><div class="wp-prev ${W.dev}"><canvas id="wp-cv" aria-label="Xem trước hình nền ${esc(p.title)}"></canvas></div>
        <div class="wp-side"><h3>${STY[p.style][1]} ${esc(p.title)}</h3>
          <p class="note">Thiết bị</p><div class="chips">${devs}</div>
          <p class="note">Từ ghép lên ảnh (tối đa ${MAXN[W.dev]} từ)</p><div class="chips">${modes}</div>
          ${W.mode === 'mine' ? `<label class="note" for="wp-mine">Gõ từ tiếng Anh, cách nhau bằng dấu phẩy:</label><textarea id="wp-mine" rows="2" placeholder="vd: sky, cloud, moon">${esc(W.mine)}</textarea><button class="btn sm" data-wx="apply">Áp dụng</button>` : ''}
          ${W.mode === 'due' && !due ? '<p class="note">Hôm nay chưa có từ đến hạn ôn, đang dùng từ trong tranh.</p>' : ''}
          <p class="note" id="wp-ws"></p>
          <div class="row"><button class="btn primary" data-wx="save">⬇️ Tải ảnh PNG</button>${W.mode === 'due' ? '<button class="btn" data-wx="again">🔀 Đổi từ</button>' : ''}<button class="btn" data-wx="back">← Danh sách</button></div>
          <p class="note">${W.dev === 'phone' ? 'Điện thoại: mở ảnh vừa tải → Đặt làm hình nền (màn hình khóa hoặc màn hình chính).' : 'Máy tính: chuột phải vào ảnh vừa tải → Đặt làm hình nền màn hình.'} Thẻ từ nằm ở vùng trống, không che đồng hồ và biểu tượng.</p></div></div>`;
    }
    const styles = [...new Set(LIST.map((q) => q.style))];
    const shown = LIST.filter((q) => W.style === 'all' || q.style === W.style);
    return `<p class="muted">Hình nền có sẵn từ vựng: mỗi lần mở điện thoại hay máy tính là thấy từ mới. Mở khóa một lần <b>${COST} điểm</b>, sau đó tải bao nhiêu lần tùy thích, đổi từ theo ý bạn (từ trong tranh, từ cần ôn hôm nay hoặc tự chọn).</p>
      <div class="chips" style="margin:10px 0"><button class="chip" data-wsty="all" aria-pressed="${W.style === 'all'}">Tất cả</button>${styles.map((k) => `<button class="chip" data-wsty="${k}" aria-pressed="${W.style === k}">${STY[k][1]} ${esc(STY[k][0])}</button>`).join('')}</div>
      <div class="wp-grid">${shown.map((q) => { const ok = own.includes(q.id);
        return `<div class="wp-item"><img src="${thumb(q)}" alt="" loading="lazy"><b>${esc(q.title)}</b><span class="note">${esc(q.words.join(' · '))}</span>
          <button class="btn sm${ok ? ' primary' : ''}" data-wpo="${q.id}">${ok ? '🎨 Tạo hình nền' : `🔓 Mở khóa · ${COST} điểm`}</button></div>`; }).join('')}</div>`;
  }

  async function render(main) {
    const cv = main.querySelector('#wp-cv'), p = LIST.find((q) => q.id === W.cur); if (!cv || !p) return;
    let ws = W.words || (W.words = pickWords(p)); if (!ws.length) ws = W.words = p.words.map(find).filter(Boolean).slice(0, MAXN[W.dev]);
    const tok = ++W.busy; const off = document.createElement('canvas');
    if (!(await draw(off, p, ws)) || tok !== W.busy) return;
    cv.width = off.width; cv.height = off.height; cv.getContext('2d').drawImage(off, 0, 0);
    const info = main.querySelector('#wp-ws'); if (info) info.textContent = 'Đang ghép: ' + ws.map((w) => w.en).join(', ');
  }
  function save(main) {
    const cv = main.querySelector('#wp-cv'); if (!cv || !cv.width) return;
    const name = `hinh-nen-${W.cur}-${W.dev === 'phone' ? 'dien-thoai' : 'may-tinh'}.png`;
    cv.toBlob(async (b) => {
      if (!b) return;
      const f = window.File ? new File([b], name, { type: 'image/png' }) : null;
      // điện thoại: mở bảng chia sẻ để "Lưu hình ảnh"; nơi khác tải file
      if (f && W.dev === 'phone' && navigator.canShare && navigator.canShare({ files: [f] }) && /Android|iPhone|iPad/i.test(navigator.userAgent)) {
        try { await navigator.share({ files: [f], title: 'Hình nền học từ vựng' }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
      }
      const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      A.toast('Đã tải hình nền 🖼️');
    }, 'image/png');
  }

  function bind(main, rr, spend) {
    const on = (q, f) => main.querySelectorAll(q).forEach((b) => (b.onclick = () => f(b)));
    on('[data-wsty]', (b) => { W.style = b.dataset.wsty; rr(); });
    on('[data-wpo]', (b) => { const id = b.dataset.wpo, s = WS();
      if (!s.own.includes(id)) { if (!spend(COST)) return; s.own.push(id); A.save(); A.toast('Đã mở khóa hình nền 🔓'); }
      W.cur = id; W.words = null; rr(); });
    on('[data-wdev]', (b) => { W.dev = b.dataset.wdev; W.words = null; rr(); });
    on('[data-wmode]', (b) => { W.mode = b.dataset.wmode; W.words = null; rr(); });
    on('[data-wx="back"]', () => { W.cur = null; rr(); });
    on('[data-wx="again"]', () => { W.words = null; render(main); });
    on('[data-wx="save"]', () => save(main));
    on('[data-wx="apply"]', () => { const t = main.querySelector('#wp-mine'); W.mine = t ? t.value : ''; W.words = null;
      const miss = W.mine.split(/[,;\n]+/).map((s) => s.trim()).filter((s) => s && !find(s));
      if (miss.length) A.toast('Chưa có trong bộ từ vựng: ' + miss.slice(0, 4).join(', '));
      render(main); });
    render(main);
  }

  A.wall = { has: () => LIST.length > 0, html, bind };
})(window.TA1APP);
