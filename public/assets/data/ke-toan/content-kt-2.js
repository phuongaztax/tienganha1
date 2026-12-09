/* Tiếng Anh Kế toán · chặng 5–8 (tiêu chuẩn): hội thoại, truyện tình huống + tranh, phát âm, mẹo.
   Nạp sau content-kt.js; mọi mảng chỉ NỐI VÀO CUỐI để mã báo lỗi cũ không đổi.
   Hội thoại ở đây có topics: lộ trình gắn đúng vào ngày học chủ đề đó. Tên công ty, người trong bài là tên tự đặt. */
window.KT_DIALOGUES.push(
// ----- KT H7 (câu thứ k = KT H7.k) -----
{id:"kt-loi-nhuan-giam",topics:["kt-ket-qua-kinh-doanh"],title:"Vì sao lợi nhuận giảm?",en:"Explaining a fall in profit",a:"Giám đốc",b:"Kế toán trưởng",lines:[
["A","Revenue is higher than last quarter, so why is net profit lower?","Doanh thu cao hơn quý trước, vậy sao lợi nhuận sau thuế lại thấp hơn?"],
["B","Mainly due to cost of goods sold. Steel prices went up by fifteen per cent.","Chủ yếu do giá vốn hàng bán. Giá thép tăng mười lăm phần trăm."],
["A","So our gross margin is lower?","Vậy biên lợi nhuận gộp thấp hơn à?"],
["B","Yes, it fell from twenty-eight to twenty-three per cent.","Vâng, giảm từ hai mươi tám xuống hai mươi ba phần trăm."],
["A","What about administrative expenses?","Còn chi phí quản lý doanh nghiệp thì sao?"],
["B","They're slightly up because of a one-off legal fee.","Tăng nhẹ vì một khoản phí luật sư phát sinh một lần."],
["A","Can we raise our selling prices next quarter?","Quý sau mình tăng giá bán được không?"],
["B","I'll prepare a breakdown by product so we can decide together.","Tôi sẽ làm bảng chi tiết theo sản phẩm để mình cùng quyết định."]]},
// ----- KT H8 (câu thứ k = KT H8.k) -----
{id:"kt-kiem-toan-hoi-thuyet-minh",topics:["kt-thuyet-minh"],title:"Kiểm toán hỏi về thuyết minh",en:"The auditor asks about the notes",a:"Kiểm toán viên",b:"Kế toán",lines:[
["A","I'm reviewing the notes to the financial statements. Can I ask about related parties?","Tôi đang soát xét thuyết minh báo cáo tài chính. Tôi hỏi về các bên liên quan được không?"],
["B","Of course. We disclosed sales to our parent company in note twenty.","Vâng. Chúng tôi đã thuyết minh doanh thu bán cho công ty mẹ ở thuyết minh số hai mươi."],
["A","I also see a loan from the director. Is it disclosed?","Tôi còn thấy một khoản vay từ giám đốc. Đã được thuyết minh chưa?"],
["B","Not yet. I didn't know it was material.","Chưa ạ. Tôi không biết khoản đó trọng yếu."],
["A","Any transaction with the director should be disclosed, even a small one.","Mọi giao dịch với giám đốc đều nên được thuyết minh, kể cả khoản nhỏ."],
["B","I see. I'll add it and send you the updated notes tomorrow.","Tôi hiểu. Tôi sẽ bổ sung và gửi anh bản thuyết minh cập nhật vào ngày mai."]]},
// ----- KT H9 (câu thứ k = KT H9.k) -----
{id:"kt-trich-truoc",topics:["kt-khoa-so"],title:"Trích trước chi phí cuối tháng",en:"Accruals at month-end",a:"Kế toán trưởng",b:"Kế toán",lines:[
["A","Have you finished the accruals for March?","Em làm xong các khoản trích trước tháng Ba chưa?"],
["B","Almost. I've accrued electricity and the audit fee.","Gần xong rồi ạ. Em đã trích trước tiền điện và phí kiểm toán."],
["A","What about the overtime for the warehouse team?","Còn tiền làm thêm giờ của tổ kho thì sao?"],
["B","Oh, I forgot. They worked last weekend, but we'll pay them in April.","Ôi, em quên mất. Họ làm cuối tuần trước nhưng tháng Tư mới trả."],
["A","Then it's a March expense. Please make an adjusting entry.","Vậy đó là chi phí tháng Ba. Em lập bút toán điều chỉnh nhé."],
["B","OK. And should I reverse last month's accrual for the consultant?","Vâng. Em có cần hoàn nhập khoản trích trước tháng trước cho bên tư vấn không?"],
["A","Yes, their invoice arrived, so reverse it and record the real amount.","Có, hóa đơn của họ về rồi, nên hoàn nhập rồi ghi số thật."],
["B","Got it. I'll update the checklist when everything is done.","Em hiểu rồi. Làm xong hết em sẽ cập nhật danh sách việc."]]},
// ----- KT H10 (câu thứ k = KT H10.k) -----
{id:"kt-thue-dau-vao",topics:["kt-thue-gtgt"],title:"Thuế đầu vào có được khấu trừ?",en:"Can we deduct this input VAT?",a:"Kế toán",b:"Kế toán trưởng",lines:[
["A","We bought a machine for three hundred million dong. Can we deduct the input VAT?","Mình mua một cái máy ba trăm triệu đồng. Thuế đầu vào có được khấu trừ không ạ?"],
["B","Do we have a valid VAT invoice with our correct tax code?","Mình có hóa đơn GTGT hợp lệ, đúng mã số thuế của công ty không?"],
["A","Yes, the e-invoice is correct.","Có ạ, hóa đơn điện tử đúng hết."],
["B","And how did we pay? Large purchases need non-cash payment.","Mình trả tiền bằng cách nào? Khoản mua lớn phải thanh toán không dùng tiền mặt."],
["A","We paid by bank transfer from the company account.","Mình chuyển khoản từ tài khoản công ty ạ."],
["B","Then it's deductible. Include it in this month's VAT return.","Vậy được khấu trừ. Em đưa vào tờ khai thuế GTGT tháng này nhé."],
["A","Our input VAT will be higher than output VAT this month.","Tháng này thuế đầu vào sẽ cao hơn thuế đầu ra."],
["B","That's fine. The difference is carried forward to next month.","Không sao. Phần chênh lệch được chuyển sang tháng sau."]]},
// ----- KT H11 (câu thứ k = KT H11.k) -----
{id:"kt-hoi-thue-tncn",topics:["kt-thue-tncn"],title:"Nhân viên hỏi về thuế TNCN",en:"An employee asks about PIT",a:"Nhân viên",b:"Kế toán lương",lines:[
["A","My son was born last month. Can I pay less personal income tax?","Con trai tôi mới sinh tháng trước. Tôi có được nộp ít thuế TNCN hơn không?"],
["B","Yes. You can register him as a dependant.","Có ạ. Anh có thể đăng ký bé là người phụ thuộc."],
["A","What do I need to do?","Tôi cần làm gì?"],
["B","Fill in this form and send me a copy of his birth certificate.","Anh điền mẫu này và gửi tôi bản sao giấy khai sinh của bé."],
["A","When will the dependant deduction start?","Khi nào bắt đầu được giảm trừ người phụ thuộc?"],
["B","From the month he was born, so you may get a small refund at finalisation.","Từ tháng bé sinh ra, nên khi quyết toán anh có thể được hoàn một ít."],
["A","Great. Should I authorise the company to do my finalisation?","Tốt quá. Tôi có nên ủy quyền cho công ty quyết toán không?"],
["B","If this is your only income, yes. It's the easiest way.","Nếu đây là thu nhập duy nhất thì nên ạ. Đó là cách đơn giản nhất."]]},
// ----- KT H12 (câu thứ k = KT H12.k) -----
{id:"kt-tra-phi-nuoc-ngoai",topics:["kt-thue-nha-thau"],title:"Trả phí cho nhà cung cấp nước ngoài",en:"Paying an overseas supplier",a:"Nhà cung cấp nước ngoài",b:"Kế toán",lines:[
["A","Hi, this is Sarah from CloudBooks in Singapore. We received less than our invoice amount.","Chào chị, tôi là Sarah ở CloudBooks, Singapore. Chúng tôi nhận được ít hơn số tiền trên hóa đơn."],
["B","Hello Sarah. That's because we withheld foreign contractor tax in Viet Nam.","Chào Sarah. Đó là vì chúng tôi đã khấu trừ thuế nhà thầu tại Việt Nam."],
["A","I see. Our contract says the price is net of all taxes, though.","Tôi hiểu. Nhưng hợp đồng ghi giá đã là giá net, không gồm thuế."],
["B","Let me check… You're right. It's a net contract, so we should bear the tax.","Để tôi kiểm tra… Chị nói đúng. Đây là hợp đồng net, nên chúng tôi phải chịu thuế."],
["A","So you'll pay us the difference?","Vậy các anh chị sẽ trả chúng tôi phần chênh lệch chứ?"],
["B","Yes. We'll gross up the amount, pay the tax ourselves and transfer the difference this week.","Vâng. Chúng tôi sẽ quy đổi số tiền, tự nộp thuế và chuyển phần chênh lệch trong tuần này."],
["A","Thank you. Could you send us the tax payment receipt for our records?","Cảm ơn. Chị gửi chúng tôi chứng từ nộp thuế để lưu hồ sơ được không?"],
["B","Of course. Sorry for the confusion.","Tất nhiên. Xin lỗi vì sự nhầm lẫn."]]},
// ----- KT H13 (câu thứ k = KT H13.k) -----
{id:"kt-vuot-ngan-sach",topics:["kt-gia-thanh"],title:"Chi phí vượt ngân sách",en:"Over budget",a:"Giám đốc nhà máy",b:"Kế toán quản trị",lines:[
["A","The report says production costs are over budget. How much?","Báo cáo nói chi phí sản xuất vượt ngân sách. Vượt bao nhiêu?"],
["B","About eight per cent. The biggest adverse variance is direct labour.","Khoảng tám phần trăm. Chênh lệch bất lợi lớn nhất là nhân công trực tiếp."],
["A","Why? We didn't hire more workers.","Sao vậy? Mình đâu có tuyển thêm công nhân."],
["B","No, but there was a lot of overtime when the machine broke down.","Không ạ, nhưng phải làm thêm giờ nhiều khi máy bị hỏng."],
["A","And materials?","Còn nguyên vật liệu?"],
["B","Materials have a favourable variance because the yield improved.","Nguyên vật liệu có chênh lệch có lợi vì tỷ lệ thành phẩm tăng."],
["A","OK. Let's add the repair cost to the maintenance budget next year.","Được. Năm sau mình đưa chi phí sửa chữa vào ngân sách bảo trì."],
["B","Good idea. I'll update the standard cost too.","Ý hay ạ. Em sẽ cập nhật cả chi phí định mức."]]},
// ----- KT H14 (câu thứ k = KT H14.k) -----
{id:"kt-hop-bao-cao-thang",topics:["kt-hop-bao-cao"],title:"Họp báo cáo tháng",en:"The monthly finance meeting",a:"Kế toán trưởng",b:"Tổng giám đốc",lines:[
["A","Let me start with the key figures. Revenue is on track, at ninety-eight per cent of budget.","Tôi xin bắt đầu với số liệu chính. Doanh thu đúng kế hoạch, đạt chín mươi tám phần trăm ngân sách."],
["B","Good. And profit?","Tốt. Còn lợi nhuận?"],
["A","Net profit is slightly lower than last month, mainly due to a one-off repair.","Lợi nhuận sau thuế thấp hơn tháng trước một chút, chủ yếu do một khoản sửa chữa phát sinh một lần."],
["B","What about cash?","Tình hình tiền thì sao?"],
["A","Our cash position is fine, but receivables are growing. That's the trend I want to highlight.","Tình hình tiền ổn, nhưng phải thu đang tăng. Đó là xu hướng tôi muốn nêu bật."],
["B","What do you recommend?","Chị đề xuất gì?"],
["A","I recommend stricter credit limits for three big customers.","Tôi đề xuất siết hạn mức công nợ với ba khách hàng lớn."],
["B","Agreed. Please add it to the action points in the minutes.","Đồng ý. Chị ghi việc đó vào phần việc cần làm trong biên bản nhé."]]}
);

