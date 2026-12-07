# CLAUDE.md

Hướng dẫn cho Claude Code khi làm việc trong dự án này.

## Tổng quan

**Tiếng Anh A1 Mỗi Ngày**: website học tiếng Anh trình độ A1 và A2 cho người Việt, **chạy độc lập, không phụ thuộc WordPress**.
Người học đăng nhập bằng email + mật khẩu; tiến độ, điểm (XP) và thứ hạng lưu trên máy chủ.

## Công nghệ

- Máy chủ: **Node.js ≥ 22.13** (ESM), chỉ dùng module có sẵn: `node:http`, `node:sqlite`, `node:crypto`. **Không có thư viện ngoài**, đừng thêm khi chưa được đồng ý.
- Cơ sở dữ liệu: **SQLite**, file mặc định `server/data/app.db`.
- Giao diện: HTML/CSS/JavaScript thuần, không build step. Các file JS là script thường (không phải module), dùng chung đối tượng `window.TA1APP`.

## Lệnh

```bash
npm start       # chạy máy chủ: http://localhost:3000
npm run dev     # chạy và tự khởi động lại khi sửa code máy chủ
npm test        # kiểm thử API (node:test)
npm run tranh   # cắt ảnh truyện tranh trong tranh-truyen/ thành từng trang
```

Cấu hình qua biến môi trường hoặc file `.env` (mẫu: `.env.example`).

## Cấu trúc thư mục

```
tieng-anh-a1-vscode/
├─ CLAUDE.md · README.md · package.json · .env.example
├─ docs/specs/               ← đặc tả
├─ server/
│  ├─ server.js              ← khởi động, đọc biến môi trường
│  ├─ app.js                 ← toàn bộ API + phục vụ file tĩnh + chèn cấu hình vào index.html
│  ├─ auth.js                ← băm mật khẩu (scrypt), mã phiên, giới hạn số lần thử
│  ├─ db.js                  ← mở SQLite, tạo bảng
│  └─ data/                  ← file CSDL (không đưa lên Git)
├─ public/                   ← mọi thứ trình duyệt tải về
│  ├─ index.html             ← có chỗ <!--TA1_CFG--> để máy chủ chèn window.TA1
│  └─ assets/
│     ├─ app.css
│     ├─ data/               ← A1: vocab-1..3.js, content.js · A2: vocab-a2-*.js, content-a2.js · grammar.js · images.js, story-pics.js, scene-bg.js, emoji-img.js
│     ├─ img/emoji/          ← hình 3D Microsoft Fluent Emoji (.webp 192px, giấy phép MIT, xem LICENSE)
│     └─ js/                 ← core.js, fun.js, views-learn.js, views-play.js, views-grammar.js, views-social.js
├─ tests/                    ← *.test.js
├─ .claude/                  ← settings.json; agents/ commands/ skills/ hooks/ rules/ (đang trống)
│
│  ── Bản cũ (WordPress), chỉ để tham khảo, không sửa ──
├─ index.html
└─ tieng-anh-a1/
```

## Kiến trúc

- `GET /` trả `public/index.html`, chèn `window.TA1 = { rest, loggedIn, userId, userName, userEmail, title, tutor }`.
- API dưới `/api/` (chi tiết trong đặc tả 01). Lỗi trả `{ code, message }`, `message` bằng tiếng Việt để hiện thẳng cho người dùng.
- Phiên đăng nhập: cookie `ta1_sid` (HttpOnly, SameSite=Lax, Secure khi production); bảng `sessions` chỉ lưu SHA-256 của mã.
- Chống CSRF: API ghi bắt buộc `Content-Type: application/json` và kiểm tra header `Origin`.
- Giao diện lưu tiến độ vào localStorage ngay, rồi gửi `POST /api/progress` sau 1,5 giây (`core.js` → `scheduleRemote`/`flush`).
- Khi đăng nhập: tiến độ trên máy chủ và tiến độ khách được so sánh, giữ bản nhiều XP hơn (`loadRemote`).

## Quy ước

