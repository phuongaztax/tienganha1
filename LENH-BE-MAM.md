# Lệnh cho Codex: vẽ lại hình Bé Mầm Tí Hon cho chân thật

Cách gọi Codex: **"Đọc LENH-BE-MAM.md và làm theo"**. Muốn chia nhỏ thì gọi "làm phần A", "làm phần B, C, D".

## Mục tiêu

Trình độ Bé Mầm Tí Hon (`pre`, bé 3–5 tuổi) có 61 từ trong 8 chủ đề. Hiện mỗi từ hiện bằng **emoji 3D** (hoạt hình). Bé nhỏ nhận ra đồ vật thật nhanh hơn khi nhìn hình giống thật, nên ta thay bằng **hình vẽ chân thật**:
- Codex vẽ một hình cho mỗi từ.
- Công cụ chuyển ảnh sang dạng web.
- Chế độ bé dùng hình thật khi đã có, chưa có thì vẫn dùng emoji như cũ.

Dữ liệu từ: `public/assets/data/pre/vocab-pre.js` (`PRE_RAW`, mỗi dòng `từ|/phiên âm/|nghĩa|câu ví dụ|dịch câu|emoji`). **Không sửa file này.**

---

## Phần A: vẽ 61 hình

### Yêu cầu chung (mọi hình)

- **Ảnh vuông 1:1**, khuyên dùng 1024 × 1024 px. Lưu `be-mam/<từ>.png`, tên file **đúng bằng từ tiếng Anh, chữ thường** (vd `be-mam/cow.png`).
- **Phong cách chân thật:**
  - tranh minh họa như sách tranh từ điển cho trẻ: màu tự nhiên, tỉ lệ và chất liệu như thật, ánh sáng ban ngày dịu, bóng nhẹ;
  - **không** hoạt hình, **không** kiểu đồ chơi 3D, **không** emoji, **không** phải ảnh chụp người thật.
- Cả bộ 61 hình phải **cùng một phong cách** và cùng kiểu ánh sáng.
- **Nền trắng ngà trơn**, một chủ thể ở giữa, chiếm khoảng 70–80% khung, chừa lề, không cắt mất phần quan trọng.
  - Riêng `white`: nền xám rất nhạt để vật màu trắng nổi lên.
- **Người** là người Việt Nam, vẻ mặt thân thiện, quần áo giản dị, gọn gàng. Bé 3–5 tuổi nhìn phải thấy dễ chịu: không đáng sợ, không bạo lực.
- **Không có chữ, chữ số, logo, hình mờ, khung viền.** Hình số đếm chỉ thể hiện bằng số lượng đồ vật, không vẽ chữ số.
- Tự vẽ mới. Không chép ảnh trên mạng, không bắt chước nhân vật, thương hiệu, hãng phim hay họa sĩ cụ thể.
- **Hai hình trong cùng chủ đề phải khác nhau rõ ràng**, vì trò chơi bắt bé chọn 1 trong 2–4 hình. Ví dụ: `hello` và `goodbye`, `brother` và `sister`, `mum` và `teacher`.

Câu mở đầu dùng chung cho mọi câu lệnh vẽ (ghép với mô tả từng từ ở bảng dưới):

```text
Realistic, true-to-life children's picture-dictionary illustration, natural colours, real proportions and textures, soft daylight, gentle shading. Not cartoon, not 3D toy, not emoji, not a photograph. Square 1:1, single clear subject centred on a plain off-white background, filling about 75% of the frame. No text, no numbers, no letters, no logo, no border. Subject:
```

### Danh sách hình (từ → mô tả cần vẽ)

**1. Chào hỏi (pre-hello)**

