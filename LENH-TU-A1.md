# Lệnh cho Codex: vẽ hình từ vựng A1 (người lớn, nhiều hình trên một tấm)

Cách gọi Codex: **"Đọc LENH-TU-A1.md và de-bai-tu-a1/a1-1.md, vẽ tấm a1-1"**. Vẽ lần lượt `a1-1 … a1-41` (danh sách tấm trong thư mục `de-bai-tu-a1/`). Có thể giao nhiều tấm một lần: **"… vẽ các tấm a1-1 đến a1-5"**, mỗi tấm một ảnh riêng.

## Mục tiêu

Mỗi từ vựng A1 cần một hình minh họa thay emoji ở thẻ từ, trò chơi, ôn tập. 376 từ đã dùng lại hình vẽ sẵn của khóa trẻ em và Bé Mầm, còn **483 từ** cần vẽ, chia 41 tấm. Các từ trừu tượng (đại từ, mạo từ, trạng từ, số, thứ, tháng, quốc gia) không vẽ.

Mỗi tấm 3 × 4 = 12 ô, máy tự cắt theo lưới. Thứ tự ô, nghĩa và câu ví dụ nằm trong `de-bai-tu-a1/<tấm>.md`. **Đúng thứ tự là bắt buộc**, vì máy cắt theo thứ tự đó.

Ảnh lưu vào `D:\VideWeb02\TiengAnhA1\image-tu-a1\<tấm>.png`: một ảnh dọc 1024×1536.

## Phong cách (đồng nhất toàn web)

- **Cùng phong cách bộ hình từ vựng trẻ em đã vẽ** (để hình dùng lại và hình mới đứng cạnh nhau không lệch): tranh minh họa ấm áp, màu nước nhẹ, hình khối bo tròn, nét mềm. Mở `D:\VideWeb02\TiengAnhA1\image-tu-tre-em\st-1.png` và `D:\VideWeb02\TiengAnhA1\image-tu-tre-em\fl-1.png` làm mẫu.
- Người học là **người lớn mới học tiếng Anh**: bối cảnh đời sống người lớn ở Việt Nam (văn phòng, chợ, quán cà phê, phố xá, bệnh viện…), không trẻ con hóa.
- Hình hiện nhỏ cỡ 30–100px: **một vật hoặc một cảnh chính thật to, rõ, đúng màu**, ít chi tiết nền.
- Các ô trong tấm phải khác nhau rõ ràng (trò chơi bắt chọn hình đúng trong 3–4 hình).
- Nền trắng tinh, khe trắng rộng (≥ 40px) giữa các ô, không khung viền, không hình nào chạm nhau.
- **Không chữ, không chữ số, không logo** ở bất kỳ đâu (kể cả trên màn hình máy tính, biển hiệu, hóa đơn, đồng hồ: dùng vạch/hình thay chữ số).

## Nhân vật (khi cần người)

- **Hoa**: phụ nữ Việt Nam khoảng 25 tuổi, tóc đen dài buộc đuôi ngựa, áo sơ mi vàng nhạt, quần tây xanh đậm.
- **Minh**: đàn ông Việt Nam khoảng 28 tuổi, tóc đen ngắn, áo sơ mi xanh nhạt, quần kaki be.
- Giữ y hệt hai nhân vật này ở mọi tấm. Nghề nghiệp, người khác: người Việt Nam, thân thiện, trang phục đặc trưng nghề.

## Cách vẽ từ khó

- **Danh từ**: vẽ đúng một vật (hoặc một nhóm nhỏ nếu từ số nhiều).
- **Động từ**: Hoa hoặc Minh đang làm hành động đó, động tác rõ ràng, có vệt chuyển động nhẹ.
- **Tính từ, cảm xúc**: một vật/người thể hiện rõ tính chất; có thể đặt cạnh vật đối lập nhỏ để so sánh (vd *heavy*: Minh khiêng thùng nặng, trán đổ mồ hôi).
- **Lời chào, cụm giao tiếp** (hi, good morning, thank you, excuse me…): hai người trong tình huống điển hình, cử chỉ rõ (good morning: Hoa vẫy tay chào đồng nghiệp, mặt trời buổi sáng ngoài cửa sổ; good night: Hoa tắt đèn, trăng ngoài cửa sổ). Không bóng thoại có chữ.
- **Giới từ, vị trí** (next to, behind, between…): con mèo và cái hộp, vị trí thật rõ.
- **Thời gian** (morning, weekend, birthday…): cảnh đặc trưng, không ghi chữ, không ghi số.
- **Văn phòng, tiền** (invoice, salary, tax, report…): giấy tờ, bao thư, biểu đồ bằng hình, không chữ.
- Từ chỉ khác nhau rất ít với ô khác trong tấm: làm nổi điểm khác biệt.

## Câu lệnh mẫu (tiếng Anh)

```
One portrait image 1024×1536 on a pure white background: a grid of 3 columns × 4 rows of separate small illustrations (vocabulary pictures for an A1 English course for Vietnamese adults), wide white gaps between cells, no borders.
Style: soft, warm illustration with gentle watercolour texture and rounded shapes, same style as the reference sheets. One clear main subject per cell, readable at small size. Everyday adult life in Vietnam.
No text, no letters, no numbers, no logos anywhere.
Cells, left to right, top to bottom:
1. "{từ}" ({nghĩa}): {mô tả}
2. …
```

## Vẽ lại một ô

Ô sai thì vẽ lại riêng thành ảnh vuông nền trắng, lưu `D:\VideWeb02\TiengAnhA1\image-tu-a1\le\<từ>.png` (tên file theo cột `files` trong `de-bai-tu-a1/tam.json`, bỏ phần `a1/`; vd `le\good-morning.png`). Máy dùng ảnh lẻ thay ô cắt từ tấm.

Không commit, không deploy: chỉ lưu ảnh.
