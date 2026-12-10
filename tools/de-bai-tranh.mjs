// Xuất đề bài vẽ tranh cho từng truyện (mọi trình độ) để Codex / ChatGPT tự đọc, không phải copy dán.
// Chạy: npm run de-bai   → de-bai-tranh/<trình độ>/<id>.md + de-bai-tranh/DANH-SACH.md (truyện nào đã có tranh)
// Ảnh vẽ xong lưu vào truyen-ngan-<trình độ>/<id>/01.png … rồi chạy: npm run trang
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA = path.join(ROOT, 'public/assets/data');
const OUT = path.join(ROOT, 'de-bai-tranh');
const w = {}; w.window = w; vm.createContext(w);
for (const f of ['a1/content.js', 'chung/story-pics.js', 'a2/content-a2.js', 'b1/content-b1.js', 'b2/content-b2.js', 'starters/content-st.js', 'movers/content-mv.js', 'flyers/content-fl.js', 'toeic/content-toeic.js', 'c1/content-c1.js', 'c2/content-c2.js', 'pre/content-pre.js', 'ke-toan/content-kt.js', 'ke-toan/content-kt-2.js', 'chung/story-img.js'])
  if (fs.existsSync(path.join(DATA, f))) vm.runInContext(fs.readFileSync(path.join(DATA, f), 'utf8'), w, { filename: f });

const LV = [['pre', 'Bé Mầm Tí Hon', 'PRE_STORIES', 'tot'], ['a1', 'A1', 'A1_STORIES', 'adult'], ['a2', 'A2', 'A2_STORIES', 'adult'], ['b1', 'B1', 'B1_STORIES', 'adult'], ['b2', 'B2', 'B2_STORIES', 'adult'],
  ['st', 'Starters', 'ST_STORIES', 'kid'], ['mv', 'Movers', 'MV_STORIES', 'kid'], ['fl', 'Flyers', 'FL_STORIES', 'kid'], ['toeic', 'TOEIC 600', 'TOEIC_STORIES', 'adult'],
  ['c1', 'C1', 'C1_STORIES', 'adult'], ['c2', 'C2', 'C2_STORIES', 'adult'], ['kt', 'Kế toán', 'KT_STORIES', 'adult']];
const PLACE = { sky: 'outdoors under the sky', night: 'at night', home: 'at home', kitchen: 'in a kitchen', office: 'in an office', city: 'in a city',
  street: 'on a street', school: 'at school', park: 'in a park', rain: 'in the rain', market: 'at a market', cafe: 'in a cafe', party: 'at a party',
  water: 'at the beach / by the water', hospital: 'at a clinic or hospital', travel: 'travelling', stage: 'on a stage', zoo: 'at a zoo', village: 'in a Vietnamese village' };
const STYLE = {
  adult: 'warm, cute anime/picture-book illustration with soft pastel colours and clean lines, for Vietnamese adults learning English',
  tot: 'soft, warm picture-book illustration with gentle watercolour texture and rounded shapes, simple uncluttered scenes, for Vietnamese toddlers aged 3–5 learning their first English words',
  kid: 'bright, cheerful children\'s picture-book illustration with soft rounded shapes and friendly faces, for Vietnamese children aged 6–12 learning English' };
const done = w.A1_STORY_IMG || {};
// Nhân vật chung của 8 truyện Bé Mầm (ảnh mẫu ở mau-nhan-vat/, không lên Git)
const NV_PRE = '- **Nhân vật chung cho mọi truyện Bé Mầm**, xem ảnh mẫu `mau-nhan-vat/kim-ong.png`: **Kim**, bé gái Việt Nam 4 tuổi, tóc đen mái bằng buộc túm, kẹp tóc hồng, áo bà ba hồng, khăn rằn đen trắng, quần đen; **Ông ngoại**: tóc bạc, kính gọng kim loại, ria và chòm râu bạc, áo nâu. Bà ngoại (nếu có): tóc bạc búi, áo bà ba tím nhạt. Bối cảnh làng quê Việt Nam: nhà ngói, sân gạch, chõng tre, hàng rào tre, cây cau, chuối.\n' +
  '- Người xem là bé 3–5 tuổi: mỗi trang ít chi tiết, nhân vật và con vật/đồ vật chính thật to, rõ, đúng màu như câu chuyện nói.\n';

