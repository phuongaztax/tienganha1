/* Tiếng Anh Công nghệ thông tin: hội thoại tình huống, phát âm, mẹo, truyện (tình huống công việc) + tranh ghép.
   Nạp sau story-pics.js. Tên công ty, người trong bài là tên tự đặt. Dữ liệu mới chỉ thêm vào cuối mảng (mã báo lỗi IT). */
window.IT_DIALOGUES = [
// ----- IT H1 (câu thứ k = IT H1.k) -----
{id:"it-goi-ho-tro",title:"Gọi bộ phận hỗ trợ IT",en:"Calling IT support",topics:["it-phan-cung","it-loi"],a:"Nhân viên",b:"Hỗ trợ IT",lines:[
["A","Hi, this is Thu from the sales team. My laptop is really slow today.","Chào anh, em là Thu ở phòng kinh doanh. Hôm nay máy tính của em chậm quá."],
["B","OK, Thu. Have you tried restarting it?","Được rồi Thu. Em đã thử khởi động lại chưa?"],
["A","Yes, twice. And now there's an error message about storage.","Rồi ạ, hai lần. Giờ còn hiện thông báo lỗi về dung lượng."],
["B","I see. Your hard drive is probably full. Do you keep many videos on it?","Anh hiểu rồi. Chắc ổ cứng đầy. Em có lưu nhiều video không?"],
["A","Yes, videos from our customer events.","Có ạ, video các sự kiện khách hàng."],
["B","Please move them to the company cloud, then delete them from the laptop.","Em chuyển chúng lên đám mây của công ty rồi xóa trên máy nhé."],
["A","Got it. And if it's still slow?","Em hiểu rồi. Nếu vẫn chậm thì sao ạ?"],
["B","Then send me a screenshot and I'll create a ticket for you.","Thì em gửi anh ảnh chụp màn hình, anh sẽ tạo phiếu hỗ trợ cho em."]]},

// ----- IT H2 (câu thứ k = IT H2.k) -----
{id:"it-hop-dau-ngay",title:"Họp ngắn đầu ngày",en:"The daily stand-up meeting",topics:["it-nghe-it","it-lap-trinh"],a:"Trưởng nhóm",b:"Lập trình viên",lines:[
["A","Good morning, everyone. Nam, what did you do yesterday?","Chào buổi sáng cả nhóm. Nam, hôm qua em làm gì?"],
["B","I finished the login form and wrote some tests for it.","Em làm xong biểu mẫu đăng nhập và viết vài kiểm thử cho nó."],
["A","Great. What are you working on today?","Tốt lắm. Hôm nay em làm gì?"],
["B","Today I'm starting the payment screen.","Hôm nay em bắt đầu làm màn hình thanh toán."],
["A","Any problems?","Có vướng mắc gì không?"],
["B","Yes, I'm not sure about one requirement. Should users pay by QR code too?","Có ạ, em chưa rõ một yêu cầu. Người dùng có trả bằng mã QR nữa không?"],
["A","Good question. I'll ask the client and tell you before lunch.","Câu hỏi hay. Anh sẽ hỏi khách và báo em trước bữa trưa."],
["B","Thanks. Then I can finish it before the deadline.","Cảm ơn anh. Vậy em sẽ làm xong trước hạn chót."]]},

// ----- IT H3 (câu thứ k = IT H3.k) -----
{id:"it-bao-loi",title:"Báo lỗi cho lập trình viên",en:"Reporting a bug",topics:["it-loi","it-web"],a:"Kiểm thử viên",b:"Lập trình viên",lines:[
["A","Minh, I found a bug in the new version of the app.","Minh ơi, chị tìm thấy một lỗi ở phiên bản mới của ứng dụng."],
["B","Oh no. What happens?","Ôi không. Có chuyện gì vậy chị?"],
["A","When I change my password, the app crashes.","Khi chị đổi mật khẩu thì ứng dụng bị sập."],
["B","Does it happen on every phone?","Có bị trên mọi điện thoại không chị?"],
["A","No, only on Android. I wrote the steps in the ticket.","Không, chỉ trên Android. Chị đã ghi các bước trong phiếu rồi."],
["B","Thanks. Is it urgent?","Cảm ơn chị. Việc này có gấp không?"],
["A","Yes. We release on Friday, so please fix it today if you can.","Gấp. Thứ Sáu mình phát hành, nên em sửa trong hôm nay được thì tốt."],
["B","OK. I'll fix it this afternoon and you can test it again.","Vâng. Chiều nay em sửa rồi chị kiểm thử lại nhé."]]},

// ----- IT H4 (câu thứ k = IT H4.k) -----
{id:"it-phong-van",title:"Phỏng vấn xin việc",en:"A job interview",topics:["it-nghe-it","it-lap-trinh"],a:"Người phỏng vấn",b:"Ứng viên",lines:[
["A","Thanks for coming, Hoa. Can you tell me about your experience?","Cảm ơn Hoa đã đến. Em kể về kinh nghiệm của mình được không?"],
["B","Sure. I've worked as a front end developer for two years.","Vâng. Em làm lập trình viên giao diện được hai năm."],
["A","Which programming languages do you use?","Em dùng những ngôn ngữ lập trình nào?"],
["B","Mostly JavaScript. I also know a little Python.","Chủ yếu là JavaScript. Em cũng biết một chút Python."],
["A","Our clients are in Australia. Are you happy to join video calls in English?","Khách hàng của chúng tôi ở Úc. Em có sẵn sàng họp video bằng tiếng Anh không?"],
["B","Yes. My English isn't perfect, but I practise every day.","Có ạ. Tiếng Anh em chưa hoàn hảo nhưng em luyện mỗi ngày."],
["A","Good. Can you work remote two days a week?","Tốt. Em có thể làm từ xa hai ngày một tuần không?"],
["B","That's perfect for me. Thank you!","Như vậy rất hợp với em. Cảm ơn anh!"]]}
];

