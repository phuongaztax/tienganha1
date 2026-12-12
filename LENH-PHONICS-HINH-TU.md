# Lệnh cho Codex: vẽ hình từng từ Phonics Easy (Chặng 1 · Alphabet World)

Web cần **mỗi từ một hình riêng** (104 từ của 26 vùng đất) để dùng ở bước Luyện phát âm và các trò chơi.
Hiện web đang tạm dùng hình cắt từ trang truyện (còn dính nhãn hộp, phông cảnh), nên cần vẽ lại cho đẹp và rõ.

## Nguyên tắc

- **Vẽ lại mới, không cắt, không ghép từ tranh truyện.** Mỗi món phải **giống hoặc gần giống** món đó trong truyện tranh đã duyệt
  (`D:\VideWeb02\TiengAnhA1\image-phonics-1\<chữ>.png`, khung 5–8): cùng phong cách 3D hoạt hình, dáng, màu, chi tiết, nét mặt.
  Người học nhìn hình là nhận ra "đây là con hải cẩu trong truyện chữ S".
- Chỉ vẽ món đó: không phông cảnh, không Kim, ông ngoại, drone, hộp các-tông, nhãn tên. Được có bóng đổ nhẹ dưới món.
- **Nền trắng tinh, không chữ** (trừ số 6 của "six", số 0 của "zero", mũi tên của "up").
- Để tiết kiệm lượt vẽ: **nhiều từ trên một tấm lớn**, lưới đều, khe trắng rộng (≥ 40px) giữa các ô để máy tự cắt.

## 5 tấm cần vẽ

| Tấm | Chữ cái | Khổ ảnh | Lưới | Đề bài |
|---|---|---|---|---|
| `tu-1.png` | A–F | 1024×1536 dọc | 4 cột × 6 hàng | `de-bai-phonics/tu-1.md` |
| `tu-2.png` | G–L | 1024×1536 dọc | 4 cột × 6 hàng | `de-bai-phonics/tu-2.md` |
| `tu-3.png` | M–R | 1024×1536 dọc | 4 cột × 6 hàng | `de-bai-phonics/tu-3.md` |
| `tu-4.png` | S–X | 1024×1536 dọc | 4 cột × 6 hàng | `de-bai-phonics/tu-4.md` |
| `tu-5.png` | Y–Z | 1536×1024 ngang | 4 cột × 2 hàng | `de-bai-phonics/tu-5.md` |

Thứ tự ô (trái → phải, trên → dưới), từ, nghĩa và khung mẫu cần xem nằm trong từng đề bài. **Đúng thứ tự là bắt buộc**, vì máy cắt theo thứ tự đó.

## Cách làm

1. Đọc đề bài của tấm (ví dụ `de-bai-phonics/tu-1.md`).
2. Mở các tấm truyện được nêu ở cột "Xem mẫu", xem kỹ từng món ở khung 5–8.
3. Vẽ một ảnh theo đúng khổ và lưới, lưu vào `D:\VideWeb02\TiengAnhA1\image-phonics-1\tu-<số>.png`.
4. Tự kiểm tra: đủ ô, đúng thứ tự, mỗi ô một món, nền trắng, không chữ, giống món trong truyện.
5. Báo lại. **Không commit, không deploy.** Claude chạy `npm run phonics-tu` để cắt và đưa lên web.

Câu lệnh gọi Codex (mỗi lần một tấm):
**"Đọc LENH-PHONICS-HINH-TU.md và de-bai-phonics/tu-1.md, vẽ tấm tu-1"** (lần lượt tu-1 → tu-5).
