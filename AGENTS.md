# AGENTS.md

Hướng dẫn cho Codex (và các trợ lý AI khác) khi làm việc trong dự án này. Tài liệu đầy đủ về mã nguồn: `CLAUDE.md`.

## Việc chính của Codex: vẽ tranh cho truyện ngắn

Đề bài của mọi truyện đã có sẵn trong thư mục `de-bai-tranh/`, **không cần ai dán nội dung vào chat**.

- `de-bai-tranh/DANH-SACH.md`: danh sách truyện theo trình độ; ⬜ = chưa có tranh, ✅ = đã có.
- `de-bai-tranh/<trình độ>/<id>.md`: đề bài một truyện: yêu cầu chung, câu lệnh mẫu, câu tiếng Anh của từng trang và **đường dẫn lưu từng ảnh**.

### Khi người dùng nói "vẽ truyện <id hoặc tên truyện>" hoặc "vẽ truyện tiếp theo"

1. "Tiếp theo" = truyện ⬜ đầu tiên trong `de-bai-tranh/DANH-SACH.md` (đi từ trên xuống), trừ khi người dùng chọn trình độ khác.
2. Đọc file đề bài của truyện đó và làm đúng yêu cầu chung (ảnh dọc 9:16, nhãn số trang, khung chữ chứa **đúng** câu tiếng Anh của trang, nhân vật giống nhau ở mọi trang).
3. Vẽ từng trang, lưu đúng đường dẫn ghi trong đề: `truyen-ngan-<trình độ>/<id>/01.png`, `02.png`, … Thư mục **phải mang đúng id truyện** (vd `truyen-ngan-a1/gia-dinh-toi/`). Số ảnh = số trang trong đề.
4. Kiểm tra lại chữ trên từng ảnh: đúng chính tả, đúng câu, không có chữ thừa. Sai thì vẽ lại trang đó.
5. Vẽ xong đủ trang thì chạy `npm run trang` (cần Chrome): tự chuyển ảnh sang WebP vào `public/assets/img/stories/<id>/` và cập nhật `public/assets/data/story-img.js`. Rồi chạy `npm run de-bai` để đánh dấu ✅ trong danh sách.
6. Báo lại cho người dùng: truyện nào đã xong, bao nhiêu trang. **Không commit, không đẩy lên máy chủ** trừ khi người dùng yêu cầu.

### Không được làm

- Không sửa câu chữ trong truyện (`public/assets/data/content*.js`) để khớp với tranh; tranh phải theo truyện.
- Không sửa tay `public/assets/data/story-img.js` (do công cụ tạo).
- Không xóa ảnh gốc trong `truyen-ngan-*/` (không đưa lên Git, nhưng là bản gốc của người dùng).
- Không sửa thư mục `de-bai-tranh/` bằng tay; nội dung truyện đổi thì chạy `npm run de-bai`.

## Lệnh

```bash
npm run de-bai   # xuất lại đề bài vẽ tranh cho mọi truyện + danh sách đã/chưa có tranh
npm run trang    # chuyển ảnh trong truyen-ngan-*/<id>/ sang WebP cho web (chỉ thư mục mới/đổi, đủ số trang)
npm start        # chạy web: http://localhost:3000 (xem truyện ở Luyện → Truyện ngắn)
```
