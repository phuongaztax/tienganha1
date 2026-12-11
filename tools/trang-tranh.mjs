// Đưa truyện tranh đã CẮT SẴN từng trang (mỗi trang một ảnh) lên web.
// Thêm --check: chỉ in số truyện đủ trang đang chờ chuyển (dùng cho bộ theo dõi tự đưa lên web).
// Cách dùng: npm run trang        → tự quét truyen-ngan-*/<id>/, chỉ chuyển thư mục mới hoặc có ảnh vừa thay đổi
//           node tools/trang-tranh.mjs <thư mục ảnh> <id truyện>   (một truyện, vd truyen-ngan-a1/Nam-bi-om bi-om)
// Tên thư mục = id truyện; cũng nhận tên truyện viết không dấu ("Sinh-nhat-be-Na" → sinh-nhat) hoặc tên kết thúc bằng id ("Nam-bi-om" → bi-om).
// Ảnh xếp theo tên file (01, 02, …). Kết quả: public/assets/img/stories/<id>/1.webp … n.webp (rộng tối đa 960px)
// và cập nhật public/assets/data/chung/story-img.js. Cần Chrome (dùng canvas của Chrome để chuyển sang WebP).
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import path from 'node:path'; import { tmpdir } from 'node:os'; import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA = path.join(ROOT, 'public/assets/data/chung/story-img.js');
const IMGS = (dir) => fs.readdirSync(dir).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));

// ---- danh sách việc cần làm ----
const CHECK = process.argv.includes('--check'); // chỉ liệt kê truyện chờ chuyển, không chuyển
const [ARG_SRC, ARG_ID] = process.argv.slice(2).filter((a) => a !== '--check');
const JOBS = [];
if (ARG_SRC) {
  if (!ARG_ID || !/^[a-z0-9-]+$/.test(ARG_ID)) { console.log('Cách dùng: node tools/trang-tranh.mjs <thư mục ảnh> <id truyện>'); process.exit(1); }
  JOBS.push([ARG_SRC, ARG_ID]);
} else {
  const w = {}; w.window = w; vm.createContext(w); const D = path.join(ROOT, 'public/assets/data');
  for (const f of ['a1/content.js', 'a2/content-a2.js', 'b1/content-b1.js', 'b2/content-b2.js', 'starters/content-st.js', 'movers/content-mv.js', 'flyers/content-fl.js', 'toeic/content-toeic.js', 'c1/content-c1.js', 'c2/content-c2.js', 'ke-toan/content-kt.js', 'ke-toan/content-kt-2.js'])
    if (fs.existsSync(path.join(D, f))) vm.runInContext(fs.readFileSync(path.join(D, f), 'utf8'), w);
  const LEN = {}, BYTITLE = {}; const slug = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  for (const k of ['A1', 'A2', 'B1', 'B2', 'ST', 'MV', 'FL', 'TOEIC', 'C1', 'C2', 'KT']) for (const s of w[k + '_STORIES'] || []) { LEN[s.id] = s.s.length; BYTITLE[slug(s.title)] = s.id; }
  const ALIAS = { 'linh-o-cong-vien': 'so-thich' }; // thư mục đặt tên tự do trước khi có AGENTS.md
  const ids = Object.keys(LEN).sort((a, b) => b.length - a.length);
  for (const top of fs.readdirSync(ROOT).filter((d) => /^truyen-ngan-/.test(d) && fs.statSync(path.join(ROOT, d)).isDirectory()))
    for (const sub of fs.readdirSync(path.join(ROOT, top))) {
      const src = path.join(ROOT, top, sub); if (!fs.statSync(src).isDirectory()) continue;
      const k = slug(sub), id = LEN[k] ? k : BYTITLE[k] || ALIAS[k] || ids.find((x) => k.endsWith('-' + x));
      if (!id) { console.log(`Bỏ qua ${top}/${sub}: không có truyện nào mang id này`); continue; }
      const imgs = IMGS(src); if (!imgs.length) continue;
      if (imgs.length < LEN[id]) { console.log(`Chưa đủ trang ${top}/${sub}: ${imgs.length}/${LEN[id]}, để sau`); continue; }
      const out = path.join(ROOT, 'public/assets/img/stories', id, '1.webp');
      const newest = Math.max(...imgs.map((f) => fs.statSync(path.join(src, f)).mtimeMs));
      if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= newest) continue; // đã chuyển rồi, ảnh không đổi
      JOBS.push([src, id]);
    }
  if (CHECK) { console.log('CHO_CHUYEN ' + JOBS.length + (JOBS.length ? ': ' + JOBS.map((j) => j[1]).join(' ') : '')); process.exit(0); }
  if (!JOBS.length) { console.log('Không có truyện mới cần chuyển.'); process.exit(0); }
}

