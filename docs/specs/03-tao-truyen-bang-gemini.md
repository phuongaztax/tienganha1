# Đặc tả 03: Tạo truyện ngắn có tranh bằng Gemini

Trạng thái: **Tạm dừng** (2026-12-07). Gói Google AI Plus không dùng được cho Gemini API, nên đã chọn làm tranh miễn phí (hình 3D Fluent Emoji trên nền SVG, tải PDF). Làm tiếp khi có khóa API trả phí.

## 1. Mục tiêu

Người quản trị nhập chủ đề, máy chủ nhờ Gemini viết một truyện A1 kèm câu hỏi và vẽ tranh cho từng trang. Người quản trị đọc lại, sửa, rồi bấm **Đăng**. Truyện đã đăng hiện cùng 24 truyện có sẵn, với đầy đủ chức năng: Sách tranh, giọng đọc, bấm từ xem nghĩa, câu hỏi, +15 XP.

Người học **không** gọi Gemini trực tiếp. Mọi truyện đều qua người duyệt trước khi người học thấy.

## 2. Luồng sử dụng

1. Quản trị viên đăng nhập, mở trang **Quản trị → Tạo truyện** (`#quan-tri`).
2. Nhập yêu cầu:
   - chủ đề (chọn từ 37 chủ đề từ vựng),
   - ý tưởng ngắn (tùy chọn, ví dụ "một con mèo đi lạc ở chợ"),
   - số câu (6–10),
   - phong cách tranh (mặc định: tranh màu nước thiếu nhi).
3. Bấm **Viết truyện**. Máy chủ gọi mô hình chữ và nhận về bản nháp có:
   - tên truyện, tóm tắt tiếng Việt và emoji,
   - các câu tiếng Anh kèm bản dịch,
   - 3 câu hỏi trắc nghiệm,
   - mô tả nhân vật (để tranh các trang giống nhau),
   - mô tả cảnh cho từng trang.
4. Máy chủ **kiểm tra trình độ A1**: đếm các từ không có trong bộ từ vựng A1 và tô vàng chúng. Nếu câu quá dài (hơn 12 từ) hoặc có quá 10% từ ngoài bộ, máy chủ tự yêu cầu Gemini viết lại một lần.
5. Quản trị viên sửa trực tiếp trên màn hình nháp nếu cần.
6. Bấm **Vẽ tranh**. Máy chủ vẽ lần lượt từng trang, xong trang nào hiện trang đó.
   - Có thể **vẽ lại** từng trang, kèm ghi chú như "cho con mèo màu đen".
   - Trang chưa có ảnh vẫn dùng tranh emoji như hiện nay.
7. Bấm **Xem thử** để đọc truyện y như người học sẽ thấy, rồi bấm **Đăng**.
8. Truyện đã đăng có thể **Ẩn** lại hoặc **Xóa**.

## 3. Thiết kế kỹ thuật

### 3.1 Gọi Gemini

- Gọi REST API bằng `fetch` có sẵn của Node, **không thêm thư viện**.
- Mô hình chữ: yêu cầu trả **JSON theo schema** (`responseSchema`) để không phải đoán định dạng.
- Mô hình ảnh: mỗi lần gọi gồm:
  - mô tả cảnh của trang,
  - mô tả nhân vật chung,
  - phong cách chung,
  - từ trang 2 trở đi, gửi kèm ảnh trang 1 làm ảnh tham chiếu để nhân vật giữ nguyên dáng vẻ.
- Prompt tranh luôn có thêm "không có chữ trong tranh, phù hợp trẻ em". Trang nào bị bộ lọc an toàn chặn thì báo lỗi rõ cho trang đó.
- Ảnh lưu dạng `.webp` hoặc `.png` vào `server/data/story-img/<id>/<trang>.<đuôi>`, không lưu vào CSDL. Ảnh được phục vụ ở đường dẫn `/story-img/...`.

### 3.2 Biến môi trường mới (`.env`)

| Biến | Ý nghĩa |
|---|---|
| `GEMINI_API_KEY` | Khóa API, chỉ máy chủ biết. Không có khóa thì trang Tạo truyện báo "chưa cấu hình". |
| `GEMINI_TEXT_MODEL` | Tên mô hình viết truyện. Mặc định dùng một mô hình Flash rẻ. |
| `GEMINI_IMAGE_MODEL` | Tên mô hình vẽ tranh. Mặc định dùng mô hình ảnh Flash. |
| `GEMINI_BASE_URL` | Địa chỉ API, dùng để trỏ sang máy chủ giả khi kiểm thử. |
| `ADMIN_EMAILS` | Danh sách email quản trị, cách nhau bằng dấu phẩy. |
| `GEMINI_DAILY_IMAGES` | Giới hạn số ảnh vẽ mỗi ngày để chặn chi phí, mặc định 100. |

### 3.3 Cơ sở dữ liệu

