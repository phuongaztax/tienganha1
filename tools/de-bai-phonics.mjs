// Xuất đề bài cho Codex vẽ truyện Phonics Easy · Alphabet World: npm run de-bai-phonics
// Đọc public/assets/data/phonics/phonics-lands.js + phonics.js, ghi de-bai-phonics/<chữ>.md, CHUNG.md, DANH-SACH.md (đừng sửa tay).
// Mỗi chữ: MỘT tấm truyện 10 khung 1024×1536 (2 cột × 5 hàng) giống mẫu ../image-phonics-1/a.png … e.png,
// lưu vào ../image-phonics-1/<chữ>.png; rồi chạy python tools/phonics-anh.py để cắt thành 10 trang lên web.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'de-bai-phonics'), SHEETS = path.join(ROOT, '..', 'image-phonics-1');
const ctx = { window: {} }; vm.createContext(ctx);
for (const f of ['phonics-lands.js', 'phonics.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, 'public/assets/data/phonics', f), 'utf8'), ctx);
const { PH_LESSONS } = ctx.window;
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);

const STYLE = `- **Tranh mẫu bắt buộc xem trước khi vẽ: \`../image-phonics-1/a.png\`, \`b.png\`, \`c.png\`, \`d.png\`, \`e.png\`** (thư mục \`D:\\VideWeb02\\TiengAnhA1\\image-phonics-1\`). Vẽ **y hệt bố cục, phong cách, nhân vật, khung, bong bóng thoại** của các tấm mẫu đó, chỉ đổi vùng đất, chữ cái, 4 món hàng và người nhận.
- Khổ: **một ảnh dọc 1024×1536**, 10 khung bo góc, **2 cột × 5 hàng**, khe trắng giữa các khung (để máy tự cắt), mỗi khung có số thứ tự tròn đỏ 1–10 ở góc trên trái, đọc trái → phải, trên → dưới.
- Nhân vật giữ **y hệt** tranh mẫu:
  - **Ông ngoại** lái tàu: tóc và ria bạc, kính tròn, mũ lái tàu xanh navy có huy hiệu đầu tàu vàng, áo đồng phục xanh navy;
  - **Kim**: bé gái Việt Nam khoảng 5 tuổi, tóc đen tết hai bím có nơ hồng, đội nón lá, áo hồng, khăn caro đen trắng, cầm máy tính bảng hoặc tay điều khiển drone;
  - **Drone giao hàng**: 4 cánh quạt trắng, giữa có vòng tròn xanh ghi chữ cái in hoa của vùng đất, treo hộp các-tông có nhãn tên món hàng.
- **Tàu Easy Express**: đầu máy xanh navy có biển tròn "Easy Express" và số 26, các toa đỏ vàng có dấu "?" như tranh mẫu.
- Chữ trên tranh chỉ gồm: biển cổng vùng đất (khung 1), bong bóng thoại đúng nguyên văn bên dưới, bảng "Delivery List" (khung 3), nhãn tên món hàng trên hộp, chữ cái trên drone và toa tàu. Viết đúng chính tả tiếng Anh, chữ to rõ.
- Người xem là bé 4–7 tuổi: món hàng và người nhận to, rõ, nhìn là đoán được từ. Không đáng sợ: con vật hoang dã luôn hiền hoặc là đồ chơi; không vẽ trẻ em cầm vật sắc nhọn.
- Tự vẽ mới, không bắt chước nhân vật, hãng phim, họa sĩ hay bộ sách nào.`;

fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'CHUNG.md'), `# Phonics Easy · Alphabet World: hướng dẫn chung cho Codex

Mỗi chữ cái là một vùng đất, có một truyện **10 khung trên một tấm ảnh**, theo đúng mô típ các tấm mẫu A–E:
1. tàu tới cổng vùng đất (biển tên vùng đất);
2. ông ngoại: "Let's check the delivery list for <vùng đất>, Kim!";
3. bảng Delivery List 4 món, có hình nhỏ cạnh mỗi từ;
4. Kim: "Here are the four boxes! Let's call the delivery drone!", 4 hộp có nhãn trên toa, drone bay tới;
5–8. drone giao từng hộp cho người nhận;
9. ông và Kim vui mừng, toa chữ cái (ví dụ "Ff") sáng rực;
10. tàu chạy tiếp, ông nói: "Great job! Let's go to the next delivery!".

Gọi Codex theo từng chữ: **"Đọc de-bai-phonics/f.md và làm theo"**. Xem \`DANH-SACH.md\` để biết chữ nào đã có tranh.

${STYLE}

Sau khi vẽ: chạy \`python tools/phonics-anh.py\` (hoặc để Claude chạy) để cắt và đưa lên web.
`);

