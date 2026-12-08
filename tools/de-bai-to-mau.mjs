// Xuất đề bài vẽ tranh tô màu cho Codex (danh sách khai báo ở public/assets/data/chung/coloring.js).
// Chạy: npm run de-bai-to-mau → de-bai-to-mau/<id>.md + de-bai-to-mau/DANH-SACH.md (✅ = web đã có tranh)
// Tranh vẽ xong lưu vào to-mau/<id>.png rồi chạy: npm run to-mau
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA = path.join(ROOT, 'public/assets/data');
const OUT = path.join(ROOT, 'de-bai-to-mau');
const w = {}; w.window = w; vm.createContext(w);
for (const f of ['chung/coloring.js', 'chung/coloring-img.js'])
  if (fs.existsSync(path.join(DATA, f))) vm.runInContext(fs.readFileSync(path.join(DATA, f), 'utf8'), w, { filename: f });
const LV = w.A1_COLOR_LEVELS || {}, LIST = w.A1_COLOR_PAGES || [], HAS = w.A1_COLOR_IMG || {};

fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const list = ['# Danh sách tranh tô màu cần vẽ', '', 'Tạo lại bằng `npm run de-bai-to-mau`. ✅ = web đã có tranh.', '',
  '| | Tranh | Mức | Từ vựng | Đề bài | Lưu ảnh vào |', '|---|---|---|---|---|---|'];
let nd = 0;
for (const p of LIST) {
  const lv = LV[p.lv]; if (!lv) { console.log('Thiếu mức', p.lv, 'của', p.id); continue; }
  const got = !!HAS[p.id]; if (got) nd++;
  const prompt = `Black and white colouring page, portrait 3:4 (1536x2048). ${p.scene}. Each of these things must be clearly visible and easy to recognise: ${p.words.join(', ')}. Style: clean black line art on a pure white background, ${lv[2]}. Every shape must be a CLOSED outline so it can be filled with a paint bucket; lines must touch each other with no gaps. No shading, no grey tones, no hatching, no filled black areas (except small eye pupils), no colour. Original cute illustration, not copying any existing character or brand. Absolutely NO text, letters, numbers, logos, watermarks, signatures or borders.`;
  const md = [`# Tranh tô màu: ${p.title} (\`${p.id}\`)`, '',
    `Mức: **${lv[1]} ${lv[0]}**. Từ vựng trong tranh: ${p.words.join(', ')}.`, '',
    '## Yêu cầu chung', '',
    '- **1 ảnh dọc 3:4** (khuyên dùng 1536 × 2048 px), tranh nét đen trên nền **trắng tinh**, để người học tô màu trên web.',
    '- **Mọi hình phải khép kín** (nét nối liền, không hở) vì web tô bằng thùng sơn: hở một chỗ là màu tràn ra ngoài.',
    '- Chỉ có nét đen: **không** tô bóng, không vùng xám, không gạch bóng, không mảng đen lớn (trừ con ngươi nhỏ), không màu.',
    '- Mỗi đồ vật sau phải **thấy rõ, dễ nhận ra** (người học tô và học từ):', '', ...p.words.map((x) => `- **${x}**`), '',
    `- Độ khó: ${lv[0]}. ${p.lv === 'de' ? 'Ít hình, hình to, nét rất dày, không chi tiết nhỏ.' : p.lv === 'vua' ? 'Cả một cảnh, vùng vừa phải, nét dày.' : 'Nhiều chi tiết và hoa văn, vùng nhỏ, nét gọn.'}`,
    '- Chừa lề trắng khoảng 3% quanh tranh, không vẽ khung viền.',
    '- **Không có chữ, số, logo, chữ ký, hình mờ.** Tranh mới tự vẽ, không bắt chước nhân vật, hãng phim hay họa sĩ cụ thể.', '',
    '## Ảnh', '', `Lưu vào: \`to-mau/${p.id}.png\``, '', 'Câu lệnh mẫu:', '', '```text', prompt, '```', '',
    '## Không được làm', '',
    '- Không tô màu, không tô bóng, không viết chữ lên tranh.',
    '- Không sửa `public/assets/data/chung/coloring.js`, `coloring-img.js` hay thư mục `de-bai-to-mau/` bằng tay.', ''];
  fs.writeFileSync(path.join(OUT, p.id + '.md'), md.join('\n'));
  list.push(`| ${got ? '✅' : '⬜'} | ${p.title} | ${lv[1]} ${lv[0]} | ${p.words.join(', ')} | [${p.id}.md](${p.id}.md) | \`to-mau/${p.id}.png\` |`);
}
list.splice(3, 0, `Đã có tranh: ${nd}/${LIST.length}.`, '');
fs.writeFileSync(path.join(OUT, 'DANH-SACH.md'), list.join('\n') + '\n');
console.log(`Đã xuất ${LIST.length} đề bài tô màu vào de-bai-to-mau/ (đã có tranh: ${nd})`);
