# Hình nền: Đồ dùng học tập (`do-dung-hoc-tap`)

Phong cách: **🧸 Dễ thương**. Từ vựng web sẽ ghép lên ảnh: book, pencil, bag, ruler, clock.

## Yêu cầu chung

- Vẽ **2 ảnh** cùng một cảnh: một ảnh dọc cho điện thoại, một ảnh ngang cho máy tính (bố cục lại cho hợp khung, không cắt ảnh này ra ảnh kia).
- **Không có chữ** nào trong ảnh (không chữ, số, logo, chữ ký, hình mờ). Web tự ghép từ, phiên âm, nghĩa lên ảnh.
- Mỗi đồ vật trong danh sách dưới đây phải **thấy rõ, dễ nhận ra** (người học nhìn hình đoán từ):

- **book**
- **pencil**
- **bag**
- **ruler**
- **clock**

- Chừa **vùng yên tĩnh** (ít chi tiết, màu dịu) để web đặt thẻ từ vựng, và tránh vùng đồng hồ/biểu tượng của máy (xem câu lệnh từng ảnh).
- Phong cách hình nền được ưa chuộng, nhưng là **tranh mới tự vẽ**: không chép ảnh có sẵn, không bắt chước nhân vật, hãng phim hay họa sĩ cụ thể.
- Màu đẹp, sáng sủa vừa phải; ảnh sắc nét, đúng kích thước.

## Ảnh điện thoại: 1080 × 1920 px (dọc 9:16)

Lưu vào: `hinh-nen/do-dung-hoc-tap/phone.png`

Câu lệnh mẫu:

```text
1080x1920 vertical phone wallpaper, kawaii pastel 3D illustration, soft clay-like shapes, rounded objects, gentle shadows, cream and pastel colours. Scene: school things: an open book, a pencil, a school bag, a ruler and a round clock, neatly arranged. Each of these things must be clearly visible and easy to recognise: book, pencil, bag, ruler, clock. Top 25%: clock and date area, keep it simple (sky, wall, soft background). Middle-lower band from 50% to 82% of the height: QUIET AREA for the vocabulary card (soft, low-detail, no important objects). Bottom 15%: app icons, keep it simple. Put the main objects mainly between 25% and 50% of the height, and at the left/right edges. Absolutely NO text, letters, numbers, logos, watermarks or signatures anywhere in the image.
```

## Ảnh máy tính: 1920 × 1080 px (ngang 16:9)

Lưu vào: `hinh-nen/do-dung-hoc-tap/desktop.png`

Câu lệnh mẫu:

```text
1920x1080 horizontal desktop wallpaper, kawaii pastel 3D illustration, soft clay-like shapes, rounded objects, gentle shadows, cream and pastel colours. Scene: school things: an open book, a pencil, a school bag, a ruler and a round clock, neatly arranged. Each of these things must be clearly visible and easy to recognise: book, pencil, bag, ruler, clock. Left 12%: desktop icons, keep it simple. Right part from 58% to 94% of the width (vertically 15%–85%): QUIET AREA for the vocabulary card (soft, low-detail, no important objects). Put the main objects in the left and centre (12%–56% of the width). Bottom 6%: taskbar. Absolutely NO text, letters, numbers, logos, watermarks or signatures anywhere in the image.
```

## Không được làm

- Không viết chữ lên ảnh, không thêm khung, viền hay thẻ từ vựng (web tự làm).
- Không sửa `public/assets/data/chung/wallpapers.js`, `wallpaper-img.js` hay thư mục `de-bai-hinh-nen/` bằng tay.