// ---- Chrome ẩn để chuyển ảnh ----
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => fs.existsSync(p));
if (!CHROME) { console.log('Không tìm thấy Chrome'); process.exit(1); }
const profile = fs.mkdtempSync(path.join(tmpdir(), 'ta1-tt-')); const PORT = 9700 + Math.floor(Math.random() * 200);
const chrome = spawn(CHROME, ['--headless=new', '--no-sandbox', '--disable-gpu', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, 'about:blank']);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let t; for (let i = 0; i < 50; i++) { try { t = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); break; } catch { await sleep(200); } }
const ws = new WebSocket(t.find((x) => x.type === 'page').webSocketDebuggerUrl); await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pend = new Map(); ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
const ev = (expression) => new Promise((r) => { const i = ++id; pend.set(i, (m) => r(m.result?.result?.value)); ws.send(JSON.stringify({ id: i, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true } })); });

const cur = {}; if (fs.existsSync(DATA)) { const m = fs.readFileSync(DATA, 'utf8').match(/=\s*(\{[\s\S]*\})\s*;/); if (m) Object.assign(cur, JSON.parse(m[1])); }
for (const [SRC, ID] of JOBS) {
  const files = IMGS(SRC); const OUT = path.join(ROOT, 'public/assets/img/stories', ID);
  if (!files.length) { console.log('Không có ảnh trong', SRC); continue; }
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
  const ratios = []; let before = 0, after = 0, bad = false;
  for (const [i, f] of files.entries()) {
    const b = fs.readFileSync(path.join(SRC, f)); before += b.length;
    const mime = /\.png$/i.test(f) ? 'image/png' : /\.webp$/i.test(f) ? 'image/webp' : 'image/jpeg';
    const r = await ev(`(async () => { const im = new Image(); im.src = 'data:${mime};base64,${b.toString('base64')}'; await im.decode();
      const s = Math.min(1, 960 / im.naturalWidth), c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * s); c.height = Math.round(im.naturalHeight * s);
      const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height);
      return { url: c.toDataURL('image/webp', 0.84), w: c.width, h: c.height }; })()`);
    if (!r || !r.url.startsWith('data:image/webp')) { console.log('Lỗi đọc ảnh', path.join(SRC, f)); bad = true; break; }
    const wb = Buffer.from(r.url.split(',')[1], 'base64'); after += wb.length;
    fs.writeFileSync(path.join(OUT, `${i + 1}.webp`), wb); ratios.push(+(r.w / r.h).toFixed(3));
    console.log(`  ${ID}/${i + 1}.webp ← ${f} (${r.w}×${r.h}, ${(wb.length / 1024) | 0} KB)`);
  }
  if (bad) { fs.rmSync(OUT, { recursive: true, force: true }); delete cur[ID]; continue; }
  cur[ID] = ratios;
  console.log(`Xong "${ID}": ${files.length} trang, ${(before / 1048576).toFixed(1)} MB → ${(after / 1048576).toFixed(2)} MB`);
}
ws.close(); chrome.kill(); await sleep(300); try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}

// cập nhật story-img.js (giữ các truyện khác)
const sorted = Object.fromEntries(Object.entries(cur).sort((a, b) => a[0].localeCompare(b[0])));
fs.writeFileSync(DATA, `/* Truyện có tranh vẽ thật (tạo bởi tools/cat-tranh.mjs, tools/trang-tranh.mjs, đừng sửa tay).\n   id truyện → tỉ lệ rộng/cao của từng trang; ảnh ở img/stories/<id>/<trang>.webp */\nwindow.A1_STORY_IMG = ${JSON.stringify(sorted)};\n`);
process.exit(0);
