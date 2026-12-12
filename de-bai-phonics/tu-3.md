# Bảng hình từ tu-3: chữ M, N, O, P, Q, R

Cách gọi Codex: **"Đọc de-bai-phonics/tu-3.md và làm theo"**. Lưu **một** ảnh: `../image-phonics-1/tu-3.png` (1024×1536 (dọc)).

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
| 1 | **monkey** | con khỉ | `m.png` khung 5 (Mountain Village) |
| 2 | **milk** | sữa | `m.png` khung 6 (Mountain Village) |
| 3 | **money** | tiền | `m.png` khung 7 (Mountain Village) |
| 4 | **mouse** | con chuột | `m.png` khung 8 (Mountain Village) |
| 5 | **nut** | hạt dẻ | `n.png` khung 5 (Night Safari) |
| 6 | **net** | cái vợt lưới | `n.png` khung 6 (Night Safari) |
| 7 | **nest** | cái tổ | `n.png` khung 7 (Night Safari) |
| 8 | **nose** | cái mũi | `n.png` khung 8 (Night Safari) |
| 9 | **octopus** | con bạch tuộc | `o.png` khung 5 (Ocean World) |
| 10 | **ox** | con bò đực | `o.png` khung 6 (Ocean World) |
| 11 | **olive** | quả ô-liu | `o.png` khung 7 (Ocean World) |
| 12 | **ostrich** | đà điểu | `o.png` khung 8 (Ocean World) |
| 13 | **peach** | quả đào | `p.png` khung 5 (Penguin Island) |
| 14 | **pen** | cái bút | `p.png` khung 6 (Penguin Island) |
| 15 | **panda** | gấu trúc | `p.png` khung 7 (Penguin Island) |
| 16 | **pineapple** | quả dứa | `p.png` khung 8 (Penguin Island) |
| 17 | **queen** | nữ hoàng | `q.png` khung 5 (Queen's Castle) |
| 18 | **quiz** | câu đố, bài kiểm tra | `q.png` khung 6 (Queen's Castle) |
| 19 | **quilt** | chăn bông | `q.png` khung 7 (Queen's Castle) |
| 20 | **question** | câu hỏi | `q.png` khung 8 (Queen's Castle) |
| 21 | **rabbit** | con thỏ | `r.png` khung 5 (Rainbow Valley) |
| 22 | **rose** | hoa hồng | `r.png` khung 6 (Rainbow Valley) |
| 23 | **rice** | gạo, cơm | `r.png` khung 7 (Rainbow Valley) |
| 24 | **robot** | người máy | `r.png` khung 8 (Rainbow Valley) |

## Kiểm tra trước khi báo xong
- Đúng 24 ô, đúng thứ tự, mỗi ô một món, nền trắng, không chữ.
- **Không commit, không deploy.** Báo lại để Claude chạy `python tools/phonics-tu.py` đưa lên web.