| Từ | Nghĩa | Mô tả (ghép sau câu mở đầu) |
|---|---|---|
| hello | xin chào | a smiling Vietnamese toddler girl waving one hand hello, waist-up, facing the viewer |
| goodbye | tạm biệt | a Vietnamese preschool boy wearing a small backpack, standing at an open door, turning back and waving goodbye |
| friend | bạn | two Vietnamese preschool children, a boy and a girl, standing side by side with arms around each other's shoulders, smiling |
| happy | vui | close-up face of a Vietnamese child laughing with a big happy smile |
| sad | buồn | close-up face of a Vietnamese child looking a little sad, pouting, one small tear (gentle, not distressing) |
| yes | có, vâng | a Vietnamese child nodding and giving a thumbs up, smiling |
| no | không | a Vietnamese child shaking head and holding one palm forward in a clear "no" gesture, mild frown |
| teacher | cô giáo | a friendly young Vietnamese preschool teacher holding an open picture book, smiling, waist-up |

**2. Cơ thể bé (pre-body):** mỗi hình là một bộ phận của **một bé**, phóng to, rõ ràng.

| Từ | Nghĩa | Mô tả |
|---|---|---|
| eye | mắt | close-up of one child's open eye with eyebrow and eyelashes |
| nose | mũi | close-up of a child's nose, from below the eyes to above the lips |
| mouth | miệng | close-up of a child's smiling mouth showing lips and small teeth |
| ear | tai | close-up side view of a child's ear |
| hand | bàn tay | a child's open hand, palm facing the viewer, five fingers spread |
| foot | bàn chân | a child's bare foot, side view, toes visible |
| arm | cánh tay | a child's whole arm bent and flexing proudly, from shoulder to hand |
| leg | cái chân | a child's leg in shorts, from hip to bare foot, standing, side view |

**3. Màu sắc (pre-colours):** mỗi hình gồm **3 vật cùng một màu** (một bút sáp + hai đồ vật), không có màu nổi bật nào khác.

| Từ | Nghĩa | Mô tả |
|---|---|---|
| red | màu đỏ | a red crayon, a red strawberry and a red toy fire truck, grouped together, everything red |
| blue | màu xanh dương | a blue crayon, a blue plastic bucket and a blue cap, grouped together, everything blue |
| yellow | màu vàng | a yellow crayon, a yellow rubber duck and a lemon, grouped together, everything yellow |
| green | màu xanh lá | a green crayon, a green leaf and a small green frog, grouped together, everything green |
| orange | màu cam | an orange crayon, an orange (fruit) and a carrot, grouped together, everything orange |
| purple | màu tím | a purple crayon, a bunch of purple grapes and a purple flower, grouped together, everything purple |
| black | màu đen | a black crayon, a black umbrella (closed) and a pair of small black shoes, grouped together, everything black |
| white | màu trắng | a white crayon, a white cup and a pair of small white sneakers, grouped together, everything white, on a very light grey background |

**4. Gia đình (pre-family)**

| Từ | Nghĩa | Mô tả |
|---|---|---|
| mum | mẹ | a young Vietnamese mother smiling warmly, waist-up |
| dad | bố | a young Vietnamese father smiling, waist-up |
| baby | em bé | a Vietnamese baby about 1 year old sitting and smiling |
| brother | anh, em trai | a Vietnamese boy about 7 years old, short hair, T-shirt, smiling, waist-up |
| sister | chị, em gái | a Vietnamese girl about 7 years old, hair in pigtails, dress, smiling, waist-up |
| grandma | bà | a Vietnamese grandmother with grey hair in a bun, kind smile, waist-up |
| grandpa | ông | a Vietnamese grandfather with grey hair and glasses, kind smile, waist-up |
| family | gia đình | a Vietnamese family together: grandma, grandpa, mum, dad, a boy and a girl, standing close and smiling, full bodies |

**5. Đồ chơi (pre-toys):** vẽ đồ chơi như thật, không có nhãn hiệu.

| Từ | Nghĩa | Mô tả |
|---|---|---|
| ball | quả bóng | a colourful children's rubber play ball |
| teddy | gấu bông | a soft brown plush teddy bear sitting |
| car | ô tô | a small red toy car, three-quarter view |
| kite | cái diều | a colourful diamond-shaped kite with a long ribbon tail |
| robot | người máy | a friendly toy robot standing, silver and blue |
| train | tàu hỏa | a wooden toy train with an engine and two carriages |
| balloon | bóng bay | one shiny red balloon with a curly string |
| drum | cái trống | a children's toy drum with two drumsticks |

