# Lệnh cho Codex: vẽ hình chủ đề Starters, Movers, Flyers (nhiều hình trên một tấm)

Cách gọi Codex: **"Đọc LENH-HINH-CHU-DE.md và de-bai-chu-de/cd-1.md, vẽ tấm cd-1"** (lần lượt cd-1 … cd-4).

## Mục tiêu

Mỗi chủ đề từ vựng của khóa trẻ em Starters (16), Movers (16), Flyers (14) cần **một hình đại diện**. Hình này thay emoji ở ô chủ đề (màn Từ vựng), lộ trình và màn Hôm nay. Tổng cộng 46 hình, vẽ trên 4 tấm, mỗi tấm 3 × 4 = 12 ô. Máy tự cắt theo lưới. Thứ tự ô, khóa và mô tả từng ô nằm trong `de-bai-chu-de/cd-N.md`. **Đúng thứ tự là bắt buộc**, vì máy cắt theo thứ tự đó.

| Tấm | Nội dung |
|---|---|
| cd-1 | Starters 1–12 |
| cd-2 | Starters 13–16 + Movers 1–8 |
| cd-3 | Movers 9–16 + Flyers 1–4 |
| cd-4 | Flyers 5–14 (10 ô, 2 ô cuối để trắng) |

Ảnh lưu vào `D:\VideWeb02\TiengAnhA1\image-chu-de\cd-N.png`: một ảnh dọc 1024×1536.

## Phong cách (đồng nhất toàn web)

- Cùng phong cách với bộ hình Bé Mầm đã vẽ: tranh sách thiếu nhi ấm áp, màu nước nhẹ, hình khối bo tròn, nét mềm. Mở `D:\VideWeb02\TiengAnhA1\image-be-mam\bm-29.png` và `bm-30.png` (hình chủ đề Bé Mầm) làm mẫu: cùng màu, ánh sáng, độ chi tiết.
- Người xem là trẻ 6–12 tuổi: hình vẫn tươi sáng nhưng bớt "em bé" hơn Bé Mầm một chút.
- Mỗi ô là một khung cảnh nhỏ gói cả chủ đề, nhìn rõ khi chỉ còn 50–80px: ít chi tiết, vật chính to, màu rõ ràng. 12 ô trong tấm phải khác hẳn nhau.
- Nền trắng tinh, khe trắng rộng (≥ 40px) giữa các ô, không khung viền, không hình nào chạm nhau.
- **Không chữ, không chữ số, không logo, không chữ ký** ở bất kỳ đâu (kể cả trên bảng, lịch, đồng hồ, màn hình).

## Nhân vật (khi ô có người)

Giống nhân vật chung của web (xem `LENH-BE-MAM-TAM.md` và ảnh mẫu `mau-nhan-vat/kim-ong.png`):

- **Nam** (Starters): anh trai của Kim, bé trai Việt Nam khoảng 7 tuổi, tóc đen ngắn, áo thun cam.
- **Mai** (Movers, Flyers): chị của Kim, bé gái Việt Nam khoảng 9 tuổi, tóc đen tết hai bím, váy tím nhạt.
- Kim, bố (áo sơ mi xanh nhạt), mẹ (áo vàng nhạt), ông bà: như mô tả trong `LENH-BE-MAM-TAM.md`.
- Người khác (bác sĩ, lính cứu hỏa…): người Việt Nam, thân thiện, đơn giản.

## Câu lệnh mẫu (tiếng Anh)

```
One portrait image 1024×1536 on a pure white background: a grid of 3 columns × 4 rows of separate small illustrations (topic icons for an English course for Vietnamese children aged 6–12), wide white gaps between cells, no borders.
Style: soft, warm picture-book illustration with gentle watercolour texture and rounded shapes, same style as the reference sheets. Simple, bold, readable at small size.
No text, no letters, no numbers, no logos anywhere.
Cells, left to right, top to bottom:
1. {mô tả ô 1}
2. {mô tả ô 2}
…
```

## Vẽ lại một ô

Nếu một ô sai, vẽ lại riêng ô đó thành một ảnh vuông nền trắng, lưu `D:\VideWeb02\TiengAnhA1\image-chu-de\le\<khóa>.png` (khóa ở cột "Khóa" trong đề, ví dụ `st-mau-sac.png`). Máy sẽ dùng ảnh lẻ này thay ô cắt từ tấm.

Không commit, không deploy: chỉ lưu ảnh.
