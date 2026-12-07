# Tiếng Anh A1 Mỗi Ngày

Ứng dụng học tiếng Anh A1 cho người Việt: 1.094 từ có hình, phiên âm, giọng đọc AI; lộ trình 41 ngày; trò chơi; nghe hiểu; chép chính tả; truyện ngắn; giao tiếp; phát âm; ôn tập; gia sư AI; bảng xếp hạng.

## Bản web độc lập (mới, không cần WordPress)

Cần Node.js 22.13 trở lên.

```bash
npm start      # mở http://localhost:3000
npm test       # kiểm thử API
```

Người học đăng ký/đăng nhập bằng email + mật khẩu; tiến độ, điểm và bảng xếp hạng lưu trong SQLite (`server/data/app.db`).
Mã nguồn: `server/` (máy chủ), `public/` (giao diện). Chi tiết cho lập trình viên xem `CLAUDE.md`.

Phần dưới đây mô tả **bản WordPress cũ** (giữ lại để tham khảo).

## Cấu trúc thư mục (bản WordPress cũ)

```
tieng-anh-a1-vscode/
├─ index.html                ← trang chạy thử trên máy
├─ README.md
├─ .vscode/extensions.json   ← gợi ý cài Live Server
└─ tieng-anh-a1/             ← chính là plugin WordPress
   ├─ tieng-anh-a1.php       ← phần máy chủ: đăng nhập, lưu tiến độ, xếp hạng, gia sư AI
   ├─ uninstall.php
   ├─ readme.txt
   └─ assets/
      ├─ app.css             ← toàn bộ giao diện
      ├─ data/
      │  ├─ vocab-1.js, vocab-2.js, vocab-3.js  ← từ vựng (từ|phiên âm|nghĩa|câu ví dụ|dịch)
      │  ├─ images.js        ← hình minh họa cho từng từ
      │  └─ content.js       ← hội thoại, phát âm, truyện ngắn, mẹo học
      └─ js/
         ├─ core.js          ← dữ liệu, tiến độ, giọng đọc, khung giao diện
         ├─ views-learn.js   ← Hôm nay, Lộ trình, Từ vựng, Ôn tập
         ├─ views-play.js    ← Nghe hiểu, Trò chơi, Chính tả, Phát âm
         └─ views-social.js  ← Truyện, Giao tiếp, Gia sư AI, Xếp hạng (file nạp cuối)
```

## Chạy thử trên máy

1. Mở VS Code → File → Open Folder → chọn thư mục `tieng-anh-a1-vscode`.
2. Cài tiện ích **Live Server** (VS Code sẽ tự gợi ý ở góc phải dưới).
3. Bấm chuột phải vào `index.html` → **Open with Live Server**. Trình duyệt mở app, sửa file nào lưu lại là trang tự tải lại.

Không cài Live Server thì nhấp đúp `index.html` để mở bằng Chrome hoặc Edge cũng chạy được.

Khi chạy thử trên máy: tiến độ lưu trong trình duyệt; đăng nhập, bảng xếp hạng chung và gia sư AI chỉ hoạt động khi cài lên WordPress.

## Sửa nội dung thường gặp

- **Thêm hoặc sửa từ**: mở `assets/data/vocab-*.js`, mỗi dòng một từ theo dạng `từ|/phiên âm/|nghĩa|câu ví dụ|dịch câu`. Thêm từ mới thì thêm hình tương ứng trong `images.js` (dạng `từ=emoji;`).
- **Thêm truyện, hội thoại**: mở `assets/data/content.js`.
- **Đổi màu, phông chữ**: các biến màu ở đầu `assets/app.css` (`--accent`, `--hl`…).

## Đưa lên WordPress

1. Nén **riêng thư mục** `tieng-anh-a1` (bên trong) thành `tieng-anh-a1.zip`.
2. WordPress → Plugin → Cài mới → Tải plugin lên → chọn file zip → Kích hoạt (cập nhật thì chọn "Thay thế bản hiện tại").
3. Tạo một trang, chèn mã `[tieng_anh_a1]`.
4. Mỗi lần sửa CSS/JS, tăng số `TA1_VERSION` trong `tieng-anh-a1.php` để trình duyệt học viên tải bản mới.
