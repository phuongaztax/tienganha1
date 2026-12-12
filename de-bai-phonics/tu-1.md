# Bảng hình từ tu-1: chữ A, B, C, D, E, F

Cách gọi Codex: **"Đọc de-bai-phonics/tu-1.md và làm theo"**. Lưu **một** ảnh: `../image-phonics-1/tu-1.png` (1024×1536 (dọc)).

Mục đích: mỗi từ một hình riêng, rõ ràng, để web cắt ra dùng ở bảng phát âm và trò chơi (thay emoji, vì nhiều điện thoại không hiện emoji).

## Yêu cầu
- Một ảnh 1024×1536 (dọc), chia lưới đều **4 cột × 6 hàng = 24 ô**, đọc trái → phải, trên → dưới, đúng thứ tự bảng dưới.
- Mỗi ô **một món duy nhất**, đặt giữa ô, chiếm khoảng 70% ô, **nền trắng tinh**, không khung, không bóng đổ ra ngoài ô.
- Giữa các ô để **khe trắng rộng** (ít nhất 40px) để máy tự cắt; các món không chạm hoặc chồng lên nhau.
- **Không viết chữ, không nhãn tên** trong ô (riêng "six" vẽ số 6, "zero" vẽ số 0, "up" vẽ mũi tên chỉ lên).
- **Vẽ lại mới từng món, KHÔNG cắt hay ghép từ tranh truyện.** Mở khung ghi ở cột "Xem mẫu" trong `../image-phonics-1/<chữ>.png` và vẽ món đó **giống hoặc gần giống truyện tranh**: cùng phong cách 3D hoạt hình, cùng dáng, màu sắc, chi tiết, nét mặt (ví dụ con hải cẩu xám đốm, mặt cười như trong truyện).
- Chỉ vẽ món đó: bỏ phông cảnh, bỏ Kim, ông ngoại, drone, hộp các-tông và nhãn tên trên hộp. Được thêm bóng đổ nhẹ ngay dưới món cho có khối.
- Người, con vật: vẽ cả người/con, mặt vui, nhìn thẳng. Không đáng sợ, không vật sắc nhọn hướng vào người.
- Tự vẽ mới, không bắt chước nhân vật, hãng phim, họa sĩ hay bộ sách nào.

## Thứ tự 24 ô

| Ô | Từ | Nghĩa | Xem mẫu |
|---|---|---|---|
| 1 | **apple** | quả táo | `a.png` khung 5 (Apple Garden) |
| 2 | **ant** | con kiến | `a.png` khung 6 (Apple Garden) |
| 3 | **alligator** | cá sấu (đồ chơi) | `a.png` khung 7 (Apple Garden) |
| 4 | **axe** | cái rìu | `a.png` khung 8 (Apple Garden) |
| 5 | **bear** | gấu bông | `b.png` khung 5 (Bee Farm) |
| 6 | **bird** | con chim | `b.png` khung 6 (Bee Farm) |
| 7 | **bed** | cái giường | `b.png` khung 7 (Bee Farm) |
| 8 | **banana** | quả chuối | `b.png` khung 8 (Bee Farm) |
| 9 | **cat** | con mèo | `c.png` khung 5 (Castle Kingdom) |
| 10 | **cup** | cái tách | `c.png` khung 6 (Castle Kingdom) |
| 11 | **car** | ô tô (đồ chơi) | `c.png` khung 7 (Castle Kingdom) |
| 12 | **computer** | máy tính | `c.png` khung 8 (Castle Kingdom) |
| 13 | **dog** | con chó | `d.png` khung 5 (Desert Village) |
| 14 | **desk** | cái bàn làm việc | `d.png` khung 6 (Desert Village) |
| 15 | **doll** | búp bê | `d.png` khung 7 (Desert Village) |
| 16 | **duck** | con vịt | `d.png` khung 8 (Desert Village) |
| 17 | **egg** | quả trứng | `e.png` khung 5 (Elephant Park) |
| 18 | **elbow** | khuỷu tay | `e.png` khung 6 (Elephant Park) |
| 19 | **envelope** | phong bì | `e.png` khung 7 (Elephant Park) |
| 20 | **elephant** | con voi | `e.png` khung 8 (Elephant Park) |
| 21 | **fish** | con cá | `f.png` khung 5 (Flower Garden) |
| 22 | **fan** | cái quạt | `f.png` khung 6 (Flower Garden) |
| 23 | **farm** | nông trại (mô hình) | `f.png` khung 7 (Flower Garden) |
| 24 | **fork** | cái nĩa | `f.png` khung 8 (Flower Garden) |

## Kiểm tra trước khi báo xong
- Đúng 24 ô, đúng thứ tự, mỗi ô một món, nền trắng, không chữ.
- **Không commit, không deploy.** Báo lại để Claude chạy `python tools/phonics-tu.py` đưa lên web.
