# Đặc tả 01: Tài khoản, tiến độ học, điểm và xếp hạng

Trạng thái: **Đã làm** (2026-12-07), trừ quên mật khẩu. Công nghệ: Node.js + SQLite, đăng nhập bằng email + mật khẩu.

## 1. Mục tiêu

Người học đăng nhập vào website (không qua WordPress). Hệ thống lưu thông tin học, điểm (XP) và tính thứ hạng giữa các người học.

## 2. Đối tượng

| Vai trò | Mô tả |
|---|---|
| Khách | Chưa đăng nhập. Học được bình thường, tiến độ lưu trên trình duyệt (localStorage). Không có trên bảng xếp hạng. |
| Người học | Đã đăng nhập. Tiến độ lưu trên máy chủ, có tên trên bảng xếp hạng. |
| Quản trị | (Giai đoạn sau) Xem danh sách người học, khóa tài khoản. |

## 3. Chức năng

### 3.1 Tài khoản

- **Đăng ký**: tên hiển thị, email, mật khẩu (tối thiểu 8 ký tự). Email không trùng.
- **Đăng nhập / đăng xuất**: bằng email + mật khẩu. Phiên đăng nhập giữ trong cookie `HttpOnly`, `Secure`, `SameSite=Lax`.
- **Quên mật khẩu** (*đã làm*): gửi liên kết đặt lại qua email (SMTP, `server/mail.js`), hiệu lực 30 phút, dùng một lần.
- **Hồ sơ**: đổi tên hiển thị (là tên xuất hiện trên bảng xếp hạng), đổi mật khẩu. Đổi mật khẩu thì các thiết bị khác bị đăng xuất.
- Mật khẩu lưu dạng băm (scrypt). Đăng nhập sai 10 lần trong 15 phút (theo IP + email) thì tạm khóa; mỗi IP tạo tối đa 10 tài khoản mỗi giờ.
- Phiên đăng nhập hiệu lực 30 ngày.

### 3.2 Ghi lại thông tin học

Giữ nguyên cấu trúc trạng thái của bản cũ (`core.js`) để tái dùng giao diện:

| Trường | Ý nghĩa |
|---|---|
| `xp` | Tổng điểm kinh nghiệm |
| `streak`, `lastDay` | Chuỗi ngày học liên tiếp, ngày học gần nhất |
| `day` | Điểm theo từng ngày (`{ "YYYY-MM-DD": số XP }`) |
| `learned` | Từ đã học, hộp ôn tập Leitner |
| `done`, `fin` | Bài/ngày trong lộ trình đã hoàn thành |
| `goal`, `rate`, `voice` | Cài đặt: mục tiêu XP/ngày, tốc độ đọc, giọng đọc |

Hành vi:

- Mỗi khi được cộng XP, trình duyệt lưu ngay vào localStorage và gửi lên máy chủ sau ~1,5 giây (gộp nhiều lần cộng).
- Khi đăng nhập: so sánh tiến độ trên máy chủ và tiến độ khách trên máy, **lấy bản có XP cao hơn**, rồi xóa bản khách.
- Mất mạng: vẫn học được, đồng bộ lại khi có mạng.

### 3.3 Điểm (XP)

- Điểm được cộng khi hoàn thành hoạt động (học từ, trò chơi, nghe, chính tả, truyện, ôn tập…), mức điểm theo quy tắc hiện có trong các file `views-*.js`.
- **Điểm tuần** = tổng `day` của các ngày trong tuần hiện tại (tuần bắt đầu thứ Hai, giờ Việt Nam UTC+7).
- Chống gian lận cơ bản (như bản cũ): mỗi lần lưu, tổng XP không được tăng quá **5.000** so với lần trước; điểm tuần không vượt tổng XP; streak tối đa 3.650.

### 3.4 Xếp hạng