const list = ['# Danh sách vùng đất cần vẽ (Phonics Easy · Alphabet World)', '', 'Tạo lại bằng `npm run de-bai-phonics`. Đọc `CHUNG.md` trước. ✅ = đã có tấm `../image-phonics-1/<chữ>.png`.', ''];
for (const l of Object.values(PH_LESSONS)) {
  if (l.st !== 'g1') continue;
  const c = l.k, U = c.toUpperCase(), done = fs.existsSync(path.join(SHEETS, c + '.png'));
  list.push(`- ${done ? '✅' : '⬜'} **${U}** · ${l.land} (${l.landVi}) · ${l.del.map((d) => d.w).join(', ')} → [${c}.md](${c}.md)`);
  const panels = [
    ['(không thoại)', `Tàu Easy Express chạy qua cổng có biển **"${l.land}"**, phong cảnh đặc trưng của ${l.landVi} hai bên đường ray. Ông ngoại vẫy tay trong buồng lái.`],
    [`Ông: "Let's check the delivery list for ${l.land}, Kim!"`, 'Trong toa tàu: ông ngoại chỉ tay, Kim nắm tay hào hứng.'],
    ['(không thoại)', `Ông và Kim xem máy tính bảng; bên cạnh là bảng xanh **"Delivery List"**: ${l.del.map((d, i) => `${i + 1} ${cap(d.w)}`).join(', ')}, mỗi dòng có hình nhỏ món hàng.`],
    [`Kim: "Here are the four boxes! Let's call the delivery drone!"`, `Kim chỉ vào 4 hộp các-tông trên toa tàu, mỗi hộp có hình và nhãn: ${l.del.map((d) => cap(d.w)).join(', ')}. Drone chữ ${U} bay tới.`],
    ...l.del.map((d) => ['(không thoại)', `Kim cầm tay điều khiển, drone chữ ${U} hạ hộp **"${cap(d.w)}"** (${d.vi}) xuống cho **${d.who}** (${d.whoVi}) ở ${l.land}; món hàng hiện rõ, người nhận rất vui.`]),
    ['(không thoại)', `Ông ngoại giơ ngón cái, Kim chắp tay vui sướng; toa tàu có chữ **"${U}${c}"** đỏ to phát sáng vàng.`],
    [`Ông: "Great job! Let's go to the next delivery!"`, `Tàu chạy tiếp, toa "${U}${c}" sáng đèn, các toa sau vẫn có dấu "?", phía sau là cảnh ${l.land}.`]];
  fs.writeFileSync(path.join(OUT, c + '.md'), `# Chữ ${U}: ${l.land} (${l.landVi})

Cách gọi Codex: **"Đọc de-bai-phonics/${c}.md và làm theo"**. Lưu **một** ảnh: \`../image-phonics-1/${c}.png\` (1024×1536).

## Yêu cầu chung
${STYLE}

## 10 khung

| Khung | Bong bóng thoại (nguyên văn) | Nội dung tranh | Câu web đọc |
|---|---|---|---|
${panels.map(([say, sc], i) => `| ${i + 1} | ${say} | ${sc} | ${l.slides[i].en} |`).join('\n')}

## Kiểm tra trước khi báo xong
- Một ảnh 1024×1536, đủ 10 khung 2 × 5, khe trắng rõ giữa các khung.
- Ông ngoại, Kim, drone, tàu giống tranh mẫu A–E.
- Chữ trên tranh đúng chính tả, đúng 4 từ: ${l.del.map((d) => d.w).join(', ')}.
- **Không commit, không deploy.** Báo lại để Claude xem và đưa lên web.
`);
}

// ===== Bảng hình từ (mỗi từ một hình riêng, dùng ở bảng phát âm và trò chơi): 5 tấm, cắt bằng python tools/phonics-tu.py
const G1 = Object.values(PH_LESSONS).filter((l) => l.st === 'g1');
const SHEETS_TU = [['tu-1', 'abcdef', 4, 6, '1024×1536 (dọc)'], ['tu-2', 'ghijkl', 4, 6, '1024×1536 (dọc)'], ['tu-3', 'mnopqr', 4, 6, '1024×1536 (dọc)'],
  ['tu-4', 'stuvwx', 4, 6, '1024×1536 (dọc)'], ['tu-5', 'yz', 4, 2, '1536×1024 (ngang)']];
