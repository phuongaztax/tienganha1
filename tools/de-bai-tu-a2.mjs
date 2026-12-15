// Xuất đề bài vẽ hình từ vựng A2 (người lớn): npm run de-bai-tu-a2
// Kết quả: de-bai-tu-a2/a2-N.md + tam.json (thứ tự ô + danh sách dùng lại hình đã có, cho công cụ cắt hình A2 sau này).
// Đừng sửa tay các file đó, sửa ở đây. Mỗi tấm 3 × 4 = 12 ô, ảnh gốc Codex vẽ ở ../image-tu-a2/a2-N.png (ngoài repo).
// Bỏ qua: từ trừu tượng khó vẽ (SKIP_TOPIC, SKIP); dùng lại hình đã có cùng chữ, gần nghĩa (A1 word-img-a1.js, trẻ em WORD_IMG, Bé Mầm PRE_IMG);
// động từ quá khứ (went, ate…) dùng lại hình của động từ gốc nếu đã có; từ trùng trong A2 cùng nghĩa vẽ một lần.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'de-bai-tu-a2');
const w = {}; w.window = w; vm.createContext(w);
for (const f of ['a1/vocab-1.js', 'a1/vocab-2.js', 'a1/vocab-3.js', 'a1/vocab-a1-ox.js', 'a2/vocab-a2-1.js', 'a2/vocab-a2-2.js', 'a2/vocab-a2-ox.js',
  'starters/vocab-st.js', 'movers/vocab-mv.js', 'flyers/vocab-fl.js', 'pre/vocab-pre.js', 'pre/pre-img.js', 'chung/word-img.js', 'chung/word-img-a1.js'])
  if (fs.existsSync(path.join(ROOT, 'public/assets/data', f))) vm.runInContext(fs.readFileSync(path.join(ROOT, 'public/assets/data', f), 'utf8'), w);
if (!w.A2_RAW) throw new Error('Không đọc được A2_RAW');

// Chủ đề toàn từ nối, từ chức năng: giữ emoji, không vẽ
const SKIP_TOPIC = new Set(['a2-tu-noi', 'a2-ox-25']);
// Từ lẻ trừu tượng, không vẽ rõ được nếu không có chữ
const SKIP = new Set(`was_/_were ago last more most less than as_..._as fewer least a_bit
affect amount belong consider contain depend exist expect feature figure identify involve level matter might mind manage
process provide rate refer realize request sense shall sort state structure suppose suggest used_to credit direct
able actually almost alternative any_more anywhere available based certain certainly clearly completely correctly definitely differently
especially exact extreme extremely following fortunately further general included individual likely major mostly nearly necessary neither
normal normally nowhere particular per_cent perhaps physical rather recent regular secondly somewhere specific typical unfortunately usual
united whole social original`.split(/\s+/).map((s) => s.replace(/_/g, ' ')));
// Gợi ý cách vẽ ghi vào đề (theo từ hoặc "chủ đề/từ")
const HINT = {
  better: 'hai chiếc bánh: một chiếc cháy xém, một chiếc đẹp hơn được Hoa giơ ngón cái', best: 'ba chiếc cúp, chiếc ở giữa to nhất, sáng nhất trên bục cao nhất',
  worse: 'hai chiếc ô bị gió thổi: chiếc thứ hai rách nát hơn hẳn', worst: 'ba quả táo từ hơi dập đến thối hỏng hẳn, quả cuối có ruồi bay',
  bigger: 'hai quả dưa hấu, quả bên phải to gấp đôi', biggest: 'ba con voi xếp hàng từ nhỏ đến to, con cuối to nhất', hotter: 'hai cốc trà, cốc thứ hai bốc hơi nhiều hơn hẳn',
  easier: 'Minh bước lên bậc thang thấp dễ dàng, cạnh bức tường cao', easiest: 'ba bức tường từ cao đến thấp, Hoa nhảy qua bức tường thấp nhất', cheaper: 'hai chiếc túi giống nhau, một chiếc có nhãn giảm giá đỏ (không chữ số)',
  farther: 'hai ngôi nhà trên con đường, một nhà gần, một nhà nhỏ xíu ở tận cuối đường', younger: 'hai chị em: Hoa và em gái nhỏ hơn đứng cạnh', oldest: 'ba thế hệ: em bé, mẹ, bà cụ tóc bạc, bà cụ nổi bật',
  yesterday: 'tờ lịch bị lật ngược về phía sau với mũi tên cong quay lại (không chữ số)',
  'a2-ox-01/bar': 'thanh sô-cô-la bóc vỏ một nửa',
  'a2-ox-07/state': 'Minh đứng trên bục phát biểu trước micro', 'a2-ox-07/track': 'đường mòn trong rừng', 'a2-ox-07/tie': 'chiếc cà vạt xanh đậm',
  'a2-ox-07/wave': 'Hoa vẫy tay chào', 'a2-ox-04/pop': 'quả bóng bay nổ bốp, mảnh vụn bay ra', 'a2-ox-04/lift': 'Minh nâng thùng hàng lên cao',
  'a2-ox-05/power': 'ổ cắm điện với tia điện nhỏ, bóng đèn sáng', 'a2-ox-02/clear': 'Hoa dọn sạch bàn ăn, khăn lau trong tay', 'a2-ox-03/drop': 'chiếc cốc rơi khỏi tay Minh',
  'a2-ox-03/figure': 'dáng người thon gọn trong gương', 'a2-ox-18/bright': 'bóng đèn sáng chói', 'a2-ox-23/silver': 'chiếc thìa và vòng tay màu bạc sáng bóng',
  'a2-ox-22/mobile': 'chiếc điện thoại di động', 'a2-ox-21/material': 'cuộn vải và tấm gỗ, tấm kim loại xếp cạnh nhau',
};
// Cùng chữ nhưng khác nghĩa với hình đã có: không dùng lại (khóa A2 "chủ đề/từ")
const NO_REUSE = new Set(['a2-ox-01/bar', 'a2-ox-07/state', 'a2-ox-07/track', 'a2-ox-04/pop']);
// Trùng trong A2 nhưng khác nghĩa: vẽ riêng
const NO_SAME = new Set([]);
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const norm = (s) => s.toLowerCase().replace(/[(),;.]/g, ' ').split(/\s+/).filter(Boolean);
const score = (a, b) => { const A = norm(a), B = norm(b); return (a.toLowerCase() === b.toLowerCase() ? 10 : 0) + B.filter((x) => A.includes(x)).length - 0.1 * Math.abs(A.length - B.length); };
const close = (a, b) => { const A = new Set(norm(a)); return norm(b).some((x) => x.length > 1 && A.has(x)); };

