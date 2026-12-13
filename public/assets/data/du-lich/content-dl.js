/* Tiếng Anh Du lịch: hội thoại tình huống, phát âm, mẹo, truyện (tình huống công việc, điểm đến Việt Nam) + tranh ghép.
   Nạp sau story-pics.js. Tên công ty, khách, nhân viên trong bài là tên tự đặt. Dữ liệu mới chỉ thêm vào cuối mảng (mã báo lỗi DL). */
window.DL_DIALOGUES = [
// ----- DL H1 (câu thứ k = DL H1.k) -----
{id:"dl-nhan-phong",title:"Nhận phòng khách sạn ở Hà Nội",en:"Checking in at a hotel in Hanoi",topics:["dl-khach-san"],a:"Lễ tân",b:"Khách",lines:[
["A","Good afternoon, welcome to the Lotus Hotel. How can I help you?","Chào buổi chiều, chào mừng quý khách đến khách sạn Lotus. Tôi có thể giúp gì ạ?"],
["B","Hi, I have a reservation under the name Brown. Two nights.","Chào bạn, tôi đã đặt phòng tên Brown. Hai đêm."],
["A","Yes, Mr Brown, a double room with a view of Hoan Kiem Lake. May I see your passport, please?","Vâng, ông Brown, phòng đôi nhìn ra hồ Hoàn Kiếm. Cho tôi xem hộ chiếu của ông ạ."],
["B","Here you are. Is breakfast included?","Đây. Có gồm bữa sáng không?"],
["A","Yes, breakfast is from six thirty to ten on the second floor.","Có ạ, bữa sáng từ sáu rưỡi đến mười giờ ở tầng hai."],
["B","Great. And what time is check out?","Tốt quá. Mấy giờ trả phòng?"],
["A","Twelve o'clock. Here is your key card. Your room is 508, and the lift is on your right.","Mười hai giờ ạ. Đây là thẻ phòng. Phòng ông số 508, thang máy ở bên phải."],
["B","Thank you very much.","Cảm ơn bạn nhiều."]]},

// ----- DL H2 (câu thứ k = DL H2.k) -----
{id:"dl-dat-tour-ha-long",title:"Đặt tour vịnh Hạ Long",en:"Booking a Ha Long Bay cruise",topics:["dl-dat-tour","dl-bien-dao"],a:"Nhân viên đại lý",b:"Khách",lines:[
["A","Hello, Green Bamboo Travel. How can I help?","Xin chào, Du lịch Tre Xanh. Tôi giúp gì được ạ?"],
["B","Hi, I'd like to book a cruise in Ha Long Bay for two people.","Chào bạn, tôi muốn đặt du thuyền vịnh Hạ Long cho hai người."],
["A","Sure. We have a day trip or a two-day cruise with one night on the boat.","Vâng. Chúng tôi có tour trong ngày hoặc du thuyền hai ngày, ngủ một đêm trên tàu."],
["B","The two-day cruise sounds great. How much is it?","Du thuyền hai ngày nghe hay đấy. Giá bao nhiêu?"],
["A","It's three million dong per person. It includes all meals, kayaking and pick up from your hotel in Hanoi.","Ba triệu đồng mỗi người. Giá gồm mọi bữa ăn, chèo kayak và đón tại khách sạn ở Hà Nội."],
["B","Is it available this Saturday?","Thứ Bảy này còn chỗ không?"],
["A","Yes, there are four cabins left. I'll email you to confirm the booking.","Còn ạ, còn bốn cabin. Tôi sẽ gửi email xác nhận đặt chỗ."],
["B","Perfect. Can I pay by credit card?","Tuyệt. Tôi trả bằng thẻ tín dụng được không?"]]},

// ----- DL H3 (câu thứ k = DL H3.k) -----
{id:"dl-hoi-duong-hoi-an",title:"Hỏi đường ở Hội An",en:"Asking the way in Hoi An",topics:["dl-di-san","dl-di-lai"],a:"Khách",b:"Hướng dẫn viên",lines:[
["A","Excuse me, how do I get to the Japanese Covered Bridge?","Xin lỗi, đi Chùa Cầu thế nào ạ?"],
["B","It's very close. Walk along this street for about five minutes.","Gần lắm. Đi dọc con phố này khoảng năm phút."],
["A","Do I need a ticket?","Tôi có cần mua vé không?"],
["B","Yes, you need a ticket for the ancient town. The ticket office is at the corner.","Có, cần vé tham quan phố cổ. Quầy vé ở góc phố."],
["A","What are the opening hours?","Giờ mở cửa thế nào?"],
["B","The old houses open from eight to five, but the streets are beautiful at night with the lanterns.","Các nhà cổ mở từ tám giờ đến năm giờ, nhưng buổi tối phố rất đẹp với đèn lồng."],
["A","Great idea. Where can I try cao lau?","Ý hay đấy. Ăn cao lầu ở đâu được?"],
["B","Try the small shop near the market. It's a local specialty, and it's delicious!","Thử quán nhỏ gần chợ. Đó là đặc sản địa phương, ngon lắm!"]]},

// ----- DL H4 (câu thứ k = DL H4.k) -----
{id:"dl-goi-mon",title:"Gọi món ở nhà hàng",en:"Ordering food",topics:["dl-am-thuc"],a:"Phục vụ",b:"Khách",lines:[
["A","Good evening. Here is the menu in English. Are you ready to order?","Chào buổi tối. Đây là thực đơn tiếng Anh. Quý khách gọi món chưa ạ?"],
["B","Yes. What do you recommend?","Rồi. Bạn gợi ý món gì?"],
["A","Our bun cha is very popular, and the fresh spring rolls are a specialty.","Bún chả của chúng tôi rất được ưa chuộng, còn gỏi cuốn là món đặc biệt."],
["B","I'll have both. Is the bun cha spicy?","Tôi lấy cả hai. Bún chả có cay không?"],
["A","No, but there are fresh chillies on the table. Do you have any allergies?","Không ạ, nhưng trên bàn có ớt tươi. Quý khách có dị ứng gì không?"],
["B","Yes, I can't eat peanuts.","Có, tôi không ăn được đậu phộng."],
["A","No problem. I'll ask the kitchen to make the sauce without peanuts.","Không sao ạ. Tôi sẽ dặn bếp làm nước chấm không có đậu phộng."],
["B","Thank you. And one egg coffee after the meal, please.","Cảm ơn. Ăn xong cho tôi một cà phê trứng nhé."]]}
];

