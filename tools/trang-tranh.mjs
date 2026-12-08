// Đưa truyện tranh đã CẮT SẴN từng trang (mỗi trang một ảnh) lên web.
// Cách dùng: node tools/trang-tranh.mjs <thư mục ảnh> <id truyện>
//   vd: node tools/trang-tranh.mjs truyen-ngan-a1/Nam-bi-om bi-om
// Ảnh xếp theo tên file (01-…, 02-…). Kết quả: public/assets/img/stories/<id>/1.webp … n.webp (rộng tối đa 960px)
// và cập nhật public/assets/data/story-img.js. Cần Chrome (dùng canvas của Chrome để chuyển sang WebP).
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import path from 'node:path'; import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [SRC, ID] = process.argv.slice(2);
if (!SRC || !ID || !/^[a-z0-9-]+$/.test(ID)) { console.log('Cách dùng: node tools/trang-tranh.mjs <thư mục ảnh> <id truyện>'); process.exit(1); }
const files = fs.readdirSync(SRC).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
if (!files.length) { console.log('Không có ảnh trong', SRC); process.exit(1); }
const DATA = path.join(ROOT, 'public/assets/data/story-img.js');
const OUT = path.join(ROOT, 'public/assets/img/stories', ID);
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => fs.existsSync(p));
if (!CHROME) { console.log('Không tìm thấy Chrome'); process.exit(1); }

const profile = fs.mkdtempSync(path.join(tmpdir(), 'ta1-tt-')); const PORT = 9700 + Math.floor(Math.random() * 200);
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, 'about:blank']);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let t; for (let i = 0; i < 50; i++) { try { t = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); break; } catch { await sleep(200); } }
const ws = new WebSocket(t.find((x) => x.type === 'page').webSocketDebuggerUrl); await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pend = new Map(); ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
const ev = (expression) => new Promise((r) => { const i = ++id; pend.set(i, (m) => r(m.result?.result?.value)); ws.send(JSON.stringify({ id: i, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true } })); });

fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const ratios = []; let before = 0, after = 0;
for (const [i, f] of files.entries()) {
  const b = fs.readFileSync(path.join(SRC, f)); before += b.length;
  const mime = /\.png$/i.test(f) ? 'image/png' : /\.webp$/i.test(f) ? 'image/webp' : 'image/jpeg';
  const r = await ev(`(async () => { const im = new Image(); im.src = 'data:${mime};base64,${b.toString('base64')}'; await im.decode();
    const s = Math.min(1, 960 / im.naturalWidth), c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * s); c.height = Math.round(im.naturalHeight * s);
    const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height);
    return { url: c.toDataURL('image/webp', 0.84), w: c.width, h: c.height }; })()`);
  if (!r || !r.url.startsWith('data:image/webp')) { console.log('Lỗi đọc ảnh', f); process.exit(1); }
  const w = Buffer.from(r.url.split(',')[1], 'base64'); after += w.length;
  fs.writeFileSync(path.join(OUT, `${i + 1}.webp`), w); ratios.push(+(r.w / r.h).toFixed(3));
  console.log(`${i + 1}.webp ← ${f} (${r.w}×${r.h}, ${(w.length / 1024) | 0} KB)`);
}
ws.close(); chrome.kill(); await sleep(300); try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}

// cập nhật story-img.js (giữ các truyện khác)
const cur = {}; if (fs.existsSync(DATA)) { const m = fs.readFileSync(DATA, 'utf8').match(/=\s*(\{[\s\S]*\})\s*;/); if (m) Object.assign(cur, JSON.parse(m[1])); }
cur[ID] = ratios;
const sorted = Object.fromEntries(Object.entries(cur).sort((a, b) => a[0].localeCompare(b[0])));
fs.writeFileSync(DATA, `/* Truyện có tranh vẽ thật (tạo bởi tools/cat-tranh.mjs, tools/trang-tranh.mjs, đừng sửa tay).\n   id truyện → tỉ lệ rộng/cao của từng trang; ảnh ở img/stories/<id>/<trang>.webp */\nwindow.A1_STORY_IMG = ${JSON.stringify(sorted)};\n`);
console.log(`Xong "${ID}": ${files.length} trang, ${(before / 1048576).toFixed(1)} MB → ${(after / 1048576).toFixed(2)} MB`);
process.exit(0);
