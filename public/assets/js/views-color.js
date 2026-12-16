/* Tô màu (Chơi → Tô màu, #to-mau): chọn tranh nét Codex vẽ, tô bằng thùng sơn và các đầu bút, nghe tên màu tiếng Anh khi chọn màu.
   Dữ liệu: data/chung/coloring.js (A1_COLOR_PAGES, A1_COLOR_LEVELS, A1_COLOR_PALETTES), ảnh đã có ở coloring-img.js (npm run to-mau).
   Lớp vẽ: canvas màu (nền trắng) ở dưới, lớp nét tạm của nét bút đang vẽ ở giữa, ảnh nét đen (PNG trong suốt) ở trên cùng.
   Thùng sơn và "tô gọn trong nét" tìm vùng kín theo nét đen (độ đậm ≥ WALL). Bài đang tô lưu trong IndexedDB của trình duyệt (không lên máy chủ).
   Xong tranh lần đầu: +XP, A.finish('color:'+id), A.track('color').
   Mở khóa tranh bằng điểm đổi quà (A.spend, không trừ XP): giá theo mức COST; FREE tranh dễ đầu tiên miễn phí;
   tranh đã tô xong hoặc đang tô dở coi như đã mở. Trạng thái: A.S.shop.cl = {own:[id]}. */