window.DL_PRON = [
// DL P1
{id:"dl-dia-danh",title:"Đọc địa danh Việt Nam cho khách nước ngoài",tip:"Khách nước ngoài khó nghe tên địa danh có dấu. Khi giới thiệu, đọc rõ, chậm, rồi giải thích bằng tiếng Anh: Ha Long Bay (Descending Dragon Bay), Hoan Kiem Lake (Lake of the Returned Sword), Perfume River (sông Hương). Tên riêng giữ nguyên tiếng Việt nhưng bỏ dấu khi viết (Hue, Da Lat, Phu Quoc). Đọc chữ đ như /d/ trong tiếng Anh để khách dễ nhắc lại.",pairs:[["Hue","way"],["Da Lat","the lot"],["bay","by"],["island","Iceland"],["temple","tempo"],["tour","tower"]],sents:["Welcome to Ha Long Bay, which means Descending Dragon Bay.","The Perfume River runs through Hue.","Phu Quoc is the biggest island in Vietnam."]},
// DL P2
{id:"dl-gia-tien",title:"Đọc giá và giờ",tip:"Báo giá: đọc số rồi đơn vị, nghìn = thousand, triệu = million: 850,000 VND = eight hundred and fifty thousand dong. Giờ: seven thirty (7:30), a quarter to eight (7:45), eight o'clock sharp (đúng 8 giờ). Phân biệt rõ fifteen /fɪfˈtiːn/ (nhấn sau) và fifty /ˈfɪfti/ (nhấn trước), vì đọc nhầm giờ đón khách rất phiền.",pairs:[["fifteen","fifty"],["thirteen","thirty"],["eighteen","eighty"],["hundred","thousand"],["seven","eleven"],["quarter","water"]],sents:["The tour is eight hundred and fifty thousand dong per person.","The bus leaves at seven thirty sharp.","We arrive at a quarter to five."]}
];

