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
5. Vẽ xong đủ trang thì chạy `npm run trang` (cần Chrome): tự chuyển ảnh sang WebP vào `public/assets/img/stories/<id>/` và cập nhật `public/assets/data/chung/story-img.js`. Rồi chạy `npm run de-bai` để đánh dấu ✅ trong danh sách.
6. Báo lại cho người dùng: truyện nào đã xong, bao nhiêu trang. **Không commit, không đẩy lên máy chủ** trừ khi người dùng yêu cầu.

### Khi người dùng nói "vẽ tất cả", "vẽ liên tục" hoặc "vẽ tiếp" (KHÔNG dừng lại hỏi)

Vẽ lần lượt mọi truyện ⬜ trong `de-bai-tranh/DANH-SACH.md`, hết truyện này **tự chuyển sang truyện kế tiếp**, không chờ người dùng nhắc, không hỏi xác nhận giữa chừng. Chỉ dừng khi: hết truyện ⬜, hết lượt/giới hạn tạo ảnh, hoặc người dùng bảo dừng.

1. Trước khi bắt đầu một truyện, xem thư mục `truyen-ngan-<trình độ>/<id>/`: nếu đã có vài trang (lần trước bị dừng giữa chừng) thì **chỉ vẽ các trang còn thiếu**, dùng các trang đã có làm mẫu nhân vật.
2. Lưu ngay từng trang vào đúng đường dẫn sau khi vẽ xong trang đó (để lỡ bị dừng thì không mất).
3. Tên thư mục **bắt buộc là id truyện** ghi trong đề (vd `truyen-ngan-a1/sinh-nhat/`), không dùng tên tiếng Việt tự đặt.
4. Xong mỗi truyện: nếu chạy được thì `npm run trang` rồi `npm run de-bai`; không chạy được (thiếu Chrome, bị chặn) thì bỏ qua, Claude sẽ chạy khi đưa lên web.
5. Cuối cùng (hoặc khi buộc phải dừng) ghi tóm tắt: những truyện đã xong, truyện đang dở ở trang mấy.

Việc đưa lên web do Claude làm: Claude theo dõi các thư mục `truyen-ngan-*/`, thấy truyện đủ trang và Codex ngừng ghi ảnh một lúc thì tự chuyển ảnh và cập nhật máy chủ. Codex không cần commit hay đẩy lên.

### Không được làm

- Không sửa câu chữ trong truyện (`public/assets/data/<trình độ>/content*.js`) để khớp với tranh; tranh phải theo truyện.
- Không sửa tay `public/assets/data/chung/story-img.js` (do công cụ tạo).
- Không xóa ảnh gốc trong `truyen-ngan-*/` (không đưa lên Git, nhưng là bản gốc của người dùng).
- Không sửa thư mục `de-bai-tranh/` bằng tay; nội dung truyện đổi thì chạy `npm run de-bai`.

## Việc thứ hai: vẽ hình nền học từ vựng

Người học tải hình nền điện thoại/máy tính có ghép từ vựng (Đổi quà → Hình nền). Codex vẽ **ảnh nền không có chữ**, web tự ghép từ, phiên âm, nghĩa.

- `de-bai-hinh-nen/DANH-SACH.md`: danh sách hình nền; ⬜ = chưa có ảnh, ½ = mới có 1 ảnh, ✅ = đủ 2 ảnh.
- `de-bai-hinh-nen/<id>.md`: đề bài một hình nền: phong cách, cảnh, các đồ vật phải thấy rõ, câu lệnh mẫu và đường dẫn lưu của **2 ảnh**.

### Khi người dùng nói "vẽ hình nền <id>", "vẽ hình nền tiếp theo" hoặc "vẽ tất cả hình nền"

1. "Tiếp theo" = hình nền ⬜ (hoặc ½) đầu tiên trong `de-bai-hinh-nen/DANH-SACH.md`. "Vẽ tất cả" thì làm lần lượt, không dừng hỏi (như phần vẽ truyện ở trên).
2. Vẽ 2 ảnh theo đề: `hinh-nen/<id>/phone.png` (dọc 1080×1920) và `hinh-nen/<id>/desktop.png` (ngang 1920×1080). Thư mục **phải mang đúng id**.
3. Kiểm tra: **không có chữ, số, logo** trong ảnh; đủ các đồ vật ghi trong đề; vùng yên tĩnh để đặt thẻ từ vựng đúng chỗ. Sai thì vẽ lại.
4. Chạy `npm run hinh-nen` (cần Chrome) rồi `npm run de-bai-nen` để đánh dấu ✅. Không chạy được thì bỏ qua, Claude sẽ chạy.
5. Báo lại hình nền nào đã xong. **Không commit, không đẩy lên máy chủ.**