// Hình đã có: "từ" → [{p: đường dẫn, vi}]
const have = {};
const add = (en, p, vi) => (have[en.toLowerCase()] = have[en.toLowerCase()] || []).push({ p, vi });
const viOf = {};
for (const raw of ['A1_RAW', 'ST_RAW', 'MV_RAW', 'FL_RAW', 'PRE_RAW']) for (const t of w[raw] || []) for (const l of t[3].trim().split(/\r?\n/)) { const [en, , vi] = l.split('|').map((s) => s.trim()); viOf[t[0] + '/' + en] = vi; }
for (const [k, p] of Object.entries(w.WORD_IMG || {})) add(k.split('/').slice(1).join('/'), p, viOf[k] || '');
for (const [en, p] of Object.entries(w.PRE_IMG || {})) if (en[0] !== '_') { const k = Object.keys(viOf).find((x) => x.startsWith('pre-') && x.endsWith('/' + en)); add(en, `pre/${en}.webp`, k ? viOf[k] : ''); }

const cells = [], reuse = {}, same = {}, seen = {}, check = [], skipped = [];
for (const t of w.A2_RAW) {
  if (SKIP_TOPIC.has(t[0])) { skipped.push(...t[3].trim().split(/\r?\n/).map((l) => l.split('|')[0].trim())); continue; }
  const past = /qua-khu/.test(t[0]);
  for (const l of t[3].trim().split(/\r?\n/)) {
    const [en, , vi, ex, exvi] = l.split('|').map((s) => s.trim());
    const key = t[0] + '/' + en;
    if (SKIP.has(en)) { skipped.push(en); continue; }
    // động từ quá khứ: "đã đi (go)" → dùng hình của "go"
    const base = past && (/\(([a-z ]+)\)\s*$/i.exec(vi) || [])[1];
    if (base && have[base.toLowerCase()]) { reuse[key] = have[base.toLowerCase()][0].p; continue; }
    const old = (have[en.toLowerCase()] || []).filter((h) => !NO_REUSE.has(key) && (!h.vi || close(h.vi, vi)))
      .sort((x, y) => score(y.vi, vi) - score(x.vi, vi))[0];
    if (old) { reuse[key] = old.p; continue; }
    if ((have[en.toLowerCase()] || []).length) check.push(`${key} (${vi}) ≠ ${have[en.toLowerCase()].map((h) => h.vi).join(' / ')}`);
    const dup = NO_SAME.has(key) ? null : (seen[en.toLowerCase()] || []).find((c) => close(c.vi, vi));
    if (dup) { same[key] = dup.key; continue; }
    const hint = HINT[key] || HINT[en] || (base ? `vẽ người đang ${base === 'be' ? 'ở' : ''}làm hành động "${base}" (hình dùng chung cho động từ gốc)` : '');
    const c = { key, file: `a2/${slug(en)}${seen[en.toLowerCase()] ? '-' + (seen[en.toLowerCase()].length + 1) : ''}`, en, vi, ex, exvi, topic: t[1], hint };
    (seen[en.toLowerCase()] = seen[en.toLowerCase()] || []).push(c); cells.push(c);
  }
}
const sheets = [];
for (let i = 0; i < cells.length; i += 12) sheets.push({ f: `a2-${sheets.length + 1}`, cols: 3, rows: 4, cells: cells.slice(i, i + 12) });

fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(OUT)) if (/^a2-\d+\.md$/.test(f)) fs.unlinkSync(path.join(OUT, f));
for (const s of sheets) {
  const tot = s.cols * s.rows, hasHint = s.cells.some((c) => c.hint);
  fs.writeFileSync(path.join(OUT, s.f + '.md'), `# Hình từ vựng A2: tấm ${s.f} / ${sheets.length}

Cách gọi Codex: **"Đọc LENH-TU-A2.md và de-bai-tu-a2/${s.f}.md, vẽ tấm ${s.f}"**.
Lưu **một** ảnh dọc **1024×1536** vào \`D:\\VideWeb02\\TiengAnhA1\\image-tu-a2\\${s.f}.png\`.

## Yêu cầu
- Lưới đều **${s.cols} cột × ${s.rows} hàng = ${tot} ô**, đọc trái → phải, trên → dưới, **đúng thứ tự bảng dưới**${s.cells.length < tot ? ` (${s.cells.length} ô có hình, ${tot - s.cells.length} ô cuối để trắng trơn)` : ''}.
- Phong cách, nhân vật, cách vẽ từ khó: theo \`LENH-TU-A2.md\`.
- Mỗi ô **một từ**: vẽ đúng **nghĩa của từ** (cột "Nghĩa"; từ nhiều nghĩa thì theo cột "Cách vẽ" nếu có, không thì nghĩa đầu tiên); câu ví dụ chỉ để hiểu ngữ cảnh.
- Nền trắng tinh, khe trắng rộng (≥ 40px) giữa các ô, không khung viền; **không chữ, không chữ số, không logo**.

## Thứ tự ${s.cells.length} ô

| Ô | Từ | Nghĩa | Chủ đề | Câu ví dụ |${hasHint ? ' Cách vẽ |' : ''}
|---|---|---|---|---|${hasHint ? '---|' : ''}
${s.cells.map((c, k) => `| ${k + 1} | **${c.en}** | ${c.vi} | ${c.topic} | ${c.ex} (${c.exvi}) |${hasHint ? ` ${c.hint} |` : ''}`).join('\n')}
`);
}
fs.writeFileSync(path.join(OUT, 'tam.json'), JSON.stringify({
  reuse, same,
  sheets: sheets.map((s) => ({ f: s.f, cols: s.cols, rows: s.rows, keys: s.cells.map((c) => c.key), files: s.cells.map((c) => c.file) })),
}, null, 1));
console.log(`Đã xuất ${sheets.length} tấm (${cells.length} từ cần vẽ) vào de-bai-tu-a2/; dùng lại ${Object.keys(reuse).length} hình đã có, ${Object.keys(same).length} từ trùng trong A2 dùng chung hình, bỏ qua ${skipped.length} từ trừu tượng.`);
if (check.length) console.log('Cùng chữ khác nghĩa (vẽ mới, xem lại nếu cần):\n  ' + check.join('\n  '));
