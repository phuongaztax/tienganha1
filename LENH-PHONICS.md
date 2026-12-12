# Lệnh cho Codex: vẽ truyện Phonics Easy (Alphabet World)

Bản này thay cho các lệnh cũ (vẽ từng trang không chữ, nhân vật Fly). **Mẫu chuẩn là 5 tấm người dùng đã duyệt**:
`D:\VideWeb02\TiengAnhA1\image-phonics-1\a.png`, `b.png`, `c.png`, `d.png`, `e.png`.

## Cách làm cho mỗi chữ cái (F → Z)

1. Mở và xem kỹ 5 tấm mẫu trên.
2. Đọc đề bài của chữ đó: `de-bai-phonics/<chữ>.md` (tạo bằng `npm run de-bai-phonics`, đừng sửa tay). Đề bài ghi vùng đất, 4 món hàng, người nhận và bong bóng thoại nguyên văn của từng khung.
3. Vẽ **một ảnh dọc 1024×1536**, 10 khung (2 cột × 5 hàng), cùng bố cục, phong cách, nhân vật như tấm mẫu.
4. Lưu vào `D:\VideWeb02\TiengAnhA1\image-phonics-1\<chữ>.png` (ví dụ `f.png`).
5. Mỗi lần vẽ một chữ, xong báo lại. **Không commit, không deploy.**

Câu lệnh gọi Codex: **"Đọc LENH-PHONICS.md và de-bai-phonics/f.md, vẽ chữ F"**.

## Lưu ý

- Bong bóng thoại chỉ ở khung 2, 4, 10, đúng nguyên văn trong đề bài. Chữ trên tranh phải đúng chính tả.
- Khe trắng giữa các khung phải rõ để máy tự cắt; không vẽ tràn ra ngoài khung.
- Claude chạy `python tools/phonics-anh.py` để cắt thành 10 trang và đưa lên web.

## Hình từng từ

Sau khi đủ truyện A–Z, vẽ hình riêng cho từng từ theo `LENH-PHONICS-HINH-TU.md` (5 tấm `tu-1` → `tu-5`).

## Chặng 2

Truyện Chặng 2 ở `image-phonics-2/` (đủ 8 vùng + Music Plaza). Hình từng từ Chặng 2: `LENH-PHONICS-HINH-TU-2.md` (4 tấm `tu2-1` → `tu2-4`).