window.IT_PRON = [
// IT P1
{id:"it-doc-ky-hieu",title:"Đọc ký hiệu, địa chỉ email, đường link",tip:"Khi đọc email hoặc link: @ là at, dấu chấm là dot, / là slash, - là dash (hoặc hyphen), _ là underscore. Viết tắt đọc từng chữ cái: IT /aɪ tiː/, UI /juː aɪ/, PDF /piː diː ef/, SQL thường đọc là /ˌes kjuː ˈel/ hoặc /ˈsiːkwəl/. Đọc chậm, tách rõ từng phần để người nghe ghi lại được.",pairs:[["at","add"],["dot","dog"],["slash","flash"],["data","date"],["cache","catch"],["file","fail"]],sents:["My email is lan dot tran at viettech dot com.","The link is viettech dot com slash help.","Please send me the PDF file."]},
// IT P2
{id:"it-trong-am",title:"Trọng âm từ IT",tip:"Nhiều từ IT người Việt hay nhấn sai: deVELoper (không phải DEveloper), apPLIcation → appliCAtion, aNAlyse nhưng anaLYtics, ALgorithm, DAtabase. Danh từ ghép nhấn từ đầu: PASSword, KEYboard, HOMEpage, DEADline. Động từ hai âm tiết thường nhấn âm sau: inSTALL, deLETE, upDATE (động từ) khác UPdate (danh từ).",pairs:[["develop","developer"],["apply","application"],["install","installation"],["update (n)","update (v)"],["analyse","analytics"],["secure","security"]],sents:["The developer will install the update tonight.","This application has a security problem.","We need a new algorithm for the database."]}
];