fs.rmSync(OUT, { recursive: true, force: true });
const list = ['# Danh sách truyện cần vẽ tranh', '', 'Tạo lại bằng `npm run de-bai`. ✅ = web đã có tranh vẽ thật.', ''];
let n = 0, nd = 0;
for (const [lv, name, key, fam] of LV) {
  const stories = w[key] || []; if (!stories.length) continue;
  fs.mkdirSync(path.join(OUT, lv), { recursive: true });
  list.push(`## ${name} (${stories.length} truyện)`, '', '| | Truyện | Đề bài | Lưu ảnh vào |', '|---|---|---|---|');
  for (const s of stories) {
    const pics = (w.A1_STORY_PICS || {})[s.id] || []; const N = s.s.length; const dir = `truyen-ngan-${lv}/${s.id}`;
    const pages = s.s.map(([en, vi], i) => {
      const bg = (pics[i] || '').split('|')[0];
      return `### Trang ${i + 1}/${N} → \`${dir}/${String(i + 1).padStart(2, '0')}.png\`\n- Chữ trên tranh (chép đúng từng ký tự): **${en}**\n- Nghĩa (để hiểu cảnh, KHÔNG viết lên tranh): ${vi}${PLACE[bg] ? `\n- Bối cảnh gợi ý: ${PLACE[bg]}` : ''}`;
    }).join('\n\n');
    const md = `# ${s.ic || ''} ${s.title} (${name}) — id: \`${s.id}\`

${s.vi || ''}

Vẽ **${N} trang**, mỗi trang là MỘT ảnh riêng, lưu vào thư mục \`${dir}/\` với tên \`01.png\` … \`${String(N).padStart(2, '0')}.png\`.

## Yêu cầu chung cho mọi trang

- Ảnh dọc, tỉ lệ 9:16 (ví dụ 1024×1820 hoặc 941×1672).
- Phong cách: ${STYLE[fam]}. Bối cảnh Việt Nam trừ khi câu chuyện nói khác.
${fam === 'tot' ? NV_PRE : ''}- Nhân vật giữ **y hệt** nhau ở mọi trang (khuôn mặt, tóc, quần áo, màu sắc). Vẽ trang 1 trước rồi dùng nó làm mẫu cho các trang sau.
- Góc trên bên trái: nhãn bo tròn ghi số trang \`n/${N}\`.
- Dưới cùng: một khung chữ màu kem bo tròn chứa **đúng một câu tiếng Anh** của trang, chữ to, đậm, dễ đọc, đúng chính tả. Không có chữ nào khác trên tranh.
- Không có logo, chữ ký, hình mờ.

## Câu lệnh mẫu (tiếng Anh) cho mỗi trang

\`\`\`
Portrait 9:16 illustration, ${STYLE[fam]}. Page {n} of ${N} of the story "${s.title}".
Top-left: a small rounded badge with the text "{n}/${N}". Bottom: a cream rounded caption box with exactly this English sentence, spelled exactly: "{câu}".
No other text. Keep the characters identical to the previous pages.
Scene: {mô tả cảnh theo câu}.
\`\`\`

## Từng trang

${pages}
`;
    fs.writeFileSync(path.join(OUT, lv, s.id + '.md'), md);
    const ok = !!done[s.id]; n++; if (ok) nd++;
    list.push(`| ${ok ? '✅' : '⬜'} | ${s.ic || ''} ${s.title} (\`${s.id}\`, ${N} trang) | [${lv}/${s.id}.md](${lv}/${s.id}.md) | \`${dir}/\` |`);
  }
  list.push('');
}
list.splice(3, 0, `Đã có tranh: **${nd}/${n}** truyện.`, '');
fs.writeFileSync(path.join(OUT, 'DANH-SACH.md'), list.join('\n'));
console.log(`Đã xuất ${n} đề bài vào de-bai-tranh/ (${nd} truyện đã có tranh).`);
