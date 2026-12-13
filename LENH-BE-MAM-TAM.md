# Lệnh cho Codex: vẽ bảng hình Bé Mầm Tí Hon (nhiều hình trên một tấm)

Cách gọi Codex: **"Đọc LENH-BE-MAM-TAM.md và de-bai-be-mam/bm-23.md, vẽ tấm bm-23"** (đợt 3: lần lượt bm-23 … bm-31; đợt 1 bm-1 … bm-12 và đợt 2 bm-13 … bm-22 đã vẽ xong).

## Mục tiêu

Bé Mầm Tí Hon (bé 3–5 tuổi) cần hai bộ hình:

- **Tấm bm-1 … bm-8: 61 từ vựng** của 8 chủ đề, mỗi chủ đề một tấm. Bộ này vẽ lại toàn bộ, thay bộ hình chân thật hiện có.
- **Tấm bm-9 … bm-12: 42 câu lệnh Vận động** ("Làm theo Bé Mầm": Wave your hand, Moo like a cow…), hai chủ đề một tấm. Kim làm động tác để bé bắt chước theo.

Để tiết kiệm lượt vẽ, mỗi tấm chứa nhiều hình; máy sẽ tự cắt theo lưới. Thứ tự ô, nghĩa và mô tả từng ô nằm trong đề bài `de-bai-be-mam/bm-N.md`. **Đúng thứ tự là bắt buộc**, vì máy cắt theo thứ tự đó.

| Tấm | Nội dung | Lưới |
|---|---|---|
| bm-1 | Chào hỏi (8 từ) | 2 × 4 |
| bm-2 | Cơ thể bé (8 từ) | 2 × 4 |
| bm-3 | Màu sắc (8 từ) | 2 × 4 |
| bm-4 | Gia đình (8 từ) | 2 × 4 |
| bm-5 | Đồ chơi (8 từ) | 2 × 4 |
| bm-6 | Nông trại (8 từ) | 2 × 4 |
| bm-7 | Đồ ăn (8 từ) | 2 × 4 |
| bm-8 | Số đếm (5 từ, 3 ô cuối để trắng) | 2 × 4 |
| bm-9 | Vận động: Chào hỏi + Cơ thể (12) | 3 × 4 |
| bm-10 | Vận động: Màu sắc + Gia đình (10, 2 ô cuối trắng) | 3 × 4 |
| bm-11 | Vận động: Đồ chơi + Nông trại (10, 2 ô cuối trắng) | 3 × 4 |
| bm-12 | Vận động: Đồ ăn + Số đếm (10, 2 ô cuối trắng) | 3 × 4 |
| bm-13 | Giai đoạn 2: Quần áo + Thời tiết (8 từ) | 2 × 4 |
| bm-14 | Nhà em + Giờ tắm (8 từ) | 2 × 4 |
| bm-15 | Xe cộ + Sở thú (8 từ) | 2 × 4 |
| bm-16 | Trái cây + Hình khối (8 từ) | 2 × 4 |
| bm-17 | Bé làm được + To nhỏ (8 từ) | 2 × 4 |
| bm-18 | Vận động: Quần áo + Thời tiết (10, 2 ô cuối trắng) | 3 × 4 |
| bm-19 | Vận động: Nhà em + Giờ tắm (10) | 3 × 4 |
| bm-20 | Vận động: Xe cộ + Sở thú (10) | 3 × 4 |
| bm-21 | Vận động: Trái cây + Hình khối (10) | 3 × 4 |
| bm-22 | Vận động: Bé làm được + To nhỏ (10) | 3 × 4 |
| bm-23 | Vè: Chào hỏi + Khuôn mặt + Màu sắc (12 câu) | 3 × 4 |
| bm-24 | Vè: Bố mẹ em + Đồ chơi + Nông trại (12) | 3 × 4 |
| bm-25 | Vè: Đồ ăn + Số đếm + Quần áo (12) | 3 × 4 |
| bm-26 | Vè: Thời tiết + Nhà em + Giờ tắm (12) | 3 × 4 |
| bm-27 | Vè: Xe cộ + Sở thú + Trái cây (12) | 3 × 4 |
| bm-28 | Vè: Hình khối + Bé làm được + To nhỏ (12) | 3 × 4 |
| bm-29 | Hình chủ đề 1–12 | 3 × 4 |
| bm-30 | Hình chủ đề 13–24 | 3 × 4 |
| bm-31 | Hình chủ đề 25 + cây Bé Mầm lớn dần (6 giai đoạn) (7 ô) | 3 × 4 |

**Đợt 2 (bm-13 … bm-22) và đợt 3 (bm-23 … bm-31) phải cùng phong cách với đợt 1:** mở `image-be-mam\bm-1.png` và `bm-9.png` đã vẽ làm mẫu (nét, màu nước, ánh sáng, cỡ nhân vật, gương mặt Kim). Toàn bộ hình Bé Mầm trên web phải trông như một bộ.

## Yêu cầu chung (mọi tấm)

