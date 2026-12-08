/* Đề thi thử TOEIC (rút gọn, đủ 7 phần). Định dạng chung như data/starters/exam-st.js, thêm các dạng câu:
   - photo      : [tranh "nền|hình|hình phụ", [4 câu mô tả A–D], vị trí đúng]   phần 1, câu chỉ đọc bằng giọng AI
   - listen-resp: [câu hỏi AI đọc, [3 câu đáp A–C], vị trí đúng]                 phần 2, chữ hiện sau khi kiểm tra
   - listen-q   : [hội thoại/bài nói AI đọc, câu hỏi, [4 lựa chọn], vị trí đúng] phần 3–4
   - read-pick  : như đề trẻ em (phần 5)
   - passage    : phần có text (đoạn văn, \n xuống dòng); items [câu hỏi, [4 lựa chọn], vị trí đúng] (phần 6–7)
   Đáp án đúng viết ở vị trí 0, views-exam.js tự xoay thứ tự khi hiện. sk: L = Nghe, R = Đọc. */
window.TOEIC_EXAMS = [
{id:"tc-de-1",title:"Đề thi thử TOEIC số 1",toeic:1,parts:[
{sk:"L",kind:"photo",title:"Part 1: Photographs",vi:"Nhìn tranh, bấm nghe 4 câu A–D và chọn câu mô tả đúng nhất.",items:[
["office|👩‍💼 💻|☕","A woman is working at a computer.","A woman is drinking from a cup.","A woman is opening a window.","A woman is fixing a printer."],
["office|👷 📦|🚚","A man is carrying a box.","A man is driving a truck.","A man is painting a wall.","A man is reading a newspaper."],
["cafe|🧑‍🍳 🍽️|👥","A server is bringing food to a table.","The customers are leaving the restaurant.","The chef is washing the dishes.","The tables are all empty."],
["park|🧑 🚲|🌳","A man is riding a bicycle in a park.","A man is repairing a bicycle.","A man is climbing a tree.","A man is sitting on a bench."]].map((x) => [x[0], x.slice(1), 0])},
{sk:"L",kind:"listen-resp",title:"Part 2: Question-Response",vi:"Nghe câu hỏi và 3 câu đáp A–C, chọn câu đáp phù hợp.",items:[
["When does the meeting start?",["At ten thirty.","In the conference room.","Yes, I met him."],0],
["Where can I find the printer paper?",["In the supply cabinet.","Every Monday.","She's a good writer."],0],
["Who's in charge of the new project?",["Ms Kim from marketing.","It's a big project.","Next month, I think."],0],
["Why was the flight delayed?",["Because of the bad weather.","Gate fourteen.","I'd like a window seat."],0],
["Would you like me to send you the report?",["Yes, that would be helpful.","It was a long report.","No, I didn't sell it."],0],
["Haven't you finished the budget yet?",["I'm still waiting for some figures.","The budget meeting.","I'll finish my coffee."],0]]},
{sk:"L",kind:"listen-q",title:"Part 3: Conversations",vi:"Nghe hội thoại, đọc câu hỏi và chọn đáp án.",items:[
["Hi Tom, did the new chairs for the meeting room arrive? ... Not yet. The supplier called this morning. There's a delay at the warehouse, so they'll come on Thursday. ... Thursday? But the clients are visiting on Wednesday. ... Don't worry, I'll borrow some chairs from the training room.","What is the problem?",["Some furniture has been delayed.","A meeting room is too small.","A client has canceled a visit.","The training room is closed."],0],
["Hi Tom, did the new chairs for the meeting room arrive? ... Not yet. The supplier called this morning. There's a delay at the warehouse, so they'll come on Thursday. ... Thursday? But the clients are visiting on Wednesday. ... Don't worry, I'll borrow some chairs from the training room.","What will the man do?",["Borrow some chairs.","Call the clients.","Cancel the order.","Visit the warehouse."],0],
["Good morning, I'd like to book a table for twelve people this Friday evening. It's for a company dinner. ... Certainly. We have a private room available at seven. Would you like to see the banquet menu? ... Yes, please. And do you have vegetarian options? ... We do. I'll email you the menu right away.","Why is the woman calling?",["To reserve a table for a company dinner.","To complain about a meal.","To apply for a job.","To order take-out food."],0],
["Good morning, I'd like to book a table for twelve people this Friday evening. It's for a company dinner. ... Certainly. We have a private room available at seven. Would you like to see the banquet menu? ... Yes, please. And do you have vegetarian options? ... We do. I'll email you the menu right away.","What will the man send the woman?",["A menu.","A bill.","A map.","A voucher."],0]]},
{sk:"L",kind:"listen-q",title:"Part 4: Talks",vi:"Nghe bài nói ngắn, đọc câu hỏi và chọn đáp án.",items:[
["Attention, passengers. Flight VN 315 to Hanoi has been delayed because of a technical problem. The new departure time is 6:45 p.m. Passengers may collect a meal voucher at the information desk near gate 9. We apologize for the inconvenience.","Why has the flight been delayed?",["Because of a technical problem.","Because of bad weather.","Because the crew is late.","Because the airport is closed."],0],
["Attention, passengers. Flight VN 315 to Hanoi has been delayed because of a technical problem. The new departure time is 6:45 p.m. Passengers may collect a meal voucher at the information desk near gate 9. We apologize for the inconvenience.","What can passengers get at the information desk?",["A meal voucher.","A new ticket.","A free newspaper.","A hotel room."],0],
["Good morning, everyone, and welcome to your first day at Lotus Bank. This morning you'll attend an orientation session in room 204. After lunch, your supervisors will show you to your desks. Please remember to collect your security badge from reception before you leave today.","Who is the speaker most likely talking to?",["New employees.","Bank customers.","Hotel guests.","Job applicants."],0]]},
{sk:"R",kind:"read-pick",title:"Part 5: Incomplete Sentences",vi:"Chọn từ hoặc cụm từ đúng điền vào chỗ trống.",items:[
["All employees must ___ the safety training before using the machines.",["complete","completion","completely","completed"],0],
["The new software is much more ___ than the old version.",["efficient","efficiency","efficiently","efficiencies"],0],
["Please submit your expense report ___ Friday.",["by","until","since","during"],0],
["Ms Tran has worked for the company ___ ten years.",["for","since","ago","from"],0],
["The meeting was postponed ___ the director was ill.",["because","because of","despite","although of"],0],
["Neither the manager ___ his assistant was at the conference.",["nor","or","and","but"],0],
["Customers who ___ before May 1 will receive a free gift.",["register","registers","registration","registering to"],0],
["The report must be checked ___ before it is sent to the client.",["carefully","careful","care","carefulness"],0]]},
{sk:"R",kind:"passage",title:"Part 6: Text Completion",vi:"Đọc email và chọn từ đúng cho mỗi chỗ trống.",text:"To: All staff\nFrom: Facilities Department\nSubject: Elevator maintenance\n\nPlease be (1) ___ that the elevators in Building A will be closed for maintenance on Saturday, June 8. During this time, staff (2) ___ use the stairs or the elevators in Building B. The work is expected to finish by 5 p.m. (3) ___ you have any questions, please contact extension 230.",items:[
["(1)",["advised","advice","advising","advisor"],0],
["(2)",["should","should to","ought","must to"],0],
["(3)",["If","Unless","Whether","So"],0]]},
{sk:"R",kind:"passage",title:"Part 7: Reading Comprehension",vi:"Đọc quảng cáo tuyển dụng và trả lời câu hỏi.",text:"JOB OPENING: Customer Service Representative\nGreenway Travel is looking for a full-time customer service representative to join our team in Da Nang.\nRequirements: at least one year of experience in customer service, good English, and basic computer skills. Knowledge of Korean or Japanese is a plus.\nBenefits: competitive salary, health insurance, and two free trips per year.\nTo apply, send your résumé and a cover letter to jobs@greenway.vn by July 15. Only qualified candidates will be contacted for an interview.",items:[
["What kind of company is Greenway?",["A travel company.","A bank.","A hotel.","A software company."],0],
["What is NOT mentioned as a requirement?",["A university degree.","Experience in customer service.","Good English.","Basic computer skills."],0],
["What should applicants send?",["A résumé and a cover letter.","A photo and a passport.","A reference letter only.","A completed test."],0]]}
]},

{id:"tc-de-2",title:"Đề thi thử TOEIC số 2",toeic:1,parts:[
{sk:"L",kind:"photo",title:"Part 1: Photographs",vi:"Nhìn tranh, bấm nghe 4 câu A–D và chọn câu mô tả đúng nhất.",items:[
["office|👥 📊|🪑","Some people are attending a meeting.","Some people are leaving the building.","Some people are eating lunch.","Some people are cleaning the room."],
["travel|🧳 🧑|✈️","A traveler is pulling a suitcase.","A traveler is boarding a bus.","A traveler is buying a ticket.","A traveler is sleeping on a chair."],
["market|🍎 🍌|🧺","Fruit is on display in baskets.","A woman is cutting fruit.","The baskets are being carried away.","The market is closed."],
["street|👷 🪜|🏢","A worker is standing on a ladder.","A worker is crossing the street.","A worker is sitting in a car.","A worker is opening a door."]].map((x) => [x[0], x.slice(1), 0])},
{sk:"L",kind:"listen-resp",title:"Part 2: Question-Response",vi:"Nghe câu hỏi và 3 câu đáp A–C, chọn câu đáp phù hợp.",items:[
["How long will the repairs take?",["About two days.","Since last week.","The repair shop is downtown."],0],
["Which hotel are you staying at?",["The one near the station.","For three nights.","Yes, I'll stay."],0],
["Could you help me move these boxes?",["Sure, where do you want them?","They're cardboard boxes.","I moved last year."],0],
["Did you sign the contract?",["Not yet, the lawyer is still reading it.","I'll contact them later.","There's a sign on the door."],0],
["Why don't we take a short break?",["Good idea, I need a coffee.","Because it's broken.","It's on the second floor."],0],
["Is the store open on Sundays?",["Only in the afternoon.","Yes, it's in store.","Close the window, please."],0]]},
{sk:"L",kind:"listen-q",title:"Part 3: Conversations",vi:"Nghe hội thoại, đọc câu hỏi và chọn đáp án.",items:[
["Excuse me, I bought this printer here last week, but it keeps jamming. ... I'm sorry to hear that. Do you have your receipt? ... Yes, here it is. ... Thank you. Since it's still under warranty, we can give you a replacement or a full refund. ... I'll take a replacement, please.","Where most likely are the speakers?",["In an electronics store.","In a bank.","In a restaurant.","In a post office."],0],
["Excuse me, I bought this printer here last week, but it keeps jamming. ... I'm sorry to hear that. Do you have your receipt? ... Yes, here it is. ... Thank you. Since it's still under warranty, we can give you a replacement or a full refund. ... I'll take a replacement, please.","What does the man decide to do?",["Get a replacement.","Get a refund.","Buy a new model.","Repair the printer himself."],0],
["Linda, the sales figures for the third quarter look great. Revenue is up fifteen percent. ... That's mainly because of the new advertising campaign. ... I agree. Can you prepare a presentation for the board meeting next Tuesday? ... Of course. I'll have a draft ready by Friday.","What are the speakers discussing?",["Sales results.","A job interview.","A business trip.","An office move."],0],
["Linda, the sales figures for the third quarter look great. Revenue is up fifteen percent. ... That's mainly because of the new advertising campaign. ... I agree. Can you prepare a presentation for the board meeting next Tuesday? ... Of course. I'll have a draft ready by Friday.","When will the woman finish a draft?",["By Friday.","By Monday.","Next Tuesday.","Today."],0]]},
{sk:"L",kind:"listen-q",title:"Part 4: Talks",vi:"Nghe bài nói ngắn, đọc câu hỏi và chọn đáp án.",items:[
["Hello, this is Sarah from City Dental Clinic, calling for Mr Nam. I'm calling to remind you about your appointment tomorrow at 2 p.m. Please arrive ten minutes early to fill out a form. If you need to reschedule, please call us at 555-0182. Thank you.","What is the purpose of the call?",["To remind someone about an appointment.","To cancel a meeting.","To advertise a new clinic.","To ask for a payment."],0],
["Hello, this is Sarah from City Dental Clinic, calling for Mr Nam. I'm calling to remind you about your appointment tomorrow at 2 p.m. Please arrive ten minutes early to fill out a form. If you need to reschedule, please call us at 555-0182. Thank you.","What is the listener asked to do?",["Arrive early.","Bring a friend.","Send an email.","Pay in advance."],0],
["Welcome to the Riverside Museum. Today's tour will last about one hour. We'll begin with the history gallery on the first floor and finish at the modern art exhibition. Photography is allowed, but please do not use a flash. The gift shop is open until six.","What is NOT allowed during the tour?",["Using a flash.","Taking photos.","Visiting the gift shop.","Asking questions."],0]]},
{sk:"R",kind:"read-pick",title:"Part 5: Incomplete Sentences",vi:"Chọn từ hoặc cụm từ đúng điền vào chỗ trống.",items:[
["The company plans to ___ its operations to Thailand next year.",["expand","expansion","expansive","expanded"],0],
["Mr Lee is responsible ___ training new staff.",["for","of","to","with"],0],
["The package should arrive ___ three to five business days.",["within","among","between","along"],0],
["Ms Park, ___ joined the team last month, speaks four languages.",["who","which","whom","whose"],0],
["If the weather is bad, the event ___ indoors.",["will be held","held","has held","would hold"],0],
["Our customer service team responds to all inquiries ___.",["promptly","prompt","promptness","prompted"],0],
["The hotel offers ___ breakfast to all guests.",["complimentary","complimenting","compliment","complimented"],0],
["The deadline was extended ___ many employees were on leave.",["since","due to","despite","in spite"],0]]},
{sk:"R",kind:"passage",title:"Part 6: Text Completion",vi:"Đọc thông báo và chọn từ đúng cho mỗi chỗ trống.",text:"NOTICE TO ALL TENANTS\nThe parking garage will be (1) ___ on Monday and Tuesday so that the floor can be repainted. Tenants are asked to park on Hill Street (2) ___ these two days. The building management will (3) ___ the cost of street parking. Please keep your receipts and submit them to the front desk.",items:[
["(1)",["closed","closing","close","closure"],0],
["(2)",["during","while","since","when"],0],
["(3)",["reimburse","reimbursement","reimbursing","reimbursed"],0]]},
{sk:"R",kind:"passage",title:"Part 7: Reading Comprehension",vi:"Đọc email và trả lời câu hỏi.",text:"From: Kevin Wong, Sales Manager\nTo: Hana Nguyen\nDate: March 3\nSubject: Annual sales conference\n\nDear Hana,\nThank you for agreeing to speak at our annual sales conference on April 12. Your talk is scheduled for 10:30 a.m. in the main hall and should last about 40 minutes. We will provide a projector and a microphone. Could you send me your presentation slides by April 5 so our technical team can test them?\nAlso, our company will cover your hotel accommodation for the night of April 11. Please let me know if you need help with transportation from the airport.\nBest regards,\nKevin",items:[
["Why did Kevin write the email?",["To give details about a speaking event.","To offer Hana a job.","To cancel a conference.","To ask for a hotel discount."],0],
["What does Kevin ask Hana to send?",["Her presentation slides.","Her flight ticket.","A hotel receipt.","A projector."],0],
["What is suggested about the company?",["It will pay for Hana's hotel.","It is moving to a new office.","It will hold the conference online.","It needs a new sales manager."],0]]}
]}
];
