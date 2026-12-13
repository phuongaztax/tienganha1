// Xuất đề bài vẽ hình từ vựng Starters, Movers, Flyers: npm run de-bai-tu-tre-em
// Kết quả: de-bai-tu-tre-em/<st|mv|fl>-N.md + tam.json (thứ tự ô + danh sách dùng lại hình Bé Mầm, cho tools/tu-tre-em.py).
// Đừng sửa tay các file đó, sửa ở đây. Mỗi tấm 3 × 4 = 12 ô, ảnh gốc Codex vẽ ở ../image-tu-tre-em/<st|mv|fl>-N.png (ngoài repo).
// Bỏ qua: từ hiện bằng chữ (hình bắt đầu bằng #, vd số 11–20) và từ Starters đã có hình Bé Mầm cùng nghĩa (dùng lại img/pre/<từ>.webp).
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'de-bai-tu-tre-em');
const w = {}; w.window = w; vm.createContext(w);
for (const f of ['starters/vocab-st.js', 'movers/vocab-mv.js', 'flyers/vocab-fl.js', 'pre/pre-img.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, 'public/assets/data', f), 'utf8'), w);

const LV = { st: ['ST_RAW', 'Starters', 'Nam (anh của Kim, 7 tuổi, áo thun cam)'], mv: ['MV_RAW', 'Movers', 'Mai (chị của Kim, 9 tuổi, tóc tết hai bím, váy tím nhạt)'], fl: ['FL_RAW', 'Flyers', 'Mai (chị của Kim, 9 tuổi, tóc tết hai bím, váy tím nhạt)'] };
// Cùng chữ nhưng khác nghĩa với hình Bé Mầm: không dùng lại
const NO_REUSE = new Set(['st-do-an/orange']);
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const sheets = [], reuse = {};
for (const [lv, [raw, name, who]] of Object.entries(LV)) {
  const cells = [];
  for (const t of w[raw]) for (const l of t[3].trim().split(/\r?\n/)) {
    const [en, , vi, ex, exvi, img = ''] = l.split('|').map((s) => s.trim());
    const key = t[0] + '/' + en;
    if (img.startsWith('#')) continue;
    if (lv === 'st' && w.PRE_IMG[en] && !NO_REUSE.has(key)) { reuse[key] = `pre/${en}.webp`; continue; }
    cells.push({ key, file: `${t[0]}/${slug(en)}`, en, vi, ex, exvi, topic: t[1] });
  }
  for (let i = 0, n = 1; i < cells.length; i += 12, n++) sheets.push({ f: `${lv}-${n}`, lv, name, who, cols: 3, rows: 4, cells: cells.slice(i, i + 12) });
}

fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(OUT)) if (/^(st|mv|fl)-\d+\.md$/.test(f)) fs.unlinkSync(path.join(OUT, f));
for (const s of sheets) {
  const tot = s.cols * s.rows;
  fs.writeFileSync(path.join(OUT, s.f + '.md'), `# Hình từ vựng ${s.name}: tấm ${s.f}

Cách gọi Codex: **"Đọc LENH-TU-TRE-EM.md và de-bai-tu-tre-em/${s.f}.md, vẽ tấm ${s.f}"**.
Lưu **một** ảnh dọc **1024×1536** vào \`D:\\VideWeb02\\TiengAnhA1\\image-tu-tre-em\\${s.f}.png\`.

## Yêu cầu
- Lưới đều **${s.cols} cột × ${s.rows} hàng = ${tot} ô**, đọc trái → phải, trên → dưới, **đúng thứ tự bảng dưới**${s.cells.length < tot ? ` (${s.cells.length} ô có hình, ${tot - s.cells.length} ô cuối để trắng trơn)` : ''}.
- Phong cách, nhân vật, cách vẽ từ khó: theo \`LENH-TU-TRE-EM.md\`. Nhân vật chính khóa này: **${s.who}**.
- Mỗi ô **một từ**: vẽ đúng **nghĩa của từ** (cột "Nghĩa"); câu ví dụ chỉ để hiểu ngữ cảnh, không vẽ thêm vật khác trong câu nếu không cần.
- Nền trắng tinh, khe trắng rộng (≥ 40px) giữa các ô, không khung viền; **không chữ, không chữ số, không logo**.

## Thứ tự ${s.cells.length} ô

| Ô | Từ | Nghĩa | Chủ đề | Câu ví dụ |
|---|---|---|---|---|
${s.cells.map((c, k) => `| ${k + 1} | **${c.en}** | ${c.vi} | ${c.topic} | ${c.ex} (${c.exvi}) |`).join('\n')}
`);
}
fs.writeFileSync(path.join(OUT, 'tam.json'), JSON.stringify({
  reuse,
  sheets: sheets.map((s) => ({ f: s.f, cols: s.cols, rows: s.rows, keys: s.cells.map((c) => c.key), files: s.cells.map((c) => c.file) })),
}, null, 1));
const by = (lv) => sheets.filter((s) => s.lv === lv);
console.log(`Đã xuất ${sheets.length} đề bài vào de-bai-tu-tre-em/: ` + Object.keys(LV).map((lv) => `${LV[lv][1]} ${by(lv).length} tấm (${by(lv).reduce((a, s) => a + s.cells.length, 0)} từ)`).join(', ') + `; dùng lại ${Object.keys(reuse).length} hình Bé Mầm.`);
