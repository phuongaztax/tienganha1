# CLAUDE.md

Hướng dẫn cho Claude Code khi làm việc trong dự án này.

## Tổng quan

**Tiếng Anh A1 Mỗi Ngày**: website học tiếng Anh cho người Việt: người lớn A1, A2, B1, B2, C1, C2, trẻ em Starters, Movers, Flyers và luyện thi TOEIC 990, **chạy độc lập, không phụ thuộc WordPress**.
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
npm run tranh   # cắt ảnh truyện tranh nhiều khung trong tranh-truyen/ thành từng trang
npm run trang   # chuyển ảnh đã vẽ từng trang trong truyen-ngan-*/<id>/ lên web
npm run de-bai  # xuất đề bài vẽ tranh cho mọi truyện (de-bai-tranh/)
npm run de-bai-nen # xuất đề bài vẽ hình nền học từ vựng (de-bai-hinh-nen/)
npm run hinh-nen   # chuyển hình nền Codex vẽ trong hinh-nen/<id>/ lên web
npm run de-bai-to-mau # xuất đề bài vẽ tranh tô màu (de-bai-to-mau/)
npm run to-mau     # chuyển tranh tô màu Codex vẽ trong to-mau/<id>.png lên web
```

Cấu hình qua biến môi trường hoặc file `.env` (mẫu: `.env.example`).

## Cấu trúc thư mục

```
tieng-anh-a1-vscode/
├─ CLAUDE.md · AGENTS.md (cho Codex) · README.md · package.json · .env.example
├─ docs/specs/               ← đặc tả
├─ server/
│  ├─ server.js              ← khởi động, đọc biến môi trường
│  ├─ app.js                 ← toàn bộ API + phục vụ file tĩnh + chèn cấu hình vào index.html
│  ├─ auth.js                ← băm mật khẩu (scrypt), mã phiên, giới hạn số lần thử
│  ├─ mail.js                ← gửi email qua SMTP (quên mật khẩu), không thư viện ngoài
│  ├─ db.js                  ← mở SQLite, tạo bảng
│  └─ data/                  ← file CSDL (không đưa lên Git)
├─ public/                   ← mọi thứ trình duyệt tải về
│  ├─ index.html             ← có chỗ <!--TA1_CFG--> để máy chủ chèn window.TA1
│  └─ assets/
│     ├─ app.css
│     ├─ data/               ← mỗi trình độ một thư mục (tên file giữ nguyên, xem bảng "Sửa gì, ở đâu" trong README):
│     │  ├─ a1/ … c2/        ← vocab-*.js, content*.js, exam-*.js
│     │  ├─ starters/ movers/ flyers/ toeic/  ← vocab-*.js, content-*.js, exam-*.js
│     │  ├─ ngu-phap/        ← grammar-units*.js, grammar.js, grammar-levels.js
│     │  └─ chung/           ← images.js, story-pics.js, scene-bg.js, emoji-img.js, story-img.js, exam-info.js, alphabet.js, wallpapers.js, wallpaper-img.js, coloring.js, coloring-img.js
│     ├─ img/stories/<id>/   ← tranh truyện vẽ thật (.webp, công cụ tự tạo)
│     ├─ img/emoji/          ← hình 3D Microsoft Fluent Emoji (.webp 192px, giấy phép MIT, xem LICENSE)
│     └─ js/                 ← core.js, fun.js, views-learn.js, views-play.js, views-grammar.js, views-exam.js, views-shop.js, views-dress.js, views-wall.js, views-color.js, views-abc.js, views-help.js, views-admin.js, views-social.js
├─ tests/                    ← *.test.js
├─ tools/                    ← cat-tranh.mjs, trang-tranh.mjs, de-bai-tranh.mjs (tranh truyện)
├─ de-bai-tranh/<trình độ>/  ← đề bài vẽ tranh (npm run de-bai) · truyen-ngan-<trình độ>/<id>/ ảnh gốc Codex vẽ · tranh-truyen/ ảnh nhiều khung
├─ deploy/                   ← setup.sh, update.sh (VPS)
├─ .claude/                  ← settings.json; agents/ commands/ skills/ hooks/ rules/ (đang trống)
└─ ban-cu-wordpress/         ← bản plugin WordPress cũ (index.html, tieng-anh-a1/), chỉ để tham khảo, không sửa
```

## Kiến trúc

- `GET /` trả `public/index.html`, chèn `window.TA1 = { rest, loggedIn, userId, userName, userEmail, title }`.
- API dưới `/api/` (chi tiết trong đặc tả 01). Lỗi trả `{ code, message }`, `message` bằng tiếng Việt để hiện thẳng cho người dùng.
- Phiên đăng nhập: cookie `ta1_sid` (HttpOnly, SameSite=Lax, Secure khi production); bảng `sessions` chỉ lưu SHA-256 của mã.
- Chống CSRF: API ghi bắt buộc `Content-Type: application/json` và kiểm tra header `Origin`.
- Giao diện lưu tiến độ vào localStorage ngay, rồi gửi `POST /api/progress` sau 1,5 giây (`core.js` → `scheduleRemote`/`flush`).
- Khi đăng nhập: tiến độ trên máy chủ và tiến độ khách được so sánh, giữ bản nhiều XP hơn (`loadRemote`).

## Quy ước

- Giao diện, thông báo lỗi, chú thích code: tiếng Việt.
- Trình độ: `core.js` đọc `localStorage['ta1-level']` ('a1' | 'a2' | 'b1' | 'b2' | 'c1' | 'c2' | 'st' | 'mv' | 'fl' | 'toeic', mặc định a1) rồi đặt `A.LV`/`A.LVN`; `A.TOPICS`, `A.ALLW`, `A.STORIES`, `A.DIALOGUES`, `A.PRON` chỉ chứa nội dung của trình độ đang học (`A.BYLV` có mọi trình độ). `A.WMAP`, `A.TMAP`, `A.BY_EN` gồm mọi trình độ (ôn tập, tra từ). Đổi trình độ bằng `A.setLevel(lv)`: lưu tiến độ rồi tải lại trang. Lộ trình mỗi trình độ có thứ tự riêng (`ORDERS` trong `views-learn.js`; `#n` đánh dấu chặng). Bộ đếm dùng cho ngày ôn tập phải tách theo trình độ bằng `A.LK(khóa)` (vd `A.bump(A.LK('quizAll'))`).
- Nội dung A2: từ vựng `window.A2_RAW` (id chủ đề bắt đầu bằng `a2-`, **không trùng từ đã có ở A1**), hội thoại/truyện/phát âm/mẹo: `A2_DIALOGUES`, `A2_STORIES`, `A2_PRON`, `A2_TIPS` và tranh truyện A2 trong `content-a2.js` (nạp sau `story-pics.js`). Id truyện, hội thoại A2 bắt đầu bằng `a2-`.
- Nội dung B1: như A2 nhưng tiền tố `B1_`/`b1-`, file `vocab-b1-1.js`, `vocab-b1-2.js` (25 chủ đề × 20 từ, **không trùng A1/A2**) và `content-b1.js`. Nội dung B2 cùng khuôn: tiền tố `B2_`/`b2-`, `vocab-b2-1.js`, `vocab-b2-2.js` (24 chủ đề × 20 từ, **không trùng A1/A2/B1**), `content-b2.js` (10 hội thoại, 8 truyện, 4 bài phát âm, 4 mẹo), lộ trình `ORDER_B2` 28 ngày, huy hiệu `wall4`/`dall4`. C1, C2 cùng khuôn: tiền tố `C1_`/`c1-` và `C2_`/`c2-`, `vocab-c1-1.js`, `vocab-c1-2.js` (20 chủ đề × 20 từ, **không trùng A1–B2**; C2 không trùng cả C1), `content-c1.js` (6 hội thoại, 6 truyện, 3 bài phát âm, 4 mẹo), lộ trình `ORDER_C1`/`ORDER_C2` 24 ngày, huy hiệu `wall5`/`dall5` (C1), `wall6`/`dall6` (C2). Bổ sung Oxford 3000/5000: mỗi trình độ A1–C1 có thêm `data/<lv>/vocab-<lv>-ox.js` (nạp ngay sau các file vocab của trình độ đó) chứa các từ Oxford còn thiếu, chia gói ~20 từ theo loại từ (id `<lv>-ox-NN`, tên "Oxford B1 · Động từ 1", biểu tượng = emoji từ đầu gói); vẫn **không trùng từ giữa các trình độ người lớn** và câu ví dụ không trùng bất kỳ trình độ nào. `views-learn.js` tự nối các gói này thành chặng mới "Từ cốt lõi Oxford n" **sau** chặng cũ (5 gói/chặng, xen kẽ loại từ), nên không cần ghi id vào `ORDER_*`; ngày tổng kết chuyển về chặng Oxford cuối. C2 không có danh sách Oxford (Oxford 5000 dừng ở C1). Thêm trình độ mới: khai báo dữ liệu `<MÃ>_RAW/_DIALOGUES/_STORIES/_PRON/_TIPS`, thêm vào `LEVELS` + `LVDESC` (`core.js`), `ORDERS` + `PATH_TITLE` + `SNAMES` (`views-learn.js`), huy hiệu `wall*`/`dall*` (`fun.js`), đặt file trong thư mục riêng `data/<trình độ>/` rồi nạp script trong `index.html`. Trình độ không có dữ liệu tự ẩn khỏi hộp chọn; `A.NEXT` là trình độ kế tiếp có dữ liệu. Phát âm gồm bài của trình độ đang học rồi các trình độ dưới; mẹo cộng dồn từ A1.
- Trẻ em: nhánh riêng `KIDS = ['st', 'mv', 'fl']` trong `core.js` (`A.KID`); phát âm, mẹo, `A.NEXT` chỉ tính trong cùng nhánh. Starters: `vocab-st.js` (`ST_RAW`, id `st-`, mỗi từ có emoji, được trùng từ với A1), `content-st.js` (hội thoại, phát âm, mẹo, truyện + tranh), lộ trình `ORDER_ST` 20 ngày. Movers (`MV_`, id `mv-`, 16 chủ đề, `ORDER_MV` 20 ngày) và Flyers (`FL_`, id `fl-`, 14 chủ đề, `ORDER_FL` 18 ngày) cùng khuôn, file `vocab-mv.js`/`content-mv.js`/`exam-mv.js` và tương tự cho fl; từ của cấp trên không trùng cấp dưới (trừ khác nghĩa, vd fly = con ruồi). Huy hiệu về đích `dkst`/`dkmv`/`dkfl` (`fun.js`). Kiểm tra dữ liệu trẻ em (định dạng, trùng từ, tranh, emoji thiếu hình 3D) nên viết script đọc file bằng `vm` trước khi nạp. Hộp chọn trình độ chia nhóm Người lớn / Trẻ em / Luyện thi. Tên trình độ dài hơn 3 ký tự thì điện thoại chỉ hiện 2 chữ đầu (riêng TOEIC hiện "TOEIC", bỏ mũi tên).
- Luyện thi TOEIC 990: nhánh riêng `EXAMF = ['toeic']` trong `core.js` (`famOf` → 'exam', `A.TOEIC`). Dữ liệu tiền tố `TOEIC_`, id `tc-`: `vocab-toeic-1.js`, `vocab-toeic-2.js` (20 chủ đề nền tảng mức 600) và `vocab-toeic-3.js`, `vocab-toeic-4.js` (20 chủ đề nâng cao 750–990), mỗi chủ đề 20 từ, tổng 800 từ; **được trùng từ với cấp khác nhưng câu ví dụ phải khác** (không trùng câu ví dụ của bất kỳ trình độ nào) và không trùng từ, trùng id chủ đề trong cấp, `content-toeic.js` (8 hội thoại, 6 truyện, 3 bài phát âm, 4 mẹo), `exam-toeic.js` (4 đề đủ 7 phần, cờ `toeic:1`: số 1–2 nền tảng 600, số 3 nâng cao 750+, số 4 nâng cao 900+), lộ trình `ORDER_TOEIC` 48 ngày, 8 chặng (chặng 5–8 thêm sau, nối vào cuối để ngày đã xong không đổi). Ngày tổng kết (👑) là trạm ôn của chặng cuối (`LASTR` trong `views-learn.js`). Dạng câu TOEIC trong `views-exam.js`: photo (Part 1, tranh + 4 câu), listen-resp (Part 2, 3 câu đáp), listen-q (Part 3–4, nghe đoạn rồi hỏi), read-pick (Part 5), passage (Part 6–7, đoạn văn `text` + câu hỏi); đáp án đúng luôn viết ở vị trí 0. Kết quả đề TOEIC hiện điểm ước tính thang 990 (mỗi kỹ năng 5–495).
- Thi thử (`views-exam.js`, Luyện → Thi thử, hiện khi trình độ có `<MÃ>_EXAMS` hoặc có mục trong `EXAM_INFO`). Thông tin kỳ thi thật của từng trình độ (đối tượng, độ tuổi, cấu trúc, điểm đạt, đơn vị tổ chức, lịch, đăng ký, lệ phí, chứng chỉ, link) ở `data/chung/exam-info.js` (`EXAM_INFO[lv] = {note?, exams:[{name, ic, rows, links}]}`, ngày cập nhật `EXAM_INFO_DATE`); lệ phí luôn ghi là tham khảo. Trình độ chưa có đề thì màn Thi thử chỉ hiện thông tin. Người lớn: `data/a1/exam-a1.js` (đề làm quen, khuôn A2 Key mức dễ), `a2/exam-a2.js` (A2 Key, `cam:'key'`), `b1/exam-b1.js` (B1 Preliminary, `cam:'pet'`), `b2/exam-b2.js` (B2 First, `cam:'fce'`), `c1/exam-c1.js` (C1 Advanced, `cam:'cae'`), `c2/exam-c2.js` (C2 Proficiency, `cam:'cpe'`), 4 kỹ năng L/R/W/S; `cam` → kết quả quy ra thang Cambridge English Scale theo mốc gần đúng (`CAM` trong `result()`). Dạng câu thêm: read-q `[văn bản, câu hỏi, [lựa chọn], 0]`; write `[đề, gợi ý, số từ tối thiểu, [[ý cần có, từ khóa|…]…], bài mẫu, tranh?]` (`#` = có chữ số; điểm = số tiêu chí đạt gồm cả số từ); answer dùng cho viết lại câu B2–C2. Kiểm tra đề người lớn: bài mẫu phần Viết phải đạt đủ mọi tiêu chí. Đề thi thử: đề trong `data/starters/exam-st.js` / `data/movers/exam-mv.js` / `data/flyers/exam-fl.js` / `data/toeic/exam-toeic.js`, các dạng câu ghi ở đầu file đó (listen-pick, listen-write, look-tick, yes-no, spell, read-pick, answer, speak). read-pick viết đáp án đúng ở vị trí 0, `views-exam.js` tự xoay thứ tự lựa chọn (cố định theo vị trí câu). Phần Nói dùng SpeechRecognition nếu trình duyệt có, không thì gõ. Điểm cao nhất mỗi kỹ năng lưu ở `A.S.exams[id]`, xong đề lần đầu +40 XP.
- Đổi quà (`views-shop.js`, Chơi → Đổi quà): điểm tiêu `A.coins() = S.xp + shop.bonus − shop.spent`, **không trừ XP** (xếp hạng, cấp độ không đổi). Đổi quà dùng chung cho mọi trình độ. Lật thẻ xếp hình lấy tranh truyện của mọi trình độ (trình độ đang học xếp đầu): truyện có tranh vẽ thật (`A1_STORY_IMG`) dùng mọi trang, truyện chưa có thì dùng 3 cảnh tranh ghép (`A1_STORY_PICS`, id `truyện/s<câu>`); tranh đang ghép dở lưu ở `shop.pz.cur`. Ngoài ra có vườn cây (tưới khi hôm nay ≥ 10 XP), thời trang Bé Mầm (`views-dress.js`, `A.dress`: phối đồ 7 nhóm gồm thú cưng và phông nền `A1_SCENE_BG`, món hiếm mở theo số người theo dõi, chủ đề mỗi ngày, đăng 3 ảnh/ngày nhận lượt thích, người theo dõi, điểm; tin nhắn fan bằng tiếng Anh để chọn câu trả lời đúng; bọc `A.mascot`, vẽ lại thanh trên bằng `A.renderBrand`). Tab Hình nền (`views-wall.js`, `A.wall`): danh sách phong cách + hình nền khai báo ở `data/chung/wallpapers.js` (`A1_WALLPAPER_STYLES`, `A1_WALLPAPERS`: `{id, style, title, scene, words}`, mỗi từ phải có trong bộ từ vựng); Codex vẽ ảnh **không chữ** theo đề `de-bai-hinh-nen/<id>.md` (`npm run de-bai-nen`, đừng sửa tay) vào `hinh-nen/<id>/phone.png` (1080×1920) + `desktop.png` (1920×1080) (gốc, không lên Git); `npm run hinh-nen` (`tools/hinh-nen.mjs`, cần Chrome) tạo `img/wallpapers/<id>/{phone,desktop,thumb}.webp` và `data/chung/wallpaper-img.js`. Tab chỉ hiện khi đã có ảnh. Mở khóa 50 điểm/hình (`shop.wp.own`), web ghép thẻ từ (hình 3D, từ, phiên âm, nghĩa: từ trong tranh, từ cần ôn hoặc tự gõ) vào vùng trống bằng canvas (`ZONE`) rồi tải PNG; chưa có dòng tên miền (thêm khi có tên miền mới). Trạng thái trong `A.S.shop`. `views-social.js` mở `A.emo` (emoji → hình 3D) và `A.sceneRaw("nền|hình|hình phụ")` cho các màn khác dùng.
- Thứ tự nạp JS: data → `core.js` → `fun.js` → `views-learn.js` → `views-play.js` → `views-grammar.js` → `views-exam.js` → `views-shop.js` → `views-dress.js` → `views-wall.js` → `views-color.js` → `views-abc.js` → `views-help.js` → `views-admin.js` → `views-social.js` (file cuối gọi `A.mount`).
- Ngữ pháp (màn hình `views-grammar.js`, menu Học → Ngữ pháp) **dùng chung cho mọi trình độ**, hiện như mục lục sách: các nhóm trong `A.GRAMMAR_SECS` (`core.js`), đánh số liên tục. Thứ tự: `GRAMMAR_UNITS` (Unit 1–145 theo mục lục sách, id `u01`…`u145`: `data/ngu-phap/grammar-units.js` Unit 1–25 thì; `grammar-units-2.js` 26–52 Modals, if and wish, Passive, Reported speech, Questions; `grammar-units-3.js` 53–77 -ing and to, Articles and nouns; `grammar-units-4.js` 78–97 (78–81 nối vào nhóm Articles and nouns), Pronouns and determiners, Relative clauses; `grammar-units-5.js` 98–120 Adjectives and adverbs, Conjunctions and prepositions; `grammar-units-6.js` 121–145 Prepositions, Phrasal verbs; các file sau `push` thêm nhóm) rồi nhóm "Nền tảng" (`A1_GRAMMAR`, id `g-`) và "Mở rộng" (`A2_GRAMMAR`, id `g2-`) trong `data/ngu-phap/grammar.js`. Mỗi bài `{id, ic, title (được dùng **đậm**), sum, rules:[…**đậm**…], table?, ex:[[en, vi]…], q:[[câu có ___, [lựa chọn…], vị trí đúng, giải thích]…]}`, đúng 6 câu, mỗi câu một chỗ `___`; ghi chú tiếng Việt cho câu hỏi đặt trong ngoặc ở cuối câu (hiện ra nhưng không đọc); lựa chọn `—` = không điền từ nào. Mỗi bài có nhãn trình độ A1/A2/B1/B2 trong `data/ngu-phap/grammar-levels.js` (`GRAMMAR_LV`, nạp sau `grammar.js`; core.js gán vào `x.lv`, thiếu thì là b1): **thêm bài mới phải thêm id vào bảng này**. Màn Ngữ pháp có nút lọc theo trình độ (nhớ trong `localStorage['ta1-gram-lv']`), "Bài tiếp" đi tới bài kế tiếp cùng trình độ đang lọc. Xong bài (đúng ≥ 5/6) ghi `A.S.fin['gram:'+id]`. Bài ngữ pháp không gắn vào lộ trình.
- `fun.js` bọc `A.save`, `A.addXp`, `A.learn` để tính nhiệm vụ, huy hiệu, lên cấp. Khi thêm hoạt động mới: gọi `A.answer(đúng/sai)` cho mỗi câu trả lời và `A.track(loại)` khi xong hoạt động.
- Màu chủ đề: `A.tstyle(topicId)` trả về biến CSS `--tc`/`--tcs`; mục mới trong menu thêm vào `VIEWS` và `GROUPS` trong `core.js`.
- Tô màu (`views-color.js`, Chơi → Tô màu, `#to-mau`, chỉ hiện khi đã có tranh): tranh khai báo ở `data/chung/coloring.js` (`A1_COLOR_PAGES` `{id, lv: de|vua|kho, title, scene, words}`, mỗi từ phải có trong bộ từ vựng; `A1_COLOR_LEVELS`; `A1_COLOR_PALETTES` 8 bảng × 12 màu `[mã, tên tiếng Anh, tên tiếng Việt]`, chọn màu thì đọc tên tiếng Anh). Codex vẽ tranh nét đen trắng, hình khép kín theo `de-bai-to-mau/<id>.md` (`npm run de-bai-to-mau`, đừng sửa tay) vào `to-mau/<id>.png` (gốc, không lên Git); `npm run to-mau` (`tools/to-mau.mjs`, cần Chrome) tạo `img/coloring/<id>/line.png` (nét đen, nền trong suốt, cạnh dài ≤ 1600) + `thumb.webp` và `data/chung/coloring-img.js` (id → [rộng, cao]). Lớp vẽ: canvas màu nền trắng, lớp nét đang vẽ, ảnh nét trên cùng; thùng sơn và "tô gọn trong nét" tìm vùng kín theo nét (độ đậm ≥ `WALL`). Đầu bút: đổ màu (đều, chuyển màu, chấm bi, kẻ sọc), bút sáp, bút lông, bút dạ, phun sơn, kim tuyến, cầu vồng, tẩy, lấy màu, kéo tranh; phóng to bằng hai ngón/con lăn; hoàn tác theo vùng đổi. Bài đang tô lưu trong IndexedDB `ta1-to-mau` (không lên máy chủ); xong lần đầu +10 XP (`A.finish('color:'+id)`, `A.track('color')`).
- Chữ cái & phiên âm (`views-abc.js`, Học → Chữ cái & phiên âm, `#bang-chu-cai`) **dùng chung cho mọi trình độ**: 4 tab Bảng chữ cái (26 chữ, cặp chữ dễ nhầm, đánh vần tên/email), Phiên âm IPA (44 âm), Cần nhớ (ký hiệu, đuôi -s/-es, -ed), Luyện tập (nghe chọn chữ, nhìn phiên âm chọn từ; +2 XP mỗi câu đúng, `A.track('abc')`). Dữ liệu `data/chung/alphabet.js`: `A1_ABC` `[chữ, /tên/, đọc gần đúng, từ, /phiên âm/, nghĩa, emoji]`, `A1_ABC_CONFUSE`, `A1_IPA` (nhóm → `[ký hiệu, mẹo, [[từ, phiên âm, nghĩa]×2], khó?]`), `A1_IPA_RULES`, `A1_ENDINGS` (`{t, note, rows}`).
- Hướng dẫn, pháp lý (`views-help.js`): màn `#huong-dan` (Hướng dẫn: chương trình miễn phí, nội dung AI có thể sai sót, báo lỗi qua `A.CONTACT_MAIL` = hisunday2026@gmail.com), `#dieu-khoan` (Điều khoản sử dụng), `#bao-mat` (Chính sách bảo vệ dữ liệu cá nhân theo Luật BVDLCN 91/2025/QH15 và NĐ 356/2025/NĐ-CP); không thuộc nhóm menu nào, mở từ chân trang (`.foot`), Cài đặt và hộp đăng ký. Đăng ký **bắt buộc** đánh dấu đồng ý (`agree: true`, máy chủ lưu `users.terms_ver`/`terms_at` làm bằng chứng). Sửa nội dung Điều khoản/Chính sách đáng kể thì tăng `TERMS_VER` ở **cả** `server/app.js` và `views-help.js`: tài khoản có `terms_ver` khác sẽ thấy thanh thông báo (`CFG.termsOk = false`) và bấm đồng ý (`POST /api/account/terms`). Người dùng tự xóa tài khoản trong Cài đặt (`POST /api/account/delete` + mật khẩu, xóa dây chuyền phiên, tiến độ, điểm tuần). Chính sách mô tả đúng cách hệ thống đang làm (dữ liệu thu thập, Google Fonts, sao lưu 14 ngày, phiên 30 ngày): đổi những điều này thì sửa chính sách theo.
- Quên mật khẩu: hộp tài khoản có chế độ `forgot` (`POST /api/auth/forgot`, luôn trả 200 dù email có hay không, gửi mail ngầm; 503 nếu chưa cấu hình SMTP) và `reset` (link trong thư `APP_URL/#dat-lai-mat-khau=<mã>`, `core.js` lấy mã rồi xóa khỏi thanh địa chỉ; `POST /api/auth/reset` đặt mật khẩu, xóa mọi phiên, đăng nhập luôn). Bảng `password_resets` chỉ lưu SHA-256 của mã, 30 phút, dùng một lần, chỉ link mới nhất còn hiệu lực. Gửi mail: `server/mail.js` (SMTP 465 TLS hoặc 587 STARTTLS, AUTH PLAIN), cấu hình `SMTP_HOST/PORT/USER/PASS`, `MAIL_FROM`, `APP_URL` trong `.env`; link không lấy từ header Host. Kiểm thử `createApp({ mailer })` với hàm giả, `tests/mail.test.js` dùng máy chủ SMTP giả.
- Quản trị (`views-admin.js`, Bảng vàng → Quản trị, `#quan-tri`): chỉ hiện khi `CFG.isAdmin` (email nằm trong `ADMIN_EMAILS` của `.env`, máy chủ kiểm tra lại ở mọi `/api/admin/*` bằng `requireAdmin`). `GET /api/admin/stats`: tài khoản (tổng, mới 1/7/30 ngày), người học hoạt động (`progress.updated_at`), 30 ngày đăng ký + lượt truy cập, giải đấu tuần; `GET /api/admin/users?q=&offset=` (50/trang); `POST /api/admin/user {id, action: lock|unlock|delete}` (không áp dụng cho tài khoản quản trị; khóa = `status 'locked'` + xóa phiên). Lượt truy cập ẩn danh: `core.js` (`countVisit`) gửi `POST /api/visit {first, fresh}` mỗi lần mở trang dựa trên `localStorage['ta1-visit']`, máy chủ cộng vào bảng `visits` theo ngày giờ Việt Nam (`vnDay`), không lưu IP/cookie (đã ghi trong Chính sách bảo vệ dữ liệu).
- Nút đăng nhập/đăng ký/đăng xuất: dùng thuộc tính `data-auth="login|register|logout"`, không viết link riêng.
- Truyện ngắn (`A1_STORIES` trong `data/a1/content.js`): `{id, ic, title, vi, topics, s:[[en, vi]…], q:[[hỏi, [đáp án…], vị trí đúng]…]}`. Truyện mới nên có `bonus:1` (đọc thêm): truyện không có `bonus` được gắn vào lộ trình theo chủ đề, thêm vào sẽ đổi nhiệm vụ của những ngày người học đã xong. Mỗi truyện cần tranh trong `data/chung/story-pics.js`: mỗi câu một chuỗi `nền|nhân vật chính|đồ vật phụ` (nền vẽ bằng SVG trong `data/chung/scene-bg.js`; emoji cách nhau bằng dấu cách). Emoji hiện bằng hình 3D nếu có trong `data/chung/emoji-img.js`, không thì dùng emoji của máy; dùng emoji mới thì tải thêm hình Fluent tương ứng vào `img/emoji/`. Tranh vẽ thật (ChatGPT…): lưu ảnh nhiều khung vào `tranh-truyen/<id>.png` (câu lệnh mẫu: `tranh-truyen/CAU-LENH-VE.md`), chạy `npm run tranh` (`tools/cat-tranh.mjs`, cần Chrome) để cắt thành `img/stories/<id>/<trang>.webp` và cập nhật `data/chung/story-img.js`; có ảnh thật thì web dùng ảnh thay tranh ghép. Ảnh vẽ từng trang (Codex vẽ theo `AGENTS.md`): đề bài mỗi truyện trong `de-bai-tranh/<trình độ>/<id>.md` + `DANH-SACH.md` (tạo bằng `npm run de-bai`, đừng sửa tay); ảnh lưu `truyen-ngan-<trình độ>/<id>/01.png…` (gốc, không lên Git), `npm run trang` (`tools/trang-tranh.mjs`) tự quét và chuyển thư mục mới/đổi đủ số trang; một thư mục tên khác: `node tools/trang-tranh.mjs <thư mục> <id>`. Nút "Tải PDF" dựng bản in (`A.buildPrint`) rồi gọi hộp thoại in của trình duyệt.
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

- [01: Tài khoản, tiến độ học, điểm và xếp hạng](docs/specs/01-tai-khoan-tien-do-xep-hang.md): đã làm (gồm quên mật khẩu qua email).
- [02: Làm giao diện hấp dẫn hơn](docs/specs/02-giao-dien-hap-dan.md): đã làm (linh vật, cấp độ, huy hiệu, nhiệm vụ, giải đấu, menu mới).
- [03: Tạo truyện ngắn có tranh bằng Gemini](docs/specs/03-tao-truyen-bang-gemini.md): tạm dừng (cần khóa API trả phí; đã chọn làm tranh miễn phí bằng hình 3D + nền SVG).

## Chưa làm

- Tô màu: chờ Codex vẽ tranh (`de-bai-to-mau/`).
- Hình nền học từ vựng: chờ Codex vẽ ảnh (`de-bai-hinh-nen/`), thêm dòng tên miền khi có tên miền mới.