**6. Con vật nông trại (pre-farm):** con vật thật, cả thân, nhìn nghiêng ba phần tư, đứng trên chút cỏ.

| Từ | Nghĩa | Mô tả |
|---|---|---|
| cow | con bò | a brown cow standing on a little grass |
| pig | con lợn | a pink pig standing on a little grass |
| duck | con vịt | a white farm duck standing |
| chicken | con gà | a brown hen standing |
| horse | con ngựa | a brown horse standing |
| sheep | con cừu | a fluffy white sheep standing on a little grass |
| dog | con chó | a friendly golden puppy-age dog sitting |
| cat | con mèo | a tabby cat sitting |

**7. Món bé thích (pre-food)**

| Từ | Nghĩa | Mô tả |
|---|---|---|
| apple | quả táo | one shiny red apple with a leaf on the stem |
| banana | quả chuối | one ripe yellow banana |
| milk | sữa | a clear glass full of milk |
| egg | quả trứng | one whole brown chicken egg |
| bread | bánh mì | a small Vietnamese baguette (bánh mì loaf), golden crust |
| rice | cơm | a small bowl of cooked white rice with a pair of chopsticks resting on it |
| cake | bánh ngọt | a small round cream cake decorated with strawberries |
| water | nước | a clear glass of water |

**8. Số đếm 1–5 (pre-numbers):** dùng **cùng một loại quả** cho cả 5 hình, xếp một hàng ngang cách đều nhau, đếm được ngay. Không vẽ chữ số.

| Từ | Nghĩa | Mô tả |
|---|---|---|
| one | số một | exactly ONE ripe orange (fruit) in the centre |
| two | số hai | exactly TWO ripe oranges in one neat row, evenly spaced |
| three | số ba | exactly THREE ripe oranges in one neat row, evenly spaced |
| four | số bốn | exactly FOUR ripe oranges in one neat row, evenly spaced |
| five | số năm | exactly FIVE ripe oranges in one neat row, evenly spaced |

### Tự kiểm tra từng hình

Hình nào sai một trong các điểm dưới đây thì vẽ lại:
- đúng từ, đúng mô tả;
- chân thật, không hoạt hình;
- ảnh vuông, nền trơn;
- không có chữ hay số;
- đếm đúng số quả ở các hình số đếm;
- khác rõ với các hình khác cùng chủ đề.

"Làm tất cả" thì vẽ lần lượt hết 61 hình, không dừng lại hỏi.

---

## Phần B: công cụ chuyển ảnh `tools/be-mam.mjs`

Viết theo đúng khuôn của `tools/to-mau.mjs` (dùng canvas của Chrome headless, không thêm thư viện ngoài):
- Quét `be-mam/<từ>.(png|jpg|webp)`. Bỏ qua (và in cảnh báo) file có tên không phải từ nào trong `PRE_RAW`. Chỉ xử lý ảnh mới hoặc vừa đổi (so thời gian sửa file).
- Cắt giữa thành hình vuông nếu ảnh không vuông, thu về **512 × 512**, lưu `public/assets/img/pre/<từ>.webp` (chất lượng khoảng 0.85).
- Dựng lại `public/assets/data/pre/pre-img.js` theo các file `.webp` đang có:
  ```js
  /* Từ Bé Mầm đã có hình vẽ chân thật (tạo bởi tools/be-mam.mjs, đừng sửa tay) */
  window.PRE_IMG = {"apple":1,"cow":1, ...};
  ```
- In tổng kết: đã chuyển bao nhiêu ảnh, web có bao nhiêu/61 hình, từ nào còn thiếu.
- Thêm vào `package.json`: `"be-mam": "node tools/be-mam.mjs"`.
- Thêm `be-mam/` vào `.gitignore`, kèm chú thích "Ảnh gốc hình Bé Mầm Codex vẽ (chuyển bằng tools/be-mam.mjs)".