- Hai bảng: **Tuần này** và **Mọi thời đại**.
- Hiển thị top **50**: hạng, tên hiển thị, điểm, chuỗi ngày.
- Luôn hiển thị **hạng của tôi** kể cả khi ngoài top 50 (hạng = số người có điểm cao hơn + 1).
- Người có 0 điểm không xuất hiện.
- Bằng điểm: ai đạt điểm đó trước xếp trên.

## 4. API

| Phương thức | Đường dẫn | Mô tả |
|---|---|---|
| POST | `/api/auth/register` | Đăng ký `{ name, email, password, agree: true }` (bắt buộc đồng ý điều khoản, lưu `terms_ver`, `terms_at`) → đăng nhập luôn |
| POST | `/api/auth/login` | Đăng nhập `{ email, password }` |
| POST | `/api/auth/logout` | Đăng xuất |
| POST | `/api/auth/forgot` | Quên mật khẩu `{ email }`: gửi link qua email (luôn trả 200; 503 nếu chưa cấu hình SMTP) |
| POST | `/api/auth/reset` | Đặt mật khẩu mới `{ token, password }` từ link trong email → đăng xuất mọi thiết bị, đăng nhập luôn |
| GET | `/api/auth/me` | Người đang đăng nhập (hoặc `null`) |
| POST | `/api/account/profile` | Đổi tên hiển thị `{ name }` |
| POST | `/api/account/password` | Đổi mật khẩu `{ current, next }` |
| POST | `/api/account/terms` | Đồng ý phiên bản điều khoản hiện hành `{ agree: true }` (tài khoản cũ, hoặc khi điều khoản đổi) |
| POST | `/api/account/delete` | Xóa tài khoản và mọi dữ liệu `{ password }`, xóa cookie |
| POST | `/api/visit` | Đếm lượt truy cập ẩn danh `{ first, fresh }` (không lưu IP) |
| GET | `/api/admin/stats` | Quản trị: số liệu tổng hợp 30 ngày (chỉ email trong `ADMIN_EMAILS`) |
| GET | `/api/admin/users` | Quản trị: danh sách tài khoản `?q=&offset=` |
| POST | `/api/admin/user` | Quản trị: `{ id, action: lock, unlock hoặc delete }` |
| GET | `/api/progress` | Lấy tiến độ |
| POST | `/api/progress` | Lưu tiến độ `{ state, xp, week, weekXp, streak, lastDay }` (tối đa 300 KB) |
| GET | `/api/leaderboard?period=week\|all&week=YYYY-MM-DD` | Top 50 + hạng của tôi |

## 5. Dữ liệu

- `users`: id, email (duy nhất, chữ thường), password_hash, display_name, status, created_at.
- `sessions`: token_hash (SHA-256), user_id, created_at, expires_at.
- `progress`: user_id, state (JSON), xp, xp_at, week_id, week_xp, week_xp_at, streak, last_day, updated_at.
  `xp_at` / `week_xp_at` là lúc đạt điểm hiện tại, dùng để xếp ai đạt trước lên trên khi bằng điểm.
- `password_resets`: `token_hash` (SHA-256), `user_id`, `created_at`, `expires_at` (30 phút); xóa khi dùng hoặc khi yêu cầu link mới.

## 6. Giao diện

- `core.js`: cấu hình `window.TA1` do máy chủ Node chèn vào `index.html`; gọi `/api/...` bằng cookie phiên.
- Hộp thoại đăng nhập / đăng ký trong app; mục "Tài khoản" trong Cài đặt (đổi tên, đổi mật khẩu).
- Khi đóng tab, phần tiến độ chưa gửi được gửi ngay.

## 7. Câu hỏi mở

1. Có thêm đăng nhập bằng Google không?
2. Có cần xác minh email khi đăng ký không?
3. Dịch vụ gửi email (cho quên mật khẩu)?
4. Nơi triển khai (hosting) và tên miền?
5. Có cần trang quản trị không?