window.KT_STORIES.push(
// ----- KT T7 (câu thứ k = KT T7.k, câu hỏi thứ k = KT T7.Qk) -----
{id:"kt-bao-cao-cong-ty-me",ic:"📊",title:"Báo cáo gửi công ty mẹ",vi:"Lần đầu lập báo cáo tài chính bằng tiếng Anh",topics:["kt-bang-can-doi","kt-ket-qua-kinh-doanh"],s:[
["Quan's company was bought by a group from Korea.","Công ty của Quân được một tập đoàn Hàn Quốc mua lại."],
["Now the parent company wanted a monthly report in English.","Giờ công ty mẹ muốn có báo cáo tháng bằng tiếng Anh."],
["Quan started with the balance sheet: total assets, total liabilities and equity.","Quân bắt đầu với bảng cân đối kế toán: tổng tài sản, tổng nợ phải trả và vốn chủ sở hữu."],
["Some names were different, so he used the group's chart of accounts.","Một số tên gọi khác nhau, nên anh dùng hệ thống tài khoản của tập đoàn."],
["In the income statement, he showed net revenue, cost of goods sold and gross profit.","Trong báo cáo kết quả kinh doanh, anh trình bày doanh thu thuần, giá vốn và lợi nhuận gộp."],
["He also added last month's comparative figures in a separate column.","Anh còn thêm số liệu tháng trước vào một cột riêng."],
["The group's controller asked why trade receivables had doubled.","Kiểm soát viên của tập đoàn hỏi vì sao phải thu khách hàng tăng gấp đôi."],
["Quan explained that one big customer would pay at the start of the next month.","Quân giải thích rằng một khách hàng lớn sẽ trả tiền vào đầu tháng sau."],
["The controller thanked him for the clear report.","Kiểm soát viên cảm ơn anh vì bản báo cáo rõ ràng."]],
q:[["Who wanted the report in English?",["the parent company","the tax authority","the bank"],0],["Which chart of accounts did Quan use?",["the group's","the bank's","a new one he made"],0],["Why had receivables doubled?",["A big customer would pay next month","Sales had fallen","A customer went bankrupt"],0]]},
// ----- KT T8 (câu thứ k = KT T8.k, câu hỏi thứ k = KT T8.Qk) -----
{id:"kt-co-lai-ma-thieu-tien",ic:"💧",title:"Có lãi mà thiếu tiền",vi:"Lợi nhuận và dòng tiền là hai chuyện khác nhau",topics:["kt-luu-chuyen-tien","kt-thuyet-minh"],s:[
["The furniture company had its best year ever, with a profit of five billion dong.","Công ty nội thất có năm tốt nhất từ trước tới nay, lãi năm tỷ đồng."],
["But in December, there was not enough cash to pay the Tet bonus.","Nhưng tháng Mười Hai, công ty không đủ tiền trả thưởng Tết."],
["The director was confused and asked Thu, the chief accountant, to explain.","Giám đốc bối rối và nhờ Thu, kế toán trưởng, giải thích."],
["Thu prepared a cash flow statement using the indirect method.","Thu lập báo cáo lưu chuyển tiền tệ theo phương pháp gián tiếp."],
["Cash from operating activities was low because customers were paying slowly.","Tiền từ hoạt động kinh doanh thấp vì khách hàng trả tiền chậm."],
["There was also a big cash outflow for new machines under investing activities.","Ngoài ra có một dòng tiền ra lớn cho máy móc mới trong hoạt động đầu tư."],
["\"Profit is not the same as cash,\" Thu said.","\"Lợi nhuận không giống tiền,\" Thu nói."],
["She suggested a weekly cash forecast and a short-term loan for January.","Cô đề xuất dự báo dòng tiền hằng tuần và một khoản vay ngắn hạn cho tháng Một."],
["The bonus was paid on time, and the director now reads the cash forecast every Friday.","Thưởng được trả đúng hạn, và giờ thứ Sáu nào giám đốc cũng đọc dự báo dòng tiền."]],
q:[["What was the problem?",["The company made a loss","There was not enough cash","The bonus was too small"],1],["Why was operating cash low?",["Customers paid slowly","Sales were bad","Salaries were high"],0],["What did Thu suggest?",["A weekly cash forecast","Selling the machines","Cancelling the bonus"],0]]},
// ----- KT T9 (câu thứ k = KT T9.k, câu hỏi thứ k = KT T9.Qk) -----
{id:"kt-chiec-may-cu",ic:"🛠️",title:"Chiếc máy cũ",vi:"Khấu hao, thanh lý và sổ theo dõi tài sản",topics:["kt-khau-hao"],s:[
["During the stocktake, Phong found an old cutting machine in the corner of the factory.","Khi kiểm kê, Phong thấy một máy cắt cũ ở góc nhà xưởng."],
["It was in the fixed asset register, but nobody had used it for two years.","Máy có trong sổ theo dõi tài sản cố định nhưng hai năm nay không ai dùng."],
["Its original cost was four hundred million dong, and it was not fully depreciated.","Nguyên giá là bốn trăm triệu đồng và máy chưa khấu hao hết."],
["Each month, the company was still recording a depreciation charge for it.","Hằng tháng, công ty vẫn trích khấu hao cho nó."],
["The factory manager agreed to dispose of the machine.","Giám đốc nhà máy đồng ý thanh lý máy."],
["A scrap metal company bought it for thirty million dong.","Một công ty phế liệu mua lại với giá ba mươi triệu đồng."],
["Phong compared the price with the net book value and recorded a loss on disposal.","Phong so giá bán với giá trị còn lại và ghi nhận lỗ thanh lý."],
["He removed the machine from the register and took off its asset tag.","Anh xóa máy khỏi sổ theo dõi và gỡ nhãn tài sản."],
["After that, the team checked all machines against the register every year.","Từ đó, hằng năm cả nhóm đối chiếu mọi máy móc với sổ theo dõi."]],
q:[["Why was the machine a problem?",["It was broken but still depreciated","It was stolen","It was too new"],0],["Who bought the machine?",["a scrap metal company","another factory","a bank"],0],["What did Phong record?",["a loss on disposal","a gain on disposal","a new asset"],0]]},
// ----- KT T10 (câu thứ k = KT T10.k, câu hỏi thứ k = KT T10.Qk) -----
{id:"kt-du-phong-no-kho-doi",ic:"🧯",title:"Khoản nợ khó đòi",vi:"Lập dự phòng rồi hoàn nhập",topics:["kt-du-phong","kt-khoa-so"],s:[
["At year-end, Ngoc looked at the ageing report for all customers.","Cuối năm, Ngọc xem báo cáo tuổi nợ của mọi khách hàng."],
["One shop had owed one hundred and twenty million dong for more than a year.","Một cửa hàng đã nợ một trăm hai mươi triệu đồng hơn một năm."],
["The sales team said the owner was ill and the shop was often closed.","Nhóm bán hàng nói chủ cửa hàng bị ốm và cửa hàng thường đóng cửa."],
["Following the rules on prudence, Ngoc made a provision for the doubtful debt.","Theo nguyên tắc thận trọng, Ngọc lập dự phòng cho khoản nợ khó đòi."],
["The chief accountant reviewed her judgement and signed off the entry.","Kế toán trưởng soát xét xét đoán của cô và ký duyệt bút toán."],
["Six months later, the owner's son took over the shop.","Sáu tháng sau, con trai chủ cửa hàng tiếp quản cửa hàng."],
["He visited the company and paid the whole debt by bank transfer.","Anh đến công ty và trả hết nợ bằng chuyển khoản."],
["Ngoc reversed the provision, and the reversal increased that month's profit.","Ngọc hoàn nhập dự phòng, và khoản hoàn nhập làm tăng lợi nhuận tháng đó."],
["The son is now one of their best customers.","Giờ người con là một trong những khách hàng tốt nhất của họ."]],
q:[["How long had the debt been unpaid?",["more than a year","one month","two weeks"],0],["Why did Ngoc make a provision?",["The debt might not be paid","The customer asked for it","The bank required it"],0],["What happened when the debt was paid?",["The provision was reversed","A new provision was made","The shop closed"],0]]},
// ----- KT T11 (câu thứ k = KT T11.k, câu hỏi thứ k = KT T11.Qk) -----
{id:"kt-hoa-don-sai-ma-so-thue",ic:"📲",title:"Hóa đơn sai mã số thuế",vi:"Xử lý hóa đơn điện tử ghi sai",topics:["kt-hoa-don-dien-tu","kt-thue-gtgt"],s:[
["On Monday, a customer called Linh about an e-invoice from last week.","Sáng thứ Hai, một khách hàng gọi cho Linh về hóa đơn điện tử tuần trước."],
["The buyer's tax code had one wrong digit.","Mã số thuế người mua sai một chữ số."],
["Without the correct tax code, the customer could not deduct the input VAT.","Không đúng mã số thuế thì khách hàng không được khấu trừ thuế đầu vào."],
["Linh could not simply cancel the invoice because the customer had already received it.","Linh không thể cứ thế hủy hóa đơn vì khách đã nhận rồi."],
["She checked the current rules and decided to issue a replacement invoice.","Cô kiểm tra quy định hiện hành và quyết định lập hóa đơn thay thế."],
["Both sides confirmed the mistake by email before she issued it.","Hai bên xác nhận sai sót qua email trước khi cô lập hóa đơn."],
["The new invoice received an authentication code from the tax authority within minutes.","Hóa đơn mới được cơ quan thuế cấp mã chỉ trong vài phút."],
["Linh then checked that the VAT return for the month was still correct.","Sau đó Linh kiểm tra lại tờ khai thuế GTGT tháng đó vẫn đúng."],
["Since then, the system checks every tax code before an invoice is issued.","Từ đó, hệ thống kiểm tra mọi mã số thuế trước khi xuất hóa đơn."]],
q:[["What was wrong with the invoice?",["The tax code","The amount","The date"],0],["Why couldn't Linh cancel it?",["The customer had received it","The tax office was closed","It was too old"],0],["What does the system do now?",["It checks tax codes","It sends invoices by post","It cancels invoices"],0]]},
// ----- KT T12 (câu thứ k = KT T12.k, câu hỏi thứ k = KT T12.Qk) -----
{id:"kt-quyet-toan-tndn",ic:"🏛️",title:"Mùa quyết toán thuế TNDN",vi:"Từ lợi nhuận kế toán đến thu nhập tính thuế",topics:["kt-thue-tndn","kt-thue-nha-thau"],s:[
["In March, the finance team started the CIT finalisation for last year.","Tháng Ba, phòng tài chính bắt đầu quyết toán thuế TNDN năm trước."],
["Accounting profit was two billion dong, but that was only the starting point.","Lợi nhuận kế toán là hai tỷ đồng, nhưng đó chỉ là điểm bắt đầu."],
["Hai listed every expense without a valid invoice.","Hải liệt kê mọi khoản chi không có hóa đơn hợp lệ."],
["He also found a traffic fine and some gifts that were non-deductible.","Anh còn phát hiện một khoản phạt giao thông và vài món quà là chi phí không được trừ."],
["These tax adjustments made taxable income higher than accounting profit.","Các điều chỉnh thuế này làm thu nhập tính thuế cao hơn lợi nhuận kế toán."],
["Then he checked the service fee paid to the parent company in Japan.","Rồi anh kiểm tra phí dịch vụ trả cho công ty mẹ ở Nhật."],
["Foreign contractor tax had been paid on it, and the contract and receipts were filed.","Thuế nhà thầu đã được nộp cho khoản này, hợp đồng và chứng từ đã lưu đầy đủ."],
["The provisional payments during the year were a little lower than the final tax.","Số thuế tạm nộp trong năm thấp hơn số thuế quyết toán một chút."],
["Hai paid the difference before the deadline, so there was no late payment interest.","Hải nộp phần chênh lệch trước hạn nên không bị tính tiền chậm nộp."]],
q:[["What did Hai add back?",["non-deductible expenses","all salaries","the revenue"],0],["Was taxable income higher or lower than accounting profit?",["higher","lower","the same"],0],["Why was there no late payment interest?",["He paid before the deadline","The tax office forgot","The company had a loss"],0]]},
// ----- KT T13 (câu thứ k = KT T13.k, câu hỏi thứ k = KT T13.Qk) -----
{id:"kt-hai-hoa-don-giong-nhau",ic:"🛡️",title:"Hai hóa đơn giống nhau",vi:"Kiểm soát nội bộ chặn một khoản thanh toán trùng",topics:["kt-kiem-soat-noi-bo","kt-hop-bao-cao"],s:[
["On Friday afternoon, the system showed a warning about a possible duplicate payment.","Chiều thứ Sáu, hệ thống hiện cảnh báo có thể thanh toán trùng."],
["Two invoices from the same supplier had the same amount and the same date.","Hai hóa đơn của cùng nhà cung cấp có cùng số tiền và cùng ngày."],
["One was the e-invoice, and the other was a PDF copy sent by a salesperson.","Một là hóa đơn điện tử, cái kia là bản PDF do một nhân viên bán hàng gửi."],
["Because of dual approval, the second payment was waiting for the chief accountant.","Nhờ phê duyệt hai cấp, khoản thanh toán thứ hai đang chờ kế toán trưởng duyệt."],
["She did a three-way match and saw that only one delivery had arrived.","Chị đối chiếu ba chứng từ và thấy chỉ có một lần giao hàng."],
["She rejected the second payment and wrote a note in the audit trail.","Chị từ chối khoản thanh toán thứ hai và ghi chú vào lịch sử chỉnh sửa."],
["At the monthly meeting, she highlighted the case as a good example.","Trong cuộc họp tháng, chị nêu trường hợp này như một ví dụ tốt."],
["She recommended that only e-invoices should be entered into the system.","Chị đề xuất chỉ nhập hóa đơn điện tử vào hệ thống."],
["The director agreed and added it to the action points.","Giám đốc đồng ý và đưa vào danh sách việc cần làm."]],
q:[["What did the system warn about?",["a duplicate payment","a late payment","a wrong tax code"],0],["How did the chief accountant check?",["with a three-way match","by calling the bank","by asking the director"],0],["What did she recommend?",["Only enter e-invoices","Stop all payments","Change the supplier"],0]]}
);

