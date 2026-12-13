// Xuất đề bài vẽ hình từ vựng A1 (người lớn): npm run de-bai-tu-a1
// Kết quả: de-bai-tu-a1/a1-N.md + tam.json (thứ tự ô + danh sách dùng lại hình đã có, cho tools/tu-a1.py).
// Đừng sửa tay các file đó, sửa ở đây. Mỗi tấm 3 × 4 = 12 ô, ảnh gốc Codex vẽ ở ../image-tu-a1/a1-N.png (ngoài repo).
// Bỏ qua: từ trừu tượng khó vẽ (SKIP_TOPIC, SKIP), từ đã có hình cùng nghĩa (hình trẻ em WORD_IMG, Bé Mầm PRE_IMG: dùng lại),
// và từ trùng trong A1 cùng nghĩa (vẽ một lần, dùng chung).
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'de-bai-tu-a1');
const w = {}; w.window = w; vm.createContext(w);
for (const f of ['a1/vocab-1.js', 'a1/vocab-2.js', 'a1/vocab-3.js', 'a1/vocab-a1-ox.js', 'starters/vocab-st.js', 'movers/vocab-mv.js', 'flyers/vocab-fl.js', 'pre/vocab-pre.js', 'pre/pre-img.js', 'chung/word-img.js'])
  if (fs.existsSync(path.join(ROOT, 'public/assets/data', f))) vm.runInContext(fs.readFileSync(path.join(ROOT, 'public/assets/data', f), 'utf8'), w);
if (!w.A1_RAW) throw new Error('Không đọc được A1_RAW');

// Chủ đề toàn từ chức năng/trừu tượng: giữ emoji, không vẽ
const SKIP_TOPIC = new Set(['dai-tu', 'trang-tu']);
// Từ lẻ không vẽ: số, thứ, tháng, quốc gia/ngôn ngữ (hiện cờ/chữ rõ hơn), từ chức năng, động từ trừu tượng
const SKIP = new Set(`zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen
twenty thirty forty fifty sixty seventy eighty ninety hundred thousand million first second third fourth fifth number Mr Mrs OK
Monday Tuesday Wednesday Thursday Friday Saturday Sunday January February March April May June July August September October November December
Vietnam England the_UK the_USA America Australia China Japan Korea France Thailand English Vietnamese American Chinese Japanese Korean French
what who where when why how which how_many how_old at from to with and but or because
be have do can have_to let mean meaning know think understand need get use try same different important right wrong possible main final extra
dong dollar euro cent pound size number degree half quarter last next no_one off`.split(/\s+/).map((s) => s.replace(/_/g, ' ')));
// Cùng chữ nhưng khác nghĩa với hình đã có: không dùng lại (khóa A1 "chủ đề/từ")
const NO_REUSE = new Set(['giao-tiep-y-kien/letter']);
// Khác chữ nghĩa nhưng thật ra cùng nghĩa (từ đồng nghĩa): vẫn dùng lại
const FORCE_REUSE = new Set(['nghe-nghiep/waiter', 'dong-tu-2/wait', 'do-an-2/salad']);
// Trùng trong A1 nhưng khác nghĩa: vẽ riêng
const NO_SAME = new Set(['do-an-2/pay']);
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const norm = (s) => s.toLowerCase().replace(/[(),;.]/g, ' ').split(/\s+/).filter(Boolean);
// mức giống nghĩa: số chữ chung, trùng hẳn thì cao nhất, thừa chữ thì trừ nhẹ
const score = (a, b) => { const A = norm(a), B = norm(b); return (a.toLowerCase() === b.toLowerCase() ? 10 : 0) + B.filter((x) => A.includes(x)).length - 0.1 * Math.abs(A.length - B.length); };
const close = (a, b) => { const A = new Set(norm(a)); return norm(b).some((x) => x.length > 1 && A.has(x)); };

// Hình đã có: "từ" → [{path, vi}]
const have = {};
const add = (en, p, vi) => (have[en.toLowerCase()] = have[en.toLowerCase()] || []).push({ p, vi });
const viOf = {};
for (const raw of ['ST_RAW', 'MV_RAW', 'FL_RAW', 'PRE_RAW']) for (const t of w[raw] || []) for (const l of t[3].trim().split(/\r?\n/)) { const [en, , vi] = l.split('|'); viOf[t[0] + '/' + en] = vi; }
for (const [k, p] of Object.entries(w.WORD_IMG || {})) add(k.split('/').slice(1).join('/'), p, viOf[k] || '');
for (const [en, p] of Object.entries(w.PRE_IMG || {})) if (en[0] !== '_') { const k = Object.keys(viOf).find((x) => x.startsWith('pre-') && x.endsWith('/' + en)); add(en, `pre/${en}.webp`, k ? viOf[k] : ''); }

