// Đưa hình nền Codex đã vẽ lên web. Quét hinh-nen/<id>/phone.(png|jpg|webp) và desktop.(…), chỉ chuyển ảnh mới hoặc vừa đổi.
// Cách dùng: npm run hinh-nen   (cần Chrome: dùng canvas của Chrome để chuyển sang WebP)
// Kết quả: public/assets/img/wallpapers/<id>/phone.webp (≤1080×1920), desktop.webp (≤1920×1080), thumb.webp (ảnh nhỏ để chọn)
// và public/assets/data/chung/wallpaper-img.js (id → loại ảnh đã có). Id phải có trong data/chung/wallpapers.js.
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import path from 'node:path'; import { tmpdir } from 'node:os'; import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'hinh-nen'), IMG = path.join(ROOT, 'public/assets/img/wallpapers');
const DATA = path.join(ROOT, 'public/assets/data/chung/wallpaper-img.js');
const w = {}; w.window = w; vm.createContext(w);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'public/assets/data/chung/wallpapers.js'), 'utf8'), w);
const IDS = new Set((w.A1_WALLPAPERS || []).map((p) => p.id));
const MAXW = { phone: 1080, desktop: 1920 };

const JOBS = []; // [id, loại, file gốc]
if (fs.existsSync(SRC)) for (const id of fs.readdirSync(SRC)) {
  const dir = path.join(SRC, id); if (!fs.statSync(dir).isDirectory()) continue;
  if (!IDS.has(id)) { console.log(`Bỏ qua hinh-nen/${id}: không có trong wallpapers.js`); continue; }
  for (const k of ['phone', 'desktop']) {
    const f = fs.readdirSync(dir).find((x) => new RegExp(`^${k}\\.(png|jpe?g|webp)$`, 'i').test(x)); if (!f) continue;
    const out = path.join(IMG, id, k + '.webp');
    if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(path.join(dir, f)).mtimeMs) continue;
    JOBS.push([id, k, path.join(dir, f)]);
  }
}

const cur = {};
if (JOBS.length) {
  const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => fs.existsSync(p));
  if (!CHROME) { console.log('Không tìm thấy Chrome'); process.exit(1); }
  const profile = fs.mkdtempSync(path.join(tmpdir(), 'ta1-hn-')); const PORT = 9700 + Math.floor(Math.random() * 200);
  const chrome = spawn(CHROME, ['--headless=new', '--no-sandbox', '--disable-gpu', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, 'about:blank']);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let t; for (let i = 0; i < 50; i++) { try { t = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); break; } catch { await sleep(200); } }
  const ws = new WebSocket(t.find((x) => x.type === 'page').webSocketDebuggerUrl); await new Promise((r) => ws.addEventListener('open', r));
  let n = 0; const pend = new Map(); ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
  const ev = (expression) => new Promise((r) => { const i = ++n; pend.set(i, (m) => r(m.result?.result?.value)); ws.send(JSON.stringify({ id: i, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true } })); });
  // ảnh → WebP, thu nhỏ theo chiều rộng tối đa; trả về data URL
  const conv = (b, mime, maxw, q) => ev(`(async () => { const im = new Image(); im.src = 'data:${mime};base64,${b.toString('base64')}'; await im.decode();
    const s = Math.min(1, ${maxw} / im.naturalWidth), c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * s); c.height = Math.round(im.naturalHeight * s);
    const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height);
    return { url: c.toDataURL('image/webp', ${q}), w: c.width, h: c.height }; })()`);
  for (const [id, k, f] of JOBS) {
    const b = fs.readFileSync(f), mime = /\.png$/i.test(f) ? 'image/png' : /\.webp$/i.test(f) ? 'image/webp' : 'image/jpeg';
    const r = await conv(b, mime, MAXW[k], 0.86);
    if (!r || !r.url.startsWith('data:image/webp')) { console.log('Lỗi đọc ảnh', f); continue; }
    fs.mkdirSync(path.join(IMG, id), { recursive: true });
    const wb = Buffer.from(r.url.split(',')[1], 'base64'); fs.writeFileSync(path.join(IMG, id, k + '.webp'), wb);
    const ar = r.w / r.h; if (k === 'phone' ? ar > 0.75 : ar < 1.33) console.log(`  ⚠ ${id}/${k}: tỉ lệ ${r.w}×${r.h} chưa đúng khung ${k === 'phone' ? 'dọc 9:16' : 'ngang 16:9'}`);
    console.log(`  ${id}/${k}.webp ← ${path.basename(f)} (${r.w}×${r.h}, ${(b.length / 1048576).toFixed(1)} MB → ${(wb.length / 1024) | 0} KB)`);
    if (k === 'phone') { const th = await conv(b, mime, 270, 0.8); fs.writeFileSync(path.join(IMG, id, 'thumb.webp'), Buffer.from(th.url.split(',')[1], 'base64')); }
  }
  ws.close(); chrome.kill(); await sleep(300); try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
}

// wallpaper-img.js dựng lại theo ảnh đang có trong img/wallpapers (ảnh điện thoại cần có thumb)
if (fs.existsSync(IMG)) for (const id of fs.readdirSync(IMG).sort()) {
  if (!IDS.has(id)) continue;
  const has = ['phone', 'desktop'].filter((k) => fs.existsSync(path.join(IMG, id, k + '.webp')));
  if (has.length) cur[id] = has;
}
fs.writeFileSync(DATA, `/* Hình nền đã có ảnh (tạo bởi tools/hinh-nen.mjs, đừng sửa tay): id → loại ảnh có trong img/wallpapers/<id>/ */\nwindow.A1_WALLPAPER_IMG = ${JSON.stringify(cur)};\n`);
console.log(JOBS.length ? `Xong: ${JOBS.length} ảnh. Web có ${Object.keys(cur).length} hình nền.` : `Không có ảnh mới. Web có ${Object.keys(cur).length} hình nền.`);
process.exit(0);
