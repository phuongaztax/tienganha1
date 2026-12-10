# Học Tiếng Anh Easy (hoctienganheasy.com)

Web học tiếng Anh miễn phí cho người Việt: người lớn A1 → C2, trẻ em Bé Mầm Tí Hon (3–5 tuổi) → Starters → Flyers, luyện thi TOEIC 990, tiếng Anh chuyên ngành Kế toán.
Có từ vựng kèm hình, lộ trình theo ngày, trò chơi, nghe, chính tả, phát âm, truyện tranh, giao tiếp, ngữ pháp, thi thử, đổi quà và bảng xếp hạng.

Chạy thật: https://hoctienganheasy.com (tên cũ https://tienganha1.soft-az.online tự chuyển sang, mang theo tiến độ)

```bash
npm start       # mở http://localhost:3000 (cần Node.js 22.13+)
npm test        # kiểm thử API
npm run de-bai  # xuất đề bài vẽ tranh cho Codex
npm run trang   # đưa tranh Codex vẽ lên web
npm run de-bai-nen # xuất đề bài vẽ hình nền học từ vựng cho Codex
npm run hinh-nen   # đưa hình nền Codex vẽ lên web
npm run de-bai-to-mau # xuất đề bài vẽ tranh tô màu cho Codex
npm run to-mau     # đưa tranh tô màu Codex vẽ lên web
```

## Sửa gì, ở đâu

Muốn sửa phần nào thì gọi đúng thư mục đó, vd "sửa từ vựng trong `data/movers`".

### Nội dung học: `public/assets/data/`

| Thư mục | Chứa gì |
|---|---|
| `a1/` | A1: từ vựng `vocab-1..3.js`, hội thoại + truyện + phát âm + mẹo `content.js`, đề thi thử `exam-a1.js` |
| `a2/` · `b1/` · `b2/` · `c1/` · `c2/` | Như A1: `vocab-<trình độ>-1..2.js`, `content-<trình độ>.js`, đề thi thử `exam-<trình độ>.js` (A2 Key, B1 Preliminary, B2 First, C1 Advanced, C2 Proficiency) |
| `ke-toan/` | Chuyên ngành Kế toán (một trình độ, 11 chặng cơ bản → nâng cao): `vocab-kt.js`, `content-kt.js`, `exam-kt.js` (chặng 1–4), `vocab-kt-2.js`, `content-kt-2.js`, `exam-kt-2.js` (chặng 5–8) |
| `pre/` | Bé Mầm Tí Hon (Pre-Starters, 3–5 tuổi): `vocab-pre.js` (8 chủ đề, mỗi từ có emoji), `content-pre.js` (giai đoạn, vè, câu lệnh vận động, gợi ý cho bố mẹ) |
| `starters/` · `movers/` · `flyers/` | Trẻ em: `vocab-*.js`, `content-*.js`, đề thi thử `exam-*.js` |
| `toeic/` | TOEIC 990: `vocab-toeic-1..2.js` (nền tảng 600), `vocab-toeic-3..4.js` (nâng cao 750–990), `content-toeic.js`, đề thi thử `exam-toeic.js` |
| `ngu-phap/` | Ngữ pháp: Unit 1–145 `grammar-units*.js`, bài nền tảng `grammar.js`, nhãn trình độ `grammar-levels.js` |
| `chung/` | Dùng cho mọi trình độ: hình cho từ A1 `images.js`, tranh ghép truyện `story-pics.js`, nền tranh `scene-bg.js`, bảng hình 3D `emoji-img.js`, danh sách truyện có tranh vẽ `story-img.js` (công cụ tự tạo, đừng sửa tay), **thông tin kỳ thi thật** (đối tượng, lệ phí, đăng ký…) `exam-info.js` |

Mỗi dòng từ vựng: `từ|/phiên âm/|nghĩa|câu ví dụ|dịch câu|emoji`.

`vocab-<trình độ>-ox.js` (A1–C1): từ Oxford 3000/5000 còn thiếu, chia gói 20 từ theo loại từ; lộ trình tự thêm thành các chặng "Từ cốt lõi Oxford" ở cuối. Hiện web phủ 4954/4956 từ Oxford 3000/5000.

