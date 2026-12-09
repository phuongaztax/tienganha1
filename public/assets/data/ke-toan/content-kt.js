/* Tiếng Anh Kế toán: hội thoại tình huống, phát âm, mẹo, truyện (tình huống công việc) + tranh ghép.
   Nạp sau story-pics.js. Tên công ty, người trong bài là tên tự đặt. */
window.KT_DIALOGUES = [
// ----- KT H1 (câu thứ k = KT H1.k) -----
{id:"kt-goi-nha-cung-cap",title:"Nhà cung cấp hỏi tiền hàng",en:"A supplier asks about payment",a:"Nhà cung cấp",b:"Kế toán",lines:[
["A","Good morning. This is Minh from Sao Mai Paper. I'm calling about invoice number 0347.","Chào buổi sáng. Tôi là Minh ở Giấy Sao Mai. Tôi gọi về hóa đơn số 0347."],
["B","Good morning, Mr Minh. Let me check… Yes, I can see it here. It's for eighteen million dong.","Chào anh Minh. Để tôi kiểm tra… Vâng, tôi thấy rồi. Hóa đơn mười tám triệu đồng."],
["A","That's right. It was due on the fifteenth, but we haven't received the payment yet.","Đúng vậy. Hóa đơn đến hạn ngày mười lăm nhưng chúng tôi chưa nhận được tiền."],
["B","I'm sorry about that. The payment order is waiting for the director's signature.","Xin lỗi anh. Ủy nhiệm chi đang chờ giám đốc ký."],
["A","I see. When do you think we will receive the money?","Tôi hiểu. Theo chị khi nào chúng tôi nhận được tiền?"],
["B","He's back tomorrow, so we'll transfer the money tomorrow afternoon.","Mai anh ấy về, nên chiều mai chúng tôi sẽ chuyển khoản."],
["A","Great. Could you email me when it's done?","Tốt quá. Chuyển xong chị gửi email cho tôi được không?"],
["B","Of course. I'll send you a copy of the bank transfer.","Tất nhiên. Tôi sẽ gửi anh bản sao lệnh chuyển khoản."]]},

// ----- KT H2 (câu thứ k = KT H2.k) -----
{id:"kt-so-du-ngan-hang",title:"Sếp hỏi số dư ngân hàng",en:"The director asks about the bank balance",a:"Giám đốc",b:"Kế toán",lines:[
["A","Lan, how much money do we have in the bank right now?","Lan, hiện giờ mình có bao nhiêu tiền trong ngân hàng?"],
["B","The balance in our main account is two hundred and forty million dong.","Số dư tài khoản chính là hai trăm bốn mươi triệu đồng."],
["A","And how much do we need to pay this week?","Tuần này mình cần trả bao nhiêu?"],
["B","Salaries are one hundred and sixty million, and we owe two suppliers about fifty million.","Lương là một trăm sáu mươi triệu, và mình nợ hai nhà cung cấp khoảng năm mươi triệu."],
["A","So we'll have about thirty million left. That's not much.","Vậy còn lại khoảng ba mươi triệu. Không nhiều nhỉ."],
["B","No, but Hoa Binh Trading will pay us eighty million on Thursday.","Vâng, nhưng thứ Năm Thương mại Hòa Bình sẽ trả mình tám mươi triệu."],
["A","Good. Please call them on Wednesday to confirm.","Tốt. Thứ Tư em gọi xác nhận với họ nhé."],
["B","I will. I'll also send you the cash report every Monday from now on.","Vâng ạ. Từ giờ thứ Hai nào em cũng sẽ gửi anh báo cáo tiền."]]},

// ----- KT H3 (câu thứ k = KT H3.k) -----
{id:"kt-de-nghi-thanh-toan",title:"Thanh toán công tác phí",en:"Claiming travel expenses",a:"Nhân viên",b:"Kế toán",lines:[
["A","Hi Thu. I've just come back from Da Nang. How do I claim my travel expenses?","Chào Thu. Anh vừa đi Đà Nẵng về. Anh thanh toán công tác phí thế nào?"],
["B","Fill in an expense claim and attach all your receipts, please.","Anh điền đề nghị thanh toán và đính kèm tất cả biên lai nhé."],
["A","I have the hotel invoice and the flight ticket, but I lost one taxi receipt.","Anh có hóa đơn khách sạn và vé máy bay, nhưng mất một biên lai taxi."],
["B","Was it a Grab ride? You can download the receipt from the app.","Có phải đi Grab không? Anh tải lại biên lai trong ứng dụng được."],
["A","Oh, good idea. Who needs to approve the claim?","À, hay quá. Ai cần duyệt đề nghị này?"],
["B","Your manager signs first, then the chief accountant.","Quản lý của anh ký trước, rồi đến kế toán trưởng."],
["A","And when will I get the money?","Khi nào anh nhận được tiền?"],
["B","We reimburse staff every Friday, by bank transfer.","Thứ Sáu hằng tuần bọn em hoàn tiền cho nhân viên bằng chuyển khoản."]]},

// ----- KT H4 (câu thứ k = KT H4.k) -----
{id:"kt-phieu-luong",title:"Thắc mắc phiếu lương",en:"A question about a payslip",a:"Nhân viên",b:"Kế toán lương",lines:[
["A","Excuse me, I have a question about my payslip this month.","Xin lỗi, tôi có thắc mắc về phiếu lương tháng này."],
["B","Sure. What's the problem?","Vâng. Có vấn đề gì vậy ạ?"],
["A","My net salary is lower than last month, but I worked the same days.","Lương thực nhận thấp hơn tháng trước, nhưng tôi làm số ngày như nhau."],
["B","Let me see… Your gross salary is the same. The difference is the deductions.","Để tôi xem… Lương gộp của anh không đổi. Khác nhau ở các khoản khấu trừ."],
["A","Which deductions?","Khoản khấu trừ nào?"],
["B","You took two days of unpaid leave in March. That's why it's lower.","Tháng Ba anh nghỉ không lương hai ngày. Vì vậy lương thấp hơn."],
["A","Ah, I forgot about that. And my overtime pay is included?","À, tôi quên mất. Còn tiền làm thêm giờ đã tính chưa?"],
["B","Yes, it's on line six: one million two hundred thousand dong.","Rồi ạ, ở dòng sáu: một triệu hai trăm nghìn đồng."]]},

// ----- KT H5 (câu thứ k = KT H5.k) -----
{id:"kt-hoa-don-sai",title:"Hóa đơn ghi sai",en:"An invoice with a mistake",a:"Kế toán",b:"Nhà cung cấp",lines:[
["A","Hello, this is Hanh from Viet Phat Company. There's a mistake on your invoice.","Chào chị, tôi là Hạnh ở Công ty Việt Phát. Hóa đơn của bên chị có sai sót."],
["B","Oh, I'm sorry. What's wrong with it?","Ôi, xin lỗi chị. Sai chỗ nào vậy?"],
["A","The quantity is one hundred boxes, but we only received eighty.","Số lượng ghi một trăm thùng, nhưng chúng tôi chỉ nhận tám mươi."],
["B","Did your storekeeper sign the delivery note for eighty boxes?","Thủ kho bên chị có ký phiếu giao hàng tám mươi thùng không?"],
["A","Yes. I'll email you a copy of the goods received note.","Có. Tôi sẽ email cho chị bản sao phiếu nhập kho."],
["B","Thank you. We'll issue an adjustment invoice for the twenty boxes.","Cảm ơn chị. Chúng tôi sẽ lập hóa đơn điều chỉnh cho hai mươi thùng."],
["A","Great. We'll pay for the eighty boxes before the due date.","Tốt quá. Chúng tôi sẽ thanh toán tám mươi thùng trước ngày đến hạn."],
["B","Thanks for letting us know, and sorry for the inconvenience.","Cảm ơn chị đã báo, và xin lỗi vì sự bất tiện."]]},

// ----- KT H6 (câu thứ k = KT H6.k) -----
{id:"kt-noi-may",title:"Gọi điện tới phòng kế toán",en:"Calling the finance department",a:"Lễ tân",b:"Khách gọi",lines:[
["A","Good afternoon, An Khang Company. How can I help you?","Chào buổi chiều, Công ty An Khang xin nghe. Tôi giúp gì được ạ?"],
["B","Hello. Could you put me through to the finance department, please?","Xin chào. Chị nối máy giúp tôi tới phòng kế toán được không?"],
["A","Certainly. Who would you like to speak to?","Vâng. Anh muốn gặp ai ạ?"],
["B","Ms Trang, the chief accountant.","Chị Trang, kế toán trưởng."],
["A","I'm sorry, she's in a meeting. Would you like to leave a message?","Xin lỗi, chị ấy đang họp. Anh có muốn để lại lời nhắn không?"],
["B","Yes, please. This is Peter Lee from Lee Audit. Please ask her to call me back.","Vâng. Tôi là Peter Lee ở Kiểm toán Lee. Nhờ chị bảo chị ấy gọi lại cho tôi."],
["A","Of course. Could you spell your surname and give me your number?","Vâng. Anh đánh vần họ và cho tôi số điện thoại được không?"],
["B","L-E-E. My number is 0903 456 789, extension 12. Thank you.","L-E-E. Số của tôi là 0903 456 789, máy lẻ 12. Cảm ơn chị."]]}
];