window.KT_PRON.push(
// KT P4
{id:"kt-duoi-s",title:"Đuôi -s: costs, taxes, assets",tip:"Danh từ số nhiều rất hay gặp trong báo cáo. Sau âm /t/, /k/, /p/, /f/ đọc /s/: costs, assets, debts. Sau âm /s/, /z/, /ʃ/, /tʃ/ thêm một âm tiết /ɪz/: taxes, expenses, balances, invoices. Người Việt hay bỏ âm cuối, nên đọc chậm và rõ đuôi để người nghe biết là một hay nhiều.",pairs:[["cost","costs"],["asset","assets"],["tax","taxes"],["expense","expenses"],["balance","balances"],["invoice","invoices"]],sents:["All costs and expenses are shown in the notes.","We checked the balances of all bank accounts."]},
// KT P5
{id:"kt-phu-am-cuoi",title:"Phụ âm cuối: tax, cost, cash",tip:"Tiếng Anh phân biệt nghĩa bằng phụ âm cuối: tax /tæks/ khác tack, cash /kæʃ/ khác cat, loss /lɒs/ khác law. Đừng nuốt âm cuối như khi nói tiếng Việt: chạm lưỡi hoặc bật hơi nhẹ ở cuối từ. Khi gọi điện hoặc họp trực tuyến, âm cuối rõ giúp người nghe không phải hỏi lại.",pairs:[["tax","tack"],["cash","cat"],["loss","law"],["net","neck"],["debt","deck"],["fee","feet"]],sents:["The net loss was paid in cash.","Please check the fee and the tax on this invoice."]},
// KT P6
{id:"kt-ngay-thang",title:"Đọc ngày tháng và kỳ báo cáo",tip:"31/12 đọc là the thirty-first of December (kiểu Anh) hoặc December thirty-first (kiểu Mỹ). Năm 2025 đọc là twenty twenty-five. Q1 đọc là the first quarter, FY là fiscal year. Số thứ tự có âm cuối /θ/: fourth, fifth, twelfth; đừng đọc thành four, five, twelve.",pairs:[["first","fast"],["third","thirty"],["twelfth","twelve"],["fifth","five"],["quarter","water"],["fourteenth","fourteen"]],sents:["The fiscal year ends on the thirty-first of December.","Please send the report for the first quarter by the fifteenth of April."]}
);

