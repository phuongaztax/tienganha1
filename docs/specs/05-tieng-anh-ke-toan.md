# Đặc tả 05: Tiếng Anh chuyên ngành Kế toán (một lộ trình, cơ bản → nâng cao)

Trạng thái: **Đã làm chặng 1–8 (cơ bản + tiêu chuẩn)** (2026-12-09): 30 chủ đề, 600 từ, 14 hội thoại, 13 truyện tình huống, 6 bài phát âm, 8 mẹo, 2 bài kiểm tra, 38 ngày. Chặng 1–4 làm trước; chặng 5–8 thêm cùng ngày (file `*-kt-2.js`, chỉ nối vào cuối mảng nên mã báo lỗi và 19 ngày cũ không đổi). Một trình độ "Kế toán" (mã `kt`, trước là `kt1`), không chia cấp; mức độ thể hiện qua tên chặng. Chờ làm chặng 9–11 (nâng cao), thư viện mẫu email. Nội dung cần người có chuyên môn kế toán, thuế đọc duyệt, nhất là chặng 7 (thuế).

## 1. Mục tiêu

- Dành cho người đang làm hoặc sắp làm kế toán, thuế, kiểm toán ở Việt Nam: làm việc với khách hàng, công ty mẹ, kiểm toán nước ngoài, phần mềm và tài liệu tiếng Anh.
- Học để **làm được việc**, không chỉ thuộc từ. Mỗi giai đoạn kết thúc bằng các tình huống công việc thật: đọc chứng từ, viết email, giải trình số liệu, trả lời kiểm toán.
- Tổng khoảng **840 từ và cụm từ** (42 chủ đề × 20), thêm khoảng **150 mẫu câu, mẫu email**.

## 2. Một trình độ, 11 chặng

Chỉ có **một** trình độ "Kế toán" trong nhóm "💼 Chuyên ngành" của hộp chọn trình độ (mã `kt`). Lộ trình đi từ dễ đến khó; tên chặng ghi kèm mức độ để người học biết mình đang ở đâu.

| Giai đoạn | Chặng | Đầu vào | Chủ đề | Ngày | Học xong làm được |
|---|---|---|---|---|---|
| Cơ bản | 1–4 | A2 | 15 (300 từ) | 19 | Đọc số tiền, hóa đơn, chứng từ; hiểu Nợ/Có, tài khoản; viết email ngắn xin chứng từ, nhắc thanh toán |
| Tiêu chuẩn | 5–8 | B1 | 15 (300 từ) | 19 | Đọc và giải thích báo cáo tài chính; khóa sổ; trao đổi về thuế GTGT, TNDN, TNCN, nhà thầu; báo cáo cho quản lý |
| Nâng cao | 9–11 | B2 | 12 (240 từ) | 15 | Làm việc với IFRS, hợp nhất, giá chuyển nhượng; trả lời thư quản lý của kiểm toán, giải trình khi thanh tra thuế; phân tích, thuyết trình, đàm phán |

Tổng 42 chủ đề, 840 từ, 53 ngày. Mỗi chặng 3–4 chủ đề rồi một ngày ôn tập; ngày cuối là "Tổng kết". Lộ trình viết sẵn đủ 11 chặng trong `ORDER_KT` (`views-learn.js`): chủ đề chưa có dữ liệu tự bỏ qua, chặng chưa có chủ đề nào thì không hiện ngày ôn. Thêm chặng mới chỉ cần thêm dữ liệu, ngày người học đã xong không đổi.

