/* Bài kiểm tra Giao tiếp hằng ngày: tình huống đời sống thật (không phải kỳ thi chính thức).
   Định dạng như data/a1/exam-a1.js (listen-q, read-q, read-pick, passage, write, speak). Đáp án đúng viết ở vị trí 0. */
window.GT_EXAMS = [
// ===== GT K1 =====
{id:"gt-de-1",title:"Kiểm tra chặng 1–2: Giao tiếp hằng ngày",parts:[
// GT K1.1 (câu thứ k trong phần này)
{sk:"L",kind:"listen-q",title:"Listening: Everyday conversations",vi:"Nghe đoạn hội thoại ngắn và chọn đáp án đúng.",items:[
["Hi Mai, it's Binh. Sorry, I'm running late. There's a traffic jam on the bridge. I'll be there at half past six.","When will Binh arrive?",["At 6:30.","At 6:00.","At 7:30."],0],
["Excuse me, where's the pharmacy? ... Go straight and turn right at the traffic lights. It's opposite the bank.","Where is the pharmacy?",["Opposite the bank.","Next to the traffic lights.","Behind the bank."],0],
["One iced coffee and one lemon tea, please. ... For here or to go? ... To go, please. ... That's fifty-five thousand.","How much does the customer pay?",["55,000 dong.","15,000 dong.","50,000 dong."],0],
["Are you free on Sunday? We're having a small party for my mum's birthday. ... I'd love to come! What time? ... Around five.","Why is there a party?",["It's his mum's birthday.","It's a wedding.","It's Tet."],0]]},
// GT K1.2 (câu thứ k trong phần này)
{sk:"R",kind:"read-q",title:"Reading: Messages and signs",vi:"Đọc tin nhắn, biển báo và chọn câu đúng.",items:[
["Hi Lan, I can't make it to lunch tomorrow, I have to take my dad to the doctor. Can we meet on Friday instead? – Hoa","Why can't Hoa meet tomorrow?",["She has to take her dad to the doctor.","She is sick.","She has to work."],0],
["SALE! 30% off all shoes this weekend.\nExchange within 7 days with receipt.\nNo cash refunds.","What can you do if the shoes don't fit?",["Exchange them within 7 days.","Get your money back.","Nothing."],0],
["POWER CUT NOTICE\nThere will be no electricity in Lane 5 from 8:00 to 12:00 on Tuesday.\nSorry for any inconvenience.","When will there be no electricity?",["Tuesday morning.","Tuesday evening.","All day Tuesday."],0]]},
// GT K1.3 (câu thứ k trong phần này)
{sk:"R",kind:"read-pick",title:"Reading: Useful phrases",vi:"Chọn từ đúng điền vào chỗ trống.",items:[
["Can I ___ on this jacket? I think it's my size.",["try","take","make"],0],
["Put your money away, lunch is ___ me today.",["on","in","at"],0],
["Sorry, I didn't hear you. Could you say that ___?",["again","before","later"],0],
["I have a sore ___ and a runny nose.",["throat","tooth","foot"],0],
["Text me when you get home ___.",["safely","slowly","lately"],0],
["We need to ___ off the picnic because of the rain.",["put","get","take"],0]]},
// GT K1.4 (câu thứ k trong phần này)
{sk:"R",kind:"passage",title:"Reading: A message from a friend",vi:"Đọc tin nhắn và trả lời câu hỏi.",text:"Hi Minh!\nHow have you been? I'm back in Da Nang for the summer holiday, from 10 to 20 July.\nDo you want to get together with our old classmates? I'm thinking of a seafood dinner by the beach on Saturday the 12th. My cousin has a restaurant there, so it won't be expensive.\nCan you let me know by Wednesday? Then I can book a big table.\nBy the way, congratulations on your new job!\nSee you soon,\nKhoa",items:[
["Why is Khoa in Da Nang?",["For the summer holiday.","For a new job.","For a wedding."],0],
["What does Khoa want to do?",["Have dinner with old classmates.","Go swimming.","Visit his cousin's house."],0],
["Why won't the dinner be expensive?",["His cousin owns the restaurant.","It's a fast food place.","Minh will pay."],0],
["What does Khoa congratulate Minh on?",["His new job.","His birthday.","His exam."],0]]},
// GT K1.5 (câu thứ k trong phần này)
{sk:"W",kind:"write",title:"Writing: A text message",vi:"Viết tin nhắn ngắn cho bạn, đủ 3 ý.",items:[
["Your friend Lan invited you to the cinema on Saturday at 7 pm, but you have to visit your grandmother that evening. Write a message to Lan.\nIn your message:\n• thank her for the invitation\n• say why you can't go\n• suggest another day or time","Viết tin nhắn từ chối lời mời đi xem phim và hẹn ngày khác.",30,[
["Cảm ơn lời mời","thank|thanks"],
["Nêu lý do không đi được","can't|cannot|grandmother|grandma|visit|sorry|afraid"],
["Đề nghị ngày, giờ khác","how about|sunday|next|another|instead|maybe|friday|#"]],
"Hi Lan,\nThanks for inviting me to the cinema! I'm afraid I can't go on Saturday, because I have to visit my grandmother in the evening.\nHow about Sunday afternoon instead? Let me know.\nSee you,\nMai"]]},
// GT K1.6 (câu thứ k trong phần này)
{sk:"S",kind:"speak",title:"Speaking: Real life",vi:"Nghe câu hỏi và trả lời bằng một hoặc hai câu (nói vào micro hoặc gõ).",items:[
["👋","Introduce yourself: what's your name and what do you do?","*","Hi, I'm Lan. I'm an office worker in Hanoi."],
["🛍️","You want to buy a shirt but it's too big. What do you say to the shop assistant?","*","Excuse me, it's too big. Do you have a smaller size?"],
["🧭","A tourist asks you the way to the nearest bus stop. What do you say?","*","Go straight and turn left at the traffic lights. The bus stop is next to the bank."],
["📅","Invite a friend to do something this weekend.","*","Are you free on Saturday? Do you want to go for a coffee?"]]}]}
];