- **Ảnh dọc 1024 × 1536**, lưu `D:\VideWeb02\TiengAnhA1\image-be-mam\bm-<số>.png`.
- **Lưới đều** theo bảng trên, đọc trái → phải, trên → dưới.
  - Mỗi ô một hình, đặt giữa ô, chiếm khoảng 75% ô.
  - Khe trắng rộng (≥ 40 px) giữa các ô; không hình nào chạm nhau; không kẻ khung, không viền.
- **Nền trắng tinh**, được có bóng đổ nhẹ dưới hình.
- **Phong cách giống truyện tranh Bé Mầm** ("Kim về quê thăm ông"): soft, warm picture-book illustration, gentle watercolour texture, rounded shapes, màu ấm dịu, ít chi tiết.
  - Đồ vật, con vật vẽ đúng dáng và đúng màu thật để bé nhận ra ngay.
  - Không kiểu 3D đồ chơi, không emoji, không ảnh chụp.
  - Cả 12 tấm cùng một phong cách.
- **Không chữ, chữ số, logo, hình mờ** trong ô. Số lượng (số đếm, "two times"…) chỉ thể hiện bằng số đồ vật hoặc dấu hiệu.
- Các ô trong cùng tấm phải **khác nhau rõ ràng**, vì trò chơi bắt bé chọn 1 trong 2–4 hình (vd hello / goodbye, brother / sister, happy / sad).
- Người xem là bé 3–5 tuổi: mặt vui, hiền; không đáng sợ, không bạo lực. Tự vẽ mới, không bắt chước nhân vật, hãng phim, họa sĩ hay bộ sách nào.

## Nhân vật (giữ y hệt ở mọi tấm)

Xem ảnh mẫu `mau-nhan-vat/kim-ong.png` (cùng thư mục với lệnh này).

- **Kim**: bé gái Việt Nam 4 tuổi, tóc đen mái bằng buộc túm, kẹp tóc hồng, áo bà ba hồng, khăn rằn đen trắng, quần đen.
- **Ông ngoại (Grandpa)**: tóc bạc, kính tròn gọng kim loại, ria và chòm râu bạc, áo nâu.
- **Bà ngoại (Grandma)**: tóc bạc búi, áo bà ba tím nhạt.
- **Mẹ (Mum)**: tóc đen ngang vai, áo vàng nhạt.
- **Bố (Dad)**: tóc đen ngắn, áo sơ mi xanh nhạt.
- **Anh Nam (brother)**: khoảng 7 tuổi, tóc ngắn, áo thun cam.
- **Chị Mai (sister)**: khoảng 9 tuổi, hai bím tóc, váy tím nhạt.
- **Em bé (baby)**: khoảng 1 tuổi, áo liền quần trắng.
- **Bin (friend)**: bạn trai 4 tuổi, tóc đen ngắn, áo thun xanh nhạt.
- **Cô Lan (teacher)**: cô giáo mầm non trẻ, tóc đen dài buộc thấp, áo xanh lá nhạt.

Các bộ phận cơ thể (eye, nose…) là của Kim, phóng to, rõ ràng, dễ thương (không vẽ kiểu giải phẫu).

## Câu lệnh mẫu (tiếng Anh)

Ghép phần đầu dưới đây với bảng ô trong đề bài:

```text
Portrait 1024x1536 sheet of small separate pictures for cutting, on a pure white background.
A neat grid of {cột} columns x {hàng} rows, wide white gaps between cells, no borders, no lines, no text, no numbers.
Style: soft, warm picture-book illustration with gentle watercolour texture and rounded shapes, for Vietnamese toddlers aged 3-5; true colours and shapes so a toddler recognises each thing at once.
Characters exactly as in the reference image (Kim: 4-year-old Vietnamese girl, black hair with straight fringe in a small ponytail, pink hair clip, pink áo bà ba, black-and-white checked scarf, black trousers).
Cells, left to right, top to bottom:
1. ...
2. ...
```

## Tự kiểm tra trước khi lưu

- Đúng số ô, đúng thứ tự, đúng lưới.
- Mỗi ô một hình; nền trắng; không chữ, không chữ số.
- Kim và người nhà giống mẫu.
- Ô cuối trống (nếu có) phải trắng trơn.

## Vẽ lại một ô bị sai

Không cần vẽ lại cả tấm. Vẽ riêng ô đó thành ảnh vuông nền trắng, lưu `D:\VideWeb02\TiengAnhA1\image-be-mam\le\<khóa>.png`.

- Khóa của từ vựng là chính từ đó, vd `le\sister.png`.
- Khóa của câu Vận động là câu viết thường, nối bằng gạch ngang, vd `le\wave-your-hand.png`.

## Sau khi vẽ xong (Claude làm, Codex không làm)

- `npm run be-mam-tam` cắt ảnh lên web: từ vào `img/pre/<từ>.webp`, Vận động vào `img/pre/tpr/<khóa>.webp`, rồi cập nhật `pre-img.js`.
- Codex **không** commit, không deploy.
- Đề bài sinh bằng `npm run de-bai-be-mam`; đừng sửa tay các file trong `de-bai-be-mam/`.
