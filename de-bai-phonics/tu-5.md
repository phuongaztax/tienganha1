# Bảng hình từ tu-5: chữ Y, Z

Cách gọi Codex: **"Đọc de-bai-phonics/tu-5.md và làm theo"**. Lưu **một** ảnh: `../image-phonics-1/tu-5.png` (1536×1024 (ngang)).

Mục đích: mỗi từ một hình riêng, rõ ràng, để web cắt ra dùng ở bảng phát âm và trò chơi (thay emoji, vì nhiều điện thoại không hiện emoji).

## Yêu cầu
- Một ảnh 1536×1024 (ngang), chia lưới đều **4 cột × 2 hàng = 8 ô**, đọc trái → phải, trên → dưới, đúng thứ tự bảng dưới.
- Mỗi ô **một món duy nhất**, đặt giữa ô, chiếm khoảng 70% ô, **nền trắng tinh**, không khung, không bóng đổ ra ngoài ô.
- Giữa các ô để **khe trắng rộng** (ít nhất 40px) để máy tự cắt; các món không chạm hoặc chồng lên nhau.
- **Không viết chữ, không nhãn tên** trong ô (riêng "six" vẽ số 6, "zero" vẽ số 0, "up" vẽ mũi tên chỉ lên).
- **Vẽ lại mới từng món, KHÔNG cắt hay ghép từ tranh truyện.** Mở khung ghi ở cột "Xem mẫu" trong `../image-phonics-1/<chữ>.png` và vẽ món đó **giống hoặc gần giống truyện tranh**: cùng phong cách 3D hoạt hình, cùng dáng, màu sắc, chi tiết, nét mặt (ví dụ con hải cẩu xám đốm, mặt cười như trong truyện).
- Chỉ vẽ món đó: bỏ phông cảnh, bỏ Kim, ông ngoại, drone, hộp các-tông và nhãn tên trên hộp. Được thêm bóng đổ nhẹ ngay dưới món cho có khối.
- Người, con vật: vẽ cả người/con, mặt vui, nhìn thẳng. Không đáng sợ, không vật sắc nhọn hướng vào người.
- Tự vẽ mới, không bắt chước nhân vật, hãng phim, họa sĩ hay bộ sách nào.

## Thứ tự 8 ô

| Ô | Từ | Nghĩa | Xem mẫu |
|---|---|---|---|
| 1 | **yo-yo** | cái yo-yo | `y.png` khung 5 (Yogurt Factory) |
| 2 | **yak** | bò Tây Tạng | `y.png` khung 6 (Yogurt Factory) |
| 3 | **yogurt** | sữa chua | `y.png` khung 7 (Yogurt Factory) |
| 4 | **yacht** | du thuyền | `y.png` khung 8 (Yogurt Factory) |
| 5 | **zipper** | khóa kéo | `z.png` khung 5 (Zoo Park) |
| 6 | **zero** | số không | `z.png` khung 6 (Zoo Park) |
| 7 | **zoo** | sở thú | `z.png` khung 7 (Zoo Park) |
| 8 | **zebra** | ngựa vằn | `z.png` khung 8 (Zoo Park) |

## Kiểm tra trước khi báo xong
- Đúng 8 ô, đúng thứ tự, mỗi ô một món, nền trắng, không chữ.
- **Không commit, không deploy.** Báo lại để Claude chạy `python tools/phonics-tu.py` đưa lên web.