const tuCfg = SHEETS_TU.map(([f, ls, cols, rows]) => ({ f, cols, rows, words: G1.filter((l) => ls.includes(l.k)).flatMap((l) => l.del.map((d) => d.w)) }));
fs.writeFileSync(path.join(OUT, 'tu.json'), JSON.stringify(tuCfg, null, 1) + '\n');
for (const [f, ls, cols, rows, size] of SHEETS_TU) {
  const ws = G1.filter((l) => ls.includes(l.k)).flatMap((l) => l.del.map((d, i) => ({ ...d, c: l.k, land: l.land, panel: 5 + i })));
  const has = fs.existsSync(path.join(SHEETS, f + '.png'));
  list.push(`- ${has ? '✅' : '⬜'} **Bảng hình từ ${f}** (${ls.toUpperCase().split('').join(', ')}): ${ws.length} từ → [${f}.md](${f}.md)`);
  fs.writeFileSync(path.join(OUT, f + '.md'), `# Bảng hình từ ${f}: chữ ${ls.toUpperCase().split('').join(', ')}

Cách gọi Codex: **"Đọc de-bai-phonics/${f}.md và làm theo"**. Lưu **một** ảnh: \`../image-phonics-1/${f}.png\` (${size}).

Mục đích: mỗi từ một hình riêng, rõ ràng, để web cắt ra dùng ở bảng phát âm và trò chơi (thay emoji, vì nhiều điện thoại không hiện emoji).

## Yêu cầu
- Một ảnh ${size}, chia lưới đều **${cols} cột × ${rows} hàng = ${cols * rows} ô**, đọc trái → phải, trên → dưới, đúng thứ tự bảng dưới.
- Mỗi ô **một món duy nhất**, đặt giữa ô, chiếm khoảng 70% ô, **nền trắng tinh**, không khung, không bóng đổ ra ngoài ô.
- Giữa các ô để **khe trắng rộng** (ít nhất 40px) để máy tự cắt; các món không chạm hoặc chồng lên nhau.
- **Không viết chữ, không nhãn tên** trong ô (riêng "six" vẽ số 6, "zero" vẽ số 0, "up" vẽ mũi tên chỉ lên).
- **Vẽ lại mới từng món, KHÔNG cắt hay ghép từ tranh truyện.** Mở khung ghi ở cột "Xem mẫu" trong \`../image-phonics-1/<chữ>.png\` và vẽ món đó **giống hoặc gần giống truyện tranh**: cùng phong cách 3D hoạt hình, cùng dáng, màu sắc, chi tiết, nét mặt (ví dụ con hải cẩu xám đốm, mặt cười như trong truyện).
- Chỉ vẽ món đó: bỏ phông cảnh, bỏ Kim, ông ngoại, drone, hộp các-tông và nhãn tên trên hộp. Được thêm bóng đổ nhẹ ngay dưới món cho có khối.
- Người, con vật: vẽ cả người/con, mặt vui, nhìn thẳng. Không đáng sợ, không vật sắc nhọn hướng vào người.
- Tự vẽ mới, không bắt chước nhân vật, hãng phim, họa sĩ hay bộ sách nào.

## Thứ tự ${ws.length} ô

| Ô | Từ | Nghĩa | Xem mẫu |
|---|---|---|---|
${ws.map((d, i) => `| ${i + 1} | **${d.w}** | ${d.vi} | \`${d.c}.png\` khung ${d.panel} (${d.land}) |`).join('\n')}

## Kiểm tra trước khi báo xong
- Đúng ${cols * rows} ô, đúng thứ tự, mỗi ô một món, nền trắng, không chữ.
- **Không commit, không deploy.** Báo lại để Claude chạy \`python tools/phonics-tu.py\` đưa lên web.
`);
}
fs.writeFileSync(path.join(OUT, 'DANH-SACH.md'), list.join('\n') + '\n');
console.log('Đã ghi đề bài 26 vùng đất + 5 bảng hình từ vào de-bai-phonics/.');