| Chặng | Tên | Chủ đề (id) |
|---|---|---|
| 1 | Cơ bản · Nghề & con số | `kt-nghe-ke-toan`, `kt-con-so`, `kt-tai-san`, `kt-no-von` |
| 2 | Cơ bản · Sổ sách & chứng từ | `kt-doanh-thu`, `kt-chi-phi`, `kt-chung-tu`, `kt-no-co` |
| 3 | Cơ bản · Mua bán & tiền | `kt-mua-hang`, `kt-ban-hang`, `kt-ngan-hang`, `kt-ton-kho` |
| 4 | Cơ bản · Làm việc mỗi ngày | `kt-tien-luong`, `kt-phan-mem`, `kt-email` |
| 5 | Tiêu chuẩn · Báo cáo tài chính | `kt-bang-can-doi`, `kt-ket-qua-kinh-doanh`, `kt-luu-chuyen-tien`, `kt-thuyet-minh` |
| 6 | Tiêu chuẩn · Khóa sổ cuối kỳ | `kt-khau-hao`, `kt-du-phong`, `kt-khoa-so`, `kt-hoa-don-dien-tu` |
| 7 | Tiêu chuẩn · Thuế | `kt-thue-gtgt`, `kt-thue-tndn`, `kt-thue-tncn`, `kt-thue-nha-thau` |
| 8 | Tiêu chuẩn · Quản trị & báo cáo | `kt-gia-thanh`, `kt-kiem-soat-noi-bo`, `kt-hop-bao-cao` |
| 9 | Nâng cao · Chuẩn mực quốc tế | `kt-ifrs`, `kt-ghi-nhan-doanh-thu`, `kt-thue-tai-san`, `kt-hop-nhat` |
| 10 | Nâng cao · Kiểm toán & thanh tra | `kt-kiem-toan`, `kt-thanh-tra-thue`, `kt-gia-chuyen-nhuong`, `kt-hop-dong` |
| 11 | Nâng cao · Phân tích & chiến lược | `kt-phan-tich`, `kt-ke-hoach`, `kt-sap-nhap`, `kt-thuyet-trinh` |

## 3. Chủ đề từng cấp

### Chặng 1–4, cơ bản: ngôn ngữ của công việc hằng ngày

| # | Chủ đề | Ví dụ từ |
|---|---|---|
| 1 | Nghề kế toán, phòng ban | accountant, chief accountant, bookkeeper, CFO, finance department |
| 2 | Con số, tiền tệ, ngày tháng | thousand, million, decimal point, per cent, VND, due date |
| 3 | Tài sản | asset, cash, inventory, equipment, receivable |
| 4 | Nợ phải trả, vốn chủ sở hữu | liability, payable, loan, equity, share capital |
| 5 | Doanh thu, thu nhập | revenue, sales, income, discount, return |
| 6 | Chi phí | expense, cost, rent, utilities, overhead |
| 7 | Chứng từ | invoice, receipt, voucher, delivery note, contract |
| 8 | Mua hàng, nhà cung cấp | supplier, purchase order, quotation, goods received |
| 9 | Bán hàng, khách hàng | customer, credit note, outstanding balance, reminder |
| 10 | Tiền mặt, ngân hàng | bank statement, transfer, deposit, withdrawal, bank charge |
| 11 | Tiền lương | payroll, gross salary, net salary, allowance, social insurance |
| 12 | Hàng tồn kho | stock, stocktake, warehouse, unit cost, write-off |
| 13 | Nợ, có, sổ sách | debit, credit, journal entry, ledger, trial balance |
| 14 | Phần mềm, bảng tính | spreadsheet, formula, ERP, export, backup |
| 15 | Email, điện thoại cơ bản | attached, kindly, as requested, follow up, confirm |

### Chặng 5–8, tiêu chuẩn: báo cáo và thuế

| # | Chủ đề |
|---|---|
| 1 | Bảng cân đối kế toán (balance sheet / statement of financial position) |
| 2 | Báo cáo kết quả kinh doanh (income statement, gross profit, operating profit) |
| 3 | Báo cáo lưu chuyển tiền tệ |
| 4 | Thuyết minh báo cáo tài chính, chính sách kế toán |
| 5 | Tài sản cố định, khấu hao |
| 6 | Công nợ, dự phòng, nợ khó đòi |
| 7 | Khóa sổ cuối kỳ: trích trước, trả trước, điều chỉnh |
| 8 | Thuế giá trị gia tăng (VAT): đầu vào, đầu ra, khấu trừ, hoàn thuế |
| 9 | Thuế thu nhập doanh nghiệp (CIT): chi phí được trừ, quyết toán |
| 10 | Thuế thu nhập cá nhân (PIT): khấu trừ tại nguồn, giảm trừ gia cảnh |
| 11 | Thuế nhà thầu, giao dịch với nước ngoài, hiệp định tránh đánh thuế hai lần |
| 12 | Hóa đơn điện tử, kê khai, nộp thuế |
| 13 | Kế toán quản trị: giá thành, ngân sách, chênh lệch so với kế hoạch |
| 14 | Kiểm soát nội bộ, quy trình phê duyệt |
| 15 | Họp và báo cáo cho quản lý |

