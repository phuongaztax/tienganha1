# Bảng hình từ tu-2: chữ G, H, I, J, K, L

Cách gọi Codex: **"Đọc de-bai-phonics/tu-2.md và làm theo"**. Lưu **một** ảnh: `../image-phonics-1/tu-2.png` (1024×1536 (dọc)).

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
| 1 | **gorilla** | con khỉ đột | `g.png` khung 5 (Giant Cave) |
| 2 | **goat** | con dê | `g.png` khung 6 (Giant Cave) |
| 3 | **gift** | món quà | `g.png` khung 7 (Giant Cave) |
| 4 | **girl** | cô bé (búp bê) | `g.png` khung 8 (Giant Cave) |
| 5 | **horse** | con ngựa | `h.png` khung 5 (Harbor Town) |
| 6 | **hat** | cái mũ | `h.png` khung 6 (Harbor Town) |
| 7 | **house** | ngôi nhà (mô hình) | `h.png` khung 7 (Harbor Town) |
| 8 | **hot dog** | bánh mì xúc xích | `h.png` khung 8 (Harbor Town) |
| 9 | **insect** | côn trùng | `i.png` khung 5 (Ice Kingdom) |
| 10 | **ink** | mực | `i.png` khung 6 (Ice Kingdom) |
| 11 | **igloo** | nhà tuyết (mô hình) | `i.png` khung 7 (Ice Kingdom) |
| 12 | **iguana** | kỳ đà | `i.png` khung 8 (Ice Kingdom) |
| 13 | **jet** | máy bay (đồ chơi) | `j.png` khung 5 (Jungle Village) |
| 14 | **jam** | mứt | `j.png` khung 6 (Jungle Village) |
| 15 | **juice** | nước ép | `j.png` khung 7 (Jungle Village) |
| 16 | **jacket** | áo khoác | `j.png` khung 8 (Jungle Village) |
| 17 | **kangaroo** | con chuột túi | `k.png` khung 5 (Kangaroo Valley) |
| 18 | **key** | chìa khóa | `k.png` khung 6 (Kangaroo Valley) |
| 19 | **king** | nhà vua (đồ chơi) | `k.png` khung 7 (Kangaroo Valley) |
| 20 | **kite** | con diều | `k.png` khung 8 (Kangaroo Valley) |
| 21 | **lion** | sư tử | `l.png` khung 5 (Lighthouse Island) |
| 22 | **lamp** | cái đèn | `l.png` khung 6 (Lighthouse Island) |
| 23 | **leaf** | chiếc lá | `l.png` khung 7 (Lighthouse Island) |
| 24 | **lemon** | quả chanh | `l.png` khung 8 (Lighthouse Island) |

## Kiểm tra trước khi báo xong
- Đúng 24 ô, đúng thứ tự, mỗi ô một món, nền trắng, không chữ.
- **Không commit, không deploy.** Báo lại để Claude chạy `python tools/phonics-tu.py` đưa lên web.