const cells = [], reuse = {}, same = {}, seen = {}, check = [];
for (const t of w.A1_RAW) {
  if (SKIP_TOPIC.has(t[0])) continue;
  for (const l of t[3].trim().split(/\r?\n/)) {
    const [en, , vi, ex, exvi] = l.split('|').map((s) => s.trim());
    const key = t[0] + '/' + en;
    if (SKIP.has(en)) continue;
    const old = (have[en.toLowerCase()] || []).filter((h) => !NO_REUSE.has(key) && (FORCE_REUSE.has(key) || !h.vi || close(h.vi, vi)))
      .sort((x, y) => score(y.vi, vi) - score(x.vi, vi))[0];
    if (old) { reuse[key] = old.p; continue; }
    if ((have[en.toLowerCase()] || []).length) check.push(`${key} (${vi}) ≠ ${have[en.toLowerCase()].map((h) => h.vi).join(' / ')}`);
    const dup = NO_SAME.has(key) ? null : (seen[en.toLowerCase()] || []).find((c) => close(c.vi, vi));
    if (dup) { same[key] = dup.key; continue; }
    const c = { key, file: `a1/${slug(en)}${seen[en.toLowerCase()] ? '-' + (seen[en.toLowerCase()].length + 1) : ''}`, en, vi, ex, exvi, topic: t[1] };
    (seen[en.toLowerCase()] = seen[en.toLowerCase()] || []).push(c); cells.push(c);
  }
}
const sheets = [];
for (let i = 0, n = 1; i < cells.length; i += 12, n++) sheets.push({ f: `a1-${n}`, cols: 3, rows: 4, cells: cells.slice(i, i + 12) });

fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(OUT)) if (/^a1-\d+\.md$/.test(f)) fs.unlinkSync(path.join(OUT, f));
for (const s of sheets) {
  const tot = s.cols * s.rows;
  fs.writeFileSync(path.join(OUT, s.f + '.md'), `# Hình từ vựng A1: tấm ${s.f} / ${sheets.length}

Cách gọi Codex: **"Đọc LENH-TU-A1.md và de-bai-tu-a1/${s.f}.md, vẽ tấm ${s.f}"**.
Lưu **một** ảnh dọc **1024×1536** vào \`D:\\VideWeb02\\TiengAnhA1\\image-tu-a1\\${s.f}.png\`.

## Yêu cầu
- Lưới đều **${s.cols} cột × ${s.rows} hàng = ${tot} ô**, đọc trái → phải, trên → dưới, **đúng thứ tự bảng dưới**${s.cells.length < tot ? ` (${s.cells.length} ô có hình, ${tot - s.cells.length} ô cuối để trắng trơn)` : ''}.
- Phong cách, nhân vật, cách vẽ từ khó: theo \`LENH-TU-A1.md\`.
- Mỗi ô **một từ**: vẽ đúng **nghĩa của từ** (cột "Nghĩa"); câu ví dụ chỉ để hiểu ngữ cảnh.
- Nền trắng tinh, khe trắng rộng (≥ 40px) giữa các ô, không khung viền; **không chữ, không chữ số, không logo**.

## Thứ tự ${s.cells.length} ô

| Ô | Từ | Nghĩa | Chủ đề | Câu ví dụ |
|---|---|---|---|---|
${s.cells.map((c, k) => `| ${k + 1} | **${c.en}** | ${c.vi} | ${c.topic} | ${c.ex} (${c.exvi}) |`).join('\n')}
`);
}
fs.writeFileSync(path.join(OUT, 'tam.json'), JSON.stringify({
  reuse, same,
  sheets: sheets.map((s) => ({ f: s.f, cols: s.cols, rows: s.rows, keys: s.cells.map((c) => c.key), files: s.cells.map((c) => c.file) })),
}, null, 1));
console.log(`Đã xuất ${sheets.length} tấm (${cells.length} từ cần vẽ) vào de-bai-tu-a1/; dùng lại ${Object.keys(reuse).length} hình đã có, ${Object.keys(same).length} từ trùng trong A1 dùng chung hình.`);
if (check.length) console.log('Cùng chữ khác nghĩa (vẽ mới, xem lại nếu cần):\n  ' + check.join('\n  '));
