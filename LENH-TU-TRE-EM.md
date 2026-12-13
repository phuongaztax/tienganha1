# Lệnh cho Codex: vẽ hình từ vựng Starters, Movers, Flyers (nhiều hình trên một tấm)

Cách gọi Codex: **"Đọc LENH-TU-TRE-EM.md và de-bai-tu-tre-em/st-1.md, vẽ tấm st-1"**. Thứ tự: Starters `st-1 … st-12`, rồi Movers `mv-1 … mv-17`, rồi Flyers `fl-1 … fl-15`. Danh sách tấm xem trong thư mục `de-bai-tu-tre-em/`.

## Mục tiêu

Mỗi từ vựng của khóa trẻ em cần một hình minh họa, thay emoji ở thẻ từ, trò chơi, ôn tập. Mỗi tấm 3 × 4 = 12 ô, máy tự cắt theo lưới. Thứ tự ô, nghĩa và câu ví dụ nằm trong `de-bai-tu-tre-em/<tấm>.md`. **Đúng thứ tự là bắt buộc**, vì máy cắt theo thứ tự đó.

Ảnh lưu vào `D:\VideWeb02\TiengAnhA1\image-tu-tre-em\<tấm>.png`: một ảnh dọc 1024×1536.

## Phong cách (đồng nhất toàn web)

- Cùng phong cách bộ hình Bé Mầm và hình chủ đề đã vẽ: tranh sách thiếu nhi ấm áp, màu nước nhẹ, hình khối bo tròn, nét mềm. Mở `D:\VideWeb02\TiengAnhA1\image-be-mam\bm-1.png` (hình từ) và `D:\VideWeb02\TiengAnhA1\image-chu-de\cd-1.png` làm mẫu.
- Người xem là trẻ 6–12 tuổi, hình hiện nhỏ cỡ 30–100px: **một vật chính thật to, rõ, đúng màu**, ít chi tiết nền.
- Các ô trong tấm phải khác nhau rõ ràng (trò chơi bắt bé chọn hình đúng trong 3–4 hình).
- Nền trắng tinh, khe trắng rộng (≥ 40px) giữa các ô, không khung viền, không hình nào chạm nhau.
- **Không chữ, không chữ số, không logo** ở bất kỳ đâu.

## Nhân vật (khi cần người)

Theo nhân vật chung của web (`LENH-BE-MAM-TAM.md`, ảnh mẫu `mau-nhan-vat/kim-ong.png`):

- **Nam** (Starters): anh của Kim, bé trai Việt Nam khoảng 7 tuổi, tóc đen ngắn, áo thun cam.
- **Mai** (Movers, Flyers): chị của Kim, bé gái Việt Nam khoảng 9 tuổi, tóc đen tết hai bím, váy tím nhạt.
- Bố (sơ mi xanh nhạt), mẹ (áo vàng nhạt), ông bà, Kim, bạn Bin (áo thun xanh nhạt): như `LENH-BE-MAM-TAM.md`.
- Nghề nghiệp, người lạ: người Việt Nam, thân thiện, trang phục đặc trưng nghề.

## Cách vẽ từ khó

- **Danh từ**: vẽ đúng một vật (hoặc một nhóm nhỏ nếu từ số nhiều).
- **Động từ**: nhân vật chính đang làm hành động đó, động tác rõ ràng, có vệt chuyển động nhẹ.
- **Tính từ**: một vật/người thể hiện rõ tính chất (vd *tall*: Mai đứng cạnh cây rất cao; *dirty*: chiếc áo lấm bùn); có thể đặt cạnh vật đối lập nhỏ để so sánh.
- **Giới từ, vị trí** (in, on, under, behind, next to…): con mèo và cái hộp, vị trí thật rõ.
- **Từ để hỏi, từ chức năng** (what, where, who…): nhân vật với cử chỉ thắc mắc gắn với ý nghĩa (where: Nam nhìn quanh tìm đồ, tay che mắt nhìn xa; who: Nam chỉ vào một bóng người sau cửa). Không dùng dấu hỏi chữ.
- **Thời gian, mùa, tháng**: cảnh đặc trưng (tháng 1: Tết hoa mai; mùa đông: tuyết…), không ghi chữ, không ghi số.
- Từ chỉ khác nhau rất ít với ô khác trong tấm: làm nổi điểm khác biệt.

## Câu lệnh mẫu (tiếng Anh)

```
One portrait image 1024×1536 on a pure white background: a grid of 3 columns × 4 rows of separate small illustrations (vocabulary pictures for an English course for Vietnamese children aged 6–12), wide white gaps between cells, no borders.
Style: soft, warm picture-book illustration with gentle watercolour texture and rounded shapes, same style as the reference sheets. One clear main subject per cell, readable at small size.
No text, no letters, no numbers, no logos anywhere.
Cells, left to right, top to bottom:
1. "{từ}" ({nghĩa}): {mô tả}
2. …
```

## Vẽ lại một ô

Ô sai thì vẽ lại riêng thành ảnh vuông nền trắng, lưu `D:\VideWeb02\TiengAnhA1\image-tu-tre-em\le\<chủ đề>\<từ>.png` (vd `le\st-do-an\orange.png`, từ viết thường, dấu cách thành gạch ngang). Máy dùng ảnh lẻ thay ô cắt từ tấm.

Không commit, không deploy: chỉ lưu ảnh.
