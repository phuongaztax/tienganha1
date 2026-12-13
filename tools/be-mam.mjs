// Convert Codex-drawn Bé Mầm vocabulary pictures into web images.
// Usage: npm run be-mam
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { tmpdir } from 'node:os';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'be-mam');
const IMG = path.join(ROOT, 'public/assets/img/pre');
const DATA = path.join(ROOT, 'public/assets/data/pre/pre-img.js');
const w = {}; w.window = w; vm.createContext(w);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'public/assets/data/pre/vocab-pre.js'), 'utf8'), w);
const IDS = new Set((w.PRE_RAW || []).flatMap((unit) => unit[3].trim().split(/\r?\n/).map((line) => line.split('|')[0].trim())));

const jobs = [];
if (fs.existsSync(SRC)) for (const file of fs.readdirSync(SRC)) {
  const match = file.match(/^(.+)\.(png|jpe?g|webp)$/i);
  if (!match) continue;
  const word = match[1];
  if (!IDS.has(word)) { console.log(`Bỏ qua be-mam/${file}: không có trong PRE_RAW`); continue; }
  const source = path.join(SRC, file), output = path.join(IMG, `${word}.webp`);
  if (fs.existsSync(output) && fs.statSync(output).mtimeMs >= fs.statSync(source).mtimeMs) continue;
  jobs.push([word, source]);
}

if (jobs.length) {
  const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => fs.existsSync(p));
  if (!CHROME) { console.log('Không tìm thấy Chrome'); process.exit(1); }
  const profile = fs.mkdtempSync(path.join(tmpdir(), 'ta1-bm-'));
  const PORT = 9700 + Math.floor(Math.random() * 200);
  const chrome = spawn(CHROME, ['--headless=new', '--no-sandbox', '--disable-gpu', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, 'about:blank']);
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  let tabs;
  for (let i = 0; i < 60; i++) {
    try { tabs = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); break; }
    catch { await sleep(200); }
  }
  if (!tabs) { chrome.kill(); throw new Error('Chrome DevTools did not start'); }
  const ws = new WebSocket(tabs.find((tab) => tab.type === 'page').webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.addEventListener('open', resolve, { once: true }); ws.addEventListener('error', reject, { once: true }); });
  let seq = 0; const pending = new Map();
  ws.addEventListener('message', (event) => {
    const message = JSON.parse(event.data);
    if (pending.has(message.id)) { pending.get(message.id)(message); pending.delete(message.id); }
  });
  const evaluate = (expression) => new Promise((resolve) => {
    const id = ++seq; pending.set(id, (message) => resolve(message.result?.result?.value));
    ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true } }));
  });

  try {
    for (const [word, file] of jobs) {
      const bytes = fs.readFileSync(file);
      const mime = /\.png$/i.test(file) ? 'image/png' : /\.webp$/i.test(file) ? 'image/webp' : 'image/jpeg';
      const result = await evaluate(`(async()=>{
        const im=new Image();im.src='data:${mime};base64,${bytes.toString('base64')}';await im.decode();
        const side=Math.min(im.naturalWidth,im.naturalHeight),sx=(im.naturalWidth-side)/2,sy=(im.naturalHeight-side)/2;
        const c=document.createElement('canvas');c.width=512;c.height=512;
        const x=c.getContext('2d');x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
        x.fillStyle='#fff';x.fillRect(0,0,512,512);x.drawImage(im,sx,sy,side,side,0,0,512,512);
        return c.toDataURL('image/webp',0.85);
      })()`);
      if (!result?.startsWith('data:image/webp')) { console.log(`Lỗi đọc ảnh ${file}`); continue; }
      fs.mkdirSync(IMG, { recursive: true });
      const output = Buffer.from(result.split(',')[1], 'base64');
      fs.writeFileSync(path.join(IMG, `${word}.webp`), output);
      console.log(`  ${word}.webp ← ${path.basename(file)} (512×512, ${(output.length / 1024) | 0} KB)`);
    }
  } finally {
    ws.close(); chrome.kill(); await sleep(300);
    try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
  }
}

const old = fs.existsSync(DATA) ? JSON.parse((fs.readFileSync(DATA, 'utf8').match(/=\s*(\{.*\})\s*;/s) || [0, '{}'])[1]) : {};
const present = {};
if (fs.existsSync(IMG)) for (const file of fs.readdirSync(IMG)) {
  const match = file.match(/^(.+)\.webp$/i);
  if (match && IDS.has(match[1])) present[match[1]] = 1;
}
for (const k of Object.keys(old)) if (k[0] === '_') present[k] = old[k]; // giữ danh sách _tpr/_ve/_chu của tools/be-mam-tam.py
fs.mkdirSync(path.dirname(DATA), { recursive: true });
fs.writeFileSync(DATA, `/* Từ Bé Mầm đã có hình vẽ chân thật (tạo bởi tools/be-mam.mjs, đừng sửa tay) */\nwindow.PRE_IMG = ${JSON.stringify(present)};\n`);
const missing = [...IDS].filter((word) => !present[word]);
console.log(`Xong: ${jobs.length} ảnh. Web có ${Object.keys(present).filter((k) => k[0] !== '_').length}/${IDS.size} hình${missing.length ? `; còn thiếu: ${missing.join(', ')}` : ''}.`);
