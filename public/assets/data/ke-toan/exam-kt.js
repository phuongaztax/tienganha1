/* Bài kiểm tra cuối cấp Kế toán: tình huống công việc thật (không phải kỳ thi chính thức).
   Định dạng như data/a1/exam-a1.js (listen-q, read-q, read-pick, passage, write, speak). Đáp án đúng viết ở vị trí 0. */
window.KT_EXAMS = [
// ===== KT K1 =====
{id:"kt-de-1",title:"Kiểm tra chặng 1–4: Kế toán cơ bản",parts:[
// KT K1.1 (câu thứ k trong phần này)
{sk:"L",kind:"listen-q",title:"Listening: Phone calls",vi:"Nghe cuộc gọi, tin nhắn công việc và chọn đáp án đúng.",items:[
["Hello, this is Minh from Sao Mai Paper. I'm calling about invoice 0347 for eighteen million dong. It was due on the fifteenth.","How much is the invoice?",["18 million dong.","80 million dong.","15 million dong."],0],
["Hi Lan, it's Mr Quang. Please send me the cash report before ten o'clock on Monday. Thanks.","When does Mr Quang want the report?",["Before 10 on Monday.","At 10 on Friday.","After lunch on Monday."],0],
["Good morning. I'd like to speak to the chief accountant. ... I'm sorry, she's in a meeting. Can I take a message? ... Yes, please ask her to call Peter at Lee Audit.","What does Peter want?",["The chief accountant to call him back.","To visit the office.","A copy of the invoice."],0],
["Thu, I've lost my taxi receipt from the trip. ... No problem, you can download it from the app and attach it to your expense claim.","What should he do?",["Download the receipt from the app.","Ask the taxi driver.","Pay for the taxi himself."],0],
["We received eighty boxes, but the invoice says one hundred. Could you send us an adjustment invoice for the twenty boxes, please?","What is the problem?",["The invoice shows too many boxes.","The boxes are damaged.","The price is too high."],0]]},
// KT K1.2 (câu thứ k trong phần này)
{sk:"R",kind:"read-q",title:"Reading: Documents",vi:"Đọc chứng từ, tin nhắn và chọn câu đúng.",items:[
["INVOICE No. 0592\nDate: 12 March\nItem: Printer paper A4 – 40 boxes × 95,000\nSubtotal: 3,800,000\nVAT 10%: 380,000\nTOTAL: 4,180,000 VND\nPayment terms: 30 days","When is this invoice due?",["Around 11 April.","On 12 March.","Today."],0],
["PAYMENT REMINDER\nDear Mr Long,\nOur records show that invoice 0211 (25,000,000 VND) is now 14 days overdue. Kindly arrange payment this week.\nBest regards,\nHoa – Accounts","What does Hoa want Mr Long to do?",["Pay the invoice this week.","Send a new invoice.","Call her in 14 days."],0],
["Expense claims: please submit by the 25th with ALL original receipts. Claims without receipts cannot be paid.\n– Finance Department","What happens if there is no receipt?",["The claim will not be paid.","The claim is paid later.","The finance team writes a receipt."],0],
["Hi Nam,\nThe director approved the purchase order for the new laptop. Please record it as a fixed asset, not an expense.\nThanks,\nHa","How should Nam record the laptop?",["As a fixed asset.","As an expense.","As a loan."],0]]},
// KT K1.3 (câu thứ k trong phần này)
{sk:"R",kind:"read-pick",title:"Reading: Vocabulary",vi:"Chọn từ đúng điền vào chỗ trống.",items:[
["The customer asked for a ___ because the goods were broken.",["refund","salary","deposit"],0],
["Please ___ the receipts to your expense claim.",["attach","owe","borrow"],0],
["Rent is a ___ cost because it is the same every month.",["fixed","variable","current"],0],
["Total debits must ___ total credits.",["equal","sell","repay"],0],
["We pay the bank ___ on the loan every month.",["interest","revenue","inventory"],0],
["The storekeeper signed the goods ___ note.",["received","overdue","annual"],0]]},
// KT K1.4 (câu thứ k trong phần này)
{sk:"R",kind:"passage",title:"Reading: An email",vi:"Đọc email và trả lời câu hỏi.",text:"Dear Ms Trang,\nI am writing regarding our statement of account for June. According to our records, your company still owes us 64,500,000 VND for three invoices: 0381, 0395 and 0402.\nInvoice 0381 was due on 30 June and is now overdue. Invoices 0395 and 0402 are due on 15 July.\nPlease find attached copies of all three invoices. If your records are different, kindly let us know so that we can check them together.\nWe look forward to receiving your payment.\nBest regards,\nTuan Le\nAccounts Receivable, Hoa Binh Trading",items:[
["Why did Tuan write this email?",["To ask for payment of three invoices.","To send a new price list.","To order more goods."],0],
["How many invoices are overdue now?",["One.","Two.","Three."],0],
["What did Tuan attach?",["Copies of the invoices.","A new contract.","A bank statement."],0],
["What should Ms Trang do if her records are different?",["Tell Tuan.","Pay double.","Call the bank."],0]]},
// KT K1.5 (câu thứ k trong phần này)
{sk:"W",kind:"write",title:"Writing: A work email",vi:"Viết email ngắn gửi nhà cung cấp, đủ 3 ý.",items:[
["You received invoice 0560 from Sao Mai Paper. The invoice shows 100 boxes, but you only received 80. Write an email to the supplier.\nIn your email:\n• say which invoice you are writing about\n• explain the problem\n• ask for a new or corrected invoice","Viết email cho nhà cung cấp về hóa đơn ghi sai số lượng.",35,[
["Nêu số hóa đơn","invoice|0560|#"],
["Giải thích vấn đề","received|only|80|eighty|boxes|wrong|mistake|quantity"],
["Đề nghị gửi hóa đơn mới hoặc điều chỉnh","new invoice|correct|corrected|adjustment|please send|could you send|kindly send|issue"]],
"Dear Sir or Madam,\nI am writing regarding invoice 0560. The invoice shows 100 boxes of paper, but we only received 80 boxes. Our storekeeper signed a goods received note for 80 boxes.\nCould you please send us a corrected invoice for 80 boxes? We will pay it before the due date.\nBest regards,\nHanh\nAccountant, Viet Phat Company"]]},
// KT K1.6 (câu thứ k trong phần này)
{sk:"S",kind:"speak",title:"Speaking: At work",vi:"Nghe câu hỏi và trả lời bằng một hoặc hai câu (nói vào micro hoặc gõ).",items:[
["🧑‍💼","What is your job, and who do you report to?","*","I'm an accountant, and I report to the chief accountant."],
["🧾","What documents do you check before you pay a supplier?","*","I check the invoice, the purchase order and the goods received note."],
["📞","A supplier calls about a late payment. What do you say?","*","I'm sorry for the delay. We will transfer the money tomorrow."],
["💻","What software do you use at work?","*","I use accounting software and spreadsheets every day."]]}]}
];