### Giao diện: `public/assets/js/` (mỗi file là một nhóm màn hình)

| File | Màn hình |
|---|---|
| `core.js` | Khung chung: danh sách trình độ, menu, lưu tiến độ, giọng đọc |
| `fun.js` | Linh vật, cấp độ, huy hiệu, nhiệm vụ, chào người mới, màn Thành tích |
| `views-learn.js` | Hôm nay, Lộ trình (thứ tự ngày học), Từ vựng, Ôn tập |
| `views-play.js` | Trò chơi, Nghe hiểu, Chính tả, Phát âm |
| `views-grammar.js` | Ngữ pháp |
| `views-exam.js` | Thi thử |
| `views-shop.js` | Đổi quà |
| `views-wall.js` | Đổi quà → Hình nền (ghép từ vựng lên ảnh, tải PNG) |
| `views-admin.js` | Quản trị: thống kê người dùng, lượt truy cập, khóa/xóa tài khoản (chỉ email trong `ADMIN_EMAILS`) |
| `views-color.js` | Chơi → Tô màu (thùng sơn, đầu bút, bảng màu có tên tiếng Anh) |
| `views-kids.js` | Học → Bé Mầm Tí Hon: trang bố mẹ `#be-mam` và Chế độ bé toàn màn hình (khám phá tranh, nghe chọn, vè, làm theo, lật hình, sổ sticker, hẹn giờ) |
| `views-abc.js` | Học → Chữ cái & phiên âm (bảng chữ cái, 44 âm IPA, quy tắc cần nhớ, luyện tập) |
| `views-help.js` | Hướng dẫn, Điều khoản sử dụng, Chính sách bảo vệ dữ liệu cá nhân (đổi nội dung đáng kể: tăng `TERMS_VER` ở đây và trong `server/app.js`) |
| `views-social.js` | Truyện ngắn, Giao tiếp, Xếp hạng |

Màu sắc, phông chữ, bố cục: `public/assets/app.css`. Trang gốc và thứ tự nạp file: `public/index.html`.

### Hình ảnh: `public/assets/img/`

- `emoji/`: hình 3D Microsoft Fluent Emoji (.webp).
- `stories/<id truyện>/`: tranh truyện đã vẽ (công cụ tự tạo).

### Tranh truyện (Codex vẽ)

| Thư mục | Chứa gì |
|---|---|
| `de-bai-tranh/<trình độ>/` | Đề bài vẽ cho từng truyện, tạo bằng `npm run de-bai` |
| `data/chung/coloring.js` | Tranh tô màu (mức, cảnh, từ vựng) và 8 bảng màu; đề bài Codex ở `de-bai-to-mau/` (`npm run de-bai-to-mau`), ảnh gốc `to-mau/<id>.png`, chuyển bằng `npm run to-mau` |
| `data/chung/alphabet.js` | Bảng chữ cái, 44 âm IPA, ký hiệu phiên âm, cách đọc đuôi -s/-ed |
| `data/chung/wallpapers.js` | Danh sách hình nền (phong cách, cảnh, từ vựng); đề bài Codex ở `de-bai-hinh-nen/` (`npm run de-bai-nen`), ảnh gốc `hinh-nen/<id>/` |
| `truyen-ngan-<trình độ>/<id>/` | Ảnh gốc Codex vẽ (không lên Git) |
| `tranh-truyen/` | Ảnh truyện nhiều khung để cắt (`npm run tranh`) |
| `tools/` | Công cụ: cắt tranh, chuyển tranh, xuất đề bài |

### Máy chủ và khác

| Thư mục | Chứa gì |
|---|---|
| `server/` | Máy chủ Node.js: tài khoản, tiến độ, xếp hạng (`app.js` là API) |
| `tests/` | Kiểm thử API |
| `deploy/` | Cài đặt, cập nhật trên VPS |
| `docs/specs/` | Đặc tả tính năng |
| `ban-cu-wordpress/` | Bản plugin WordPress cũ, chỉ để tham khảo |

Chi tiết kỹ thuật cho lập trình viên: `CLAUDE.md`. Hướng dẫn vẽ tranh cho Codex: `AGENTS.md`.
