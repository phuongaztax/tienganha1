// Đưa tranh tô màu Codex đã vẽ lên web. Quét to-mau/<id>.(png|jpg|webp), chỉ chuyển ảnh mới hoặc vừa đổi.
// Cách dùng: npm run to-mau   (cần Chrome: dùng canvas của Chrome để xử lý ảnh)
// Kết quả: public/assets/img/coloring/<id>/line.png (nét đen, nền trong suốt, cạnh dài ≤ 1600 px), thumb.webp (ảnh nhỏ nền trắng)
// và public/assets/data/chung/coloring-img.js (id → [rộng, cao]). Id phải có trong data/chung/coloring.js.
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import path from 'node:path'; import { tmpdir } from 'node:os'; import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'to-mau'), IMG = path.join(ROOT, 'public/assets/img/coloring');
const DATA = path.join(ROOT, 'public/assets/data/chung/coloring-img.js');
const w = {}; w.window = w; vm.createContext(w);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'public/assets/data/chung/coloring.js'), 'utf8'), w);
const IDS = new Set((w.A1_COLOR_PAGES || []).map((p) => p.id));
const MAX = 1600;

const JOBS = []; // [id, file gốc]
if (fs.existsSync(SRC)) for (const f of fs.readdirSync(SRC)) {
  const m = f.match(/^(.+)\.(png|jpe?g|webp)$/i); if (!m) continue;
  const id = m[1]; if (!IDS.has(id)) { console.log(`Bỏ qua to-mau/${f}: không có trong coloring.js`); continue; }
  const out = path.join(IMG, id, 'line.png');
  if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(path.join(SRC, f)).mtimeMs) continue;
  JOBS.push([id, path.join(SRC, f)]);
}

if (JOBS.length) {
  const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => fs.existsSync(p));
  if (!CHROME) { console.log('Không tìm thấy Chrome'); process.exit(1); }
  const profile = fs.mkdtempSync(path.join(tmpdir(), 'ta1-tm-')); const PORT = 9700 + Math.floor(Math.random() * 200);
  const chrome = spawn(CHROME, ['--headless=new', '--no-sandbox', '--disable-gpu', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, 'about:blank']);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let t; for (let i = 0; i < 50; i++) { try { t = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); break; } catch { await sleep(200); } }
  const ws = new WebSocket(t.find((x) => x.type === 'page').webSocketDebuggerUrl); await new Promise((r) => ws.addEventListener('open', r));
  let n = 0; const pend = new Map(); ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
  const ev = (expression) => new Promise((r) => { const i = ++n; pend.set(i, (m) => r(m.result?.result?.value)); ws.send(JSON.stringify({ id: i, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true } })); });
  for (const [id, f] of JOBS) {
    const b = fs.readFileSync(f), mime = /\.png$/i.test(f) ? 'image/png' : /\.webp$/i.test(f) ? 'image/webp' : 'image/jpeg';
    // độ sáng → độ đậm của nét: nền trắng/ngà (≥ 235) thành trong suốt, nét giữ khử răng cưa
    const r = await ev(`(async () => { const im = new Image(); im.src = 'data:${mime};base64,${b.toString('base64')}'; await im.decode();
      const s = Math.min(1, ${MAX} / Math.max(im.naturalWidth, im.naturalHeight)), W = Math.round(im.naturalWidth * s), H = Math.round(im.naturalHeight * s);
      const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, W, H);
      x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, W, H);
      const d = x.getImageData(0, 0, W, H), p = d.data; let dark = 0, col = 0;
      for (let i = 0; i < p.length; i += 4) { const l = 0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2];
        if (Math.max(p[i], p[i + 1], p[i + 2]) - Math.min(p[i], p[i + 1], p[i + 2]) > 60) col++;
        const a = Math.max(0, Math.min(255, Math.round((235 - l) * 255 / 175))); if (a > 128) dark++;
        p[i] = p[i + 1] = p[i + 2] = 20; p[i + 3] = a; }
      x.putImageData(d, 0, 0); const line = c.toDataURL('image/png');
      const tw = 300, th = Math.round(H * tw / W), t = document.createElement('canvas'); t.width = tw; t.height = th; const y = t.getContext('2d');
      y.fillStyle = '#fff'; y.fillRect(0, 0, tw, th); y.imageSmoothingQuality = 'high'; y.drawImage(c, 0, 0, tw, th);
      return { line, thumb: t.toDataURL('image/webp', 0.8), w: W, h: H, dark: dark / (W * H), col: col / (W * H) }; })()`);
    if (!r || !r.line.startsWith('data:image/png')) { console.log('Lỗi đọc ảnh', f); continue; }
    fs.mkdirSync(path.join(IMG, id), { recursive: true });
    const lb = Buffer.from(r.line.split(',')[1], 'base64'); fs.writeFileSync(path.join(IMG, id, 'line.png'), lb);
    fs.writeFileSync(path.join(IMG, id, 'thumb.webp'), Buffer.from(r.thumb.split(',')[1], 'base64'));
    console.log(`  ${id}/line.png ← ${path.basename(f)} (${r.w}×${r.h}, ${(b.length / 1048576).toFixed(1)} MB → ${(lb.length / 1024) | 0} KB, nét ${(r.dark * 100).toFixed(1)}%)`);
    if (r.dark > 0.22) console.log(`  ⚠ ${id}: nhiều mảng đen/xám (${(r.dark * 100) | 0}%), có thể tranh bị tô bóng, xem lại`);
    if (r.col > 0.02) console.log(`  ⚠ ${id}: tranh có màu (${(r.col * 100) | 0}%), cần tranh nét đen trắng`);
    const ar = r.w / r.h; if (ar < 0.6 || ar > 0.9) console.log(`  ⚠ ${id}: tỉ lệ ${r.w}×${r.h} chưa đúng khung dọc 3:4`);
  }
  ws.close(); chrome.kill(); await sleep(300); try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
}

// coloring-img.js dựng lại theo ảnh đang có trong img/coloring (kích thước đọc từ phần đầu file PNG)
const cur = {};
if (fs.existsSync(IMG)) for (const id of fs.readdirSync(IMG).sort()) {
  const f = path.join(IMG, id, 'line.png'); if (!IDS.has(id) || !fs.existsSync(f)) continue;
  const h = Buffer.alloc(24); const fd = fs.openSync(f, 'r'); fs.readSync(fd, h, 0, 24, 0); fs.closeSync(fd);
  cur[id] = [h.readUInt32BE(16), h.readUInt32BE(20)];
}
fs.writeFileSync(DATA, `/* Tranh tô màu đã có ảnh (tạo bởi tools/to-mau.mjs, đừng sửa tay): id → [rộng, cao] của img/coloring/<id>/line.png */\nwindow.A1_COLOR_IMG = ${JSON.stringify(cur)};\n`);
console.log(JOBS.length ? `Xong: ${JOBS.length} tranh. Web có ${Object.keys(cur).length} tranh tô màu.` : `Không có tranh mới. Web có ${Object.keys(cur).length} tranh tô màu.`);
process.exit(0);