window.KT_PRON = [
// KT P1
{id:"kt-doc-so",title:"Đọc số tiền lớn",tip:"Tiếng Anh tách số theo nhóm ba chữ số: thousand (nghìn), million (triệu), billion (tỷ). 1,250,000 đọc là one million, two hundred and fifty thousand (kiểu Anh có and sau hundred). Số thập phân đọc từng chữ số sau dấu chấm: 4.75 = four point seven five. Không thêm -s vào hundred, thousand, million khi có số đứng trước: two million, không nói two millions.",pairs:[["million","billion"],["fifteen","fifty"],["thirteen","thirty"],["hundred","hundreds"],["per cent","percentage"],["point five","point nine"]],sents:["The total is one million, two hundred and fifty thousand dong.","Sales rose by four point five per cent this quarter."]},
// KT P2
{id:"kt-de-doc-sai",title:"Từ dễ đọc sai: debt, receipt, owe",tip:"Một số từ kế toán có chữ câm: debt /det/ và debtor /ˈdetə/ không đọc b; receipt /rɪˈsiːt/ không đọc p. Owe /əʊ/ (nợ) khác own /əʊn/ (sở hữu); sale /seɪl/ (danh từ) khác sell /sel/ (động từ). Đọc sai những từ này rất dễ gây hiểu lầm khi gọi điện.",pairs:[["debt","debit"],["receipt","recipe"],["owe","own"],["sale","sell"],["cost","coast"],["loan","lawn"]],sents:["We owe the bank a small debt.","Please keep the receipt for the sale."]},
// KT P3
{id:"kt-trong-am",title:"Trọng âm từ kế toán",tip:"Thêm đuôi thường làm trọng âm dời đi: FInance nhưng fiNANcial; CALculate nhưng calcuLAtion; REconcile nhưng reconciliAtion. Invoice và revenue nhấn âm đầu: INvoice, REvenue. Nhấn đúng âm giúp người nghe hiểu ngay dù bạn phát âm chưa thật chuẩn.",pairs:[["finance","financial"],["calculate","calculation"],["reconcile","reconciliation"],["economy","economic"],["liable","liability"],["analyse","analysis"]],sents:["Our financial year ends in December.","Please send me the bank reconciliation by Friday."]}
];

