# Lệnh cho Codex: vẽ hình từng từ Phonics Easy · Chặng 2 (Thung lũng Âm ngắn)

Web cần **mỗi từ một hình riêng** (89 từ của 8 vùng đất) cho bước Thẻ nhạc và các trò chơi.
Hiện web đang tạm cắt hình từ trang truyện (còn dính bong bóng "I see a…", phông cảnh, Kim), nên cần vẽ lại.

## Nguyên tắc
- **Vẽ lại mới, không cắt, không ghép từ tranh truyện.** Mỗi món phải **giống hoặc gần giống** món đó trong truyện tranh Chặng 2
  (`D:\VideWeb02\TiengAnhA1\image-phonics-2\1.png` … `8.png`, khung ghi trong đề bài): cùng phong cách 3D hoạt hình, dáng, màu, chi tiết, nét mặt.
  Người học nhìn hình là nhận ra "đây là cái mũ rơm ở Adventure Farm".
- Chỉ vẽ món đó: không phông cảnh, không Kim, ông, drone, bong bóng thoại, chữ. Được có bóng đổ nhẹ dưới món.
- **Nền trắng tinh, không chữ** (trừ số 10 của "ten", số 6 của "six").
- Từ chỉ hành động/tính chất (nap, sip, run, hug, hum, fun, wet, hot, red, in, big, mix, cut, pop, win, hit, dig) vẽ cảnh nhỏ thể hiện nghĩa, giống tranh truyện.
- Để tiết kiệm lượt vẽ: **24 từ trên một tấm dọc 1024×1536**, lưới 4 cột × 6 hàng, khe trắng rộng (≥ 40px) để máy tự cắt.

## 4 tấm cần vẽ

| Tấm | Số từ | Đề bài |
|---|---|---|
| `tu2-1.png` | 24 | `de-bai-phonics/tu2-1.md` |
| `tu2-2.png` | 24 | `de-bai-phonics/tu2-2.md` |
| `tu2-3.png` | 24 | `de-bai-phonics/tu2-3.md` |
| `tu2-4.png` | 17 (các ô sau để trắng) | `de-bai-phonics/tu2-4.md` |

Thứ tự ô, từ, nghĩa và khung truyện cần xem nằm trong từng đề bài. **Đúng thứ tự là bắt buộc**, vì máy cắt theo thứ tự đó.

## Cách làm
1. Đọc đề bài của tấm (ví dụ `de-bai-phonics/tu2-1.md`).
2. Mở các tấm truyện ở cột "Xem mẫu", xem kỹ từng món.
3. Vẽ một ảnh dọc 1024×1536, lưu vào `D:\VideWeb02\TiengAnhA1\image-phonics-2\tu2-<số>.png`.
4. Tự kiểm tra: đúng thứ tự, mỗi ô một món, nền trắng, không chữ, không bong bóng thoại, giống món trong truyện.
5. Báo lại. **Không commit, không deploy.** Claude chạy `npm run phonics-tu` để cắt và đưa lên web.

Câu lệnh gọi Codex (mỗi lần một tấm):
**"Đọc LENH-PHONICS-HINH-TU-2.md và de-bai-phonics/tu2-1.md, vẽ tấm tu2-1"** (lần lượt tu2-1 → tu2-4).
