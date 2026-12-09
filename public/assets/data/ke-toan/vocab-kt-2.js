/* Tiếng Anh Kế toán · chặng 5–8 (tiêu chuẩn, đầu vào B1): báo cáo tài chính, khóa sổ, thuế, quản trị.
   Nối vào cuối KT_RAW (nạp sau vocab-kt.js) nên mã báo lỗi bắt đầu từ KT 16. Chỉ thêm vào cuối, không chèn giữa.
   Không ghi thuế suất, mốc ngày cụ thể: quy định thay đổi thường xuyên.
   Định dạng: từ|phiên âm|nghĩa|câu ví dụ|dịch câu|hình (emoji) */
window.KT_RAW = window.KT_RAW || [];
window.KT_RAW.push(
// ===== KT 16 · Bảng cân đối kế toán (từ thứ k của chủ đề này = mã KT 16.k) =====
["kt-bang-can-doi","Bảng cân đối kế toán","📊",`balance sheet|/ˈbæləns ʃiːt/|bảng cân đối kế toán|The balance sheet shows what the company owns and owes on one day.|Bảng cân đối kế toán cho thấy công ty có gì và nợ gì vào một ngày.|📊
statement of financial position|/ˌsteɪtmənt əv faɪˌnænʃl pəˈzɪʃn/|báo cáo tình hình tài chính (tên theo IFRS)|Under IFRS, the balance sheet is called the statement of financial position.|Theo IFRS, bảng cân đối kế toán gọi là báo cáo tình hình tài chính.|📄
total assets|/ˌtəʊtl ˈæsets/|tổng tài sản|Total assets must equal total liabilities plus equity.|Tổng tài sản phải bằng tổng nợ phải trả cộng vốn chủ sở hữu.|🟰
total liabilities|/ˌtəʊtl laɪəˈbɪlətiz/|tổng nợ phải trả|Total liabilities rose because of the new bank loan.|Tổng nợ phải trả tăng vì khoản vay ngân hàng mới.|📈
net assets|/ˌnet ˈæsets/|tài sản thuần|Net assets are total assets minus total liabilities.|Tài sản thuần là tổng tài sản trừ tổng nợ phải trả.|➖
working capital|/ˌwɜːkɪŋ ˈkæpɪtl/|vốn lưu động|We need more working capital to buy materials for the big order.|Chúng tôi cần thêm vốn lưu động để mua nguyên liệu cho đơn hàng lớn.|🔄
cash and cash equivalents|/ˌkæʃ ən ˌkæʃ ɪˈkwɪvələnts/|tiền và các khoản tương đương tiền|Three-month deposits are shown as cash and cash equivalents.|Tiền gửi kỳ hạn ba tháng được trình bày là các khoản tương đương tiền.|💵
trade receivables|/ˌtreɪd rɪˈsiːvəblz/|phải thu khách hàng|Trade receivables are high because customers pay slowly.|Phải thu khách hàng cao vì khách trả tiền chậm.|📥
trade payables|/ˌtreɪd ˈpeɪəblz/|phải trả người bán|Trade payables fell after we paid the big suppliers in December.|Phải trả người bán giảm sau khi chúng tôi trả các nhà cung cấp lớn vào tháng Mười Hai.|📤
prepaid expenses|/ˌpriːpeɪd ɪkˈspensɪz/|chi phí trả trước|The yearly insurance is recorded as prepaid expenses first.|Phí bảo hiểm cả năm trước tiên được ghi vào chi phí trả trước.|⏪
accrued expenses|/əˌkruːd ɪkˈspensɪz/|chi phí phải trả (đã trích trước)|December electricity is an accrued expense because the bill comes in January.|Tiền điện tháng Mười Hai là chi phí phải trả vì hóa đơn đến vào tháng Một.|⏩
short-term borrowings|/ˌʃɔːt tɜːm ˈbɒrəʊɪŋz/|vay ngắn hạn|Short-term borrowings must be repaid within twelve months.|Các khoản vay ngắn hạn phải trả trong vòng mười hai tháng.|🏦
owner's capital|/ˌəʊnəz ˈkæpɪtl/|vốn đầu tư của chủ sở hữu|The owner's capital did not change this year.|Vốn đầu tư của chủ sở hữu năm nay không thay đổi.|🧱
reserves|/rɪˈzɜːvz/|các quỹ (thuộc vốn chủ sở hữu)|Part of the profit was moved to the development reserve.|Một phần lợi nhuận được chuyển vào quỹ đầu tư phát triển.|🏺
carrying amount|/ˈkæriɪŋ əˌmaʊnt/|giá trị ghi sổ|The carrying amount of the machine is now two hundred million dong.|Giá trị ghi sổ của máy hiện là hai trăm triệu đồng.|🏷️
historical cost|/hɪˌstɒrɪkl ˈkɒst/|giá gốc|Land is shown at historical cost, not at market price.|Đất được trình bày theo giá gốc, không theo giá thị trường.|🕰️
reporting date|/rɪˈpɔːtɪŋ deɪt/|ngày kết thúc kỳ báo cáo|At the reporting date, the company had no overdue loans.|Tại ngày kết thúc kỳ báo cáo, công ty không có khoản vay quá hạn.|📅
comparative figures|/kəmˌpærətɪv ˈfɪɡəz/|số liệu so sánh (kỳ trước)|Show last year's comparative figures next to this year's.|Trình bày số liệu năm trước bên cạnh số liệu năm nay.|↔️
classify|/ˈklæsɪfaɪ/|phân loại|Classify the loan as long-term because it is due in three years.|Phân loại khoản vay là dài hạn vì ba năm nữa mới đến hạn.|🗂️
liquidity|/lɪˈkwɪdəti/|khả năng thanh khoản|Good liquidity means we can pay our bills on time.|Thanh khoản tốt nghĩa là chúng tôi trả được các hóa đơn đúng hạn.|💧`],

// ===== KT 17 · Báo cáo kết quả kinh doanh (từ thứ k của chủ đề này = mã KT 17.k) =====
["kt-ket-qua-kinh-doanh","Báo cáo kết quả kinh doanh","📑",`income statement|/ˈɪnkʌm ˌsteɪtmənt/|báo cáo kết quả hoạt động kinh doanh|The income statement shows revenue and expenses for the whole year.|Báo cáo kết quả kinh doanh thể hiện doanh thu và chi phí của cả năm.|📑
profit and loss account|/ˌprɒfɪt ən ˈlɒs əˌkaʊnt/|báo cáo lãi lỗ (cách gọi kiểu Anh)|Our British owner calls it the profit and loss account.|Chủ sở hữu người Anh của chúng tôi gọi nó là báo cáo lãi lỗ.|📃
net revenue|/ˌnet ˈrevənjuː/|doanh thu thuần|Net revenue is revenue after returns and discounts.|Doanh thu thuần là doanh thu sau khi trừ hàng trả lại và chiết khấu.|💹
cost of goods sold|/ˌkɒst əv ɡʊdz ˈsəʊld/|giá vốn hàng bán|Cost of goods sold went up because raw materials became more expensive.|Giá vốn hàng bán tăng vì nguyên liệu đắt hơn.|📦
gross profit|/ˌɡrəʊs ˈprɒfɪt/|lợi nhuận gộp|Gross profit is net revenue minus cost of goods sold.|Lợi nhuận gộp là doanh thu thuần trừ giá vốn hàng bán.|🟩
gross margin|/ˌɡrəʊs ˈmɑːdʒɪn/|biên lợi nhuận gộp|Our gross margin fell from thirty to twenty-five per cent.|Biên lợi nhuận gộp của chúng tôi giảm từ ba mươi xuống hai mươi lăm phần trăm.|📐
selling expenses|/ˈselɪŋ ɪkˌspensɪz/|chi phí bán hàng|Sales commissions are part of selling expenses.|Hoa hồng bán hàng là một phần của chi phí bán hàng.|🛍️
administrative expenses|/ədˈmɪnɪstrətɪv ɪkˌspensɪz/|chi phí quản lý doanh nghiệp|Office rent is included in administrative expenses.|Tiền thuê văn phòng nằm trong chi phí quản lý doanh nghiệp.|🗄️
operating profit|/ˌɒpəreɪtɪŋ ˈprɒfɪt/|lợi nhuận thuần từ hoạt động kinh doanh|Operating profit improved after we cut administrative costs.|Lợi nhuận từ hoạt động kinh doanh tăng sau khi cắt giảm chi phí quản lý.|⚙️
financial income|/faɪˌnænʃl ˈɪnkʌm/|doanh thu hoạt động tài chính|Interest from bank deposits is financial income.|Lãi tiền gửi ngân hàng là doanh thu hoạt động tài chính.|🪙
financial expenses|/faɪˌnænʃl ɪkˈspensɪz/|chi phí tài chính|Loan interest is recorded under financial expenses.|Lãi vay được ghi vào chi phí tài chính.|💸
other expenses|/ˌʌðər ɪkˈspensɪz/|chi phí khác|The fine for late delivery was booked as other expenses.|Tiền phạt giao hàng trễ được ghi vào chi phí khác.|🧩
profit before tax|/ˌprɒfɪt bɪˌfɔː ˈtæks/|lợi nhuận kế toán trước thuế|Profit before tax was four billion dong this year.|Lợi nhuận trước thuế năm nay là bốn tỷ đồng.|🧮
income tax expense|/ˈɪnkʌm tæks ɪkˌspens/|chi phí thuế thu nhập doanh nghiệp|Income tax expense is shown just above net profit.|Chi phí thuế TNDN được trình bày ngay trên dòng lợi nhuận sau thuế.|🏛️
net profit|/ˌnet ˈprɒfɪt/|lợi nhuận sau thuế|Net profit is what is left for the shareholders.|Lợi nhuận sau thuế là phần còn lại cho cổ đông.|🏆
earnings per share|/ˌɜːnɪŋz pə ˈʃeə(r)/|lãi cơ bản trên cổ phiếu|Listed companies must report earnings per share.|Công ty niêm yết phải báo cáo lãi cơ bản trên cổ phiếu.|📜
foreign exchange gain|/ˌfɒrən ɪksˈtʃeɪndʒ ɡeɪn/|lãi chênh lệch tỷ giá|The stronger dollar gave us a foreign exchange gain.|Đồng đô la tăng giá giúp chúng tôi có lãi chênh lệch tỷ giá.|💱
revenue deductions|/ˈrevənjuː dɪˌdʌkʃnz/|các khoản giảm trừ doanh thu|Returns and trade discounts are revenue deductions.|Hàng bán bị trả lại và chiết khấu thương mại là các khoản giảm trừ doanh thu.|➖
year-on-year|/ˌjɪər ɒn ˈjɪə(r)/|so với cùng kỳ năm trước|Revenue grew twelve per cent year-on-year.|Doanh thu tăng mười hai phần trăm so với cùng kỳ năm trước.|📆
for the year ended|/fə ðə ˌjɪər ˈendɪd/|cho năm tài chính kết thúc ngày|This is the income statement for the year ended 31 December.|Đây là báo cáo kết quả kinh doanh cho năm tài chính kết thúc ngày 31 tháng Mười Hai.|🗓️`],

// ===== KT 18 · Lưu chuyển tiền tệ (từ thứ k của chủ đề này = mã KT 18.k) =====
["kt-luu-chuyen-tien","Lưu chuyển tiền tệ","💧",`cash flow statement|/ˈkæʃ fləʊ ˌsteɪtmənt/|báo cáo lưu chuyển tiền tệ|The cash flow statement explains why our cash went down.|Báo cáo lưu chuyển tiền tệ giải thích vì sao tiền của chúng tôi giảm.|📄
cash flow|/ˈkæʃ fləʊ/|dòng tiền|A business with profit can still fail if its cash flow is poor.|Doanh nghiệp có lãi vẫn có thể thất bại nếu dòng tiền kém.|💧
cash inflow|/ˈkæʃ ˌɪnfləʊ/|dòng tiền vào|The biggest cash inflow this month came from customer payments.|Dòng tiền vào lớn nhất tháng này đến từ khách hàng trả nợ.|⬇️
cash outflow|/ˈkæʃ ˌaʊtfləʊ/|dòng tiền ra|Salaries are our largest monthly cash outflow.|Lương là dòng tiền ra lớn nhất hằng tháng của chúng tôi.|⬆️
operating activities|/ˌɒpəreɪtɪŋ ækˈtɪvətiz/|hoạt động kinh doanh|Cash from operating activities was positive this year.|Tiền từ hoạt động kinh doanh năm nay dương.|🏪
investing activities|/ɪnˌvestɪŋ ækˈtɪvətiz/|hoạt động đầu tư|Buying the new factory is shown under investing activities.|Việc mua nhà xưởng mới được trình bày trong hoạt động đầu tư.|🏗️
financing activities|/ˈfaɪnænsɪŋ ækˌtɪvətiz/|hoạt động tài chính|New loans and dividend payments are financing activities.|Vay mới và trả cổ tức là hoạt động tài chính.|🏦
direct method|/dəˌrekt ˈmeθəd/|phương pháp trực tiếp|The direct method lists actual cash received and paid.|Phương pháp trực tiếp liệt kê tiền thực thu và thực chi.|➡️
indirect method|/ˌɪndəˌrekt ˈmeθəd/|phương pháp gián tiếp|The indirect method starts from profit before tax.|Phương pháp gián tiếp bắt đầu từ lợi nhuận trước thuế.|↪️
non-cash item|/ˌnɒn ˈkæʃ ˌaɪtəm/|khoản mục không bằng tiền|Depreciation is a non-cash item, so we add it back.|Khấu hao là khoản không bằng tiền, nên được cộng lại.|🚫
net cash|/ˌnet ˈkæʃ/|lưu chuyển tiền thuần|Net cash from investing activities was negative.|Lưu chuyển tiền thuần từ hoạt động đầu tư bị âm.|🧮
negative cash flow|/ˌneɡətɪv ˈkæʃ fləʊ/|dòng tiền âm|We had negative cash flow for two months after the expansion.|Chúng tôi bị dòng tiền âm hai tháng sau khi mở rộng.|🔻
cash position|/ˈkæʃ pəˌzɪʃn/|tình hình tiền|The director asks about our cash position every Monday.|Giám đốc hỏi về tình hình tiền mỗi thứ Hai.|📍
cash shortfall|/ˈkæʃ ˌʃɔːtfɔːl/|thiếu hụt tiền|We expect a cash shortfall in March before the Tet payments arrive.|Chúng tôi dự kiến thiếu tiền vào tháng Ba trước khi tiền hàng Tết về.|🕳️
proceeds|/ˈprəʊsiːdz/|tiền thu được (từ bán, vay)|The proceeds from selling the old van were sixty million dong.|Tiền thu từ bán chiếc xe tải cũ là sáu mươi triệu đồng.|💰
capital expenditure|/ˌkæpɪtl ɪkˈspendɪtʃə(r)/|chi đầu tư tài sản (capex)|Capital expenditure this year was mainly for new machines.|Chi đầu tư năm nay chủ yếu cho máy móc mới.|🏭
dividends paid|/ˌdɪvɪdendz ˈpeɪd/|cổ tức đã trả|Dividends paid are shown under financing activities.|Cổ tức đã trả được trình bày trong hoạt động tài chính.|🎁
cash forecast|/ˈkæʃ ˌfɔːkɑːst/|dự báo dòng tiền|Update the thirteen-week cash forecast every Friday.|Cập nhật dự báo dòng tiền mười ba tuần vào mỗi thứ Sáu.|🔮
reconcile|/ˈrekənsaɪl/|đối chiếu cho khớp|Reconcile the cash flow statement with the change in cash.|Đối chiếu báo cáo lưu chuyển tiền tệ với mức thay đổi của tiền.|🔍
net increase in cash|/ˌnet ˈɪnkriːs ɪn ˈkæʃ/|tăng tiền thuần trong kỳ|The net increase in cash was small despite the high profit.|Tiền tăng thuần trong kỳ ít dù lợi nhuận cao.|➕`],

// ===== KT 19 · Thuyết minh & chính sách kế toán (từ thứ k của chủ đề này = mã KT 19.k) =====
["kt-thuyet-minh","Thuyết minh & chính sách kế toán","📝",`notes to the financial statements|/ˌnəʊts tə ðə faɪˌnænʃl ˈsteɪtmənts/|thuyết minh báo cáo tài chính|The notes to the financial statements explain each important number.|Thuyết minh báo cáo tài chính giải thích từng con số quan trọng.|📝
financial statements|/faɪˌnænʃl ˈsteɪtmənts/|báo cáo tài chính|The financial statements must be submitted after the year ends.|Báo cáo tài chính phải nộp sau khi kết thúc năm.|📚
accounting policy|/əˈkaʊntɪŋ ˌpɒləsi/|chính sách kế toán|Our accounting policy is to depreciate computers over three years.|Chính sách kế toán của chúng tôi là khấu hao máy tính trong ba năm.|📘
accounting standard|/əˈkaʊntɪŋ ˌstændəd/|chuẩn mực kế toán|Which accounting standard covers inventory?|Chuẩn mực kế toán nào quy định về hàng tồn kho?|📏
accounting regime|/əˈkaʊntɪŋ reɪˌʒiːm/|chế độ kế toán|Small companies may choose a simpler accounting regime.|Doanh nghiệp nhỏ có thể chọn chế độ kế toán đơn giản hơn.|📗
fiscal year|/ˌfɪskl ˈjɪə(r)/|năm tài chính|Our fiscal year runs from January to December.|Năm tài chính của chúng tôi từ tháng Một đến tháng Mười Hai.|🗓️
accounting period|/əˈkaʊntɪŋ ˌpɪəriəd/|kỳ kế toán|Record the expense in the accounting period when it happens.|Ghi nhận chi phí vào kỳ kế toán mà nó phát sinh.|⏳
reporting currency|/rɪˈpɔːtɪŋ ˌkʌrənsi/|đơn vị tiền tệ trong kế toán|The reporting currency of the company is Viet Nam dong.|Đơn vị tiền tệ trong kế toán của công ty là đồng Việt Nam.|💱
going concern|/ˌɡəʊɪŋ kənˈsɜːn/|hoạt động liên tục|The auditors were worried about going concern after three years of losses.|Kiểm toán lo ngại về khả năng hoạt động liên tục sau ba năm lỗ.|♾️
accrual basis|/əˈkruːəl ˌbeɪsɪs/|cơ sở dồn tích|On an accrual basis, we record revenue when we deliver, not when we are paid.|Theo cơ sở dồn tích, ta ghi doanh thu khi giao hàng, không phải khi nhận tiền.|⚖️
disclosure|/dɪsˈkləʊʒə(r)/|thông tin thuyết minh|The loan conditions need a separate disclosure.|Điều kiện khoản vay cần được thuyết minh riêng.|🔦
disclose|/dɪsˈkləʊz/|trình bày, công bố|We must disclose all transactions with the parent company.|Chúng tôi phải công bố mọi giao dịch với công ty mẹ.|📢
related party|/rɪˌleɪtɪd ˈpɑːti/|bên liên quan|The director's sister's company is a related party.|Công ty của em gái giám đốc là bên liên quan.|🔗
contingent liability|/kənˌtɪndʒənt laɪəˈbɪləti/|nợ tiềm tàng|The court case is disclosed as a contingent liability.|Vụ kiện được thuyết minh là một khoản nợ tiềm tàng.|❔
subsequent event|/ˌsʌbsɪkwənt ɪˈvent/|sự kiện phát sinh sau ngày kết thúc kỳ|The fire in February is a subsequent event for last year's report.|Vụ cháy tháng Hai là sự kiện phát sinh sau ngày kết thúc kỳ của báo cáo năm ngoái.|🔥
commitment|/kəˈmɪtmənt/|cam kết|We have a commitment to buy two machines next year.|Chúng tôi có cam kết mua hai máy vào năm sau.|🤞
estimate|/ˈestɪmət/|ước tính|The warranty cost is only an estimate.|Chi phí bảo hành chỉ là một ước tính.|🎲
material|/məˈtɪəriəl/|trọng yếu|A difference of a few thousand dong is not material.|Chênh lệch vài nghìn đồng là không trọng yếu.|⭐
consistent|/kənˈsɪstənt/|nhất quán|Use consistent methods from one year to the next.|Áp dụng phương pháp nhất quán từ năm này sang năm khác.|🔁
prior year|/ˌpraɪə ˈjɪə(r)/|năm trước|We found an error in the prior year figures.|Chúng tôi phát hiện sai sót trong số liệu năm trước.|⏮️`],

// ===== KT 20 · Tài sản cố định & khấu hao (từ thứ k của chủ đề này = mã KT 20.k) =====
["kt-khau-hao","Tài sản cố định & khấu hao","🛠️",`depreciation|/dɪˌpriːʃiˈeɪʃn/|khấu hao|Depreciation spreads the cost of an asset over its useful life.|Khấu hao phân bổ nguyên giá tài sản trong thời gian sử dụng.|📉
depreciate|/dɪˈpriːʃieɪt/|trích khấu hao|We depreciate delivery vans over six years.|Chúng tôi khấu hao xe tải giao hàng trong sáu năm.|🚚
straight-line method|/ˌstreɪt laɪn ˈmeθəd/|phương pháp đường thẳng|With the straight-line method, the charge is the same every month.|Với phương pháp đường thẳng, mức trích tháng nào cũng như nhau.|📏
declining balance method|/dɪˌklaɪnɪŋ ˈbæləns ˌmeθəd/|phương pháp số dư giảm dần|The declining balance method gives a bigger charge in the first years.|Phương pháp số dư giảm dần cho mức trích lớn hơn ở những năm đầu.|📐
useful life|/ˌjuːsfl ˈlaɪf/|thời gian sử dụng hữu ích|What is the useful life of this printer?|Thời gian sử dụng của máy in này là bao lâu?|⌛
residual value|/rɪˌzɪdjuəl ˈvæljuː/|giá trị thanh lý ước tính|We expect a residual value of ten per cent for the trucks.|Chúng tôi dự kiến giá trị thanh lý của xe tải là mười phần trăm.|🪙
original cost|/əˌrɪdʒənl ˈkɒst/|nguyên giá|The original cost includes the price, transport and installation.|Nguyên giá gồm giá mua, vận chuyển và lắp đặt.|🏷️
accumulated depreciation|/əˌkjuːmjəleɪtɪd dɪpriːʃiˈeɪʃn/|hao mòn lũy kế|Accumulated depreciation grows a little every month.|Hao mòn lũy kế tăng một chút mỗi tháng.|📚
net book value|/ˌnet ˈbʊk ˌvæljuː/|giá trị còn lại|Net book value is original cost minus accumulated depreciation.|Giá trị còn lại là nguyên giá trừ hao mòn lũy kế.|📘
amortisation|/əˌmɔːtaɪˈzeɪʃn/|phân bổ (tài sản vô hình)|Amortisation of the software starts when we begin using it.|Việc phân bổ phần mềm bắt đầu khi chúng tôi đưa vào sử dụng.|💿
fixed asset register|/ˌfɪkst ˈæset ˌredʒɪstə(r)/|sổ theo dõi tài sản cố định|Every laptop is listed in the fixed asset register.|Mọi máy tính xách tay đều có trong sổ theo dõi tài sản cố định.|📒
asset tag|/ˈæset tæɡ/|nhãn tài sản|Put an asset tag on each new desk.|Dán nhãn tài sản lên từng chiếc bàn mới.|🔖
capitalise|/ˈkæpɪtəlaɪz/|ghi tăng tài sản (vốn hóa)|We capitalise the cost of the new air-conditioning system.|Chúng tôi vốn hóa chi phí hệ thống điều hòa mới.|🧱
dispose of|/dɪˈspəʊz əv/|thanh lý|The company disposed of three old computers.|Công ty đã thanh lý ba máy tính cũ.|♻️
disposal|/dɪˈspəʊzl/|việc thanh lý|Every disposal needs a signed disposal record.|Mỗi lần thanh lý cần biên bản thanh lý có chữ ký.|🗑️
gain on disposal|/ˌɡeɪn ɒn dɪˈspəʊzl/|lãi thanh lý|We made a small gain on disposal of the old car.|Chúng tôi có một khoản lãi nhỏ từ thanh lý chiếc xe cũ.|➕
impairment|/ɪmˈpeəmənt/|tổn thất do suy giảm giá trị|The flood caused an impairment of the warehouse equipment.|Trận lụt gây tổn thất giá trị cho thiết bị nhà kho.|💔
fully depreciated|/ˌfʊli dɪˈpriːʃieɪtɪd/|đã khấu hao hết|This machine is fully depreciated but still works well.|Máy này đã khấu hao hết nhưng vẫn chạy tốt.|✅
upgrade|/ˌʌpˈɡreɪd/|nâng cấp|A major upgrade of the server can be added to its cost.|Việc nâng cấp lớn máy chủ có thể được cộng vào nguyên giá.|⬆️
monthly charge|/ˌmʌnθli ˈtʃɑːdʒ/|mức trích hằng tháng|The monthly charge for the van is five million dong.|Mức khấu hao hằng tháng của xe tải là năm triệu đồng.|🗓️`],

// ===== KT 21 · Công nợ & dự phòng (từ thứ k của chủ đề này = mã KT 21.k) =====
["kt-du-phong","Công nợ & dự phòng","🧯",`provision|/prəˈvɪʒn/|dự phòng|We made a provision for the customer who stopped paying.|Chúng tôi lập dự phòng cho khách hàng đã ngừng trả tiền.|🧯
bad debt|/ˌbæd ˈdet/|nợ xấu, nợ không đòi được|The shop closed, so the amount became a bad debt.|Cửa hàng đóng cửa nên khoản tiền trở thành nợ không đòi được.|💀
doubtful debt|/ˌdaʊtfl ˈdet/|nợ phải thu khó đòi|Invoices overdue for a long time are treated as doubtful debts.|Hóa đơn quá hạn lâu được xem là nợ phải thu khó đòi.|🤔
ageing report|/ˈeɪdʒɪŋ rɪˌpɔːt/|báo cáo tuổi nợ|The ageing report shows how long each invoice has been unpaid.|Báo cáo tuổi nợ cho thấy mỗi hóa đơn đã chưa trả bao lâu.|📊
overdue period|/ˌəʊvədjuː ˈpɪəriəd/|thời gian quá hạn|The provision depends on the overdue period.|Mức dự phòng phụ thuộc vào thời gian quá hạn.|⏱️
debt collection|/ˈdet kəˌlekʃn/|thu hồi nợ|We hired a law firm to help with debt collection.|Chúng tôi thuê một công ty luật hỗ trợ thu hồi nợ.|🧲
recover|/rɪˈkʌvə(r)/|thu hồi được|We recovered half of the old debt in June.|Tháng Sáu chúng tôi thu hồi được một nửa khoản nợ cũ.|🩹
irrecoverable|/ˌɪrɪˈkʌvərəbl/|không thể thu hồi|After the customer went bankrupt, the debt was irrecoverable.|Sau khi khách hàng phá sản, khoản nợ không thể thu hồi.|⛔
reverse|/rɪˈvɜːs/|hoàn nhập|We can reverse the provision because the customer has paid.|Chúng tôi có thể hoàn nhập dự phòng vì khách hàng đã trả tiền.|🔙
reversal|/rɪˈvɜːsl/|khoản hoàn nhập|The reversal of the provision increased this month's profit.|Khoản hoàn nhập dự phòng làm tăng lợi nhuận tháng này.|↩️
inventory write-down|/ˌɪnvəntri ˈraɪt daʊn/|giảm giá hàng tồn kho|An inventory write-down was needed for the old phone models.|Cần ghi giảm giá trị hàng tồn kho cho các mẫu điện thoại cũ.|📦
net realisable value|/ˌnet ˌriːəlaɪzəbl ˈvæljuː/|giá trị thuần có thể thực hiện được|Inventory is shown at the lower of cost and net realisable value.|Hàng tồn kho được trình bày theo giá thấp hơn giữa giá gốc và giá trị thuần có thể thực hiện được.|🏷️
obsolete|/ˈɒbsəliːt/|lỗi thời|These spare parts are obsolete because the machine model has changed.|Các phụ tùng này đã lỗi thời vì mẫu máy đã thay đổi.|🦖
warranty provision|/ˈwɒrənti prəˌvɪʒn/|dự phòng bảo hành|We keep a warranty provision for products sold this year.|Chúng tôi lập dự phòng bảo hành cho sản phẩm bán năm nay.|🛡️
legal claim|/ˌliːɡl ˈkleɪm/|vụ kiện, yêu cầu bồi thường|A former supplier made a legal claim against the company.|Một nhà cung cấp cũ đã khởi kiện công ty.|⚖️
bankrupt|/ˈbæŋkrʌpt/|phá sản|The customer went bankrupt and could not pay.|Khách hàng bị phá sản và không thể trả tiền.|📉
security deposit|/sɪˈkjʊərəti dɪˌpɒzɪt/|tiền ký quỹ, đặt cọc|The landlord will return the security deposit when we move out.|Chủ nhà sẽ trả lại tiền cọc khi chúng tôi chuyển đi.|🔐
offset|/ˈɒfset/|bù trừ (công nợ)|We offset the amount they owe us against what we owe them.|Chúng tôi bù trừ số họ nợ mình với số mình nợ họ.|🔃
prudence|/ˈpruːdns/|nguyên tắc thận trọng|Prudence means we do not overstate assets or profit.|Thận trọng nghĩa là không ghi tài sản hoặc lợi nhuận cao hơn thực tế.|🐢
judgement|/ˈdʒʌdʒmənt/|xét đoán|Setting the provision needs professional judgement.|Lập dự phòng cần xét đoán chuyên môn.|🧠`],

// ===== KT 22 · Khóa sổ cuối kỳ (từ thứ k của chủ đề này = mã KT 22.k) =====
["kt-khoa-so","Khóa sổ cuối kỳ","🔒",`month-end close|/ˌmʌnθ end ˈkləʊz/|khóa sổ cuối tháng|Our month-end close usually takes five working days.|Khóa sổ cuối tháng của chúng tôi thường mất năm ngày làm việc.|🔒
cut-off|/ˈkʌt ɒf/|ghi nhận đúng kỳ (cut-off)|Check cut-off: goods delivered on 31 March belong to March.|Kiểm tra đúng kỳ: hàng giao ngày 31 tháng Ba thuộc về tháng Ba.|✂️
accrue|/əˈkruː/|trích trước|Accrue the audit fee even though we have no invoice yet.|Trích trước phí kiểm toán dù chưa có hóa đơn.|⏩
accrual|/əˈkruːəl/|khoản trích trước|Reverse last month's accrual when the real invoice arrives.|Hoàn nhập khoản trích trước tháng trước khi hóa đơn thật về.|📌
prepayment|/priːˈpeɪmənt/|khoản trả trước|The yearly software fee is a prepayment that we spread over twelve months.|Phí phần mềm cả năm là khoản trả trước được phân bổ trong mười hai tháng.|⏪
allocate|/ˈæləkeɪt/|phân bổ|Allocate the rent between the shop and the office by floor area.|Phân bổ tiền thuê giữa cửa hàng và văn phòng theo diện tích sàn.|🍰
deferred revenue|/dɪˌfɜːd ˈrevənjuː/|doanh thu chưa thực hiện|Annual membership fees are deferred revenue until the service is given.|Phí hội viên cả năm là doanh thu chưa thực hiện cho đến khi cung cấp dịch vụ.|⏸️
adjusting entry|/əˈdʒʌstɪŋ ˌentri/|bút toán điều chỉnh|Make an adjusting entry for the unpaid overtime.|Lập bút toán điều chỉnh cho tiền làm thêm giờ chưa trả.|🔧
reclassify|/riːˈklæsɪfaɪ/|phân loại lại|Reclassify this payment from expenses to prepayments.|Phân loại lại khoản chi này từ chi phí sang trả trước.|🔀
closing entry|/ˈkləʊzɪŋ ˌentri/|bút toán kết chuyển|The software makes the closing entries to the profit account.|Phần mềm tự tạo các bút toán kết chuyển sang tài khoản xác định kết quả.|🔚
carry forward|/ˌkæri ˈfɔːwəd/|chuyển sang kỳ sau|The unused balance is carried forward to next month.|Số dư chưa dùng được chuyển sang tháng sau.|⏭️
revalue|/riːˈvæljuː/|đánh giá lại|Revalue the dollar account at the year-end exchange rate.|Đánh giá lại tài khoản đô la theo tỷ giá cuối năm.|💱
unrealised|/ʌnˈrɪəlaɪzd/|chưa thực hiện|The exchange difference is unrealised until we pay the supplier.|Chênh lệch tỷ giá chưa thực hiện cho đến khi trả tiền nhà cung cấp.|💤
suspense account|/səˈspens əˌkaʊnt/|tài khoản treo|Put the unknown receipt in the suspense account for now.|Tạm đưa khoản thu chưa rõ vào tài khoản treo.|⏳
clearing|/ˈklɪərɪŋ/|xử lý số treo|Clearing the suspense account is on the month-end checklist.|Xử lý tài khoản treo nằm trong danh sách việc khóa sổ.|🧹
checklist|/ˈtʃeklɪst/|danh sách kiểm tra|Tick each item on the checklist when it is done.|Đánh dấu từng việc trong danh sách khi làm xong.|☑️
review|/rɪˈvjuː/|soát xét|The chief accountant reviews all adjusting entries.|Kế toán trưởng soát xét mọi bút toán điều chỉnh.|🔎
sign off|/ˌsaɪn ˈɒf/|ký duyệt chốt|The CFO signed off the March accounts this morning.|Sáng nay giám đốc tài chính đã ký duyệt số liệu tháng Ba.|🖋️
lock the period|/ˌlɒk ðə ˈpɪəriəd/|khóa kỳ trên phần mềm|Lock the period so nobody can change March entries.|Khóa kỳ để không ai sửa được bút toán tháng Ba.|🔐
discrepancy|/dɪsˈkrepənsi/|chênh lệch, không khớp|There is a small discrepancy between the ledger and the bank.|Có một chênh lệch nhỏ giữa sổ cái và ngân hàng.|❗`],

// ===== KT 23 · Hóa đơn điện tử & kê khai (từ thứ k của chủ đề này = mã KT 23.k) =====
["kt-hoa-don-dien-tu","Hóa đơn điện tử & kê khai","📲",`e-invoice|/ˈiː ˌɪnvɔɪs/|hóa đơn điện tử|The supplier sends the e-invoice to our email as an XML file.|Nhà cung cấp gửi hóa đơn điện tử vào email của chúng tôi dưới dạng file XML.|📲
tax authority|/ˈtæks ɔːˌθɒrəti/|cơ quan thuế|The tax authority sent a letter about our VAT return.|Cơ quan thuế gửi thư về tờ khai thuế GTGT của chúng tôi.|🏛️
tax code|/ˈtæks kəʊd/|mã số thuế (doanh nghiệp)|Check the buyer's tax code before you issue the invoice.|Kiểm tra mã số thuế người mua trước khi xuất hóa đơn.|🔢
authentication code|/ɔːˌθentɪˈkeɪʃn kəʊd/|mã của cơ quan thuế (trên hóa đơn)|This e-invoice has an authentication code from the tax authority.|Hóa đơn điện tử này có mã của cơ quan thuế.|🔏
issue an invoice|/ˌɪʃuː ən ˈɪnvɔɪs/|xuất hóa đơn|We issue an invoice as soon as the goods are delivered.|Chúng tôi xuất hóa đơn ngay khi giao hàng.|🧾
cancel|/ˈkænsl/|hủy|You cannot simply cancel an invoice that the buyer has already received.|Không thể cứ thế hủy một hóa đơn mà người mua đã nhận.|❌
replacement invoice|/rɪˈpleɪsmənt ˌɪnvɔɪs/|hóa đơn thay thế|We sent a replacement invoice because the buyer's address was wrong.|Chúng tôi gửi hóa đơn thay thế vì địa chỉ người mua bị sai.|🔄
adjustment invoice|/əˈdʒʌstmənt ˌɪnvɔɪs/|hóa đơn điều chỉnh|An adjustment invoice reduces the amount on the original invoice.|Hóa đơn điều chỉnh làm giảm số tiền trên hóa đơn gốc.|🩹
invoice symbol|/ˈɪnvɔɪs ˌsɪmbl/|ký hiệu hóa đơn|The invoice symbol shows the type of invoice and the year.|Ký hiệu hóa đơn cho biết loại hóa đơn và năm phát hành.|🔤
tax return|/ˈtæks rɪˌtɜːn/|tờ khai thuế|The VAT return for this quarter is ready for review.|Tờ khai thuế GTGT quý này đã sẵn sàng để soát xét.|📋
file a return|/ˌfaɪl ə rɪˈtɜːn/|nộp tờ khai|We file all returns online with a digital signature.|Chúng tôi nộp mọi tờ khai trực tuyến bằng chữ ký số.|📤
filing deadline|/ˈfaɪlɪŋ ˌdedlaɪn/|hạn nộp tờ khai|Put every filing deadline in the team calendar.|Ghi mọi hạn nộp tờ khai vào lịch chung của nhóm.|⏰
quarterly filing|/ˌkwɔːtəli ˈfaɪlɪŋ/|kê khai theo quý|Smaller companies can use quarterly filing for VAT.|Doanh nghiệp nhỏ hơn có thể kê khai thuế GTGT theo quý.|🗓️
tax payment|/ˈtæks ˌpeɪmənt/|nộp thuế|Keep the bank receipt for every tax payment.|Giữ chứng từ ngân hàng cho mỗi lần nộp thuế.|💳
late payment interest|/ˌleɪt peɪmənt ˈɪntrəst/|tiền chậm nộp|If we pay tax late, we have to pay late payment interest.|Nếu nộp thuế trễ, chúng tôi phải trả tiền chậm nộp.|🐌
penalty|/ˈpenəlti/|tiền phạt|Filing a return late can lead to a penalty.|Nộp tờ khai trễ có thể bị phạt.|🚨
digital signature|/ˌdɪdʒɪtl ˈsɪɡnətʃə(r)/|chữ ký số|The digital signature token is kept by the chief accountant.|Thiết bị chữ ký số do kế toán trưởng giữ.|🔑
tax portal|/ˈtæks ˌpɔːtl/|cổng thuế điện tử|Log in to the tax portal to check our tax payments.|Đăng nhập cổng thuế điện tử để kiểm tra các khoản đã nộp.|🌐
supplementary return|/ˌsʌplɪˌmentri rɪˈtɜːn/|tờ khai bổ sung|We filed a supplementary return to correct last quarter's figures.|Chúng tôi nộp tờ khai bổ sung để sửa số liệu quý trước.|➕
tax notice|/ˈtæks ˌnəʊtɪs/|thông báo của cơ quan thuế|Read every tax notice carefully and reply on time.|Đọc kỹ mọi thông báo của cơ quan thuế và trả lời đúng hạn.|📩`],

// ===== KT 24 · Thuế giá trị gia tăng (từ thứ k của chủ đề này = mã KT 24.k) =====
["kt-thue-gtgt","Thuế giá trị gia tăng","🏷️",`value added tax|/ˌvæljuː ˌædɪd ˈtæks/|thuế giá trị gia tăng (VAT)|Value added tax is paid at each stage of the supply chain.|Thuế giá trị gia tăng được nộp ở mỗi khâu của chuỗi cung ứng.|🏷️
output VAT|/ˌaʊtpʊt ˌviː eɪ ˈtiː/|thuế GTGT đầu ra|Output VAT is the tax we charge our customers.|Thuế GTGT đầu ra là thuế chúng tôi thu của khách hàng.|📤
input VAT|/ˌɪnpʊt ˌviː eɪ ˈtiː/|thuế GTGT đầu vào|Input VAT is the tax we pay when we buy goods and services.|Thuế GTGT đầu vào là thuế chúng tôi trả khi mua hàng hóa, dịch vụ.|📥
deductible|/dɪˈdʌktəbl/|được khấu trừ, được trừ|Input VAT is only deductible if the invoice is valid.|Thuế đầu vào chỉ được khấu trừ nếu hóa đơn hợp lệ.|✔️
credit method|/ˈkredɪt ˌmeθəd/|phương pháp khấu trừ|Most companies pay VAT by the credit method.|Phần lớn doanh nghiệp nộp thuế GTGT theo phương pháp khấu trừ.|🧮
VAT payable|/ˌviː eɪ tiː ˈpeɪəbl/|thuế GTGT phải nộp|VAT payable is output VAT minus deductible input VAT.|Thuế GTGT phải nộp là thuế đầu ra trừ thuế đầu vào được khấu trừ.|➖
VAT refund|/ˌviː eɪ tiː ˈriːfʌnd/|hoàn thuế GTGT|Exporters often apply for a VAT refund.|Doanh nghiệp xuất khẩu thường làm hồ sơ hoàn thuế GTGT.|💸
carried-forward VAT|/ˌkærid ˈfɔːwəd ˌviː eɪ ˈtiː/|thuế GTGT còn được khấu trừ chuyển kỳ sau|We have carried-forward VAT because input VAT was higher this month.|Chúng tôi có thuế GTGT chuyển kỳ sau vì tháng này thuế đầu vào cao hơn.|⏭️
taxable|/ˈtæksəbl/|chịu thuế|Most goods and services we sell are taxable.|Phần lớn hàng hóa, dịch vụ chúng tôi bán đều chịu thuế.|🟢
non-taxable|/ˌnɒn ˈtæksəbl/|không chịu thuế|Some agricultural products are non-taxable for VAT.|Một số nông sản thuộc đối tượng không chịu thuế GTGT.|⚪
exempt|/ɪɡˈzempt/|được miễn|Check the law to see if this service is exempt.|Kiểm tra luật xem dịch vụ này có được miễn không.|🎁
zero-rated|/ˌzɪərəʊ ˈreɪtɪd/|áp dụng thuế suất 0%|Exported goods are usually zero-rated.|Hàng xuất khẩu thường áp dụng thuế suất 0%.|0️⃣
tax rate|/ˈtæks reɪt/|thuế suất|Always check the current tax rate before you issue an invoice.|Luôn kiểm tra thuế suất hiện hành trước khi xuất hóa đơn.|💯
VAT-inclusive|/ˌviː eɪ tiː ɪnˈkluːsɪv/|đã gồm thuế GTGT|The price on our website is VAT-inclusive.|Giá trên trang web của chúng tôi đã gồm thuế GTGT.|🟰
VAT-exclusive|/ˌviː eɪ tiː ɪkˈskluːsɪv/|chưa gồm thuế GTGT|The quotation shows VAT-exclusive prices.|Bảng báo giá ghi giá chưa gồm thuế GTGT.|➕
non-cash payment|/ˌnɒn kæʃ ˈpeɪmənt/|thanh toán không dùng tiền mặt|Large purchases need non-cash payment for the input VAT to be deductible.|Khoản mua lớn cần thanh toán không dùng tiền mặt thì thuế đầu vào mới được khấu trừ.|💳
exported goods|/ɪkˌspɔːtɪd ˈɡʊdz/|hàng xuất khẩu|Keep the customs papers for all exported goods.|Lưu hồ sơ hải quan của mọi lô hàng xuất khẩu.|🚢
customs declaration|/ˈkʌstəmz ˌdekləreɪʃn/|tờ khai hải quan|The customs declaration proves that the goods left Viet Nam.|Tờ khai hải quan chứng minh hàng đã rời Việt Nam.|🛃
taxable price|/ˌtæksəbl ˈpraɪs/|giá tính thuế|The taxable price does not include VAT.|Giá tính thuế không bao gồm thuế GTGT.|🏷️
tax reduction|/ˈtæks rɪˌdʌkʃn/|giảm thuế|The government sometimes announces a temporary tax reduction.|Nhà nước đôi khi công bố giảm thuế tạm thời.|🔽`],

// ===== KT 25 · Thuế thu nhập doanh nghiệp (từ thứ k của chủ đề này = mã KT 25.k) =====
["kt-thue-tndn","Thuế thu nhập doanh nghiệp","🏛️",`corporate income tax|/ˌkɔːpərət ˈɪnkʌm tæks/|thuế thu nhập doanh nghiệp (CIT)|Corporate income tax is calculated on taxable income, not on revenue.|Thuế TNDN tính trên thu nhập tính thuế, không phải trên doanh thu.|🏛️
enterprise income tax|/ˌentəpraɪz ˈɪnkʌm tæks/|thuế TNDN (cách dịch trong văn bản Việt Nam)|Some official translations say enterprise income tax instead of CIT.|Một số bản dịch chính thức dùng enterprise income tax thay cho CIT.|📜
taxable income|/ˌtæksəbl ˈɪnkʌm/|thu nhập tính thuế|Taxable income can be very different from accounting profit.|Thu nhập tính thuế có thể khác nhiều so với lợi nhuận kế toán.|🧮
assessable income|/əˌsesəbl ˈɪnkʌm/|thu nhập chịu thuế|Assessable income includes income from selling old assets.|Thu nhập chịu thuế gồm cả thu nhập từ bán tài sản cũ.|📥
deductible expense|/dɪˌdʌktəbl ɪkˈspens/|chi phí được trừ|An expense needs a valid invoice to be a deductible expense.|Một khoản chi cần hóa đơn hợp lệ mới là chi phí được trừ.|✅
non-deductible expense|/ˌnɒn dɪˌdʌktəbl ɪkˈspens/|chi phí không được trừ|Fines for breaking the law are non-deductible expenses.|Tiền phạt do vi phạm pháp luật là chi phí không được trừ.|🚫
accounting profit|/əˈkaʊntɪŋ ˌprɒfɪt/|lợi nhuận kế toán|We start from accounting profit and then make tax adjustments.|Chúng tôi bắt đầu từ lợi nhuận kế toán rồi điều chỉnh theo thuế.|📗
tax adjustment|/ˈtæks əˌdʒʌstmənt/|điều chỉnh thuế|Add back non-deductible expenses as a tax adjustment.|Cộng lại chi phí không được trừ như một khoản điều chỉnh thuế.|🔧
tax loss|/ˈtæks lɒs/|lỗ tính thuế|The company had a tax loss in its first year.|Công ty bị lỗ tính thuế trong năm đầu.|📉
loss carry-forward|/ˈlɒs ˌkæri fɔːwəd/|chuyển lỗ|Loss carry-forward lets us use old losses against future profits.|Chuyển lỗ cho phép bù lỗ cũ vào lợi nhuận các năm sau.|⏭️
provisional payment|/prəˌvɪʒənl ˈpeɪmənt/|tạm nộp|We make provisional payments of CIT during the year.|Chúng tôi tạm nộp thuế TNDN trong năm.|🪙
tax finalisation|/ˈtæks ˌfaɪnəlaɪzeɪʃn/|quyết toán thuế|The CIT finalisation is filed after the end of the fiscal year.|Quyết toán thuế TNDN được nộp sau khi kết thúc năm tài chính.|🏁
tax incentive|/ˈtæks ɪnˌsentɪv/|ưu đãi thuế|Our new factory qualifies for a tax incentive.|Nhà máy mới của chúng tôi đủ điều kiện hưởng ưu đãi thuế.|🎁
tax exemption|/ˈtæks ɪɡˌzempʃn/|miễn thuế|The project received a tax exemption for its first years.|Dự án được miễn thuế trong những năm đầu.|🎁
tax holiday|/ˈtæks ˌhɒlədeɪ/|thời gian miễn, giảm thuế|The tax holiday ends next year, so our tax will go up.|Thời gian miễn giảm thuế kết thúc năm sau nên thuế của chúng tôi sẽ tăng.|🏖️
deferred tax|/dɪˌfɜːd ˈtæks/|thuế hoãn lại|Deferred tax comes from timing differences between accounting and tax rules.|Thuế hoãn lại phát sinh từ chênh lệch tạm thời giữa quy định kế toán và thuế.|⏳
tax base|/ˈtæks beɪs/|cơ sở tính thuế|The tax base of the asset is different from its carrying amount.|Cơ sở tính thuế của tài sản khác với giá trị ghi sổ.|🧱
underpay|/ˌʌndəˈpeɪ/|nộp thiếu|If we underpay CIT, we must pay the difference with late payment interest.|Nếu nộp thiếu thuế TNDN, chúng tôi phải nộp phần chênh lệch kèm tiền chậm nộp.|🔻
overpay|/ˌəʊvəˈpeɪ/|nộp thừa|We overpaid tax last year and used it for this year.|Năm ngoái chúng tôi nộp thừa thuế và đã bù trừ cho năm nay.|🔺
tax year|/ˈtæks jɪə(r)/|kỳ tính thuế (năm)|Our tax year is the same as our fiscal year.|Kỳ tính thuế của chúng tôi trùng với năm tài chính.|📆`],

// ===== KT 26 · Thuế thu nhập cá nhân (từ thứ k của chủ đề này = mã KT 26.k) =====
["kt-thue-tncn","Thuế thu nhập cá nhân","🪪",`personal income tax|/ˌpɜːsənl ˈɪnkʌm tæks/|thuế thu nhập cá nhân (PIT)|The company deducts personal income tax from salaries every month.|Công ty khấu trừ thuế TNCN từ lương hằng tháng.|🪪
taxpayer|/ˈtækspeɪə(r)/|người nộp thuế|Every taxpayer needs a personal tax code.|Mỗi người nộp thuế cần một mã số thuế cá nhân.|🧑
employment income|/ɪmˈplɔɪmənt ˌɪnkʌm/|thu nhập từ tiền lương, tiền công|Bonuses are part of employment income.|Tiền thưởng là một phần thu nhập từ tiền lương, tiền công.|💼
withhold|/wɪðˈhəʊld/|khấu trừ tại nguồn|We withhold tax before paying the freelancer.|Chúng tôi khấu trừ thuế trước khi trả tiền cho người làm tự do.|✋
withholding tax|/wɪðˈhəʊldɪŋ tæks/|thuế khấu trừ tại nguồn|The withholding tax is shown on each payslip.|Thuế khấu trừ tại nguồn được thể hiện trên từng phiếu lương.|🧾
personal deduction|/ˌpɜːsənl dɪˈdʌkʃn/|giảm trừ bản thân|Every resident employee gets a personal deduction.|Mỗi nhân viên cư trú được giảm trừ bản thân.|🙋
dependant|/dɪˈpendənt/|người phụ thuộc|She registered her two children as dependants.|Cô ấy đăng ký hai con là người phụ thuộc.|👶
dependant deduction|/dɪˈpendənt dɪˌdʌkʃn/|giảm trừ người phụ thuộc|The dependant deduction lowers his taxable income.|Giảm trừ người phụ thuộc làm giảm thu nhập tính thuế của anh ấy.|👶
tax resident|/ˌtæks ˈrezɪdənt/|cá nhân cư trú|He became a tax resident after living in Viet Nam for most of the year.|Anh ấy thành cá nhân cư trú sau khi sống ở Việt Nam phần lớn thời gian trong năm.|🏠
non-resident|/ˌnɒn ˈrezɪdənt/|cá nhân không cư trú|Non-residents pay tax in a different way from residents.|Cá nhân không cư trú nộp thuế theo cách khác với cá nhân cư trú.|✈️
progressive tax rates|/prəˌɡresɪv ˈtæks reɪts/|biểu thuế lũy tiến từng phần|With progressive tax rates, higher income is taxed at a higher rate.|Với biểu thuế lũy tiến, phần thu nhập cao hơn chịu thuế suất cao hơn.|📶
flat rate|/ˌflæt ˈreɪt/|thuế suất toàn phần (cố định)|Some short-term income is taxed at a flat rate.|Một số khoản thu nhập ngắn hạn chịu thuế suất cố định.|➖
taxable allowance|/ˌtæksəbl əˈlaʊəns/|phụ cấp chịu thuế|The housing allowance is a taxable allowance.|Phụ cấp nhà ở là phụ cấp chịu thuế.|🏘️
tax-exempt income|/ˌtæks ɪɡˌzempt ˈɪnkʌm/|thu nhập được miễn thuế|Check the rules to see which overtime pay is tax-exempt income.|Kiểm tra quy định xem khoản làm thêm giờ nào là thu nhập được miễn thuế.|🎁
personal tax code|/ˌpɜːsənl ˈtæks kəʊd/|mã số thuế cá nhân|New staff must give us their personal tax code.|Nhân viên mới phải cung cấp mã số thuế cá nhân.|🔢
authorise|/ˈɔːθəraɪz/|ủy quyền|Employees can authorise the company to do their PIT finalisation.|Nhân viên có thể ủy quyền cho công ty quyết toán thuế TNCN.|📝
withholding certificate|/wɪðˈhəʊldɪŋ səˌtɪfɪkət/|chứng từ khấu trừ thuế|A former employee asked for a withholding certificate.|Một nhân viên cũ đề nghị cấp chứng từ khấu trừ thuế.|📃
short-term contract|/ˌʃɔːt tɜːm ˈkɒntrækt/|hợp đồng ngắn hạn|Workers on a short-term contract may have tax withheld at a flat rate.|Người làm theo hợp đồng ngắn hạn có thể bị khấu trừ thuế theo tỷ lệ cố định.|📄
benefit in kind|/ˌbenɪfɪt ɪn ˈkaɪnd/|lợi ích bằng hiện vật|A company car for private use is a benefit in kind.|Xe công ty dùng cho việc riêng là lợi ích bằng hiện vật.|🚗
tax refund|/ˈtæks ˌriːfʌnd/|hoàn thuế|She got a tax refund after her finalisation.|Cô ấy được hoàn thuế sau khi quyết toán.|💸`],

// ===== KT 27 · Thuế nhà thầu & giao dịch nước ngoài (từ thứ k của chủ đề này = mã KT 27.k) =====
["kt-thue-nha-thau","Thuế nhà thầu & giao dịch nước ngoài","🌍",`foreign contractor tax|/ˌfɒrən kənˈtræktə tæks/|thuế nhà thầu nước ngoài (FCT)|We must pay foreign contractor tax on the software fee to Singapore.|Chúng tôi phải nộp thuế nhà thầu cho phí phần mềm trả sang Singapore.|🌍
foreign contractor|/ˌfɒrən kənˈtræktə(r)/|nhà thầu nước ngoài|The foreign contractor provides training to our staff.|Nhà thầu nước ngoài đào tạo cho nhân viên của chúng tôi.|🧑‍✈️
Vietnamese party|/ˌvjetnəmiːz ˈpɑːti/|bên Việt Nam|The Vietnamese party usually declares and pays FCT.|Bên Việt Nam thường kê khai và nộp thuế nhà thầu.|🏳️
pay on behalf of|/ˌpeɪ ɒn bɪˈhɑːf əv/|nộp thay|We pay the tax on behalf of the foreign contractor.|Chúng tôi nộp thuế thay cho nhà thầu nước ngoài.|🤝
deemed percentage|/ˌdiːmd pəˈsentɪdʒ/|tỷ lệ % tính thuế trên doanh thu|FCT is often calculated with a deemed percentage of revenue.|Thuế nhà thầu thường tính theo tỷ lệ phần trăm trên doanh thu.|💯
net contract|/ˌnet ˈkɒntrækt/|hợp đồng giá không gồm thuế nhà thầu|Under a net contract, the Vietnamese side bears the tax.|Với hợp đồng giá net, bên Việt Nam chịu khoản thuế.|📄
gross-up|/ˈɡrəʊs ʌp/|quy đổi doanh thu sang trước thuế|For a net contract, we gross up the payment to calculate FCT.|Với hợp đồng net, chúng tôi quy đổi khoản thanh toán sang doanh thu trước thuế để tính thuế nhà thầu.|🔼
royalty|/ˈrɔɪəlti/|tiền bản quyền|We pay a royalty to use the brand name.|Chúng tôi trả tiền bản quyền để dùng thương hiệu.|👑
service fee|/ˈsɜːvɪs fiː/|phí dịch vụ|The monthly service fee to the parent company is subject to FCT.|Phí dịch vụ trả hằng tháng cho công ty mẹ phải chịu thuế nhà thầu.|🧾
overseas supplier|/ˌəʊvəsiːz səˈplaɪə(r)/|nhà cung cấp nước ngoài|Payments to an overseas supplier need a contract in English.|Thanh toán cho nhà cung cấp nước ngoài cần hợp đồng bằng tiếng Anh.|🌏
cross-border|/ˌkrɒs ˈbɔːdə(r)/|xuyên biên giới|Online advertising is often a cross-border service.|Quảng cáo trực tuyến thường là dịch vụ xuyên biên giới.|🛂
double tax agreement|/ˌdʌbl ˈtæks əˌɡriːmənt/|hiệp định tránh đánh thuế hai lần|Viet Nam has a double tax agreement with many countries.|Việt Nam có hiệp định tránh đánh thuế hai lần với nhiều nước.|🤝
certificate of residence|/səˌtɪfɪkət əv ˈrezɪdəns/|giấy chứng nhận cư trú|The supplier must send a certificate of residence to use the treaty.|Nhà cung cấp phải gửi giấy chứng nhận cư trú để áp dụng hiệp định.|📜
permanent establishment|/ˌpɜːmənənt ɪˈstæblɪʃmənt/|cơ sở thường trú|Staff working here for a long time may create a permanent establishment.|Nhân viên làm việc ở đây lâu có thể tạo thành cơ sở thường trú.|🏢
tax treaty|/ˈtæks ˌtriːti/|hiệp định thuế|Check the tax treaty before you withhold tax on interest.|Kiểm tra hiệp định thuế trước khi khấu trừ thuế trên tiền lãi.|📘
remit|/rɪˈmɪt/|chuyển tiền (ra nước ngoài)|We remit the royalty to Japan every quarter.|Chúng tôi chuyển tiền bản quyền sang Nhật Bản mỗi quý.|📤
remittance|/rɪˈmɪtns/|khoản chuyển tiền|The bank asked for the FCT receipt before the remittance.|Ngân hàng yêu cầu chứng từ nộp thuế nhà thầu trước khi chuyển tiền.|💸
offshore loan|/ˌɒfʃɔː ˈləʊn/|khoản vay nước ngoài|The interest on the offshore loan is subject to withholding tax.|Tiền lãi khoản vay nước ngoài phải chịu thuế khấu trừ.|🏦
import duty|/ˈɪmpɔːt ˌdjuːti/|thuế nhập khẩu|Import duty is added to the cost of the machine.|Thuế nhập khẩu được cộng vào nguyên giá máy.|🛃
customs broker|/ˈkʌstəmz ˌbrəʊkə(r)/|đại lý hải quan|Our customs broker prepares the import papers.|Đại lý hải quan chuẩn bị hồ sơ nhập khẩu cho chúng tôi.|🧑‍💼`],

// ===== KT 28 · Giá thành & ngân sách (từ thứ k của chủ đề này = mã KT 28.k) =====
["kt-gia-thanh","Giá thành & ngân sách","🧮",`cost accounting|/ˈkɒst əˌkaʊntɪŋ/|kế toán chi phí, giá thành|Cost accounting tells us how much each product really costs.|Kế toán giá thành cho biết mỗi sản phẩm thực sự tốn bao nhiêu.|🧮
product cost|/ˈprɒdʌkt kɒst/|giá thành sản phẩm|The product cost of one chair is four hundred thousand dong.|Giá thành một chiếc ghế là bốn trăm nghìn đồng.|🪑
direct materials|/dəˌrekt məˈtɪəriəlz/|nguyên vật liệu trực tiếp|Wood and glue are direct materials for our tables.|Gỗ và keo là nguyên vật liệu trực tiếp của bàn.|🪵
direct labour|/dəˌrekt ˈleɪbə(r)/|nhân công trực tiếp|Direct labour is the wages of workers on the production line.|Nhân công trực tiếp là tiền công của công nhân trên dây chuyền.|👷
manufacturing overhead|/ˌmænjuˈfæktʃərɪŋ ˌəʊvəhed/|chi phí sản xuất chung|Factory electricity is part of manufacturing overhead.|Tiền điện nhà máy là một phần chi phí sản xuất chung.|🏭
cost centre|/ˈkɒst ˌsentə(r)/|trung tâm chi phí|Each department is a separate cost centre.|Mỗi phòng ban là một trung tâm chi phí riêng.|🎯
cost per unit|/ˌkɒst pə ˈjuːnɪt/|giá thành đơn vị|Cost per unit falls when we produce more.|Giá thành đơn vị giảm khi sản xuất nhiều hơn.|1️⃣
budget|/ˈbʌdʒɪt/|ngân sách|The marketing budget for next year is two billion dong.|Ngân sách tiếp thị năm sau là hai tỷ đồng.|💼
actual|/ˈæktʃuəl/|thực tế|Compare actual costs with the budget every month.|So sánh chi phí thực tế với ngân sách hằng tháng.|📍
variance|/ˈveəriəns/|chênh lệch (so với kế hoạch)|Please explain the variance in transport costs.|Vui lòng giải thích chênh lệch chi phí vận chuyển.|↕️
favourable|/ˈfeɪvərəbl/|có lợi (chênh lệch tốt)|Lower material prices gave us a favourable variance.|Giá nguyên liệu giảm tạo ra chênh lệch có lợi.|👍
adverse|/ˈædvɜːs/|bất lợi (chênh lệch xấu)|Overtime caused an adverse variance in labour costs.|Làm thêm giờ gây ra chênh lệch bất lợi về chi phí nhân công.|👎
over budget|/ˌəʊvə ˈbʌdʒɪt/|vượt ngân sách|The office renovation is ten per cent over budget.|Việc sửa văn phòng vượt ngân sách mười phần trăm.|🔺
under budget|/ˌʌndə ˈbʌdʒɪt/|dưới ngân sách|Travel costs were under budget because of online meetings.|Chi phí công tác dưới ngân sách nhờ họp trực tuyến.|🔻
contribution margin|/ˌkɒntrɪˈbjuːʃn ˌmɑːdʒɪn/|số dư đảm phí|The contribution margin helps us decide which products to keep.|Số dư đảm phí giúp quyết định giữ lại sản phẩm nào.|➗
break-even point|/ˌbreɪk ˈiːvn pɔɪnt/|điểm hòa vốn|We reach the break-even point at five thousand units a month.|Chúng tôi đạt điểm hòa vốn ở mức năm nghìn sản phẩm mỗi tháng.|⚖️
scrap|/skræp/|phế liệu|We sell metal scrap from the factory to a recycling company.|Chúng tôi bán phế liệu kim loại của nhà máy cho công ty tái chế.|🔩
yield|/jiːld/|tỷ lệ thành phẩm|The yield from one tonne of cassava has improved.|Tỷ lệ thành phẩm từ một tấn sắn đã tăng.|🌾
standard cost|/ˌstændəd ˈkɒst/|chi phí định mức|The standard cost of one shirt is set at the start of the year.|Chi phí định mức của một chiếc áo được đặt từ đầu năm.|📏
cost driver|/ˈkɒst ˌdraɪvə(r)/|tiêu thức phân bổ chi phí|Machine hours are the cost driver for maintenance costs.|Số giờ máy chạy là tiêu thức phân bổ chi phí bảo trì.|🚦`],

// ===== KT 29 · Kiểm soát nội bộ (từ thứ k của chủ đề này = mã KT 29.k) =====
["kt-kiem-soat-noi-bo","Kiểm soát nội bộ","🛡️",`internal control|/ɪnˌtɜːnl kənˈtrəʊl/|kiểm soát nội bộ|Good internal control protects the company's money.|Kiểm soát nội bộ tốt bảo vệ tiền của công ty.|🛡️
segregation of duties|/ˌseɡrɪˌɡeɪʃn əv ˈdjuːtiz/|phân chia trách nhiệm|Segregation of duties means the cashier does not record the cash book.|Phân chia trách nhiệm nghĩa là thủ quỹ không tự ghi sổ quỹ.|✂️
approval limit|/əˈpruːvl ˌlɪmɪt/|hạn mức phê duyệt|The manager's approval limit is twenty million dong.|Hạn mức phê duyệt của trưởng phòng là hai mươi triệu đồng.|🚧
authorised signatory|/ˌɔːθəraɪzd ˈsɪɡnətəri/|người được ủy quyền ký|Only two authorised signatories can sign payment orders.|Chỉ hai người được ủy quyền mới được ký ủy nhiệm chi.|🖊️
dual approval|/ˌdjuːəl əˈpruːvl/|phê duyệt hai cấp|Large bank transfers need dual approval in the banking app.|Chuyển khoản lớn cần phê duyệt hai cấp trên ứng dụng ngân hàng.|✌️
procedure|/prəˈsiːdʒə(r)/|quy trình, thủ tục|Follow the procedure for opening a new supplier account.|Làm theo quy trình mở tài khoản cho nhà cung cấp mới.|🪜
policy manual|/ˈpɒləsi ˌmænjuəl/|sổ tay quy chế|The policy manual explains who can approve what.|Sổ tay quy chế giải thích ai được duyệt việc gì.|📕
fraud|/frɔːd/|gian lận|The auditors found no sign of fraud.|Kiểm toán không phát hiện dấu hiệu gian lận.|🕵️
risk|/rɪsk/|rủi ro|Paying suppliers in cash is a high risk.|Trả tiền nhà cung cấp bằng tiền mặt có rủi ro cao.|⚠️
access rights|/ˈækses raɪts/|quyền truy cập|The intern has view-only access rights in the system.|Thực tập sinh chỉ có quyền xem trong hệ thống.|🔑
audit trail|/ˈɔːdɪt treɪl/|dấu vết kiểm tra (lịch sử chỉnh sửa)|The audit trail shows who changed the entry and when.|Lịch sử chỉnh sửa cho thấy ai sửa bút toán và khi nào.|👣
three-way match|/ˌθriː weɪ ˈmætʃ/|đối chiếu ba chứng từ|A three-way match compares the order, the receipt note and the invoice.|Đối chiếu ba chứng từ so sánh đơn hàng, phiếu nhập kho và hóa đơn.|🔺
spot check|/ˈspɒt tʃek/|kiểm tra đột xuất|The chief accountant did a spot check of petty cash.|Kế toán trưởng kiểm tra đột xuất quỹ tiền mặt nhỏ.|🔦
safeguard|/ˈseɪfɡɑːd/|bảo vệ (tài sản)|Cameras help safeguard the stock in the warehouse.|Camera giúp bảo vệ hàng trong kho.|🔒
conflict of interest|/ˌkɒnflɪkt əv ˈɪntrəst/|xung đột lợi ích|Buying from your cousin's company is a conflict of interest.|Mua hàng từ công ty của anh họ bạn là xung đột lợi ích.|⚔️
whistleblower|/ˈwɪslbləʊə(r)/|người tố giác|The company protects any whistleblower who reports fraud.|Công ty bảo vệ người tố giác báo cáo gian lận.|📣
weakness|/ˈwiːknəs/|điểm yếu|The auditors found a weakness in our payment process.|Kiểm toán phát hiện một điểm yếu trong quy trình thanh toán.|🩼
compliance|/kəmˈplaɪəns/|tuân thủ|Tax compliance is part of the finance team's job.|Tuân thủ thuế là một phần công việc của phòng tài chính.|📏
duplicate payment|/ˌdjuːplɪkət ˈpeɪmənt/|thanh toán trùng|The system warns us about a possible duplicate payment.|Hệ thống cảnh báo khả năng thanh toán trùng.|👯
rotate|/rəʊˈteɪt/|luân chuyển (nhân sự)|We rotate the staff who handle cash every year.|Hằng năm chúng tôi luân chuyển nhân viên giữ tiền.|🔄`],

// ===== KT 30 · Họp & báo cáo cho quản lý (từ thứ k của chủ đề này = mã KT 30.k) =====
["kt-hop-bao-cao","Họp & báo cáo cho quản lý","🎤",`management report|/ˈmænɪdʒmənt rɪˌpɔːt/|báo cáo quản trị|The management report is sent to the board on the tenth.|Báo cáo quản trị được gửi Hội đồng quản trị vào ngày mùng mười.|🎤
key figures|/ˌkiː ˈfɪɡəz/|số liệu chính|Start the meeting with the key figures for the month.|Mở đầu cuộc họp bằng số liệu chính của tháng.|🔑
highlight|/ˈhaɪlaɪt/|nêu bật|I'd like to highlight three points from the report.|Tôi muốn nêu bật ba điểm trong báo cáo.|🖍️
on track|/ɒn ˈtræk/|đúng kế hoạch|Revenue is on track to meet the annual target.|Doanh thu đang đúng kế hoạch để đạt chỉ tiêu năm.|🛤️
behind schedule|/bɪˌhaɪnd ˈʃedjuːl/|chậm tiến độ|The new software project is two weeks behind schedule.|Dự án phần mềm mới chậm tiến độ hai tuần.|🐢
compared with|/kəmˈpeəd wɪð/|so với|Costs were lower compared with last quarter.|Chi phí thấp hơn so với quý trước.|↔️
mainly due to|/ˈmeɪnli djuː tə/|chủ yếu do|Profit fell, mainly due to higher material prices.|Lợi nhuận giảm, chủ yếu do giá nguyên liệu tăng.|👉
one-off|/ˌwʌn ˈɒf/|một lần, không thường xuyên|The legal fee was a one-off cost.|Phí luật sư là chi phí phát sinh một lần.|1️⃣
trend|/trend/|xu hướng|The trend in late payments is getting worse.|Xu hướng thanh toán trễ đang xấu đi.|📈
breakdown|/ˈbreɪkdaʊn/|bảng phân tích chi tiết|Can you send me a breakdown of marketing costs by channel?|Bạn gửi tôi bảng chi tiết chi phí tiếp thị theo từng kênh được không?|🧩
dashboard|/ˈdæʃbɔːd/|bảng tổng hợp chỉ số|The finance dashboard updates every morning.|Bảng chỉ số tài chính cập nhật mỗi sáng.|🖥️
action point|/ˈækʃn pɔɪnt/|việc cần làm (sau họp)|There are three action points for the finance team.|Phòng tài chính có ba việc cần làm sau cuộc họp.|📌
agenda|/əˈdʒendə/|chương trình họp|Cash flow is the first item on the agenda.|Dòng tiền là mục đầu tiên trong chương trình họp.|🗒️
minutes|/ˈmɪnɪts/|biên bản họp|Could you take the minutes of today's meeting?|Bạn ghi biên bản cuộc họp hôm nay được không?|📝
recommend|/ˌrekəˈmend/|đề xuất, khuyến nghị|I recommend that we delay the purchase until April.|Tôi đề xuất hoãn việc mua đến tháng Tư.|💡
clarify|/ˈklærəfaɪ/|làm rõ|Let me clarify the difference between profit and cash.|Để tôi làm rõ khác biệt giữa lợi nhuận và tiền.|🔍
summarise|/ˈsʌməraɪz/|tóm tắt|To summarise, sales are good but costs are too high.|Tóm lại, doanh số tốt nhưng chi phí quá cao.|📋
bottom line|/ˌbɒtəm ˈlaɪn/|kết quả cuối cùng (lãi/lỗ)|The new contract will improve our bottom line.|Hợp đồng mới sẽ cải thiện kết quả lãi lỗ của chúng tôi.|🧾
slightly|/ˈslaɪtli/|nhẹ, một chút|Revenue was slightly lower than budget.|Doanh thu thấp hơn ngân sách một chút.|🤏
significantly|/sɪɡˈnɪfɪkəntli/|đáng kể|Bank charges increased significantly after the new rules.|Phí ngân hàng tăng đáng kể sau quy định mới.|📢`]
);