window.KT_TIPS = [
// KT M1
["Dấu chấm và dấu phẩy trong số","Tiếng Việt viết 1.250.000,50 thì tiếng Anh viết 1,250,000.50: dấu phẩy ngăn nhóm nghìn, dấu chấm là dấu thập phân. Khi làm việc với đối tác nước ngoài, ghi rõ đơn vị (VND, USD) và kiểm tra lại dấu để không đọc nhầm 1.250 (một nghìn hai trăm năm mươi) thành 1.25."],
// KT M2
["Viết số tiền bằng chữ","Trên chứng từ tiếng Anh, số tiền bằng chữ thường viết hoa chữ đầu và kết thúc bằng only: One million, two hundred and fifty thousand Vietnam dong only. Chữ only để không ai viết thêm vào sau."],
// KT M3
["Một khái niệm, nhiều cách gọi","Revenue, sales và turnover (kiểu Anh) đều chỉ doanh thu. Accounts payable còn gọi là payables hoặc trade creditors; accounts receivable là receivables hoặc trade debtors. Gặp cách gọi lạ thì đừng hoảng: tra theo nghĩa, không theo từng chữ."],
// KT M4
["Email công việc: ngắn, rõ, lịch sự","Khuôn email dễ dùng: Dear + tên → I am writing regarding… (lý do) → Please find attached… (tài liệu) → Could you… / Kindly… (việc cần nhờ) → Thank you for your help → Best regards + tên, chức vụ, công ty. Mỗi đoạn một ý, nêu số hóa đơn, số tiền, ngày cụ thể."]
];

