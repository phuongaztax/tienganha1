/* Đề thi thử A1: làm quen với khuôn bài thi Cambridge A2 Key nhưng mức dễ hơn (chưa có kỳ thi phổ biến dành riêng cho người lớn A1).
   Định dạng như data/starters/exam-st.js và data/toeic/exam-toeic.js, thêm:
   - read-q : [thông báo/tin nhắn (\n xuống dòng), câu hỏi, [lựa chọn], vị trí đúng]
   - write  : [đề bài tiếng Anh, gợi ý tiếng Việt, số từ tối thiểu, [[ý cần có, từ khóa|…]…], bài mẫu, tranh?]  ("#" = có chữ số)
   sk: L Nghe · R Đọc · W Viết · S Nói. Đáp án đúng viết ở vị trí 0. Không có cam → không quy ra thang Cambridge. */
window.A1_EXAMS = [
{id:"a1-de-1",title:"Đề làm quen số 1",parts:[
{sk:"L",kind:"listen-q",title:"Listening Part 1",vi:"Nghe đoạn hội thoại ngắn và chọn đáp án đúng.",items:[
["Hi, I'm Lan. I live in a small flat near the park. I go to work by bus every day.","How does Lan go to work?",["By bus.","By car.","On foot."],0],
["Excuse me, how much is this T-shirt? ... It's twelve dollars. ... OK, I'll take it.","How much is the T-shirt?",["12 dollars.","20 dollars.","2 dollars."],0],
["What time does the film start? ... At half past seven. ... Great, let's meet at seven.","What time does the film start?",["At 7.30.","At 7.00.","At 8.30."],0],
["What do you usually have for breakfast, Tom? ... I usually have bread and milk. I don't like eggs.","What does Tom have for breakfast?",["Bread and milk.","Eggs and milk.","Bread and eggs."],0],
["Mum, where is my phone? ... It's on the table, next to your keys.","Where is the phone?",["On the table.","In the bag.","Under the bed."],0]]},
{sk:"L",kind:"listen-write",title:"Listening Part 2",vi:"Nghe tin nhắn thoại và điền thông tin (một từ hoặc một số).",items:[
["Hello, this is Anna from City English School. Your English class starts on Monday.","monday","Day of the first class:"],
["The class is in room fifteen.","15|fifteen","Room number:"],
["Your teacher's name is Mr Brown. That's B, R, O, W, N.","brown","Teacher's name: Mr …"],
["The class starts at six o'clock in the evening.","6|six|6 00|6pm|6 pm","Start time (o'clock):"],
["Please bring a notebook and a pen.","notebook|a notebook","Bring a pen and a …"]]},
{sk:"R",kind:"read-q",title:"Reading Part 1",vi:"Đọc biển báo, tin nhắn và chọn câu đúng nghĩa.",items:[
["CLOSED ON SUNDAYS\nOpen Monday – Saturday, 8 am – 6 pm","When can you visit the shop?",["On Saturday morning.","On Sunday afternoon.","Every day of the week."],0],
["Mai,\nI'm at the supermarket. Can you cook the rice? I'll be home at 6.\nMum","What does Mum want Mai to do?",["Cook the rice.","Go to the supermarket.","Come home at 6."],0],
["NO PHONES IN THE LIBRARY","What does the sign say?",["You can't use your phone here.","You can buy a phone here.","You can call the library."],0],
["Free coffee for every customer before 9 am!","When is the coffee free?",["Early in the morning.","All day.","After 9 am."],0]]},
{sk:"R",kind:"read-pick",title:"Reading Part 2",vi:"Chọn từ đúng điền vào chỗ trống.",items:[
["My sister ___ a teacher.",["is","are","am"],0],
["I ___ coffee every morning.",["drink","drinks","drinking"],0],
["There ___ two cats in the garden.",["are","is","be"],0],
["We often go to the beach ___ summer.",["in","on","at"],0],
["Can you ___ me the salt, please?",["pass","go","say"],0],
["He doesn't ___ meat.",["eat","eats","eating"],0]]},
{sk:"R",kind:"passage",title:"Reading Part 3",vi:"Đọc đoạn văn và trả lời câu hỏi.",text:"My name is Hoa. I am 25 years old and I work in a bank in Da Nang. I start work at eight o'clock and finish at five.\nI don't work at the weekend. On Saturday morning I go swimming with my friend Lan. On Sunday I visit my parents. They live in a village near Hoi An. My mother is a very good cook, so we always have lunch together. In the evening I read books or watch films.",items:[
["Where does Hoa work?",["In a bank.","In a school.","In a hospital."],0],
["What does Hoa do on Saturday morning?",["She goes swimming.","She visits her parents.","She works."],0],
["Where do Hoa's parents live?",["In a village near Hoi An.","In Da Nang.","In the centre of Hoi An."],0],
["Who cooks lunch on Sunday?",["Hoa's mother.","Hoa.","Lan."],0]]},
{sk:"W",kind:"write",title:"Writing",vi:"Viết tin nhắn ngắn trả lời đủ 3 ý.",items:[
["Your English friend Sam wants to know about your family. Write a message to Sam.\nTell Sam:\n• how many people there are in your family\n• what your mother or father does\n• what you do together at the weekend","Viết tin nhắn cho Sam về gia đình bạn.",25,[
["Số người trong gia đình","people|members|two|three|four|five|six|#"],
["Công việc của bố hoặc mẹ","works|work|job|teacher|doctor|farmer|engineer|nurse|driver|worker|is a|is an"],
["Việc làm cùng nhau cuối tuần","weekend|saturday|sunday|together"]],
"Hi Sam,\nThere are four people in my family: my parents, my brother and me. My mother is a teacher and my father works in a bank. At the weekend we often cook together and go to the park. It's fun!\nBye,\nNam"]]},
{sk:"S",kind:"speak",title:"Speaking",vi:"Nghe câu hỏi và trả lời bằng một hoặc hai câu (nói vào micro hoặc gõ).",items:[
["👋","What's your name and where are you from?","*","My name is Nam and I'm from Viet Nam."],
["🏠","Where do you live?","*","I live in a small house in Hue."],
["⚽","What do you like doing in your free time?","*","I like playing football and listening to music."],
["🍜","What is your favourite food? Why?","*","My favourite food is pho because it's hot and delicious."]]}]},

{id:"a1-de-2",title:"Đề làm quen số 2",parts:[
{sk:"L",kind:"listen-q",title:"Listening Part 1",vi:"Nghe đoạn hội thoại ngắn và chọn đáp án đúng.",items:[
["Where are you going, Minh? ... To the post office. I want to send a letter to my grandmother.","Where is Minh going?",["To the post office.","To the bank.","To his grandmother's house."],0],
["What's the weather like in Ha Noi today? ... It's cold and rainy. Take your umbrella!","What's the weather like?",["Cold and rainy.","Hot and sunny.","Windy and dry."],0],
["How many students are in your class? ... There are thirty. Sixteen girls and fourteen boys.","How many students are in the class?",["30.","16.","14."],0],
["Can I help you? ... Yes, I'd like a cup of tea and a piece of cake, please. ... Sorry, we haven't got any cake today.","What can the woman have?",["Tea.","Tea and cake.","Cake."],0],
["When is your birthday, Linh? ... It's on the fifth of May. ... Oh, that's next week!","When is Linh's birthday?",["On 5 May.","On 15 May.","On 5 March."],0]]},
{sk:"L",kind:"listen-write",title:"Listening Part 2",vi:"Nghe thông báo và điền thông tin (một từ hoặc một số).",items:[
["Welcome to the Green Hotel. Breakfast is in the restaurant on the second floor.","2|second|2nd","Restaurant: floor number"],
["Breakfast is from six thirty to nine thirty.","9 30|9.30|nine thirty|half past nine","Breakfast finishes at:"],
["The swimming pool is open every day. It is free for hotel guests.","free","Swimming pool price:"],
["You can rent a bicycle at reception. It costs five dollars a day.","5|five","Bicycle: … dollars a day"],
["The hotel bus goes to the beach every hour. The beach is called Silver Beach.","silver","Name of the beach: … Beach"]]},
{sk:"R",kind:"read-q",title:"Reading Part 1",vi:"Đọc biển báo, tin nhắn và chọn câu đúng nghĩa.",items:[
["Tom,\nThe football match is on Saturday, not Friday. See you at the stadium at 3.\nBen","Why did Ben write this message?",["To change the day of the match.","To change the time of the match.","To ask Tom to play football."],0],
["PLEASE TAKE OFF YOUR SHOES","What must you do here?",["Take your shoes off.","Buy new shoes.","Clean your shoes."],0],
["Children under 6 eat free!","Who doesn't pay?",["Small children.","All children.","Parents."],0],
["Lucy – Your sister called. Please phone her back after 8 tonight. – Dad","What should Lucy do?",["Call her sister this evening.","Call Dad after 8.","Visit her sister tonight."],0]]},
{sk:"R",kind:"read-pick",title:"Reading Part 2",vi:"Chọn từ đúng điền vào chỗ trống.",items:[
["___ you like tea?",["Do","Are","Is"],0],
["They live ___ Ho Chi Minh City.",["in","at","on"],0],
["This is ___ new car. Do you like it?",["my","me","I"],0],
["I can't swim, but I ___ ride a bike.",["can","do","am"],0],
["How ___ apples do you want?",["many","much","old"],0],
["She ___ to work yesterday.",["went","goes","go"],0]]},
{sk:"R",kind:"passage",title:"Reading Part 3",vi:"Đọc đoạn văn và trả lời câu hỏi.",text:"Last summer, Nam and his family went to Nha Trang for five days. They stayed in a small hotel near the beach. Every morning they swam in the sea before breakfast.\nOn the third day, they took a boat to an island. Nam saw a lot of beautiful fish in the water. His little sister was afraid of the boat, but she loved the island.\nIn the evenings they ate seafood at a restaurant by the sea. Nam wants to go back next year.",items:[
["How long were they in Nha Trang?",["Five days.","Three days.","One week."],0],
["What did they do every morning?",["They swam in the sea.","They took a boat.","They ate seafood."],0],
["How did Nam's sister feel on the boat?",["Afraid.","Happy.","Tired."],0],
["What does Nam want to do?",["Go back to Nha Trang.","Buy a boat.","Live on the island."],0]]},
{sk:"W",kind:"write",title:"Writing",vi:"Viết tin nhắn ngắn trả lời đủ 3 ý.",items:[
["You want to go to the cinema with your friend Alex this weekend. Write a message to Alex.\nSay:\n• which day you want to go\n• what time you can meet\n• where you can meet","Viết tin nhắn rủ Alex đi xem phim cuối tuần.",25,[
["Ngày đi","saturday|sunday|weekend|tomorrow|friday"],
["Giờ gặp","#|o'clock|o clock|pm|am|morning|afternoon|evening|time|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve"],
["Chỗ gặp","meet|at the|in front|outside|near|cinema|cafe|station|house"]],
"Hi Alex,\nDo you want to go to the cinema with me on Saturday? There is a new film at Star Cinema. Let's meet at six o'clock in front of the cinema. We can have dinner after the film.\nSee you,\nMai"]]},
{sk:"S",kind:"speak",title:"Speaking",vi:"Nghe câu hỏi và trả lời bằng một hoặc hai câu (nói vào micro hoặc gõ).",items:[
["💼","What do you do? Are you a student or do you work?","*","I'm a student. I study at a university in Ha Noi."],
["🏡","Tell me about your family.","*","There are four people in my family. I have one sister."],
["🌤️","What's your favourite season? Why?","*","I like autumn because it's cool and beautiful."],
["🛍️","What did you do last weekend?","*","Last weekend I went shopping with my friends."]]}]}
];