(function (A) {
  'use strict';
  const { esc } = A;
  const LVS = window.A1_COLOR_LEVELS || {}, IMGS = window.A1_COLOR_IMG || {}, PALS = window.A1_COLOR_PALETTES || [];
  const LIST = (window.A1_COLOR_PAGES || []).filter((p) => IMGS[p.id] && LVS[p.lv]);
  const XP = 10, WALL = 110, UNDO_MAX = 30;
  const COST = { de: 20, vua: 30, kho: 40 }, FREE = LIST.filter((p) => p.lv === 'de').slice(0, 2).map((p) => p.id);
  const CL = () => { const s = A.S.shop = A.S.shop || {}; s.cl = s.cl || { own: [] }; return s.cl; };
  const owned = (id) => !A.spend || FREE.includes(id) || !!A.S.fin['color:' + id] || CL().own.includes(id);
  const costOf = (p) => COST[p.lv] || 30;
  // đầu bút: [id, biểu tượng, tên, mô tả]
  const TOOLS = [
    ['fill', '🪣', 'Đổ màu', 'Bấm vào một vùng để tô kín vùng đó'],
    ['crayon', '🖍️', 'Bút sáp', 'Nét sần như sáp màu trên giấy'],
    ['brush', '🖌️', 'Bút lông', 'Nét mềm, đều màu'],
    ['marker', '🖊️', 'Bút dạ', 'Nét trong, tô chồng lên thì đậm hơn'],
    ['spray', '💨', 'Phun sơn', 'Giữ lâu để phun dày hơn'],
    ['glitter', '✨', 'Kim tuyến', 'Hạt lấp lánh nhiều sắc độ'],
    ['rainbow', '🌈', 'Cầu vồng', 'Màu đổi dần theo nét bút'],
    ['eraser', '🧽', 'Tẩy', 'Xóa màu, trả lại giấy trắng'],
    ['pick', '💧', 'Lấy màu', 'Bấm vào tranh để lấy lại màu đã tô'],
    ['pan', '✋', 'Kéo tranh', 'Kéo để di chuyển khi phóng to']
  ];
  const FILLS = [['flat', 'Đều'], ['grad', 'Chuyển màu'], ['dots', 'Chấm bi'], ['stripe', 'Kẻ sọc']];
  const SIZES = [['Nhỏ', 6], ['Vừa', 16], ['To', 32], ['Rất to', 60]]; // theo tranh rộng 1200 px
  const PK = 'ta1-color-pref';
  const C = Object.assign({ tool: 'fill', fill: 'flat', size: 16, color: '#E53935', cname: ['red', 'đỏ'], pal: 'co-ban', inside: true, say: true, lv: 'all', recent: [] },
    (() => { try { return JSON.parse(localStorage.getItem(PK)) || {}; } catch (e) { return {}; } })());
  const savePref = () => { try { const { tool, fill, size, color, cname, pal, inside, say, lv, recent } = C; localStorage.setItem(PK, JSON.stringify({ tool, fill, size, color, cname, pal, inside, say, lv, recent })); } catch (e) {} };
  let cur = null; // phiên tô đang mở: {p, W, H, paint, px, ov, ox, wall, undo, redo, …}

  /* ---------- lưu bài đang tô (IndexedDB) ---------- */
  let dbp = null;
  const db = () => dbp || (dbp = new Promise((res) => {
    if (!window.indexedDB) return res(null);
    const r = indexedDB.open('ta1-to-mau', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('pages');
    r.onsuccess = () => res(r.result); r.onerror = () => res(null);
  }));
  const idb = async (mode, fn) => { const d = await db(); if (!d) return null; return new Promise((res) => {
    const tx = d.transaction('pages', mode), st = tx.objectStore('pages'), q = fn(st);
    tx.oncomplete = () => res(q && q.result); tx.onerror = () => res(null); }); };
  const getSaved = (id) => idb('readonly', (s) => s.get(id));
  const putSaved = (id, v) => idb('readwrite', (s) => s.put(v, id));
  const delSaved = (id) => idb('readwrite', (s) => s.delete(id));

  /* ---------- tiện ích màu ---------- */
  const hex2 = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const toHex = (r, g, b) => '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
  const mix = (c, d, t) => [0, 1, 2].map((i) => Math.round(c[i] + (d[i] - c[i]) * t));
  const lum = (c) => 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2];
  // màu phụ cho hoa văn: màu sáng thì pha tối, màu tối thì pha sáng
  const partner = (c) => lum(c) > 150 ? mix(c, [0, 0, 0], 0.25) : mix(c, [255, 255, 255], 0.55);
  const ALLC = PALS.flatMap((p) => p.colors);
  const nearestName = (h) => { const c = hex2(h); let best = null, bd = 1e9;
    for (const x of ALLC) { const d = hex2(x[0]).reduce((s, v, i) => s + (v - c[i]) ** 2, 0); if (d < bd) { bd = d; best = x; } }
    return best && bd < 900 ? [best[1], best[2]] : best ? ['like ' + best[1], 'gần giống ' + best[2]] : ['colour', 'màu']; };

  /* ---------- tìm vùng kín theo nét (tô loang theo dòng quét) ---------- */
  function region(x0, y0) {
    const { W, H, wall } = cur; if (x0 < 0 || y0 < 0 || x0 >= W || y0 >= H) return null;
    let s = y0 * W + x0;
    if (wall[s]) { // bấm trúng nét: tìm điểm trống gần nhất trong bán kính 6 px
      let f = -1; for (let r = 1; r <= 6 && f < 0; r++) for (let dy = -r; dy <= r && f < 0; dy++) for (let dx = -r; dx <= r; dx++) {
        const x = x0 + dx, y = y0 + dy; if (x >= 0 && y >= 0 && x < W && y < H && !wall[y * W + x]) { f = y * W + x; break; } }
      if (f < 0) return null; s = f;
    }
    const m = new Uint8Array(W * H), st = [s]; let minX = W, minY = H, maxX = 0, maxY = 0, n = 0;
    while (st.length) {
      const i = st.pop(), y = (i / W) | 0; let l = i, r = i; const rowS = y * W, rowE = rowS + W - 1;
      if (m[i] || wall[i]) continue;
      while (l > rowS && !wall[l - 1] && !m[l - 1]) l--;
      while (r < rowE && !wall[r + 1] && !m[r + 1]) r++;
      for (let k = l; k <= r; k++) {
        m[k] = 1; n++;
        if (y > 0) { const u = k - W; if (!m[u] && !wall[u] && (k === l || wall[u - 1] || m[u - 1])) st.push(u); }
        if (y < H - 1) { const d = k + W; if (!m[d] && !wall[d] && (k === l || wall[d - 1] || m[d - 1])) st.push(d); }
      }
      const lx = l - rowS, rx = r - rowS; if (lx < minX) minX = lx; if (rx > maxX) maxX = rx; if (y < minY) minY = y; if (y > maxY) maxY = y;
    }
    // loang thêm 2 px vào dưới nét để không hở viền trắng (phần này bị nét đen che)
    for (let pass = 0; pass < 2; pass++) {
      const x1 = Math.max(0, minX - 1), x2 = Math.min(W - 1, maxX + 1), y1 = Math.max(0, minY - 1), y2 = Math.min(H - 1, maxY + 1), add = [];
      for (let y = y1; y <= y2; y++) for (let x = x1; x <= x2; x++) { const i = y * W + x; if (m[i] || !wall[i]) continue;
        if ((x > 0 && m[i - 1] === 1) || (x < W - 1 && m[i + 1] === 1) || (y > 0 && m[i - W] === 1) || (y < H - 1 && m[i + W] === 1)) add.push(i); }
      for (const i of add) m[i] = 1;
      minX = x1; maxX = x2; minY = y1; maxY = y2;
    }
    return { m, x: minX, y: minY, w: maxX - minX + 1, h: maxY - minY + 1, n };
  }
  // vùng → canvas mặt nạ (trong vùng đục, ngoài vùng trong suốt) để cắt nét bút
  function maskCanvas(rg) {
    const c = document.createElement('canvas'); c.width = rg.w; c.height = rg.h; const x = c.getContext('2d'), d = x.createImageData(rg.w, rg.h), W = cur.W;
    for (let yy = 0; yy < rg.h; yy++) { const row = (rg.y + yy) * W + rg.x; for (let xx = 0; xx < rg.w; xx++) if (rg.m[row + xx]) d.data[(yy * rg.w + xx) * 4 + 3] = 255; }
    x.putImageData(d, 0, 0); return c;
  }

  /* ---------- hoàn tác ---------- */
  const clampR = (x, y, w, h) => { const x1 = Math.max(0, Math.floor(x)), y1 = Math.max(0, Math.floor(y)), x2 = Math.min(cur.W, Math.ceil(x + w)), y2 = Math.min(cur.H, Math.ceil(y + h));
    return x2 > x1 && y2 > y1 ? [x1, y1, x2 - x1, y2 - y1] : null; };
  function pushUndo(r, before) {
    const after = cur.px.getImageData(r[0], r[1], r[2], r[3]);
    cur.undo.push({ r, before, after }); cur.redo = [];
    let bytes = cur.undo.reduce((s, u) => s + u.before.data.length * 2, 0);
    while (cur.undo.length > UNDO_MAX || (bytes > 160e6 && cur.undo.length > 1)) { const u = cur.undo.shift(); bytes -= u.before.data.length * 2; }
    changed();
  }
  function step(from, to, key) {
    const u = from.pop(); if (!u) return; cur.px.putImageData(u[key], u.r[0], u.r[1]); to.push(u); changed();
  }
  const cropImg = (full, r) => { const out = new ImageData(r[2], r[3]), W = full.width;
    for (let y = 0; y < r[3]; y++) out.data.set(full.data.subarray(((r[1] + y) * W + r[0]) * 4, ((r[1] + y) * W + r[0] + r[2]) * 4), y * r[2] * 4); return out; };

  let saveT = 0;
  function changed() {
    cur.dirty = true; cur.touched = true; updBtns();
    clearTimeout(saveT); const id = cur.p.id; saveT = setTimeout(() => store(id), 1200);
  }
  async function store(id) {
    const s = cur; if (!s || s.p.id !== id) return; s.dirty = false;
    const tw = 300, th = Math.round(s.H * tw / s.W), t = document.createElement('canvas'); t.width = tw; t.height = th;
    const x = t.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(s.paint, 0, 0, tw, th); x.drawImage(s.line, 0, 0, tw, th);
    const paint = await new Promise((r) => s.paint.toBlob(r, 'image/png'));
    const thumb = await new Promise((r) => t.toBlob(r, 'image/webp', 0.8));
    if (paint) await putSaved(id, { paint, thumb, t: Date.now() });
  }

  /* ---------- đổ màu ---------- */
  function doFill(ix, iy) {
    const rg = region(ix, iy); if (!rg) { A.toast('Bấm vào bên trong một vùng nhé'); return; }
    const r = [rg.x, rg.y, rg.w, rg.h], before = cur.px.getImageData(...r), d = cur.px.getImageData(...r), p = d.data, W = cur.W;
    const c = hex2(C.color), c2 = partner(c), lite = mix(c, [255, 255, 255], 0.6);
    const cx = ix - rg.x, cy = iy - rg.y, maxd = Math.hypot(Math.max(cx, rg.w - cx), Math.max(cy, rg.h - cy)) || 1;
    const sc = cur.W / 1200, cell = Math.max(10, Math.round(22 * sc)), dotR = cell * 0.28, band = Math.max(6, Math.round(12 * sc));
    for (let y = 0; y < rg.h; y++) { const row = (rg.y + y) * W + rg.x; for (let x = 0; x < rg.w; x++) {
      if (!rg.m[row + x]) continue; let col = c;
      if (C.fill === 'grad') col = mix(lite, c, Math.min(1, Math.hypot(x - cx, y - cy) / maxd * 1.15));
      else if (C.fill === 'dots') { const gx = rg.x + x, gy = rg.y + y, off = (Math.floor(gy / cell) % 2) * cell / 2;
        const dx = ((gx + off) % cell) - cell / 2, dy = (gy % cell) - cell / 2; col = dx * dx + dy * dy < dotR * dotR ? c2 : c; }
      else if (C.fill === 'stripe') col = Math.floor((rg.x + x + rg.y + y) / band) % 2 ? c2 : c;
      const k = (y * rg.w + x) * 4; p[k] = col[0]; p[k + 1] = col[1]; p[k + 2] = col[2]; p[k + 3] = 255;
    } }
    cur.px.putImageData(d, rg.x, rg.y); pushUndo(r, before); 
  }

  /* ---------- nét bút ---------- */
  let grain = null;
  function grainPat(x) { // vân giấy cho bút sáp: cố định theo tọa độ tranh để tô chồng không lấp hết lỗ
    if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 128; const g = grain.getContext('2d'), d = g.createImageData(128, 128);
      for (let i = 0; i < d.data.length; i += 4) { const v = Math.random(); d.data[i + 3] = v < 0.22 ? 0 : v < 0.4 ? 120 : 200 + Math.random() * 55; } g.putImageData(d, 0, 0); }
    return x.createPattern(grain, 'repeat');
  }
  const bsize = () => Math.max(2, C.size * cur.W / 1200);
  function segment(a, b) {
    const S = cur.stroke, sz = bsize(), pad = sz + 4;
    const r = clampR(Math.min(a[0], b[0]) - pad, Math.min(a[1], b[1]) - pad, Math.abs(a[0] - b[0]) + pad * 2, Math.abs(a[1] - b[1]) + pad * 2); if (!r) return;
    const t = cur.tmp; if (t.width < r[2] || t.height < r[3]) { t.width = Math.max(t.width, r[2]); t.height = Math.max(t.height, r[3]); }
    const x = cur.tc; x.save(); x.clearRect(0, 0, r[2], r[3]); x.translate(-r[0], -r[1]);
    const line = (col) => { x.strokeStyle = col; x.lineWidth = sz; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); };
    const tool = S.tool, dist = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (tool === 'brush' || tool === 'marker') line(C.color);
    else if (tool === 'eraser') line('#FFFFFF');
    else if (tool === 'rainbow') { S.len += dist; line(`hsl(${(S.hue + S.len / (cur.W / 1200) * 0.9) % 360},88%,55%)`); }
    else if (tool === 'crayon') { line(C.color); x.globalCompositeOperation = 'destination-in'; x.fillStyle = grainPat(x); x.fillRect(r[0], r[1], r[2], r[3]); x.globalCompositeOperation = 'source-over'; }
    else if (tool === 'spray' || tool === 'glitter') {
      const n = Math.ceil((tool === 'spray' ? 0.9 : 0.35) * (dist + sz * 0.6) * Math.max(1, sz / 14)), c = hex2(C.color);
      const shades = [C.color, toHex(...mix(c, [255, 255, 255], 0.5)), toHex(...mix(c, [0, 0, 0], 0.3)), '#FFFFFF', '#FFF6C8'];
      for (let i = 0; i < n; i++) { const t0 = Math.random(), ang = Math.random() * Math.PI * 2, rad = Math.sqrt(Math.random()) * sz * (tool === 'spray' ? 1 : 0.9);
        const px = a[0] + (b[0] - a[0]) * t0 + Math.cos(ang) * rad, py = a[1] + (b[1] - a[1]) * t0 + Math.sin(ang) * rad;
        if (tool === 'spray') { x.fillStyle = C.color; x.globalAlpha = 0.5 + Math.random() * 0.5; x.fillRect(px, py, Math.max(1, sz / 16), Math.max(1, sz / 16)); }
        else { x.globalAlpha = 1; x.fillStyle = shades[(Math.random() * shades.length) | 0]; const s = Math.max(1.5, sz / 10) * (0.6 + Math.random());
          if (Math.random() < 0.18) { x.beginPath(); x.moveTo(px, py - s * 2); x.lineTo(px + s * 0.5, py); x.lineTo(px, py + s * 2); x.lineTo(px - s * 0.5, py); x.closePath(); x.fill();
            x.beginPath(); x.moveTo(px - s * 2, py); x.lineTo(px, py + s * 0.5); x.lineTo(px + s * 2, py); x.lineTo(px, py - s * 0.5); x.closePath(); x.fill(); }
          else { x.beginPath(); x.arc(px, py, s, 0, Math.PI * 2); x.fill(); } } }
      x.globalAlpha = 1;
    }
    if (S.mask) { x.globalCompositeOperation = 'destination-in'; x.drawImage(S.mask, S.mx, S.my); x.globalCompositeOperation = 'source-over'; }
    x.restore();
    cur.ox.drawImage(t, 0, 0, r[2], r[3], r[0], r[1], r[2], r[3]);
    S.box = S.box ? [Math.min(S.box[0], r[0]), Math.min(S.box[1], r[1]), Math.max(S.box[2], r[0] + r[2]), Math.max(S.box[3], r[1] + r[3])] : [r[0], r[1], r[0] + r[2], r[1] + r[3]];
  }
  function startStroke(ix, iy) {
    const S = cur.stroke = { tool: C.tool, last: [ix, iy], box: null, len: 0, hue: (Math.random() * 360) | 0, mask: null };
    if (C.inside) { const rg = region(Math.round(ix), Math.round(iy)); if (rg) { S.mask = maskCanvas(rg); S.mx = rg.x; S.my = rg.y; } }
    cur.ov.style.opacity = S.tool === 'marker' ? '0.55' : '1';
    cur.ov.style.mixBlendMode = S.tool === 'marker' ? 'multiply' : 'normal';
    S.before = cur.px.getImageData(0, 0, cur.W, cur.H);
    segment([ix, iy], [ix + 0.01, iy + 0.01]);
    if (S.tool === 'spray' || S.tool === 'glitter') S.timer = setInterval(() => segment(S.last, S.last), 60);
  }
  function endStroke(cancel) {
    const S = cur && cur.stroke; if (!S) return; clearInterval(S.timer); cur.stroke = null;
    if (!cancel && S.box) {
      const x = cur.px; x.save();
      if (S.tool === 'marker') { x.globalAlpha = 0.55; x.globalCompositeOperation = 'multiply'; }
      x.drawImage(cur.ov, 0, 0); x.restore();
      const r = clampR(S.box[0], S.box[1], S.box[2] - S.box[0], S.box[3] - S.box[1]); if (r) pushUndo(r, cropImg(S.before, r));
    }
    cur.ox.clearRect(0, 0, cur.W, cur.H);
  }

  /* ---------- phóng to, kéo tranh ---------- */
  function layout() {
    if (!cur) return; const st = cur.stage, sw = st.clientWidth, sh = st.clientHeight; if (!sw || !sh) return;
    const s = Math.min(sw / cur.W, sh / cur.H); cur.bw = cur.W * s; cur.bh = cur.H * s;
    cur.zoomEl.style.width = cur.bw + 'px'; cur.zoomEl.style.height = cur.bh + 'px';
    if (!cur.z || cur.z <= 1.001) { cur.z = 1; cur.tx = (sw - cur.bw) / 2; cur.ty = (sh - cur.bh) / 2; }
    applyZ();
  }
  function applyZ() {
    const st = cur.stage, sw = st.clientWidth, sh = st.clientHeight, w = cur.bw * cur.z, h = cur.bh * cur.z;
    // giữ tranh trong khung: nhỏ hơn khung thì căn giữa, lớn hơn thì không để hở mép
    cur.tx = w <= sw ? (sw - w) / 2 : Math.min(0, Math.max(sw - w, cur.tx));
    cur.ty = h <= sh ? (sh - h) / 2 : Math.min(0, Math.max(sh - h, cur.ty));
    cur.zoomEl.style.transform = `translate(${cur.tx}px,${cur.ty}px) scale(${cur.z})`;
    const zl = cur.root.querySelector('[data-tz="lvl"]'); if (zl) zl.textContent = Math.round(cur.z * 100) + '%';
  }
  function zoomAt(z, sx, sy) { // sx, sy: tọa độ trong khung
    z = Math.max(1, Math.min(8, z)); const k = z / cur.z; cur.tx = sx - (sx - cur.tx) * k; cur.ty = sy - (sy - cur.ty) * k; cur.z = z; applyZ();
  }

  function bindStage() {
    const st = cur.stage, pts = new Map(); let pinch = null, panning = null;
    const toImg = (e) => { const r = cur.paint.getBoundingClientRect(); return [(e.clientX - r.left) * cur.W / r.width, (e.clientY - r.top) * cur.H / r.height]; };
    const local = (e) => { const r = st.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    st.addEventListener('pointerdown', (e) => {
      if (e.button > 1) return; try { st.setPointerCapture(e.pointerId); } catch (er) {} pts.set(e.pointerId, local(e));
      if (pts.size === 2) { // hai ngón: bỏ nét đang vẽ, chuyển sang phóng to/kéo
        endStroke(true);
        const [p1, p2] = [...pts.values()]; pinch = { d: Math.hypot(p1[0] - p2[0], p1[1] - p2[1]), z: cur.z, c: [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2] }; return;
      }
      if (pts.size > 2) return;
      if (C.tool === 'pan' || e.button === 1) { panning = { p: local(e), tx: cur.tx, ty: cur.ty }; return; }
      const [ix, iy] = toImg(e); if (ix < 0 || iy < 0 || ix >= cur.W || iy >= cur.H) return;
      if (C.tool === 'fill') { doFill(Math.floor(ix), Math.floor(iy)); return; }
      if (C.tool === 'pick') { const d = cur.px.getImageData(Math.floor(ix), Math.floor(iy), 1, 1).data; setColor(toHex(d[0], d[1], d[2])); return; }
      startStroke(ix, iy);
    });
    st.addEventListener('pointermove', (e) => {
      if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, local(e));
      if (pinch && pts.size >= 2) { const [p1, p2] = [...pts.values()], d = Math.hypot(p1[0] - p2[0], p1[1] - p2[1]), c = [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2];
        cur.tx += c[0] - pinch.c[0]; cur.ty += c[1] - pinch.c[1]; pinch.c = c; zoomAt(pinch.z * d / pinch.d, c[0], c[1]); return; }
      if (panning) { const p = local(e); cur.tx = panning.tx + p[0] - panning.p[0]; cur.ty = panning.ty + p[1] - panning.p[1]; applyZ(); return; }
      const S = cur.stroke; if (!S) return;
      const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      for (const ce of (evs.length ? evs : [e])) { const p = toImg(ce); if (Math.hypot(p[0] - S.last[0], p[1] - S.last[1]) < 0.8) continue; segment(S.last, p); S.last = p; }
    });
    const up = (e) => { pts.delete(e.pointerId); if (pts.size < 2) pinch = null; if (!pts.size) { panning = null; endStroke(false); } };
    st.addEventListener('pointerup', up); st.addEventListener('pointercancel', (e) => { pts.delete(e.pointerId); pinch = null; panning = null; if (!pts.size) endStroke(true); });
    st.addEventListener('wheel', (e) => { e.preventDefault(); const p = local(e); zoomAt(cur.z * (e.deltaY < 0 ? 1.15 : 1 / 1.15), p[0], p[1]); }, { passive: false });
  }

  /* ---------- màu ---------- */
  function setColor(h, name, silent) {
    C.color = h.toUpperCase(); C.cname = name || nearestName(C.color);
    C.recent = [C.color, ...C.recent.filter((x) => x !== C.color)].slice(0, 8); savePref();
    if (C.tool === 'eraser' || C.tool === 'pick' || C.tool === 'pan') C.tool = 'brush';
    if (C.say && !silent) A.speak(C.cname[0].replace(/^like /, ''));
    if (cur) paintPanel();
  }

  /* ---------- giao diện ---------- */
  const lvName = (k) => LVS[k] ? `${LVS[k][1]} ${LVS[k][0]}` : '';
  function gallery(main) {
    const items = LIST.filter((p) => C.lv === 'all' || p.lv === C.lv);
    main.innerHTML = `<div class="view"><div class="sec-h"><div><button class="back" data-go="doi-qua">← Đổi quà</button><div class="eyebrow">Đổi quà</div><h2>Tô màu 🎨</h2>
      <p class="muted">Chọn tranh, tô bằng thùng sơn hoặc bút. Mỗi màu đều có tên tiếng Anh, bấm chọn là nghe đọc. ${A.spend ? `Mở khóa tranh bằng điểm đổi quà (${Object.keys(COST).filter((k) => LVS[k]).map((k) => LVS[k][0].toLowerCase() + ' ' + COST[k]).join(', ')} điểm; ${FREE.length} tranh đầu miễn phí). ` : ''}Tô xong một tranh lần đầu được +${XP} XP.</p></div>${A.coins ? `<span class="pill coins" title="Điểm đổi quà">💰 ${A.coins().toLocaleString('vi-VN')} điểm</span>` : ''}</div>
      <div class="chips" role="group" aria-label="Lọc theo mức">${[['all', 'Tất cả']].concat(Object.entries(LVS).map(([k, v]) => [k, v[1] + ' ' + v[0]])).map(([k, n]) =>
        `<button class="chip${C.lv === k ? ' on' : ''}" data-tlv="${k}" aria-pressed="${C.lv === k}">${esc(n)}</button>`).join('')}</div>
      <div class="tm-grid">${items.map((p) => `<button class="tm-card" data-tp="${p.id}"><img src="/assets/img/coloring/${p.id}/thumb.webp" alt="" loading="lazy" data-tt="${p.id}">
        <b>${esc(p.title)}</b><span class="note">${lvName(p.lv)} · ${esc(p.words.join(', '))}</span>
        <span class="tm-st">${A.S.fin['color:' + p.id] ? '✅ Đã tô xong' : owned(p.id) ? (FREE.includes(p.id) && !CL().own.includes(p.id) ? '🎁 Miễn phí' : '') : `🔒 ${costOf(p)} điểm`}</span></button>`).join('') || '<p class="muted">Chưa có tranh ở mức này.</p>'}</div></div>`;
    main.querySelectorAll('[data-tlv]').forEach((b) => (b.onclick = () => { C.lv = b.dataset.tlv; savePref(); gallery(main); }));
    main.querySelectorAll('[data-tp]').forEach((b) => (b.onclick = () => {
      const id = b.dataset.tp, p = LIST.find((x) => x.id === id);
      if (!owned(id)) {
        if (!confirm(`Mở khóa tranh "${p.title}" với ${costOf(p)} điểm đổi quà? (Bạn đang có ${A.coins()} điểm, XP không bị trừ.)`)) return;
        if (!A.spend(costOf(p))) return;
        CL().own.push(id); A.save(); A.toast('Đã mở khóa tranh 🔓');
      }
      openPage(main, id);
    }));
    // ảnh nhỏ của tranh đang tô dở
    items.forEach(async (p) => { const s = await getSaved(p.id); if (!s || !s.thumb) return; const im = main.querySelector(`[data-tt="${p.id}"]`); if (!im) return;
      im.src = URL.createObjectURL(s.thumb);
      if (!owned(p.id)) { CL().own.push(p.id); A.save(); } // đang tô dở từ trước khi có giá: giữ quyền tô
      const st = im.parentNode.querySelector('.tm-st'); if (st && (!st.textContent || st.textContent.startsWith('🔒') || st.textContent.startsWith('🎁'))) st.textContent = '🖌️ Đang tô dở'; });
  }

  function panelHtml() {
    const pal = PALS.find((p) => p.id === C.pal) || PALS[0], brushy = !['fill', 'pick', 'pan'].includes(C.tool);
    return `<div class="tm-sec"><div class="tm-lab">Đầu bút</div><div class="tm-tools">${TOOLS.map((t) =>
        `<button class="tm-tool${C.tool === t[0] ? ' on' : ''}" data-tool="${t[0]}" title="${esc(t[3])}" aria-pressed="${C.tool === t[0]}"><span aria-hidden="true">${t[1]}</span><small>${t[2]}</small></button>`).join('')}</div>
      <p class="note tm-desc">${esc((TOOLS.find((t) => t[0] === C.tool) || TOOLS[0])[3])}</p>
      ${C.tool === 'fill' ? `<div class="tm-opts">${FILLS.map((f) => `<button class="chip${C.fill === f[0] ? ' on' : ''}" data-fs="${f[0]}" aria-pressed="${C.fill === f[0]}">${f[1]}</button>`).join('')}</div>` : ''}
      ${brushy ? `<div class="tm-opts">${SIZES.map((s) => `<button class="tm-size${C.size === s[1] ? ' on' : ''}" data-sz="${s[1]}" aria-label="Cỡ ${s[0]}" title="${s[0]}"><i style="width:${Math.min(26, 4 + s[1] / 2.4)}px;height:${Math.min(26, 4 + s[1] / 2.4)}px"></i></button>`).join('')}
        <label class="tm-chk"><input type="checkbox" data-tin ${C.inside ? 'checked' : ''}> Tô gọn trong nét</label></div>` : ''}</div>
      <div class="tm-sec"><div class="tm-cur"><span class="tm-dot" style="background:${C.color}"></span><span><b>${esc(C.cname[0])}</b> · ${esc(C.cname[1])}</span>
        <button class="play" data-tsay type="button" aria-label="Nghe tên màu">${A.IC_PLAY}</button>
        <label class="tm-chk"><input type="checkbox" data-tvo ${C.say ? 'checked' : ''}> Đọc tên màu</label></div>
      <div class="tm-pals" role="tablist">${PALS.map((p) => `<button class="tm-pal${p.id === pal.id ? ' on' : ''}" data-pal="${p.id}" role="tab" aria-selected="${p.id === pal.id}">${p.ic} ${esc(p.name)}</button>`).join('')}</div>
      <div class="tm-sw">${pal.colors.map((c) => `<button class="tm-c${C.color === c[0] ? ' on' : ''}" data-col="${c[0]}" style="--c:${c[0]}" title="${esc(c[1] + ' · ' + c[2])}" aria-label="${esc(c[1] + ', ' + c[2])}"></button>`).join('')}</div>
      <div class="tm-recent">${C.recent.length ? '<span class="note">Vừa dùng</span>' + C.recent.map((h) => `<button class="tm-c sm${C.color === h ? ' on' : ''}" data-col="${h}" style="--c:${h}" aria-label="${esc(nearestName(h)[0])}"></button>`).join('') : ''}
        <label class="tm-own" title="Tự chọn màu"><input type="color" value="${C.color.toLowerCase()}" data-tcol> 🎛️ Màu khác</label></div></div>`;
  }
  function paintPanel() {
    const box = cur.root.querySelector('.tm-panel-in'); if (!box) return; box.innerHTML = panelHtml();
    const on = (q, f, ev = 'onclick') => box.querySelectorAll(q).forEach((b) => (b[ev] = () => f(b)));
    on('[data-tool]', (b) => { C.tool = b.dataset.tool; savePref(); paintPanel(); cur.stage.dataset.tool = C.tool; });
    on('[data-fs]', (b) => { C.fill = b.dataset.fs; savePref(); paintPanel(); });
    on('[data-sz]', (b) => { C.size = +b.dataset.sz; savePref(); paintPanel(); });
    on('[data-pal]', (b) => { C.pal = b.dataset.pal; savePref(); paintPanel(); });
    on('[data-col]', (b) => { const h = b.dataset.col, f = ALLC.find((c) => c[0] === h); setColor(h, f ? [f[1], f[2]] : null); });
    on('[data-tin]', (b) => { C.inside = b.checked; savePref(); }, 'onchange');
    on('[data-tvo]', (b) => { C.say = b.checked; savePref(); }, 'onchange');
    on('[data-tsay]', () => A.speak(C.cname[0].replace(/^like /, '')));
    on('[data-tcol]', (b) => setColor(b.value), 'onchange');
    cur.stage.dataset.tool = C.tool;
  }
  function updBtns() {
    if (!cur) return; const q = (k) => cur.root.querySelector(`[data-ta="${k}"]`);
    if (q('undo')) q('undo').disabled = !cur.undo.length; if (q('redo')) q('redo').disabled = !cur.redo.length;
  }

  async function openPage(main, id) {
    const p = LIST.find((x) => x.id === id); if (!p) return gallery(main);
    const [W, H] = IMGS[id];
    main.innerHTML = `<div class="view tm-ed"><div class="sec-h"><div><button class="back" data-ta="back">← Chọn tranh khác</button><h2>${esc(p.title)} <span class="note">${lvName(p.lv)}</span></h2>
        <div class="tm-words">${p.words.map((w) => { const it = (A.BY_EN[w] || [])[0]; return `<button class="tm-w" data-say="${esc(w)}"><b>${esc(w)}</b>${it ? ' · ' + esc(it.vi) : ''}</button>`; }).join('')}</div></div></div>
      <div class="tm-work">
        <div class="tm-stage-wrap"><div class="tm-stage" data-tool="${C.tool}"><div class="tm-zoom" style="width:10px;height:10px">
          <canvas class="tm-paint" width="${W}" height="${H}"></canvas><canvas class="tm-ov" width="${W}" height="${H}"></canvas>
          <img class="tm-line" src="/assets/img/coloring/${id}/line.png" alt="Tranh tô màu: ${esc(p.title)}" draggable="false"></div>
          <div class="tm-load">Đang mở tranh…</div></div>
          <div class="tm-bar">
            <button class="btn sm" data-ta="undo" title="Hoàn tác (Ctrl+Z)">↶ Hoàn tác</button><button class="btn sm" data-ta="redo" title="Làm lại (Ctrl+Y)">↷ Làm lại</button>
            <span class="tm-zb"><button class="btn sm" data-tz="out" aria-label="Thu nhỏ">−</button><span data-tz="lvl">100%</span><button class="btn sm" data-tz="in" aria-label="Phóng to">+</button><button class="btn sm" data-tz="fit" aria-label="Vừa khung">⤢</button></span>
            <button class="btn sm" data-ta="clear">🗑️ Tô lại từ đầu</button><button class="btn sm" data-ta="save">⬇️ Tải ảnh</button><button class="btn sm primary" data-ta="done">🎉 Xong</button>
          </div></div>
        <aside class="tm-panel card"><div class="tm-panel-in"></div></aside>
      </div></div>`;
    const root = main.querySelector('.tm-ed'), paint = root.querySelector('.tm-paint'), ov = root.querySelector('.tm-ov'), line = root.querySelector('.tm-line');
    const tmp = document.createElement('canvas'); tmp.width = tmp.height = 256;
    cur = { p, W, H, root, paint, ov, line, tmp, tc: tmp.getContext('2d'), px: paint.getContext('2d', { willReadFrequently: true }), ox: ov.getContext('2d'),
      stage: root.querySelector('.tm-stage'), zoomEl: root.querySelector('.tm-zoom'), undo: [], redo: [], z: 1, dirty: false };
    const me = cur;
    paintPanel(); updBtns();
    root.querySelector('[data-ta="back"]').onclick = () => { leave(); gallery(main); };
    try { await line.decode(); } catch (e) { root.querySelector('.tm-load').textContent = 'Không mở được tranh, thử tải lại trang.'; return; }
    if (cur !== me) return;
    // nét đen → bản đồ "tường" cho thùng sơn
    const lc = document.createElement('canvas'); lc.width = W; lc.height = H; const lx = lc.getContext('2d', { willReadFrequently: true }); lx.drawImage(line, 0, 0, W, H);
    const ld = lx.getImageData(0, 0, W, H).data, wall = new Uint8Array(W * H); for (let i = 0; i < wall.length; i++) wall[i] = ld[i * 4 + 3] >= WALL ? 1 : 0;
    cur.wall = wall;
    cur.px.fillStyle = '#FFFFFF'; cur.px.fillRect(0, 0, W, H);
    const s = await getSaved(id);
    if (cur !== me) return;
    if (s && s.paint) { try { const bm = await createImageBitmap(s.paint); cur.px.drawImage(bm, 0, 0, W, H); cur.loaded = true; } catch (e) {} }
    root.querySelector('.tm-load').remove();
    layout(); bindStage();
    if (window.innerWidth <= 600) root.scrollIntoView({ block: 'start' });
    const on = (k, f) => { const b = root.querySelector(`[data-ta="${k}"]`); if (b) b.onclick = f; };
    on('undo', () => step(cur.undo, cur.redo, 'before'));
    on('redo', () => step(cur.redo, cur.undo, 'after'));
    on('clear', () => { if (!confirm('Xóa hết màu đã tô trong tranh này?')) return; const r = [0, 0, W, H], before = cur.px.getImageData(...r);
      cur.px.fillStyle = '#FFFFFF'; cur.px.fillRect(0, 0, W, H); pushUndo(r, before); });
    on('save', () => download());
    on('done', () => finish());
    root.querySelectorAll('[data-tz]').forEach((b) => (b.onclick = () => { const st = cur.stage, cx = st.clientWidth / 2, cy = st.clientHeight / 2;
      if (b.dataset.tz === 'in') zoomAt(cur.z * 1.4, cx, cy); else if (b.dataset.tz === 'out') zoomAt(cur.z / 1.4, cx, cy); else if (b.dataset.tz === 'fit') { cur.z = 1; layout(); } }));
  }

  function leave() { if (!cur) return; clearTimeout(saveT); if (cur.dirty) store(cur.p.id); endStroke(true); cur = null; }

  function composite() {
    const c = document.createElement('canvas'); c.width = cur.W; c.height = cur.H; const x = c.getContext('2d');
    x.drawImage(cur.paint, 0, 0); x.drawImage(cur.line, 0, 0, cur.W, cur.H); return c;
  }
  function download() {
    const name = `to-mau-${cur.p.id}.png`;
    composite().toBlob(async (b) => {
      if (!b) return; const f = window.File ? new File([b], name, { type: 'image/png' }) : null;
      if (f && navigator.canShare && navigator.canShare({ files: [f] }) && /Android|iPhone|iPad/i.test(navigator.userAgent)) {
        try { await navigator.share({ files: [f], title: 'Tranh tô màu' }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
      }
      const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); A.toast('Đã tải tranh 🖼️');
    }, 'image/png');
  }
  function finish() {
    if (!cur.touched && !cur.loaded) { A.toast('Tô thêm chút màu rồi bấm Xong nhé 🎨'); return; }
    store(cur.p.id);
    if (A.finish('color:' + cur.p.id)) { A.addXp(XP, 'tô màu'); A.track('color'); A.confetti && A.confetti(); A.sfx && A.sfx('win'); }
    else A.toast('Đã lưu tranh ✅');
    A.speak('Well done!');
  }

  // phím tắt
  document.addEventListener('keydown', (e) => {
    if (!cur || !document.body.contains(cur.root) || /INPUT|TEXTAREA/.test((e.target && e.target.tagName) || '')) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? step(cur.redo, cur.undo, 'after') : step(cur.undo, cur.redo, 'before'); }
    else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') { e.preventDefault(); step(cur.redo, cur.undo, 'after'); }
  });
  window.addEventListener('resize', () => { if (cur && document.body.contains(cur.root)) layout(); });
  window.addEventListener('pagehide', () => { if (cur && cur.dirty) store(cur.p.id); });
  window.addEventListener('hashchange', () => { if (cur && location.hash !== '#to-mau') leave(); });

  A.R['to-mau'] = (main) => { leave(); if (!LIST.length) { main.innerHTML = '<div class="view"><p class="muted">Chưa có tranh tô màu.</p></div>'; return; } gallery(main); };
  A.color = { has: () => LIST.length > 0, delSaved };
})(window.TA1APP);