window.DL_TIPS = [
// DL M1
["Câu lịch sự trong ngành dịch vụ","Dùng May I…? / Could you…? / Would you like…? thay vì câu mệnh lệnh: May I see your passport, please? Would you like a window seat? Gọi khách là sir / madam hoặc Mr / Ms + họ (Mr Brown). Câu kết quen thuộc: Enjoy your stay! / Have a nice trip!"],
// DL M2
["Giới thiệu điểm đến: 3 ý là đủ","Khi giới thiệu một nơi, nói 3 ý: nó là gì (This is the Temple of Literature, Vietnam's first university), có gì đặc biệt (It is almost one thousand years old) và khách nên làm gì (You can see the stone tablets and take photos in the garden)."],
// DL M3
["Khi khách phàn nàn","Nghe hết, xin lỗi, rồi nêu cách giải quyết: I'm very sorry about that. Let me check… / I'll send someone to fix it right away. / Would you like to change rooms? Không đổ lỗi, không tranh cãi; ghi lại số phòng, tên khách và hứa thời gian cụ thể."]
];

window.DL_STORIES = [
// ----- DL T1 (câu thứ k = DL T1.k, câu hỏi thứ k = DL T1.Qk) -----
{id:"dl-doan-khach-dau-tien",ic:"🚩",title:"Đoàn khách đầu tiên",vi:"Tuấn dẫn đoàn khách đầu tiên đi Hạ Long",topics:["dl-nghe-du-lich","dl-bien-dao"],s:[
["Tuan finished university and became a tour guide in Hanoi.","Tuấn tốt nghiệp đại học và trở thành hướng dẫn viên ở Hà Nội."],
["His first group was twelve tourists from Australia.","Đoàn khách đầu tiên của anh là mười hai người Úc."],
["At seven thirty, the bus picked them up at their hotel in the Old Quarter.","Bảy giờ ba mươi, xe đón họ ở khách sạn tại Phố Cổ."],
["On the way to Ha Long, Tuan told them about the legend of the dragon.","Trên đường đến Hạ Long, Tuấn kể cho họ truyền thuyết về con rồng."],
["The guests loved the limestone islands and the fishing village.","Khách rất thích những đảo đá vôi và làng chài."],
["In the afternoon, everyone went kayaking into a quiet lagoon.","Buổi chiều, cả đoàn chèo kayak vào một đầm yên tĩnh."],
["One guest dropped her hat into the water, and Tuan caught it with his paddle.","Một vị khách đánh rơi mũ xuống nước, và Tuấn vớt được bằng mái chèo."],
["Everyone laughed and clapped.","Mọi người cười và vỗ tay."],
["That night, the group wrote a five-star review for Tuan.","Tối đó, cả đoàn viết đánh giá năm sao cho Tuấn."]],
q:[["Where were the tourists from?",["Australia","Korea","Japan"],0],["What did they do in the afternoon?",["They went kayaking","They visited a museum","They went shopping"],0],["What did the group write for Tuan?",["A five-star review","A letter of complaint","A postcard"],0]]},

// ----- DL T2 (câu thứ k = DL T2.k, câu hỏi thứ k = DL T2.Qk) -----
{id:"dl-sa-pa-mua",ic:"⛰️",title:"Mưa ở Sa Pa",vi:"Đoàn đi bộ ở Sa Pa gặp trời mưa",topics:["dl-nui-rung","dl-di-lai"],s:[
["Linh took a group of six travellers on a trek in Sa Pa.","Linh dẫn một nhóm sáu người đi bộ đường núi ở Sa Pa."],
["They arrived by sleeper bus early in the morning.","Họ đến bằng xe giường nằm vào sáng sớm."],
["It was cold and foggy, so everyone wore a jacket.","Trời lạnh và có sương mù nên ai cũng mặc áo khoác."],
["The trail went down through green rice terraces to a small village.","Đường mòn đi xuống qua những thửa ruộng bậc thang xanh tới một bản nhỏ."],
["Suddenly, it started to rain very hard.","Bỗng trời mưa rất to."],
["Linh gave everyone a raincoat and found a safe place under a roof.","Linh phát áo mưa cho mọi người và tìm chỗ trú an toàn dưới một mái nhà."],
["A Hmong family invited them in for hot tea.","Một gia đình người Mông mời họ vào uống trà nóng."],
["When the rain stopped, the valley looked beautiful in the sun.","Khi mưa tạnh, thung lũng hiện ra rất đẹp trong nắng."],
["\"The rain gave us the best experience of the trip,\" one guest said.","\"Cơn mưa đã cho chúng tôi trải nghiệm tuyệt nhất chuyến đi,\" một vị khách nói."]],
q:[["How did the group get to Sa Pa?",["By sleeper bus","By plane","By boat"],0],["What did Linh give everyone?",["A raincoat","A map","Some money"],0],["Who invited them in?",["A Hmong family","A hotel manager","Another tour group"],0]]},

// ----- DL T3 (câu thứ k = DL T3.k, câu hỏi thứ k = DL T3.Qk) -----
{id:"dl-dem-hoi-an",ic:"🏮",title:"Đêm rằm ở Hội An",vi:"Một gia đình người Pháp đến Hội An vào đêm rằm",topics:["dl-di-san","dl-am-thuc"],s:[
["The Martin family from France visited Hoi An for three days.","Gia đình Martin người Pháp đến Hội An ba ngày."],
["On the first day, they took a cooking class and learned to make spring rolls.","Ngày đầu, họ học một lớp nấu ăn và học làm nem."],
["The next day, their guide showed them the old yellow houses and the Japanese Covered Bridge.","Hôm sau, hướng dẫn viên đưa họ xem những ngôi nhà vàng cổ và Chùa Cầu."],
["It was a full moon night, so the town turned off the lights.","Hôm đó là đêm rằm nên cả phố tắt đèn điện."],
["Thousands of lanterns lit up the streets and the river.","Hàng nghìn chiếc đèn lồng thắp sáng phố và dòng sông."],
["The children put small paper lanterns on the river and made a wish.","Bọn trẻ thả những chiếc đèn giấy nhỏ xuống sông và ước một điều."],
["Then they ate cao lau, the town's specialty, at the night market.","Rồi họ ăn cao lầu, đặc sản của phố, ở chợ đêm."],
["Before they left, they bought two silk lanterns as souvenirs.","Trước khi về, họ mua hai chiếc đèn lồng lụa làm quà lưu niệm."],
["\"We will come back for the next full moon,\" Mrs Martin promised.","\"Chúng tôi sẽ quay lại vào đêm rằm tới,\" bà Martin hứa."]],
q:[["What did the family learn in the cooking class?",["To make spring rolls","To make pho","To make coffee"],0],["Why did the town turn off the lights?",["It was a full moon night","There was a storm","It was very late"],0],["What did they buy as souvenirs?",["Silk lanterns","Coffee","Hats"],0]]}
];

Object.assign(window.A1_STORY_PICS = window.A1_STORY_PICS || {}, {
"dl-doan-khach-dau-tien":["city|🧑‍🎓 🚩|🏙️","city|👥 🧳|🦘","street|🚌 👥|🏨","travel|🚌 🐉|🧑‍🏫","water|🏝️ 🛶|🏘️","water|🛶 👥|🌊","water|👒 🛶|💦","water|👥 😂|👏","night|⭐ 📝|🧑‍🏫"],
"dl-sa-pa-mua":["village|👩‍🏫 👥|⛰️","night|🚌 😴|🌄","village|🌫️ 🧥|👥","village|🌾 🥾|🏘️","rain|🌧️ 😮|👥","rain|🧥 🏠|👩‍🏫","home|🍵 👥|👥","village|🌈 🏞️|☀️","village|😊 👥|✨"],
"dl-dem-hoi-an":["street|👥 🏘️|🌍","kitchen|🧑‍🍳 🥟|👧","street|🏘️ 🌉|🚩","night|🌕 🏘️|💡","night|🏮 🏮|🌊","night|🏮 👧|🌊 ✨","night|🍜 😋|🌙","street|🏮 🛍️|👥","night|👩 💬|🌕"]
});