- Giao diện, thông báo lỗi, chú thích code: tiếng Việt.
- Trình độ: `core.js` đọc `localStorage['ta1-level']` ('a1' | 'a2', mặc định a1) rồi đặt `A.LV`/`A.LVN`; `A.TOPICS`, `A.ALLW`, `A.STORIES`, `A.DIALOGUES`, `A.PRON` chỉ chứa nội dung của trình độ đang học (`A.BYLV` có cả hai). `A.WMAP`, `A.TMAP`, `A.BY_EN` gồm mọi trình độ (ôn tập, tra từ). Đổi trình độ bằng `A.setLevel(lv)`: lưu tiến độ rồi tải lại trang. Lộ trình mỗi trình độ có thứ tự riêng (`ORDER_A1`/`ORDER_A2` trong `views-learn.js`). Bộ đếm dùng cho ngày ôn tập phải tách theo trình độ bằng `A.LK(khóa)` (vd `A.bump(A.LK('quizAll'))`).
- Nội dung A2: từ vựng `window.A2_RAW` (id chủ đề bắt đầu bằng `a2-`, **không trùng từ đã có ở A1**), hội thoại/truyện/phát âm/mẹo: `A2_DIALOGUES`, `A2_STORIES`, `A2_PRON`, `A2_TIPS` và tranh truyện A2 trong `content-a2.js` (nạp sau `story-pics.js`). Id truyện, hội thoại A2 bắt đầu bằng `a2-`.
- Thứ tự nạp JS: data → `core.js` → `fun.js` → `views-learn.js` → `views-play.js` → `views-grammar.js` → `views-social.js` (file cuối gọi `A.mount`).
- Ngữ pháp (`data/grammar.js`, màn hình `views-grammar.js`, menu Học → Ngữ pháp): `A1_GRAMMAR` / `A2_GRAMMAR`, mỗi bài `{id, ic, title, sum, rules:[…**đậm**…], table?, ex:[[en, vi]…], q:[[câu có ___, [lựa chọn…], vị trí đúng, giải thích]…]}`, đúng 6 câu, mỗi câu một chỗ `___`. Id bài A1 bắt đầu `g-`, A2 bắt đầu `g2-`. Xong bài (đúng ≥ 5/6) ghi `A.S.fin['gram:'+id]`. Bài ngữ pháp không gắn vào lộ trình.
- `fun.js` bọc `A.save`, `A.addXp`, `A.learn` để tính nhiệm vụ, huy hiệu, lên cấp. Khi thêm hoạt động mới: gọi `A.answer(đúng/sai)` cho mỗi câu trả lời và `A.track(loại)` khi xong hoạt động.
- Màu chủ đề: `A.tstyle(topicId)` trả về biến CSS `--tc`/`--tcs`; mục mới trong menu thêm vào `VIEWS` và `GROUPS` trong `core.js`.
- Nút đăng nhập/đăng ký/đăng xuất: dùng thuộc tính `data-auth="login|register|logout"`, không viết link riêng.
- Truyện ngắn (`A1_STORIES` trong `content.js`): `{id, ic, title, vi, topics, s:[[en, vi]…], q:[[hỏi, [đáp án…], vị trí đúng]…]}`. Truyện mới nên có `bonus:1` (đọc thêm): truyện không có `bonus` được gắn vào lộ trình theo chủ đề, thêm vào sẽ đổi nhiệm vụ của những ngày người học đã xong. Mỗi truyện cần tranh trong `data/story-pics.js`: mỗi câu một chuỗi `nền|nhân vật chính|đồ vật phụ` (nền vẽ bằng SVG trong `data/scene-bg.js`; emoji cách nhau bằng dấu cách). Emoji hiện bằng hình 3D nếu có trong `data/emoji-img.js`, không thì dùng emoji của máy; dùng emoji mới thì tải thêm hình Fluent tương ứng vào `img/emoji/`. Tranh vẽ thật (ChatGPT…): lưu ảnh nhiều khung vào `tranh-truyen/<id>.png` (câu lệnh mẫu: `tranh-truyen/CAU-LENH-VE.md`), chạy `npm run tranh` (`tools/cat-tranh.mjs`, cần Chrome) để cắt thành `img/stories/<id>/<trang>.webp` và cập nhật `data/story-img.js`; có ảnh thật thì web dùng ảnh thay tranh ghép. Nút "Tải PDF" dựng bản in (`A.buildPrint`) rồi gọi hộp thoại in của trình duyệt.
- Dữ liệu từ vựng: mỗi dòng `từ|/phiên âm/|nghĩa|câu ví dụ|dịch câu|hình`; trường hình (emoji) không bắt buộc, A1 lấy hình từ `images.js` (`từ=emoji;`).
- Mọi câu SQL dùng tham số `?`, không ghép chuỗi từ dữ liệu người dùng.
- Khóa API, mật khẩu, file `.env`, file CSDL không đưa vào mã nguồn hay Git.
- Sửa API thì cập nhật `tests/api.test.js` và chạy `npm test`.

## Triển khai

- Chạy thật: https://tienganha1.soft-az.online (VPS Ubuntu 22.04, 1 GB RAM). Máy chủ **dùng chung với dự án khác** (caulongaz, coffeepos chạy bằng Docker): không cài Nginx, không đụng cổng 80/443.
- Ứng dụng: dịch vụ systemd `tienganha1`, người dùng `tienganh`, mã ở `/opt/tienganha1/app`, `.env` ở đó (`HOST=172.18.0.1`, `PORT=3010`). CSDL `/var/lib/tienganha1/app.db`, sao lưu 2h30 hằng ngày vào `/var/backups/tienganha1` (giữ 14 ngày).
- HTTPS: Caddy của caulongaz (container `caulongaz-caddy-1`) chuyển tên miền tới `172.18.0.1:3010`; khối cấu hình nằm cuối `/opt/caulongaz/deploy/Caddyfile`. Sửa xong: `docker exec caulongaz-caddy-1 caddy reload --config /etc/caddy/Caddyfile --adapter caddyfile`.
- Cập nhật bản mới (sau khi push lên GitHub): `bash /opt/tienganha1/app/deploy/update.sh` trên máy chủ (tự sao lưu trước).
- Cài mới trên máy chủ khác: `deploy/setup.sh` (mặc định cài Nginx + Let's Encrypt; `PROXY=none` nếu đã có proxy).

## Đặc tả

- [01: Tài khoản, tiến độ học, điểm và xếp hạng](docs/specs/01-tai-khoan-tien-do-xep-hang.md): đã làm, trừ quên mật khẩu.
- [02: Làm giao diện hấp dẫn hơn](docs/specs/02-giao-dien-hap-dan.md): đã làm (linh vật, cấp độ, huy hiệu, nhiệm vụ, giải đấu, menu mới).
- [03: Tạo truyện ngắn có tranh bằng Gemini](docs/specs/03-tao-truyen-bang-gemini.md): tạm dừng (cần khóa API trả phí; đã chọn làm tranh miễn phí bằng hình 3D + nền SVG).

## Chưa làm

- Quên mật khẩu qua email (cần chọn dịch vụ gửi mail).
- Gia sư AI (bản cũ gọi API Anthropic từ PHP; cần chuyển sang `server/`).
- Trang quản trị.
