# Đặc tả 02: Làm giao diện hấp dẫn hơn

Trạng thái: **Đã làm cả 3 đợt** (2026-12-07). Code chính: `public/assets/js/fun.js`, `public/assets/app.css`; giải đấu ở `server/app.js` (bảng `weekly`).

## 1. Hiện trạng (chụp ngày 2026-12-07)

Giao diện gọn, dễ đọc nhưng giống một bảng công cụ hơn là một app học vui:

- **Màu đơn điệu**: gần như chỉ có xanh dương và xám; mọi chủ đề, trò chơi trông giống nhau; emoji nhỏ.
- **12 tab ngang hàng** trên thanh menu: người mới không biết bắt đầu từ đâu. Trên điện thoại menu bị tràn, nút Cài đặt rơi xuống dòng riêng.
- **Trang Hôm nay**: khách mở ra thấy ngay dải cảnh báo vàng to; 8 mẹo học là một khối chữ dày.
- **Lộ trình**: 41 ô xám chữ "khóa" xếp lưới; không có cảm giác đang đi trên một hành trình.
- **Trò chơi**: 37 nút chọn chủ đề chiếm nửa màn hình, 4 trò chơi nằm nhỏ phía dưới.
- **Thiếu phần thưởng**: chỉ có XP và chuỗi ngày; không cấp độ, huy hiệu, hiệu ứng chúc mừng hay âm thanh.

## 2. Đề xuất

### A. Giao diện

| # | Thay đổi | Mục đích |
|---|---|---|
| A1 | Gom 12 tab thành 4 nhóm: **Học** (Hôm nay, Lộ trình, Từ vựng, Ôn tập) · **Luyện** (Nghe, Chính tả, Phát âm, Truyện, Giao tiếp, Thi thử) · **Chơi** · **Xếp hạng**. Trên điện thoại: thanh tab cố định ở đáy màn hình. | Dễ định hướng, dùng một tay trên điện thoại |
| A2 | Mỗi chủ đề có màu riêng; emoji to trên nền màu; thẻ bo tròn, có bóng nhẹ, nảy khi bấm. | Tươi, phân biệt chủ đề nhanh |
| A3 | Trang Hôm nay: khối chính to "Bài hôm nay" với một nút bấm lớn; vòng mục tiêu và ngọn lửa chuỗi ngày nổi bật; dải khách thu nhỏ; mẹo học còn 1 "Mẹo của ngày". | Vào là biết làm gì |
| A4 | Lộ trình dạng **con đường uốn lượn**: mỗi ngày một nút tròn có emoji, ngày hiện tại nhấp nháy, ngày xong có sao vàng, cứ 10 ngày có một "trạm" ôn tập. | Cảm giác hành trình, muốn đi tiếp |
| A5 | Trang Trò chơi: 4 thẻ trò chơi to, nhiều màu lên đầu; chọn chủ đề bằng ô thả xuống. | Trò chơi là trọng tâm |
| A6 | Sửa thanh đầu trên điện thoại cho gọn một dòng. | Hết lỗi tràn |

### B. Động lực học

| # | Thay đổi | Mục đích |
|---|---|---|
| B1 | **Cấp độ** tính từ XP (Cấp 1 → 30), thanh tiến độ lên cấp; lên cấp có màn chúc mừng. | Mục tiêu ngắn, thấy mình tiến bộ |
| B2 | **Huy hiệu**: 3/7/30 ngày liên tiếp, 100/500/1000 từ, xong lộ trình, 10 trận thắng… Có trang "Bộ sưu tập". | Lý do quay lại |
| B3 | **Hiệu ứng**: pháo giấy khi xong bài/mục tiêu ngày, âm thanh đúng/sai (bật tắt được), chuỗi trả lời đúng liên tiếp (combo). | Vui, có phản hồi tức thì |
| B4 | **Nhiệm vụ hằng ngày**: 3 nhiệm vụ nhỏ thay đổi mỗi ngày (ví dụ: "Chơi 2 trò", "Ôn 10 từ"), thưởng XP. | Đa dạng hoạt động |
| B5 | **Giải đấu tuần**: chia người học theo hạng Đồng/Bạc/Vàng/Kim cương dựa trên bảng xếp hạng tuần; cuối tuần lên/xuống hạng. | Cạnh tranh vừa sức |

### C. Trải nghiệm lần đầu

| # | Thay đổi | Mục đích |
|---|---|---|
| C1 | Màn chào mừng 3 bước: chọn mục tiêu mỗi ngày → học thử 5 từ đầu tiên → mời đăng ký để lưu. | Giữ chân người mới |
| C2 | **Linh vật** riêng của app (nhân vật tự thiết kế, vẽ bằng SVG) xuất hiện khi chúc mừng, nhắc nhở. | Tạo cá tính, thân thiện |

## 3. Chi tiết đã làm

- Cấp độ: XP để lên cấp L→L+1 là `50 + 25×(L−1)`, tối đa cấp 30; danh hiệu đổi mỗi 5 cấp (Mầm non → Bậc thầy A1).
- Nhiệm vụ: 3 nhiệm vụ/ngày chọn cố định theo ngày + người dùng; mỗi nhiệm vụ +15 XP, xong cả 3 thêm rương +30 XP.
- Huy hiệu: 21 huy hiệu, lưu trong `state.flags['b:<id>']`. Người dùng cũ được ghi nhận âm thầm lần đầu, không bị chúc mừng dồn dập.
- Giải đấu: Đồng/Bạc/Vàng/Kim cương. Giải có từ 5 người: 20% đầu lên, 20% cuối xuống; ít hơn 5 người: hạng 1 lên. Tuần không học hoặc bỏ nhiều tuần: xuống 1 giải. Giải được tính khi người học lưu tiến độ lần đầu trong tuần mới.
- Menu: nhóm Học, Luyện, Chơi, Bảng vàng; từ 820px trở xuống menu chính nằm ở đáy màn hình.
- Âm thanh tạo bằng Web Audio (không cần file), tắt được trong Cài đặt.

## 4. Thứ tự đã đề nghị ban đầu

1. **Đợt 1**: A1, A2, A3, A6, B3 (đổi diện mạo rõ rệt nhất).
2. **Đợt 2**: A4, A5, B1, B2.
3. **Đợt 3**: B4, B5, C1, C2.

B1, B2, B4 lưu trong trạng thái tiến độ hiện có (`state`), không cần đổi API. B5 cần thêm bảng giải đấu trên máy chủ.
