// Cắt một tấm truyện tranh nhiều khung (vẽ bằng ChatGPT/Gemini…) thành từng trang cho Sách tranh.
// Cách dùng: npm run tranh            → xử lý mọi ảnh trong tranh-truyen/ (tên file = id truyện, vd mai-ke-toan.png)
//            npm run tranh mai-ke-toan → chỉ xử lý một truyện
// Kết quả: public/assets/img/stories/<id>/1.webp … n.webp và cập nhật public/assets/data/chung/story-img.js.
// Cần Google Chrome (hoặc Edge) trên máy; đổi đường dẫn bằng biến CHROME_PATH nếu cần.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const INBOX = path.join(ROOT, 'tranh-truyen');
const OUT = path.join(ROOT, 'public/assets/img/stories');
const DATA = path.join(ROOT, 'public/assets/data/chung/story-img.js');
const CANDIDATES = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].filter(Boolean);
const CHROME = CANDIDATES.find((p) => fs.existsSync(p));
if (!CHROME) { console.error('Không tìm thấy Chrome/Edge. Đặt biến CHROME_PATH trỏ tới trình duyệt.'); process.exit(1); }

// Số câu của từng truyện, để kiểm tra số khung cắt được
globalThis.window = {};
new Function(fs.readFileSync(path.join(ROOT, 'public/assets/data/a1/content.js'), 'utf8'))();
const STORIES = Object.fromEntries(window.A1_STORIES.map((s) => [s.id, s]));

const only = process.argv[2];
const files = fs.existsSync(INBOX) ? fs.readdirSync(INBOX).filter((f) => /\.(png|jpe?g|webp)$/i.test(f) && (!only || f.replace(/\.\w+$/, '') === only)) : [];
if (!files.length) { console.error(`Không có ảnh nào trong ${INBOX}${only ? ' cho ' + only : ''}.`); process.exit(1); }

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = fs.mkdtempSync(path.join(tmpdir(), 'ta1-tranh-'));
const PORT = 9600 + Math.floor(Math.random() * 300);
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, '--no-first-run', 'about:blank']);
let targets; for (let i = 0; i < 60 && !targets; i++) { try { targets = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); } catch { await sleep(200); } }
const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pend = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
const ev = (expression) => new Promise((r) => { const i = ++id; pend.set(i, (m) => r(m.result)); ws.send(JSON.stringify({ id: i, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true } })); });

// Chạy trong Chrome: tìm các khung bằng cách dò các dải nền trắng (khe giữa các khung), rồi cắt từng khung ra WebP
const DETECT = (dataUrl) => `(async () => {
  const im = new Image(); im.src = ${JSON.stringify(dataUrl)}; await im.decode();
  const W = im.naturalWidth, H = im.naturalHeight, c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, W, H).data;
  const white = (i) => d[i] > 228 && d[i + 1] > 228 && d[i + 2] > 228;
  const rowWhite = (y, x0, x1) => { let n = 0; for (let xx = x0; xx < x1; xx++) if (white((y * W + xx) * 4)) n++; return n / (x1 - x0) > 0.93; };
  const colWhite = (xx, y0, y1) => { let n = 0; for (let y = y0; y < y1; y++) if (white((y * W + xx) * 4)) n++; return n / (y1 - y0) > 0.93; };
  const bands = (len, isWhite, minSize) => { const out = []; let s = -1;
    for (let i = 0; i <= len; i++) { const w = i === len || isWhite(i); if (!w && s < 0) s = i; if (w && s >= 0) { if (i - s >= minSize) out.push([s, i]); s = -1; } } return out; };
  const boxes = [];
  for (const [y0, y1] of bands(H, (y) => rowWhite(y, 0, W), H * 0.12))
    for (const [x0, x1] of bands(W, (xx) => colWhite(xx, y0, y1), W * 0.12)) boxes.push({ x: x0, y: y0, w: x1 - x0, h: y1 - y0 });
  const MAXW = 960, out = [];
  for (const b of boxes) { const s = Math.min(1, MAXW / b.w), o = document.createElement('canvas'); o.width = Math.round(b.w * s); o.height = Math.round(b.h * s);
    const ox = o.getContext('2d'); ox.imageSmoothingQuality = 'high'; ox.drawImage(c, b.x, b.y, b.w, b.h, 0, 0, o.width, o.height);
    out.push({ ...b, ow: o.width, oh: o.height, url: o.toDataURL('image/webp', 0.84) }); }
  return { W, H, panels: out };
})()`;

const registry = fs.existsSync(DATA) ? JSON.parse((fs.readFileSync(DATA, 'utf8').match(/=\s*(\{[\s\S]*\})\s*;/) || [, '{}'])[1]) : {};
let ok = 0;
try {
  for (const f of files) {
    const sid = f.replace(/\.\w+$/, ''), st = STORIES[sid];
    if (!st) { console.log(`✗ ${f}: không có truyện id "${sid}". Đặt tên file đúng id truyện (vd mai-ke-toan.png).`); continue; }
    const mime = /\.png$/i.test(f) ? 'image/png' : /\.webp$/i.test(f) ? 'image/webp' : 'image/jpeg';
    const r = await ev(DETECT(`data:${mime};base64,${fs.readFileSync(path.join(INBOX, f)).toString('base64')}`));
    if (r.exceptionDetails) { console.log(`✗ ${f}: lỗi đọc ảnh`, r.exceptionDetails.exception?.description || ''); continue; }
    const { W, H, panels } = r.result.value;
    if (panels.length !== st.s.length) { console.log(`✗ ${f} (${W}×${H}): tìm được ${panels.length} khung nhưng truyện có ${st.s.length} câu. Cần ảnh có khung tách rời trên nền trắng, mỗi câu một khung.`); continue; }
    const dir = path.join(OUT, sid); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
    let bytes = 0;
    panels.forEach((p, i) => { const b = Buffer.from(p.url.split(',')[1], 'base64'); bytes += b.length; fs.writeFileSync(path.join(dir, `${i + 1}.webp`), b); });
    registry[sid] = panels.map((p) => +(p.ow / p.oh).toFixed(3));
    console.log(`✓ ${sid}: ${panels.length} khung → img/stories/${sid}/ (${Math.round(bytes / 1024)} KB)`); ok++;
  }
} finally { ws.close(); chrome.kill(); await sleep(300); try { fs.rmSync(profile, { recursive: true, force: true }); } catch {} }
if (ok) {
  const sorted = Object.fromEntries(Object.entries(registry).sort());
  fs.writeFileSync(DATA, `/* Truyện có tranh vẽ thật (tạo bởi tools/cat-tranh.mjs, đừng sửa tay).\n   id truyện → tỉ lệ rộng/cao của từng trang; ảnh ở img/stories/<id>/<trang>.webp */\nwindow.A1_STORY_IMG = ${JSON.stringify(sorted, null, 0)};\n`);
  console.log('Đã cập nhật data/chung/story-img.js. Tải lại trang web để xem.');
}
process.exit(ok ? 0 : 1);