### Chặng 9–11, nâng cao: chuẩn mực quốc tế, kiểm toán, tư vấn

| # | Chủ đề |
|---|---|
| 1 | IFRS và chuyển đổi từ VAS |
| 2 | Ghi nhận doanh thu theo hợp đồng (IFRS 15) |
| 3 | Thuê tài sản (IFRS 16), công cụ tài chính |
| 4 | Hợp nhất, giao dịch nội bộ tập đoàn |
| 5 | Giao dịch liên kết, giá chuyển nhượng |
| 6 | Kiểm toán độc lập: bút toán điều chỉnh, thư quản lý |
| 7 | Thanh tra, kiểm tra thuế, giải trình |
| 8 | Phân tích tài chính: chỉ số, KPI |
| 9 | Kế hoạch tài chính, dự báo |
| 10 | Mua bán, sáp nhập, thẩm định (due diligence) |
| 11 | Hợp đồng, điều khoản thanh toán |
| 12 | Thuyết trình, đàm phán, viết báo cáo cho công ty mẹ |

## 4. Phần ứng dụng thực tế

Đây là phần làm cho mục này khác một danh sách từ. Mỗi giai đoạn có:

| Loại | Dùng khuôn có sẵn | Cơ bản | Tiêu chuẩn | Nâng cao |
|---|---|---|---|---|
| **Hội thoại tình huống** (nghe, đóng vai) | Giao tiếp (`_DIALOGUES`) | Nhà cung cấp gọi hỏi tiền hàng; sếp hỏi số dư ngân hàng | Kiểm toán hỏi về một khoản chi; giải thích lãi giảm so với tháng trước | Họp với công ty mẹ về kết quả quý; đàm phán điều khoản thanh toán |
| **Tài liệu thật** (đọc, trả lời câu hỏi) | Truyện ngắn (`_STORIES`), đổi tên hiển thị thành "Tài liệu" | Hóa đơn nước ngoài, sao kê ngân hàng, email nhắc nợ | Báo cáo kết quả kinh doanh rút gọn, email kiểm toán gửi danh sách yêu cầu | Trích thư quản lý, trích chính sách giá chuyển nhượng |
| **Phát âm** | Phát âm (`_PRON`) | Đọc số lớn, số thập phân, năm, phần trăm; receipt (p câm), debit, ledger | accrual, depreciation, fiscal, liability | consolidation, amortisation, IFRS, đọc tên viết tắt |
| **Mẹo** | Mẹo (`_TIPS`) | Cách viết số tiền bằng chữ; dấu phẩy và dấu chấm trong số (Việt Nam ngược với tiếng Anh) | Cùng một khái niệm có nhiều cách gọi (turnover / revenue, CIT / EIT) | Từ VAS sang IFRS: những từ "giống mà khác nghĩa" |
| **Bài kiểm tra cuối giai đoạn** | Thi thử (`_EXAMS`), dạng read-q, read-pick, listen-q, write | Đọc hóa đơn, điền thông tin; viết email xin chứng từ | Đọc báo cáo, chọn đáp án; viết email giải trình chênh lệch | Đọc trích văn bản, trả lời; viết thư trả lời kiểm toán |

Phần Viết chấm theo tiêu chí như đề thi thử người lớn đang có (ý cần có, từ khóa, số từ tối thiểu, bài mẫu đạt mọi tiêu chí).