window.KT_STORIES = [
// ----- KT T1 (câu thứ k = KT T1.k, câu hỏi thứ k = KT T1.Qk) -----
{id:"kt-ngay-dau",ic:"🧑‍💼",title:"Ngày đầu ở phòng kế toán",vi:"Mai bắt đầu làm kế toán ở một công ty may",topics:["kt-nghe-ke-toan","kt-con-so"],s:[
["Mai started her first job as an accountant at a garment company.","Mai bắt đầu công việc đầu tiên là kế toán ở một công ty may."],
["The finance department had five people, and Mai reported to Mrs Ha, the chief accountant.","Phòng kế toán có năm người, và Mai chịu sự quản lý của chị Hà, kế toán trưởng."],
["Her first task was to check twenty invoices from suppliers.","Việc đầu tiên của cô là kiểm tra hai mươi hóa đơn của nhà cung cấp."],
["On one invoice, the total did not match the quantity times the unit price.","Trên một hóa đơn, tổng tiền không khớp với số lượng nhân đơn giá."],
["Mai calculated it again: the supplier had added an extra zero.","Mai tính lại: nhà cung cấp đã thêm một số không."],
["She showed the figures to Mrs Ha before lunch.","Cô đưa các con số cho chị Hà xem trước giờ ăn trưa."],
["Mrs Ha smiled and said, \"Good eyes! Always double-check the numbers.\"","Chị Hà mỉm cười: \"Tinh mắt đấy! Luôn kiểm tra lại các con số nhé.\""],
["In the afternoon, Mai wrote a polite email to the supplier.","Buổi chiều, Mai viết một email lịch sự cho nhà cung cấp."],
["By five o'clock, the supplier had sent a correct invoice.","Đến năm giờ, nhà cung cấp đã gửi hóa đơn đúng."]],
q:[["Who is Mai's manager?",["the director","the chief accountant","a supplier"],1],["What was wrong with one invoice?",["It had no date","The total was wrong","It was a copy"],1],["What did Mai do in the afternoon?",["She wrote an email","She went to the bank","She counted stock"],0]]},

// ----- KT T2 (câu thứ k = KT T2.k, câu hỏi thứ k = KT T2.Qk) -----
{id:"kt-hoa-don-that-lac",ic:"🧾",title:"Hóa đơn thất lạc",vi:"Một khoản chi tiếp khách thiếu chứng từ",topics:["kt-chung-tu","kt-chi-phi"],s:[
["At the end of the month, Nam was checking the expense claims.","Cuối tháng, Nam đang kiểm tra các đề nghị thanh toán."],
["One claim from the sales team was for a dinner with a client.","Một đề nghị của nhóm bán hàng là cho bữa tối với khách hàng."],
["The amount was four million dong, but there was no invoice attached.","Số tiền là bốn triệu đồng, nhưng không có hóa đơn kèm theo."],
["Nam called Tuan, the sales manager, and asked about it.","Nam gọi cho Tuấn, trưởng phòng kinh doanh, để hỏi."],
["Tuan said the restaurant had sent an e-invoice by email.","Tuấn nói nhà hàng đã gửi hóa đơn điện tử qua email."],
["He found it in his inbox and forwarded it to Nam.","Anh tìm thấy trong hộp thư và chuyển tiếp cho Nam."],
["Nam checked the buyer's name and tax code on the invoice.","Nam kiểm tra tên người mua và mã số thuế trên hóa đơn."],
["Everything was correct, so he recorded it as an entertainment expense.","Mọi thứ đều đúng, nên anh ghi nhận vào chi phí tiếp khách."],
["Then he reminded the team: no invoice, no payment.","Rồi anh nhắc cả nhóm: không có hóa đơn thì không thanh toán."]],
q:[["What was the claim for?",["a dinner with a client","a taxi ride","a new printer"],0],["How did the restaurant send the invoice?",["by post","by email","by hand"],1],["What did Nam check on the invoice?",["the menu","the buyer's name and tax code","the time of the dinner"],1]]},

// ----- KT T3 (câu thứ k = KT T3.k, câu hỏi thứ k = KT T3.Qk) -----
{id:"kt-but-toan-dau-tien",ic:"📒",title:"Bút toán đầu tiên",vi:"Ghi sổ việc mua một máy tính xách tay",topics:["kt-no-co","kt-tai-san"],s:[
["The company bought a new laptop for thirty million dong.","Công ty mua một máy tính xách tay mới giá ba mươi triệu đồng."],
["Linh, the new bookkeeper, had to record the purchase.","Linh, người ghi sổ mới, phải ghi nhận khoản mua này."],
["\"Is it an expense or an asset?\" she asked her colleague.","\"Đây là chi phí hay tài sản?\" cô hỏi đồng nghiệp."],
["\"We'll use it for several years, so it's a fixed asset,\" he said.","\"Mình sẽ dùng nó nhiều năm, nên nó là tài sản cố định,\" anh nói."],
["Linh debited the fixed asset account for thirty million.","Linh ghi Nợ tài khoản tài sản cố định ba mươi triệu."],
["Because the company paid by bank transfer, she credited the bank account.","Vì công ty trả bằng chuyển khoản, cô ghi Có tài khoản tiền gửi ngân hàng."],
["She checked that total debits equalled total credits.","Cô kiểm tra tổng Nợ bằng tổng Có."],
["Then she attached the invoice and the payment order to the entry.","Rồi cô đính kèm hóa đơn và ủy nhiệm chi vào bút toán."],
["Her first journal entry was correct.","Bút toán đầu tiên của cô đã đúng."]],
q:[["Why is the laptop a fixed asset?",["It is cheap","It will be used for several years","It was a gift"],1],["Which account did Linh debit?",["fixed assets","bank","sales"],0],["How did the company pay?",["in cash","by bank transfer","by cheque"],1]]},

// ----- KT T4 (câu thứ k = KT T4.k, câu hỏi thứ k = KT T4.Qk) -----
{id:"kt-don-hang-giay",ic:"🛒",title:"Đơn hàng giấy in",vi:"Từ báo giá đến hóa đơn mua vào",topics:["kt-mua-hang","kt-no-von"],s:[
["The office needed two hundred boxes of printer paper.","Văn phòng cần hai trăm thùng giấy in."],
["The purchasing department asked three suppliers for a quotation.","Phòng mua hàng xin báo giá của ba nhà cung cấp."],
["Sao Mai Paper offered the lowest unit price and free delivery.","Giấy Sao Mai đưa ra đơn giá thấp nhất và miễn phí giao hàng."],
["The director approved the purchase order on Monday.","Giám đốc duyệt đơn đặt hàng vào thứ Hai."],
["The goods arrived on Wednesday with a delivery note and an invoice.","Hàng đến vào thứ Tư kèm phiếu giao hàng và hóa đơn."],
["The storekeeper counted the boxes and signed a goods received note.","Thủ kho đếm thùng và ký phiếu nhập kho."],
["The accountant compared the invoice, the purchase order and the note.","Kế toán so sánh hóa đơn, đơn đặt hàng và phiếu nhập kho."],
["They all matched, so she recorded the amount in accounts payable.","Tất cả đều khớp, nên cô ghi số tiền vào phải trả người bán."],
["The payment terms were thirty days, so she set a reminder for the due date.","Điều khoản thanh toán là ba mươi ngày, nên cô đặt lời nhắc cho ngày đến hạn."]],
q:[["Why did they choose Sao Mai Paper?",["It was the nearest","It had the lowest price","It was a friend's company"],1],["Who counted the boxes?",["the director","the storekeeper","the supplier"],1],["What are the payment terms?",["seven days","thirty days","cash on delivery"],1]]},

// ----- KT T5 (câu thứ k = KT T5.k, câu hỏi thứ k = KT T5.Qk) -----
{id:"kt-khach-cham-tra",ic:"🔔",title:"Khách hàng chậm trả",vi:"Nhắc nợ lịch sự mà hiệu quả",topics:["kt-ban-hang","kt-doanh-thu"],s:[
["Sales were good in the third quarter, but cash was low.","Doanh số quý ba tốt, nhưng tiền mặt lại thấp."],
["Hoa looked at the accounts receivable and found the reason.","Hoa xem phải thu khách hàng và tìm ra lý do."],
["A big customer had three overdue invoices, worth ninety million dong.","Một khách hàng lớn có ba hóa đơn quá hạn, trị giá chín mươi triệu đồng."],
["First, Hoa sent a polite payment reminder with a statement of account.","Đầu tiên, Hoa gửi thư nhắc thanh toán lịch sự kèm bảng kê công nợ."],
["A week later, there was still no reply, so she phoned the customer.","Một tuần sau vẫn chưa có trả lời, nên cô gọi điện cho khách hàng."],
["Their accountant said one invoice was missing from their files.","Kế toán bên họ nói một hóa đơn bị thiếu trong hồ sơ của họ."],
["Hoa emailed a copy of the invoice the same day.","Hoa gửi email bản sao hóa đơn ngay hôm đó."],
["The customer settled all three invoices on Friday.","Khách hàng thanh toán cả ba hóa đơn vào thứ Sáu."],
["After that, Hoa checked overdue invoices every Monday.","Từ đó, sáng thứ Hai nào Hoa cũng kiểm tra hóa đơn quá hạn."]],
q:[["Why was cash low?",["Sales were bad","A customer paid late","The rent increased"],1],["What did Hoa send first?",["a payment reminder","a credit note","a new contract"],0],["Why didn't the customer pay at first?",["They had no money","One invoice was missing","They were on holiday"],1]]},

// ----- KT T6 (câu thứ k = KT T6.k, câu hỏi thứ k = KT T6.Qk) -----
{id:"kt-kiem-ke-cuoi-nam",ic:"📦",title:"Kiểm kê cuối năm",vi:"Đêm kiểm kê ở nhà kho",topics:["kt-ton-kho","kt-ngan-hang"],s:[
["On the last day of December, the warehouse closed early for the stocktake.","Ngày cuối tháng Mười Hai, nhà kho đóng cửa sớm để kiểm kê."],
["Two accountants and the storekeeper counted every box and bag.","Hai kế toán và thủ kho đếm từng thùng, từng bao."],
["They wrote the numbers on count sheets and compared them with the stock cards.","Họ ghi số lượng vào phiếu kiểm đếm và so với thẻ kho."],
["Most items matched, but there was a shortage of six boxes of soap.","Phần lớn mặt hàng đều khớp, nhưng thiếu sáu thùng xà phòng."],
["They also found ten bags of rice that were damaged by water.","Họ còn phát hiện mười bao gạo bị ngấm nước."],
["The storekeeper remembered a goods issue note that was not recorded.","Thủ kho nhớ ra một phiếu xuất kho chưa được ghi sổ."],
["It explained the missing soap: it had been sent to a shop on Monday.","Phiếu đó giải thích số xà phòng thiếu: đã giao cho một cửa hàng hôm thứ Hai."],
["The damaged rice was written off with the director's approval.","Số gạo hỏng được ghi giảm khi giám đốc đồng ý."],
["At midnight, the team finished and went home tired but happy.","Nửa đêm, cả nhóm xong việc và về nhà, mệt nhưng vui."]],
q:[["Who counted the stock?",["two accountants and the storekeeper","the director","the customers"],0],["Why were six boxes of soap missing?",["They were stolen","A goods issue note was not recorded","They were damaged"],1],["What happened to the damaged rice?",["It was sold","It was written off","It was sent back"],1]]}
];

