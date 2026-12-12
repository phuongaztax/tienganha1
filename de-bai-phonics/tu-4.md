# Bảng hình từ tu-4: chữ S, T, U, V, W, X

Cách gọi Codex: **"Đọc de-bai-phonics/tu-4.md và làm theo"**. Lưu **một** ảnh: `../image-phonics-1/tu-4.png` (1024×1536 (dọc)).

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
| 1 | **seal** | hải cẩu | `s.png` khung 5 (Sunflower Field) |
| 2 | **sun** | mặt trời | `s.png` khung 6 (Sunflower Field) |
| 3 | **soap** | xà phòng | `s.png` khung 7 (Sunflower Field) |
| 4 | **socks** | đôi tất | `s.png` khung 8 (Sunflower Field) |
| 5 | **turtle** | con rùa | `t.png` khung 5 (Treasure Island) |
| 6 | **tent** | cái lều | `t.png` khung 6 (Treasure Island) |
| 7 | **tiger** | con hổ | `t.png` khung 7 (Treasure Island) |
| 8 | **teacher** | cô giáo | `t.png` khung 8 (Treasure Island) |
| 9 | **umbrella** | cái ô | `u.png` khung 5 (Umbrella Town) |
| 10 | **up** | lên trên | `u.png` khung 6 (Umbrella Town) |
| 11 | **uncle** | chú, bác | `u.png` khung 7 (Umbrella Town) |
| 12 | **umpire** | trọng tài | `u.png` khung 8 (Umbrella Town) |
| 13 | **van** | xe tải nhỏ | `v.png` khung 5 (Volcano Island) |
| 14 | **vet** | bác sĩ thú y | `v.png` khung 6 (Volcano Island) |
| 15 | **vest** | áo gi-lê | `v.png` khung 7 (Volcano Island) |
| 16 | **violin** | đàn vi-ô-lông | `v.png` khung 8 (Volcano Island) |
| 17 | **wolf** | chó sói | `w.png` khung 5 (Whale Bay) |
| 18 | **web** | mạng nhện | `w.png` khung 6 (Whale Bay) |
| 19 | **water** | nước | `w.png` khung 7 (Whale Bay) |
| 20 | **watch** | đồng hồ đeo tay | `w.png` khung 8 (Whale Bay) |
| 21 | **fox** | con cáo | `x.png` khung 5 (X-mas Village) |
| 22 | **box** | cái hộp | `x.png` khung 6 (X-mas Village) |
| 23 | **six** | số sáu | `x.png` khung 7 (X-mas Village) |
| 24 | **wax** | sáp nến | `x.png` khung 8 (X-mas Village) |

## Kiểm tra trước khi báo xong
- Đúng 24 ô, đúng thứ tự, mỗi ô một món, nền trắng, không chữ.
- **Không commit, không deploy.** Báo lại để Claude chạy `python tools/phonics-tu.py` đưa lên web.
