// Xuất đề bài vẽ hình nền học từ vựng cho Codex (danh sách khai báo ở public/assets/data/chung/wallpapers.js).
// Chạy: npm run de-bai-nen → de-bai-hinh-nen/<id>.md + de-bai-hinh-nen/DANH-SACH.md (✅ = web đã có ảnh)
// Ảnh vẽ xong lưu vào hinh-nen/<id>/phone.png và desktop.png rồi chạy: npm run hinh-nen
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA = path.join(ROOT, 'public/assets/data');
const OUT = path.join(ROOT, 'de-bai-hinh-nen');
const w = {}; w.window = w; vm.createContext(w);
for (const f of ['chung/wallpapers.js', 'chung/wallpaper-img.js'])
  if (fs.existsSync(path.join(DATA, f))) vm.runInContext(fs.readFileSync(path.join(DATA, f), 'utf8'), w, { filename: f });
const STYLES = w.A1_WALLPAPER_STYLES || {}, LIST = w.A1_WALLPAPERS || [], HAS = w.A1_WALLPAPER_IMG || {};

const SIZE = {
  phone: ['Điện thoại', '1080 × 1920 px (dọc 9:16)',
    'Top 25%: clock and date area, keep it simple (sky, wall, soft background). Middle-lower band from 50% to 82% of the height: QUIET AREA for the vocabulary card (soft, low-detail, no important objects). Bottom 15%: app icons, keep it simple. Put the main objects mainly between 25% and 50% of the height, and at the left/right edges.'],
  desktop: ['Máy tính', '1920 × 1080 px (ngang 16:9)',
    'Left 12%: desktop icons, keep it simple. Right part from 58% to 94% of the width (vertically 15%–85%): QUIET AREA for the vocabulary card (soft, low-detail, no important objects). Put the main objects in the left and centre (12%–56% of the width). Bottom 6%: taskbar.']
};

fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const list = ['# Danh sách hình nền cần vẽ', '', 'Tạo lại bằng `npm run de-bai-nen`. ✅ = web đã có đủ 2 ảnh (điện thoại + máy tính), ½ = mới có 1 ảnh.', '',
  '| | Hình nền | Phong cách | Từ vựng | Đề bài | Lưu ảnh vào |', '|---|---|---|---|---|---|'];
let nd = 0;
for (const p of LIST) {
  const st = STYLES[p.style]; if (!st) { console.log('Thiếu phong cách', p.style, 'của', p.id); continue; }
  const got = HAS[p.id] || [], mark = got.length >= 2 ? '✅' : got.length ? '½' : '⬜'; if (got.length >= 2) nd++;
  const objs = p.words.map((x) => `- **${x}**`).join('\n');
  const prompt = (k) => `${SIZE[k][1].split(' (')[0].replace(' × ', 'x').replace(' px', '')} ${k === 'phone' ? 'vertical phone' : 'horizontal desktop'} wallpaper, ${st[2]}. Scene: ${p.scene}. Each of these things must be clearly visible and easy to recognise: ${p.words.join(', ')}. ${SIZE[k][2]} Absolutely NO text, letters, numbers, logos, watermarks or signatures anywhere in the image.`;
  const md = [`# Hình nền: ${p.title} (\`${p.id}\`)`, '',
    `Phong cách: **${st[1]} ${st[0]}**. Từ vựng web sẽ ghép lên ảnh: ${p.words.join(', ')}.`, '',
    '## Yêu cầu chung', '',
    '- Vẽ **2 ảnh** cùng một cảnh: một ảnh dọc cho điện thoại, một ảnh ngang cho máy tính (bố cục lại cho hợp khung, không cắt ảnh này ra ảnh kia).',
    '- **Không có chữ** nào trong ảnh (không chữ, số, logo, chữ ký, hình mờ). Web tự ghép từ, phiên âm, nghĩa lên ảnh.',
    '- Mỗi đồ vật trong danh sách dưới đây phải **thấy rõ, dễ nhận ra** (người học nhìn hình đoán từ):', '', objs, '',
    '- Chừa **vùng yên tĩnh** (ít chi tiết, màu dịu) để web đặt thẻ từ vựng, và tránh vùng đồng hồ/biểu tượng của máy (xem câu lệnh từng ảnh).',
    '- Phong cách hình nền được ưa chuộng, nhưng là **tranh mới tự vẽ**: không chép ảnh có sẵn, không bắt chước nhân vật, hãng phim hay họa sĩ cụ thể.',
    '- Màu đẹp, sáng sủa vừa phải; ảnh sắc nét, đúng kích thước.', '',
    ...['phone', 'desktop'].flatMap((k) => [`## Ảnh ${SIZE[k][0].toLowerCase()}: ${SIZE[k][1]}`, '',
      `Lưu vào: \`hinh-nen/${p.id}/${k}.png\``, '', 'Câu lệnh mẫu:', '', '```text', prompt(k), '```', '']),
    '## Không được làm', '',
    '- Không viết chữ lên ảnh, không thêm khung, viền hay thẻ từ vựng (web tự làm).',
    '- Không sửa `public/assets/data/chung/wallpapers.js`, `wallpaper-img.js` hay thư mục `de-bai-hinh-nen/` bằng tay.', ''];
  fs.writeFileSync(path.join(OUT, p.id + '.md'), md.join('\n'));
  list.push(`| ${mark} | ${p.title} | ${st[1]} ${st[0]} | ${p.words.join(', ')} | [${p.id}.md](${p.id}.md) | \`hinh-nen/${p.id}/\` |`);
}
list.splice(3, 0, `Đã có ảnh: ${nd}/${LIST.length} hình nền.`, '');
fs.writeFileSync(path.join(OUT, 'DANH-SACH.md'), list.join('\n') + '\n');
console.log(`Đã xuất ${LIST.length} đề bài hình nền vào de-bai-hinh-nen/ (đã có ảnh: ${nd})`);