**Thư viện mẫu email, công văn** (làm sau, đợt C): khoảng 30 mẫu song ngữ, bấm để chép, ví dụ "Xin bổ sung chứng từ", "Nhắc thanh toán lần 2", "Xác nhận số dư công nợ", "Giải trình chênh lệch", "Trả lời thư quản lý".

## 5. Nguyên tắc nội dung

- **Chính xác hơn hết.** Đây là nội dung nghiệp vụ: phần thuế và chuẩn mực phải được người có chuyên môn kế toán, thuế đọc duyệt trước khi lên web.
- **Theo văn bản hiện hành, ghi ngày cập nhật.** Luật thuế, chế độ kế toán và hóa đơn ở Việt Nam thay đổi thường xuyên. Câu nào nói tới quy định thì phải kiểm tra văn bản mới nhất lúc soạn, và mục này có ngày cập nhật hiện trên màn hình (như `EXAM_INFO_DATE`). Không ghi thuế suất, mốc ngày cụ thể nếu không cần cho việc học từ.
- **Ghi cả các cách gọi khác nhau.** Ví dụ: balance sheet / statement of financial position, turnover (Anh) / revenue, corporate income tax / enterprise income tax (văn bản dịch của Việt Nam). Người học gặp cách nào cũng hiểu.
- **Tình huống là của doanh nghiệp Việt Nam**: tên công ty, đồng tiền VND, cơ quan thuế, hóa đơn điện tử. Tên công ty, người trong ví dụ là tên tự đặt.
- **Không chép giáo trình có bản quyền** (sách tiếng Anh chuyên ngành tài chính, kế toán của các nhà xuất bản). Tham khảo thuật ngữ từ: bảng thuật ngữ của IFRS Foundation, bảng thuật ngữ của ACCA, bản dịch tiếng Anh chính thức của văn bản pháp luật Việt Nam (nếu có).
- Từ **được trùng** với các trình độ khác (như TOEIC) nhưng **câu ví dụ phải khác**; trong trình độ Kế toán thì không trùng từ.

## 6. Cách làm trên web

- Nhánh `PROF = ['kt']` trong `core.js` (`famOf` → `'prof'`, `A.PROF`), nhóm "💼 Chuyên ngành" trong hộp chọn trình độ. Sau này thêm IT, thể thao: mỗi ngành một mã trong nhánh này. Mã cũ `kt1` trong máy người học tự đổi sang `kt`.
- Dữ liệu `data/ke-toan/`: `vocab-kt.js` (`KT_RAW`, id `kt-`), `content-kt.js` (hội thoại, truyện tình huống + tranh, phát âm, mẹo), `exam-kt.js` (mỗi giai đoạn một bài kiểm tra). Chặng 5–8 ở file riêng `vocab-kt-2.js`, `content-kt-2.js`, `exam-kt-2.js` (dùng `push`, nạp sau file chặng 1–4). Hội thoại mới có trường `topics` để gắn đúng ngày học chủ đề đó; hội thoại không có `topics` vẫn xoay vòng như cũ.
- Lộ trình `ORDER_KT` (11 chặng), tên chặng `SNAMES.kt`, huy hiệu về đích `dkkt`.
- Dùng lại toàn bộ màn có sẵn: Hôm nay, Lộ trình, Từ vựng, Ôn tập, Trò chơi, Nghe, Chính tả, Giao tiếp, Truyện, Thi thử. Ngữ pháp dùng chung.

## 7. Các đợt

| Đợt | Nội dung |
|---|---|
| A (đã làm) | Nhánh "Chuyên ngành" + chặng 1–4 (cơ bản) đủ nội dung |
| B (đã làm) | Chặng 5–8 (tiêu chuẩn): 15 chủ đề, hội thoại, truyện, bài kiểm tra; cần duyệt kỹ phần thuế |
| C | Chặng 9–11 (nâng cao) + thư viện mẫu email, công văn |

## 8. Cần bạn quyết

1. Ai duyệt nội dung thuế và chuẩn mực trước khi đưa lên web?