window.KT_TIPS.push(
// KT M5
["Số trong ngoặc là số âm","Trong báo cáo tài chính tiếng Anh, số âm thường viết trong ngoặc: (1,250) nghĩa là âm 1.250. Dấu gạch ngang \"–\" nghĩa là bằng 0. Chữ restated cạnh số năm trước nghĩa là số liệu đã được điều chỉnh lại. Đọc kỹ dòng đơn vị ở đầu bảng: VND million (triệu đồng) hay VND thousand (nghìn đồng)."],
// KT M6
["Đối chiếu chỉ tiêu theo mã số","Báo cáo theo chế độ kế toán Việt Nam và báo cáo theo IFRS hoặc mẫu của tập đoàn có thể đặt tên khác nhau cho cùng một chỉ tiêu (ví dụ net revenue, revenue from sales of goods and rendering of services). Khi dịch hoặc đối chiếu, bám theo mã số chỉ tiêu và nội dung, đừng dịch từng chữ."],
// KT M7
["Thuật ngữ thuế: dùng bản dịch chính thức","Khi viết thư cho cơ quan thuế, kiểm toán hoặc công ty mẹ, dùng tên luật, tên thuế và tên tờ khai như trong bản dịch tiếng Anh chính thức (nếu có), và ghi kèm tên tiếng Việt trong ngoặc ở lần đầu. Quy định thuế thay đổi thường xuyên: luôn kiểm tra văn bản hiện hành trước khi nêu thuế suất hay thời hạn."],
// KT M8
["Giải thích chênh lệch trong ba câu","Khuôn dễ dùng khi sếp hỏi vì sao số liệu thay đổi: (1) What: Admin costs increased by 12% compared with last month. (2) Why: mainly due to a one-off legal fee. (3) Next: We expect costs to return to normal next month. Nêu con số cụ thể, lý do chính trước, chi tiết sau."]
);