## Phần C: ghép vào web

1. `public/index.html`: nạp `<script src="/assets/data/pre/pre-img.js"></script>` ngay sau dòng `vocab-pre.js`.
2. `public/assets/js/views-kids.js`: thêm hàm hiện hình của một từ:
   ```js
   const PIMG = window.PRE_IMG || {};
   // hình vẽ chân thật nếu đã có, không thì emoji 3D như cũ
   const wpic = (w) => PIMG[w.en] ? `<img class="kreal" src="/assets/img/pre/${encodeURIComponent(w.en)}.webp" alt="" draggable="false">` : emo(w.img);
   ```
   Thay `emo(w.img)` bằng `wpic(w)` ở các chỗ hiện **hình của từ**:
   - Khám phá: các đồ vật `kx-it` (chỉ khi không có tranh cảnh `sc`) và hàng sao `kid-stars`.
   - Chọn hình: các nút `kp-c`.
   - Lật thẻ: mặt hình `km-f` (mặt sau `❓` giữ emoji).
   - Trang bố mẹ: danh sách từ `kh-w`.

   **Giữ nguyên emoji** cho: sticker (`stickerOf`, sổ sticker, màn "Great job!"), biểu tượng chủ đề, các nút 🔒 🏠 📒 🔊.
3. `public/assets/app.css`: thêm kiểu `.ta1 .kreal`.
   - Hình vuông bo góc khoảng 18%, `object-fit: cover`, nền trắng, bóng rất nhẹ.
   - Kích thước bằng chỗ emoji đang chiếm ở từng ô (`kp-c`, `km-f`, `kx-it`, `kid-stars`, `kh-w`) để bố cục không vỡ trên điện thoại 360 px và máy tính.
   - Riêng hàng `kid-stars` dùng cỡ nhỏ.
4. Không đổi logic trò chơi, thứ tự từ, cách chấm, XP.

## Phần D: tài liệu

- `AGENTS.md`: thêm mục "Việc thứ tư: vẽ hình Bé Mầm chân thật":
  - trỏ tới file này;
  - lưu `be-mam/<từ>.png`;
  - chạy `npm run be-mam`;
  - không commit.
- `CLAUDE.md`, trong đoạn Bé Mầm Tí Hon, thêm một câu: hình từ vựng chân thật ở `img/pre/<từ>.webp`, danh sách `data/pre/pre-img.js` (`PRE_IMG`, tạo bằng `npm run be-mam`), `views-kids.js` dùng `wpic(w)`, chưa có hình thì dùng emoji. Thêm `npm run be-mam` vào phần Lệnh.

## Kiểm tra trước khi báo xong

1. `node --check` cho các file JS đã sửa, rồi `npm test` phải đạt hết.
2. Chạy web (`npm start`). Chọn trình độ Bé Mầm, mở Chế độ bé, chơi đủ 5 bài của chủ đề 1 (Khám phá, Chọn hình, Làm theo, Vè, Lật thẻ):
   - hình chân thật hiện đúng từ;
   - không lỗi JS trong Console;
   - bố cục ổn ở khổ điện thoại (khoảng 390 px) và máy tính.
3. Xóa bớt vài file trong `img/pre/`, chạy lại web: các từ đó phải quay về emoji, không vỡ. Sau đó chạy lại `npm run be-mam` để khôi phục.
4. Báo lại:
   - hình nào đã vẽ, hình nào vẽ lại;
   - các file đã sửa;
   - kết quả kiểm tra.

## Không được làm

- Không commit, không push, không đẩy lên máy chủ: Claude sẽ xem lại rồi triển khai.
- Không sửa `vocab-pre.js`, `content-pre.js`, thứ tự hay số lượng từ.
- Không xóa ảnh gốc trong `be-mam/`.
- Không thêm thư viện npm.
- Không dùng ảnh chụp người thật hay ảnh tải từ mạng.
