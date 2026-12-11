# 06: Khóa Phonics Easy

Trạng thái: đã duyệt tên và câu chuyện (2026-12-10), chưa làm phần web. Nhân vật: `LENH-PHONICS-NHAN-VAT.md` (Codex vẽ vào `phonics/nhan-vat/`, không lên Git).

## Khung khóa học
- 5 chặng, tham khảo **phương pháp và phạm vi** của các bộ phonics phổ biến. Không chép nội dung, hình, âm thanh của sách nào.
  1. Chữ cái (âm đầu a–z)
  2. Âm ngắn và họ vần
  3. Âm dài, e câm, cặp nguyên âm
  4. Phụ âm ghép (bl, st…, sh, ch, th…)
  5. Tổ hợp chữ (ar, or, ir, ur, er, oo, ou, aw…)
- Mỗi bài có 6 bước: thẻ âm, nghe chọn, ghép âm, tách âm, nhà họ vần (có từ vô nghĩa), truyện nhỏ và vè.
- Âm thanh: đọc từng âm bằng Kokoro chạy trên máy, có bản kéo dài và bản ngắn.

## Câu chuyện: "Bé Mầm và chuyến tàu đi tìm Âm Thanh"
- **Bé Mầm** là bé hạt đậu xanh nảy mầm, là người dẫn đường học tập. Vì là hạt đậu biết nảy mầm, Bé Mầm làm được cho hạt âm nảy lại.
- Kim và ông ngoại (lái tàu **Easy Express**) cùng đi. Người học là **Trưởng toa**: mỗi âm học xong là trồng lại một hạt âm và nối thêm một toa chữ.
- **Chú Chim Nhỏ** lông xám, mất giọng từ nhỏ, mang đi túi hạt âm. Túi thủng nên hạt âm rơi dọc 5 ga.

| Ga | Vùng đất | Nhân vật | Manh mối về chim | Chữ của mật thư |
|---|---|---|---|---|
| 1 | Làng Chữ Cái | Bác bưu tá Mr. S | chiếc lông xám | You |
| 2 | Rừng Vần Ngắn | quái vật vô nghĩa Zat, Gop, Mib | hộp nhạc vỡ, tờ giấy "I want to…" | can |
| 3 | Biển Âm Dài | Cô Tiên Chữ E Câm | nhật ký "Everyone sings… but not me." | read |
| 4 | Núi Phụ Âm Ghép | anh em Đá Lăn Sh và Ch | chim khóc, bay về Tòa Tháp Im Lặng | this |
| 5 | Thành Phố Đêm | Ông Trùm R ("Arrr!") | sự thật: chim mất giọng từ nhỏ | now |

- **Bốn yếu tố giữ chân người học:**
  - mật thư "You can read this now!", mỗi ga mở thêm một chữ;
  - bí ẩn về chú chim;
  - cổng ga khóa bằng câu đố, cũng là bài kiểm tra cuối ga;
  - đoạn kết bỏ ngỏ ở mỗi ga.
- **Kết truyện:** bài cuối ga 5 học âm **ir**. Người học ghép ch + ir + p thành **"chirp!"**, và chú chim hót được tiếng đầu tiên. Chú có tên **Chirp**, trả túi hạt âm, rồi xin làm toa cuối của tàu. Người học nhận "Vé Trưởng Tàu Phonics Easy" có tên mình và huy hiệu.
- Truyện chỉ hiện ở 3 chỗ: 4 khung mở đầu ga, 1 câu thoại mỗi bài, đoạn kết bỏ ngỏ. Mỗi chỗ dưới 30 giây và bỏ qua được. Chế độ người lớn hiện truyện thành một dòng.

## Chặng 1 cho bé: "Chuyến tàu chữ cái" (duyệt 2026-12-10)
- Mỗi chữ cái là **một toa** (mỗi toa một màu), mỗi toa chở **4 thùng hàng thần kỳ**, đúng 4 từ của chữ đó. Ví dụ toa A chở apple, axe, ant, alligator. Đồ vật trong thùng thu nhỏ, giao đến nơi thì lớn lên thành thật.
- Ông ngoại lái tàu, Kim và Bé Mầm phụ giao hàng. Lộ trình học chính là đường ray: mỗi ga là một bài, xong ga thì toa được nối vào đoàn tàu.
- Một ga gồm:
  1. tàu vào ga, toa đang ngủ;
  2. Bé Mầm gieo hạt âm, toa tỉnh;
  3. mở 4 thùng, máy đọc "a… a… apple!";
  4. 4 cảnh giao hàng: bé nghe từ rồi chọn đúng thùng;
  5. tô chữ lên toa;
  6. lên tàu, có manh mối lông chim xám.
- Vì chưa làm video, mỗi ga minh họa bằng **truyện tranh 8 khung** cùng hình rời (toa, 4 đồ vật). Đề bài: `de-bai-phonics/` (`npm run de-bai-phonics`, dữ liệu `data/phonics/phonics-tau.js`). Ảnh lưu `phonics/tau/<chữ>/`, không lên Git.
- Các chặng sau dùng tiếp hình ảnh nối toa:
  - ghép âm là nối toa chữ với toa vần (c + at = cat);
  - e câm là toa cuối;
  - phụ âm ghép là toa đôi;
  - chữ R là toa đổi âm.