Object.assign(window.A1_STORY_PICS = window.A1_STORY_PICS || {}, {
"kt-bao-cao-cong-ty-me":["office|🏢 🤝|🌏","office|📧 📊|🌏","office|🧑‍💼 📊|⚖️","office|🧑‍💼 🗂️|❓","office|🧑‍💼 📑|💹","office|📊 ↔️|📅","office|📞 ❓|📥","office|🧑‍💼 💬|📅","office|😊 👍|📊"],
"kt-co-lai-ma-thieu-tien":["office|🪑 📈|🎉","office|💵 🕳️|🧧","office|👨‍💼 😕|👩‍💼","office|👩‍💼 📄|💧","office|🧾 🐢|⬇️","office|🏭 💸|⬆️","office|👩‍💼 💬|💡","office|👩‍💼 🔮|🏦","office|🧧 😊|📅"],
"kt-chiec-may-cu":["office|🧑‍💼 🔍|🛠️","office|📒 🛠️|⏳","office|🏷️ 💰|📉","office|📅 📉|🛠️","office|👨‍💼 ✍️|♻️","office|🚚 🔩|💵","office|🧑‍💼 🧮|📉","office|🧑‍💼 🔖|📒","office|👥 📒|✅"],
"kt-du-phong-no-kho-doi":["office|👩‍💼 📊|📅","office|🏪 🧾|⏱️","office|🧑‍💼 💬|🤒","office|👩‍💼 🧯|🐢","office|👩‍🏫 🔎|🖋️","office|🧑 🏪|😊","office|🧑 💳|🏦","office|👩‍💼 ↩️|📈","office|🤝 😊|🏪"],
"kt-hoa-don-sai-ma-so-thue":["office|📞 👩‍💼|📲","office|🔢 ❌|🧾","office|🧾 🚫|📥","office|👩‍💼 ❌|🤔","office|👩‍💼 📘|🔄","office|📧 ✅|🤝","office|🏛️ 🔏|⏱️","office|👩‍💼 📋|✔️","office|💻 🔢|✅"],
"kt-quyet-toan-tndn":["office|👥 🏛️|📅","office|🧮 💰|🏁","office|🧑‍💼 📋|🧾","office|🚓 🎁|🚫","office|🧑‍💼 🔧|📈","office|🧑‍💼 🌏|🧾","office|📜 ✅|🗂️","office|🪙 ⚖️|🧮","office|🧑‍💼 💳|⏰"],
"kt-hai-hoa-don-giong-nhau":["office|💻 ⚠️|👯","office|🧾 🧾|📅","office|📲 📄|🧑‍💼","office|✌️ ⏳|👩‍🏫","office|👩‍🏫 🔺|📦","office|👩‍🏫 ❌|👣","office|👥 🎤|💡","office|👩‍🏫 💬|📲","office|👨‍💼 👍|📌"]
});
