/* Bài kiểm tra Du lịch: tình huống công việc thật (không phải kỳ thi chính thức).
   Định dạng như data/a1/exam-a1.js (listen-q, read-q, read-pick, passage, write, speak). Đáp án đúng viết ở vị trí 0. */
window.DL_EXAMS = [
// ===== DL K1 =====
{id:"dl-de-1",title:"Kiểm tra chặng 1–2: Du lịch cơ bản",parts:[
// DL K1.1 (câu thứ k trong phần này)
{sk:"L",kind:"listen-q",title:"Listening: Guests and guides",vi:"Nghe khách, hướng dẫn viên nói và chọn đáp án đúng.",items:[
["Good morning, everyone. The bus to Ninh Binh leaves at seven thirty sharp. Please be in the lobby at seven twenty.","When should the guests be in the lobby?",["At 7:20.","At 7:30.","At 7:50."],0],
["Hello, this is room 305. The air conditioning isn't working and it's very hot. ... I'm sorry, sir. I'll send someone right away.","What is the problem in room 305?",["The air conditioning doesn't work.","There are no towels.","The key card is broken."],0],
["The kayak tour is six hundred thousand dong per person. Children under ten get a fifty per cent discount.","How much does a child of eight pay?",["Three hundred thousand dong.","Six hundred thousand dong.","Nothing."],0],
["Attention, please. Flight VN 1547 to Phu Quoc is delayed. The new departure time is fifteen forty from gate twelve.","What is the new departure time?",["15:40.","15:14.","12:00."],0]]},
// DL K1.2 (câu thứ k trong phần này)
{sk:"R",kind:"read-q",title:"Reading: Notices and messages",vi:"Đọc thông báo, tin nhắn và chọn câu đúng.",items:[
["HUE IMPERIAL CITADEL\nOpening hours: 7:00 – 17:30\nEntrance fee: 200,000 VND (adults), 40,000 VND (children 7–12)\nPlease wear clothes that cover your shoulders and knees.","What must visitors do?",["Cover their shoulders and knees.","Buy tickets online.","Come before 7:00."],0],
["Hi Ms Lee, your cooking class tomorrow starts at 9:00. We will pick you up at your hotel at 8:30. Please tell us if you have any food allergies. – Hoi An Kitchen","What should Ms Lee tell the cooking school?",["If she has any food allergies.","Her flight number.","Her room price."],0],
["CANCELLATION POLICY\nFree cancellation up to 48 hours before the tour.\nLess than 48 hours: 50% refund.\nNo refund for no-shows.","A guest cancels one day before the tour. How much money does she get back?",["Half of the price.","All of the price.","Nothing."],0]]},
// DL K1.3 (câu thứ k trong phần này)
{sk:"R",kind:"read-pick",title:"Reading: Vocabulary",vi:"Chọn từ đúng điền vào chỗ trống.",items:[
["I'd like to ___ a double room for three nights.",["book","cancel","delay"],0],
["Please show your passport and ___ pass at the gate.",["boarding","entrance","tour"],0],
["Everyone must wear a life ___ on the boat.",["jacket","card","bill"],0],
["The ___ in Sa Pa are green in summer and golden in autumn.",["rice terraces","sand dunes","fishing villages"],0],
["Could we have the ___, please? We'd like to pay.",["bill","menu","itinerary"],0],
["The price ___ breakfast and a city tour.",["includes","arrives","refunds"],0]]},
// DL K1.4 (câu thứ k trong phần này)
{sk:"R",kind:"passage",title:"Reading: An email from a guest",vi:"Đọc email và trả lời câu hỏi.",text:"Dear Green Bamboo Travel,\nMy family and I (two adults and two children, aged 6 and 9) would like to visit Vietnam in April for eight days.\nWe want to see Hanoi, Ha Long Bay and Hoi An. Our children love the beach and animals, and we would like to try a cooking class.\nCould you send us an itinerary and the price per person? We would also like to know if travel insurance is included.\nKind regards,\nSophie Durand",items:[
["How many people are in Sophie's family?",["Four.","Two.","Six."],0],
["Which place does Sophie NOT mention?",["Sa Pa.","Ha Long Bay.","Hoi An."],0],
["What activity do the parents want?",["A cooking class.","Diving.","Trekking."],0],
["What does Sophie ask about?",["The itinerary, the price and travel insurance.","Flights only.","A hotel in Hanoi only."],0]]},
// DL K1.5 (câu thứ k trong phần này)
{sk:"W",kind:"write",title:"Writing: Reply to a guest",vi:"Viết email ngắn trả lời khách, đủ 3 ý.",items:[
["A guest, Mr Smith, wants to book a day trip to Ninh Binh for two people on Saturday. The price is 1,200,000 VND per person, including lunch and a boat trip. Write a reply.\nIn your email:\n• say that the trip is available on Saturday\n• give the price and what it includes\n• say the pick up time at his hotel","Viết email trả lời khách đặt tour Ninh Bình.",35,[
["Báo còn chỗ ngày thứ Bảy","available|saturday|seats|places"],
["Nêu giá và những gì đã gồm","1,200,000|1.2 million|price|per person|includes|including|lunch|boat"],
["Nêu giờ đón","pick you up|pick up|at your hotel|#|o'clock|am"]],
"Dear Mr Smith,\nThank you for your email. Our day trip to Ninh Binh is available on Saturday for two people.\nThe price is 1,200,000 VND per person. It includes lunch and a boat trip.\nOur bus will pick you up at your hotel at 7:30 am.\nBest regards,\nHa\nGreen Bamboo Travel"]]},
// DL K1.6 (câu thứ k trong phần này)
{sk:"S",kind:"speak",title:"Speaking: With guests",vi:"Nghe câu hỏi và trả lời bằng một hoặc hai câu (nói vào micro hoặc gõ).",items:[
["🏨","A guest arrives at reception. What do you say?","*","Good afternoon, welcome to our hotel. May I see your passport, please?"],
["🏝️","A guest asks you to recommend a place in Vietnam. What do you say?","*","I recommend Ha Long Bay. You can sleep on a boat and go kayaking."],
["🍜","A guest asks about Vietnamese food. What do you recommend?","*","You should try pho and fresh spring rolls. They are delicious."],
["❄️","A guest says the air conditioning is broken. What do you say?","*","I'm very sorry. I'll send someone to fix it right away."]]}]}
];