window.IT_TIPS = [
// IT M1
["Tiếng Anh IT: đọc nhiều hơn nói","Phần lớn công việc IT là đọc tài liệu, thông báo lỗi và tin nhắn của đồng nghiệp. Mỗi ngày đọc một trang tài liệu chính thức (documentation) của công cụ bạn dùng; gặp từ mới thì ghi vào sổ kèm câu ví dụ. Sau vài tháng bạn sẽ đọc nhanh hơn nhiều."],
// IT M2
["Báo lỗi rõ ràng","Một phiếu báo lỗi tốt gồm: điều gì xảy ra (What happens), điều đáng lẽ xảy ra (What should happen), các bước làm lại (Steps), thiết bị/phiên bản và ảnh chụp màn hình. Câu mẫu: When I click Save, the app crashes. It should save the form."],
// IT M3
["Họp ngắn đầu ngày: ba câu là đủ","Trong buổi stand-up, chỉ cần trả lời ba ý: Yesterday I finished… / Today I'm working on… / I'm blocked by… (hoặc No problems). Nói ngắn, dùng tên việc cụ thể, để cuộc họp không quá 15 phút."]
];

window.IT_STORIES = [
// ----- IT T1 (câu thứ k = IT T1.k, câu hỏi thứ k = IT T1.Qk) -----
{id:"it-ngay-dau",ic:"🧑‍💻",title:"Ngày đầu đi làm",vi:"Nam bắt đầu làm lập trình viên ở Đà Nẵng",topics:["it-nghe-it","it-phan-cung"],s:[
["Nam started his first job as a developer at a small software company in Da Nang.","Nam bắt đầu công việc đầu tiên là lập trình viên ở một công ty phần mềm nhỏ tại Đà Nẵng."],
["The office was near the beach, and the team had eight people.","Văn phòng gần biển, và nhóm có tám người."],
["IT support gave him a laptop, a second monitor and a headset.","Bộ phận hỗ trợ IT đưa cậu một máy tính xách tay, một màn hình phụ và một tai nghe có mic."],
["His first task was to install all the tools and log in to the company account.","Việc đầu tiên của cậu là cài mọi công cụ và đăng nhập tài khoản công ty."],
["At ten, he joined a video call with the client in Japan.","Mười giờ, cậu tham gia cuộc gọi video với khách hàng ở Nhật."],
["He was nervous, but he understood most of the meeting.","Cậu hồi hộp nhưng hiểu được phần lớn cuộc họp."],
["In the afternoon, Lan, the team leader, showed him the project code.","Buổi chiều, Lan, trưởng nhóm, cho cậu xem mã nguồn dự án."],
["\"Read it slowly and ask me anything,\" she said.","\"Cứ đọc từ từ và hỏi chị bất cứ điều gì,\" chị nói."],
["Nam went home tired but very happy.","Nam về nhà mệt nhưng rất vui."]],
q:[["Where is Nam's company?",["In Da Nang","In Japan","In Hanoi"],0],["What did IT support give Nam?",["A laptop, a monitor and a headset","A new phone","A printer"],0],["Who is the team leader?",["Lan","The client","Nam"],0]]},

// ----- IT T2 (câu thứ k = IT T2.k, câu hỏi thứ k = IT T2.Qk) -----
{id:"it-loi-thu-sau",title:"Lỗi chiều thứ Sáu",ic:"🐞",vi:"Ứng dụng bán hàng bị sập ngay trước giờ phát hành",topics:["it-loi","it-web"],s:[
["On Friday afternoon, the team was ready to release the new version of the shop app.","Chiều thứ Sáu, cả nhóm đã sẵn sàng phát hành phiên bản mới của ứng dụng bán hàng."],
["Suddenly, Hoa, the tester, shouted, \"The app crashes on the payment screen!\"","Bỗng Hoa, kiểm thử viên, kêu lên: \"Ứng dụng sập ở màn hình thanh toán!\""],
["Everyone stopped and looked at her screen.","Mọi người dừng tay nhìn vào màn hình của chị."],
["Minh read the error message and checked the code.","Minh đọc thông báo lỗi và kiểm tra mã nguồn."],
["The bug was small: one variable had the wrong name.","Lỗi rất nhỏ: một biến bị đặt sai tên."],
["Minh fixed it in five minutes, and Hoa tested the app again.","Minh sửa trong năm phút, và Hoa kiểm thử lại ứng dụng."],
["This time, the payment worked on every phone.","Lần này, thanh toán chạy trên mọi điện thoại."],
["They deployed the new version at six o'clock.","Họ triển khai phiên bản mới lúc sáu giờ."],
["Then the whole team went out for hot pot together.","Rồi cả nhóm cùng đi ăn lẩu."]],
q:[["What was the problem?",["The app crashed on the payment screen","The internet was down","The client was angry"],0],["What caused the bug?",["A variable had the wrong name","The server had no memory","A hacker"],0],["When did they deploy?",["At six o'clock","On Monday","At lunch time"],0]]},

// ----- IT T3 (câu thứ k = IT T3.k, câu hỏi thứ k = IT T3.Qk) -----
{id:"it-shop-ca-phe",title:"Trang web cho quán cà phê",ic:"☕",vi:"Linh làm trang web bán cà phê cho cô ruột",topics:["it-web","it-du-lieu"],s:[
["Linh's aunt has a small coffee shop in Buon Ma Thuot.","Cô của Linh có một quán cà phê nhỏ ở Buôn Ma Thuột."],
["She wanted to sell coffee online, so she asked Linh for help.","Cô muốn bán cà phê trên mạng nên nhờ Linh giúp."],
["Linh bought a domain name and some cheap hosting.","Linh mua một tên miền và gói lưu trữ web giá rẻ."],
["She made a simple homepage with photos of the coffee and a big Buy button.","Cô làm trang chủ đơn giản có ảnh cà phê và một nút Mua thật to."],
["Customers could fill in a form and pay by QR code.","Khách có thể điền biểu mẫu và trả bằng mã QR."],
["Every order was saved in a small database.","Mỗi đơn hàng được lưu vào một cơ sở dữ liệu nhỏ."],
["After one month, her aunt checked the dashboard.","Sau một tháng, cô của Linh xem bảng điều khiển."],
["There were two hundred orders, many from Hanoi and Ho Chi Minh City.","Có hai trăm đơn hàng, nhiều đơn từ Hà Nội và TP. Hồ Chí Minh."],
["\"Now you are my favourite developer!\" her aunt laughed.","\"Giờ cháu là lập trình viên cô thích nhất!\" cô cười."]],
q:[["What does Linh's aunt sell?",["Coffee","Rice","Clothes"],0],["How can customers pay?",["By QR code","Only in cash","By cheque"],0],["How many orders were there after one month?",["Two hundred","Twenty","Two thousand"],0]]}
];

Object.assign(window.A1_STORY_PICS = window.A1_STORY_PICS || {}, {
"it-ngay-dau":["city|🧑‍💻 😊|🏢 🏖️","office|👥 💻|🏢","office|💻 🖥️|🎧","office|🧑‍💻 💻|🔑","office|🧑‍💻 📹|🌏","office|🧑‍💻 😅|💬","office|👩‍💼 💻|🧑‍💻","office|👩‍💼 💬|📖","night|🧑‍💻 😊|🏠"],
"it-loi-thu-sau":["office|👥 💻|🚀","office|👩‍💼 😱|📱","office|👥 👀|💻","office|🧑‍💻 🔍|⚠️","office|🐞 📦|💻","office|🧑‍💻 🔧|👩‍💼 📱","office|📱 ✅|💳","office|🚀 📦|⏰","night|👥 🍲|🎉"],
"it-shop-ca-phe":["cafe|👩 ☕|🏪","cafe|👩 💬|👩‍💻","home|👩‍💻 💻|🔗","home|🖥️ ☕|🔘","home|📱 📝|💳","home|🗄️ 🧾|💻","cafe|👩 📊|📈","city|📦 🚚|🏙️","cafe|👩 😄|👩‍💻"]
});