```sql
CREATE TABLE stories (
  id TEXT PRIMARY KEY,          -- vd "g-meo-di-lac-x7k2", luôn bắt đầu bằng "g-" để không trùng truyện có sẵn
  status TEXT NOT NULL,         -- 'draft' | 'published' | 'hidden'
  data TEXT NOT NULL,           -- JSON: {title, vi, ic, topics, s:[[en,vi]], q:[[hỏi,[đáp án],đúng]], chars, scenes:[...]}
  images TEXT NOT NULL DEFAULT '[]',  -- JSON: tên file ảnh theo trang, '' nếu chưa vẽ
  created_by INTEGER REFERENCES users(id),
  created_at INTEGER, updated_at INTEGER, published_at INTEGER
);
CREATE TABLE gemini_usage (day TEXT, kind TEXT, n INTEGER, PRIMARY KEY (day, kind));  -- đếm lượt gọi để giới hạn chi phí
```

### 3.4 API

| Phương thức | Đường dẫn | Ai dùng | Việc |
|---|---|---|---|
| GET | `/api/stories` | mọi người | Danh sách truyện đã đăng, cùng định dạng `A1_STORIES` và thêm `img:[...]` |
| GET | `/api/admin/stories` | quản trị | Mọi truyện, kể cả nháp và đã ẩn |
| POST | `/api/admin/stories/generate` | quản trị | Viết truyện mới, trả về bản nháp |
| PUT | `/api/admin/stories/:id` | quản trị | Lưu nội dung đã sửa |
| POST | `/api/admin/stories/:id/image` | quản trị | Vẽ hoặc vẽ lại một trang (`{page, note}`) |
| POST | `/api/admin/stories/:id/status` | quản trị | Đổi trạng thái: `published` / `hidden` / `draft` |
| DELETE | `/api/admin/stories/:id` | quản trị | Xóa truyện và ảnh |

- Quyền quản trị lấy từ `ADMIN_EMAILS`. Không ai tự cấp được quyền qua API.
- API quản trị vẫn kiểm tra Origin và Content-Type như các API ghi khác.

### 3.5 Giao diện

- `index.html` có thêm `window.TA1.admin = true/false`. Mục **Quản trị** chỉ hiện với quản trị viên.
- Khi mở app, giao diện tải `/api/stories` rồi nối vào `A.STORIES` dưới dạng truyện **Đọc thêm**, không đưa vào Lộ trình.
- Sách tranh: trang nào có `img` thì hiện ảnh thật, phóng to dần nhẹ (hiệu ứng Ken Burns), không thì hiện tranh emoji.
- Chế độ Cả bài: dùng ảnh thu nhỏ thay cho tranh emoji.

## 4. Chi phí ước tính

Giá Gemini thay đổi thường xuyên, hãy xem [bảng giá chính thức](https://ai.google.dev/gemini-api/docs/pricing) trước khi bật.

- Viết một truyện: không đáng kể, dưới 0,01 USD.
- Mỗi ảnh: khoảng 0,03–0,13 USD tùy mô hình và kích thước.
- Một truyện 8 trang, cộng vài lần vẽ lại: khoảng **0,3–1,5 USD**.

Giới hạn `GEMINI_DAILY_IMAGES` chặn chi phí tăng đột biến.

## 5. Kiểm thử

- Tạo một máy chủ Gemini giả trong `tests/`, trả JSON và ảnh mẫu, rồi trỏ `GEMINI_BASE_URL` vào đó. Kiểm thử không gọi Google thật và không tốn tiền.
- Các trường hợp cần kiểm:
  - người thường gọi API quản trị bị từ chối (403);
  - viết truyện ra bản nháp đúng định dạng;
  - lọc trình độ A1 hoạt động;
  - giới hạn ảnh mỗi ngày;
  - đăng truyện thì `/api/stories` có truyện đó, ẩn thì mất;
  - xóa truyện thì xóa luôn ảnh;
  - không truy cập được file ngoài thư mục `story-img`.

## 6. Cần anh/chị quyết định trước khi làm

1. **Khóa API Gemini**: tạo ở Google AI Studio, cần bật thanh toán vì mô hình ảnh không có gói miễn phí. Khóa chỉ đặt trong `.env`, không gửi qua chat.
2. **Email quản trị**: email nào được tạo truyện.
3. **Phong cách tranh**: màu nước thiếu nhi, hoạt hình phẳng, hay 3D dễ thương.
4. **Giới hạn chi phí**: số ảnh tối đa mỗi ngày (đề xuất 100).

## 7. Chưa làm trong đặc tả này

- Gemini đọc truyện bằng giọng AI của Google. Hiện vẫn dùng giọng đọc có sẵn của trình duyệt.
- Người học tự yêu cầu truyện theo ý mình.
- Dịch tự động các truyện cũ sang tranh Gemini. Làm được sau, bằng cách cho phép "Vẽ tranh" cả cho 24 truyện có sẵn.