Không được: viết chữ hay vẽ thẻ từ vựng lên ảnh; chép ảnh có sẵn trên mạng hoặc bắt chước nhân vật, hãng phim, họa sĩ cụ thể (chỉ lấy phong cách chung); sửa tay `public/assets/data/chung/wallpapers.js`, `wallpaper-img.js`, thư mục `de-bai-hinh-nen/`; xóa ảnh gốc trong `hinh-nen/`.

## Việc thứ ba: vẽ tranh tô màu

Người học tô màu trên web (Chơi → Tô màu): thùng sơn, bút sáp, bút lông, bút dạ, kim tuyến… Codex vẽ **tranh nét đen trắng**, web tự lo phần tô.

- `de-bai-to-mau/DANH-SACH.md`: danh sách tranh; ⬜ = chưa có, ✅ = web đã có.
- `de-bai-to-mau/<id>.md`: đề bài một tranh: mức (Dễ / Vừa / Chi tiết), cảnh, các đồ vật phải thấy rõ, câu lệnh mẫu và đường dẫn lưu.

### Khi người dùng nói "vẽ tranh tô màu <id>", "vẽ tranh tô màu tiếp theo" hoặc "vẽ tất cả tranh tô màu"

1. "Tiếp theo" = tranh ⬜ đầu tiên trong `de-bai-to-mau/DANH-SACH.md`. "Vẽ tất cả" thì làm lần lượt, không dừng hỏi (như phần vẽ truyện ở trên).
2. Vẽ **1 ảnh dọc 3:4** (khuyên dùng 1536 × 2048) theo đề, lưu `to-mau/<id>.png`. Tên file **phải đúng id**.
3. Kiểm tra: chỉ có **nét đen trên nền trắng**, không màu, không tô bóng, không mảng xám; **mọi hình khép kín** (nét không hở, vì web tô bằng thùng sơn); không chữ, số, logo, khung viền; đủ các đồ vật trong đề; độ dày nét đúng mức. Sai thì vẽ lại.
4. Chạy `npm run to-mau` (cần Chrome; công cụ báo ⚠ nếu tranh có màu, nhiều mảng đen hoặc sai khung) rồi `npm run de-bai-to-mau` để đánh dấu ✅. Không chạy được thì bỏ qua, Claude sẽ chạy.
5. Báo lại tranh nào đã xong. **Không commit, không đẩy lên máy chủ.**

Không được: tô màu hay tô bóng tranh; viết chữ lên tranh; chép tranh có sẵn trên mạng hoặc bắt chước nhân vật, hãng phim, họa sĩ cụ thể; sửa tay `public/assets/data/chung/coloring.js`, `coloring-img.js`, thư mục `de-bai-to-mau/`; xóa ảnh gốc trong `to-mau/`.

## Việc thứ tư: hình từ vựng Bé Mầm chân thật

- Làm theo `LENH-BE-MAM.md` để tạo 61 hình vuông cho từ vựng Pre-Starters; lưu ảnh gốc tại `be-mam/<từ>.png`.
- Chạy `npm run be-mam` để chuyển ảnh sang `public/assets/img/pre/` và cập nhật `public/assets/data/pre/pre-img.js`.
- Ảnh gốc nằm trong `.gitignore`; không commit hay đẩy lên máy chủ.

## Lệnh

```bash
npm run de-bai   # xuất lại đề bài vẽ tranh cho mọi truyện + danh sách đã/chưa có tranh
npm run trang    # chuyển ảnh trong truyen-ngan-*/<id>/ sang WebP cho web (chỉ thư mục mới/đổi, đủ số trang)
npm run de-bai-nen # xuất lại đề bài hình nền + danh sách đã/chưa có ảnh
npm run hinh-nen # chuyển ảnh trong hinh-nen/<id>/ sang WebP cho web
npm run de-bai-to-mau # xuất lại đề bài tranh tô màu + danh sách đã/chưa có tranh
npm run to-mau   # chuyển tranh trong to-mau/<id>.png thành nét trong suốt cho web
npm start        # chạy web: http://localhost:3000 (xem truyện ở Luyện → Truyện ngắn)
```