Object.assign(window.A1_STORY_PICS = window.A1_STORY_PICS || {}, {
"kt-ngay-dau":["office|👩‍💼 😊|🏢","office|👩‍💼 👩‍🏫|👥","office|👩‍💼 🧾|🧾 🧾","office|🧾 ❓|🔢","office|👩‍💼 🧮|0️⃣","office|👩‍💼 👩‍🏫|📊","office|👩‍🏫 😄|👀","office|👩‍💼 💻|📧","office|🧾 ✅|⏰"],
"kt-hoa-don-that-lac":["office|🧑‍💼 📋|📅","cafe|👥 🍽️|🤝","office|🧑‍💼 ❓|🧾","office|🧑‍💼 📞|🧑‍💼","office|🧑‍💼 📧|🧾","office|🧑‍💼 💻|➡️","office|🧑‍💼 🔍|🧾","office|🧑‍💼 ✅|📒","office|🧑‍💼 👥|🚫"],
"kt-but-toan-dau-tien":["office|💻 🛒|💵","office|👩‍💼 📒|💻","office|👩‍💼 ❓|🧑‍💼","office|🧑‍💼 💬|💻","office|👩‍💼 ➕|📒","office|🏦 ➖|📒","office|👩‍💼 ⚖️|✅","office|👩‍💼 📎|🧾","office|👩‍💼 🎉|✅"],
"kt-don-hang-giay":["office|📦 🖨️|📄","office|🧑‍💼 📞|💬","office|🏷️ 🚚|😊","office|👨‍💼 ✍️|📋","office|📦 🚚|🧾","office|🧑‍🏭 📦|📥","office|👩‍💼 🔍|📋 🧾","office|👩‍💼 📤|✅","office|👩‍💼 📅|⏰"],
"kt-khach-cham-tra":["office|📈 💵|📉","office|👩‍💼 💻|📥","office|🧾 🚨|🧾 🧾","office|👩‍💼 📧|🔔","office|👩‍💼 📞|⏳","office|🧑‍💼 📞|❓","office|👩‍💼 📧|🧾","office|🤝 💵|✅","office|👩‍💼 📅|🔍"],
"kt-kiem-ke-cuoi-nam":["night|🏭 🔒|📋","office|👥 📦|📦 📦","office|📋 🗒️|🔍","office|📦 🧼|🔻","office|🍚 💧|💔","office|🧑‍🏭 💡|📤","office|🧼 🚚|🏪","office|👨‍💼 ✍️|🗑️","night|👥 😴|🌙"]
});
