/* Đề thi thử TOEIC số 5–6 (tự soạn theo khuôn TOEIC Listening & Reading, rút gọn, đủ 7 phần). Định dạng: xem data/toeic/exam-toeic.js. Nối vào cuối TOEIC_EXAMS. */
(function () {
const C1 = "Excuse me, I'm looking for the training session on the new accounting software. ... That's in room 305 on the third floor, but it's been moved to two o'clock. ... Oh, I thought it was at eleven. ... It was, but the trainer's flight was delayed. You'll get an email about it shortly. ... Thanks. I'll grab lunch first, then.";
const C2 = "Hi Mark, the printer on our floor is jammed again. ... Not again! That's the third time this week. ... I know. I've got forty copies of the sales report to print for this afternoon's meeting. ... Use the one in the marketing department for now. I'll call the repair company and ask them to replace it rather than fix it.";
const T1 = "Good morning, and thank you for calling Sunrise Hotel. Our reception desk is open twenty-four hours a day. To make a new reservation, press one. To change or cancel an existing booking, press two. For information about our conference facilities, press three. Please note that our rooftop restaurant will be closed for renovation until the end of the month.";
const C3 = "Ms Tran, I've reviewed the proposal from Bright Media for our advertising campaign. ... What do you think? ... Their ideas are creative, but their price is about twenty percent higher than the other two agencies. ... Did they explain why? ... They include video production, which the others don't. ... Then let's invite them to present next week. If the video quality is good, it might be worth the extra cost.";
const C4 = "Hello, this is Daniel from Pacific Logistics. I'm calling about the shipment of office chairs that was scheduled to arrive at your warehouse today. ... Yes, we've been waiting for it. ... Unfortunately, there's been a problem at the port, and the containers won't be released until Monday. ... Monday? We promised those chairs to a client for Tuesday morning. ... I understand. We can arrange express delivery directly to your client on Monday afternoon at no extra charge.";
const T2 = "Attention all staff. As part of our effort to reduce energy costs, the building's air-conditioning will now switch off automatically at seven p.m. on weekdays. If you need to work later than that, please contact the facilities team by four p.m. on the same day, and they will keep the system running in your area. Thank you for your cooperation.";
window.TOEIC_EXAMS.push(
{id:"tc-de-5",title:"Đề thi thử TOEIC số 5 (nền tảng 600)",toeic:1,parts:[
{sk:"L",kind:"photo",title:"Part 1: Photographs",vi:"Nhìn tranh, bấm nghe 4 câu A–D và chọn câu mô tả đúng nhất.",items:[
["office|👨‍💼 📞|💻","A man is talking on the phone.","A man is typing a letter.","A man is cleaning a desk.","A man is turning off a computer."],
["market|👩 🛒|🍎 🍌","A woman is pushing a shopping cart.","A woman is paying at the counter.","A woman is planting fruit trees.","A woman is closing a shop."],
["street|🚕 🧳|🧑","A passenger is getting into a taxi.","A driver is repairing a tire.","Some people are crossing a bridge.","A bus is parked at a station."],
["cafe|🧑‍🍳 ☕|🍰","A worker is preparing a drink.","A worker is mopping the floor.","A customer is reading a menu.","The café is closed for the day."]].map((x) => [x[0], x.slice(1), 0])},
{sk:"L",kind:"listen-resp",title:"Part 2: Question-Response",vi:"Nghe câu hỏi và 3 câu đáp A–C, chọn câu đáp phù hợp.",items:[
["Where should I put these boxes?",["In the storage room, please.","Yes, they're quite heavy.","At three o'clock."],0],
["How long will the repairs take?",["About two days.","At the repair shop.","It cost a lot."],0],
["Who's giving the presentation tomorrow?",["Mr Lee from sales.","It's a good present.","In the main hall."],0],
["Could you send me the updated schedule?",["Sure, I'll email it right away.","It was updated yesterday.","No, I didn't schedule it."],0],
["Why is the elevator out of order?",["It's being inspected.","On the fifth floor.","I'll take the stairs."],0],
["Do you want to order lunch now or later?",["Let's wait until noon.","Yes, I ordered it.","The lunch was delicious."],0]]},
{sk:"L",kind:"listen-q",title:"Part 3: Conversations",vi:"Nghe hội thoại, đọc câu hỏi và chọn đáp án.",items:[
[C1,"What is the woman looking for?",["A training session.","A software store.","An accounting office.","A lunch meeting."],0],
[C1,"Why was the session moved?",["The trainer was delayed.","The room was unavailable.","The software was not ready.","Few people registered."],0],
[C2,"What problem are the speakers discussing?",["A printer is not working.","A report has errors.","A meeting was cancelled.","Copies were lost."],0],
[C2,"What does the man say he will do?",["Ask for a replacement printer.","Print the report himself.","Postpone the meeting.","Move to the marketing department."],0]]},
{sk:"L",kind:"listen-q",title:"Part 4: Talks",vi:"Nghe bài nói ngắn, đọc câu hỏi và chọn đáp án.",items:[
[T1,"What is the purpose of the message?",["To direct callers to the right service.","To announce a new hotel.","To advertise a restaurant.","To confirm a reservation."],0],
[T1,"What should callers press to cancel a booking?",["Two.","One.","Three.","Zero."],0],
[T1,"What is mentioned about the restaurant?",["It is temporarily closed.","It has a new menu.","It opens 24 hours.","It is offering discounts."],0]]},
{sk:"R",kind:"read-pick",title:"Part 5: Incomplete Sentences",vi:"Chọn từ hoặc cụm từ đúng điền vào chỗ trống.",items:[
["Please ___ the attached form and return it by Monday.",["complete","completing","completion","completes"],0],
["The new branch will open ___ the end of next year.",["by","until","since","while"],0],
["Mr Kim is ___ for training all new employees.",["responsible","responsibility","responsibly","responsive"],0],
["Our sales increased ___ after the advertising campaign.",["significantly","significant","significance","signify"],0],
["The manager asked ___ to finish the report today.",["us","we","our","ours"],0],
["Applications received after the deadline will not be ___.",["considered","considering","consider","considerate"],0],
["The conference room is available ___ you need it for the afternoon.",["if","unless","so","because of"],0],
["We need to hire ___ staff for the busy holiday season.",["additional","addition","additionally","add"],0]]},
{sk:"R",kind:"passage",title:"Part 6: Text Completion",vi:"Đọc thông báo và chọn từ đúng cho mỗi chỗ trống.",text:"NOTICE TO ALL TENANTS\n\nThe parking garage will be (1) ___ on Saturday, May 10, for annual cleaning. Vehicles left in the garage after 8 a.m. on that day may be moved at the owner's expense.\nTenants (2) ___ need parking during the cleaning may use the public lot on Hill Street. Please keep your receipt, and the building management will (3) ___ you for the cost.\nWe apologize for any inconvenience.",items:[
["(1)",["closed","closing","close","closes"],0],
["(2)",["who","which","whose","what"],0],
["(3)",["reimburse","remind","receive","reserve"],0]]},
{sk:"R",kind:"passage",title:"Part 7: Reading Comprehension",vi:"Đọc email và trả lời câu hỏi.",text:"From: Linda Pham, Human Resources\nTo: All employees\nSubject: Annual health check\n\nDear colleagues,\nThis year's free health check for employees will take place in the staff lounge on June 3 and 4, from 9 a.m. to 4 p.m. The check includes blood pressure, eyesight and a short consultation with a doctor.\nTo reserve a time, please sign up on the HR page of the company website by May 28. Each appointment takes about twenty minutes. Employees who cannot attend on these dates may visit Green Cross Clinic at any time during June and send the receipt to HR for a full refund.\nBest regards,\nLinda Pham",items:[
["What is the purpose of the email?",["To inform staff about a health check.","To announce a new clinic.","To change the office hours.","To introduce a new doctor."],0],
["How can employees reserve a time?",["By signing up online.","By calling the clinic.","By visiting HR.","By replying to the email."],0],
["What can employees do if they are unavailable on June 3 and 4?",["Go to a clinic and get their money back.","Ask for a different date in May.","Have a phone consultation.","Skip the check this year."],0]]}]},

{id:"tc-de-6",title:"Đề thi thử TOEIC số 6 (nâng cao 750+)",toeic:1,parts:[
{sk:"L",kind:"photo",title:"Part 1: Photographs",vi:"Nhìn tranh, bấm nghe 4 câu A–D và chọn câu mô tả đúng nhất.",items:[
["office|👥 📊|💻","Some colleagues are reviewing a chart together.","Some colleagues are arranging chairs in a row.","A chart is being taken down from the wall.","The meeting room is unoccupied."],
["travel|✈️ 🧳|🧑","Luggage has been placed next to a traveler.","A plane is being refueled on the runway.","A traveler is unpacking a suitcase.","Passengers are boarding a train."],
["city|🏗️ 👷|🚧","A building is under construction.","A worker is painting a house.","The road has been cleared of vehicles.","Some trees are being planted."],
["hospital|🧑‍⚕️ 📋|🛏️","A medical worker is holding a clipboard.","A patient is leaving the hospital.","Some beds are being moved outside.","A doctor is closing a window."]].map((x) => [x[0], x.slice(1), 0])},
{sk:"L",kind:"listen-resp",title:"Part 2: Question-Response",vi:"Nghe câu hỏi và 3 câu đáp A–C, chọn câu đáp phù hợp.",items:[
["Shouldn't we confirm the hotel booking before we buy the flights?",["Good idea, I'll call them now.","The flight was very comfortable.","He booked a table for four."],0],
["Who approved the changes to the budget?",["I believe it was the finance director.","The budget is quite tight.","By the end of the quarter."],0],
["Would you rather meet in person or have a video call?",["A video call would save time.","Yes, I met him in person.","The camera is broken."],0],
["The client hasn't replied to our proposal yet, has she?",["Not as far as I know.","We proposed a new design.","She'll reply in Spanish."],0],
["When will the new manager start?",["Not until the beginning of next month.","She manages the Seoul office.","He started the car."],0],
["Why don't we hold the workshop off-site this year?",["That might be a nice change.","Because it was too short.","The site is under construction."],0]]},
{sk:"L",kind:"listen-q",title:"Part 3: Conversations",vi:"Nghe hội thoại, đọc câu hỏi và chọn đáp án.",items:[
[C3,"What are the speakers discussing?",["Choosing an advertising agency.","Hiring a video producer.","Reducing a marketing budget.","Launching a new product."],0],
[C3,"Why is Bright Media more expensive?",["Its service includes video production.","It is a larger company.","It needs more time.","It uses famous actors."],0],
[C4,"What problem does Daniel report?",["A delivery has been delayed.","Some chairs were damaged.","An order was cancelled.","The wrong items were sent."],0],
[C4,"What does Daniel offer to do?",["Deliver directly to the client for free.","Give a partial refund.","Send replacement chairs today.","Cancel the order."],0]]},
{sk:"L",kind:"listen-q",title:"Part 4: Talks",vi:"Nghe bài nói ngắn, đọc câu hỏi và chọn đáp án.",items:[
[T2,"What is the main reason for the change?",["To lower energy costs.","To improve air quality.","To repair equipment.","To reduce overtime."],0],
[T2,"When will the air-conditioning turn off?",["At 7 p.m. on weekdays.","At 4 p.m. every day.","At midnight on weekends.","When staff leave the building."],0],
[T2,"What should staff working late do?",["Contact the facilities team in advance.","Bring a portable fan.","Work in another building.","Send a request the next day."],0]]},
{sk:"R",kind:"read-pick",title:"Part 5: Incomplete Sentences",vi:"Chọn từ hoặc cụm từ đúng điền vào chỗ trống.",items:[
["___ the heavy rain, the outdoor concert went ahead as planned.",["Despite","Although","Because","However"],0],
["The board will announce its decision once all the data ___ analyzed.",["has been","will have","is being","had"],0],
["Ms Lopez is widely regarded as one of the most ___ negotiators in the industry.",["skilled","skill","skillfully","skills"],0],
["Employees are encouraged to submit suggestions ___ anonymously or with their names.",["either","neither","both","whether"],0],
["The factory has ___ its production capacity by thirty percent.",["expanded","risen","arisen","gone up"],0],
["Had we known about the delay, we ___ the meeting.",["would have rescheduled","will reschedule","rescheduled","would reschedule"],0],
["The contract is subject to ___ by the legal department.",["approval","approve","approving","approved"],0],
["Only after the audit was completed ___ the full extent of the losses.",["did the company realize","the company realized","the company did realize","realized the company"],0]]},
{sk:"R",kind:"passage",title:"Part 6: Text Completion",vi:"Đọc thư và chọn từ đúng cho mỗi chỗ trống.",text:"Dear Mr Nguyen,\n\nThank you for your interest in the position of Regional Sales Manager. We were very impressed by your (1) ___ in the consumer electronics market.\nWe would like to invite you to a second interview with our Chief Executive Officer. The interview will (2) ___ at our head office on October 14 at 10 a.m. Please bring copies of any relevant certificates.\nKindly confirm your attendance by replying to this email. (3) ___ you are unable to attend on this date, please let us know so that we can arrange an alternative time.\n\nSincerely,\nAnna Ruiz\nRecruitment Team",items:[
["(1)",["experience","experienced","experiencing","experiential"],0],
["(2)",["take place","take part","make place","hold up"],0],
["(3)",["Should","Unless","Whereas","Otherwise"],0]]},
{sk:"R",kind:"passage",title:"Part 7: Reading Comprehension",vi:"Đọc bài báo và trả lời câu hỏi.",text:"GREENLEAF FOODS EXPANDS INTO SOUTHEAST ASIA\nHO CHI MINH CITY – Greenleaf Foods, a producer of organic snacks based in Australia, announced on Tuesday that it will open its first factory in Southeast Asia next spring. The facility, located in Binh Duong Province, will employ around 300 workers when it reaches full capacity.\nCompany spokesperson James Hart said the decision was driven by growing demand for healthy snacks in the region, as well as the availability of high-quality local ingredients such as cashews and dried fruit. \"Producing closer to our customers will cut transportation costs and help us reduce our carbon footprint,\" Hart said.\nGreenleaf plans to sell most of the factory's output in Viet Nam, Thailand and Singapore, with the remainder exported to Japan. Recruitment for management positions will begin in January.",items:[
["What is the article mainly about?",["A company opening a new factory.","The rising cost of organic food.","A merger between two companies.","New regulations for food exports."],0],
["What is NOT mentioned as a reason for the decision?",["Lower wages in the region.","Demand for healthy snacks.","Access to local ingredients.","Lower transportation costs."],0],
["Where will most of the products be sold?",["In Southeast Asian countries.","In Australia.","In Japan only.","In Europe."],0]]}]}
);
})();
