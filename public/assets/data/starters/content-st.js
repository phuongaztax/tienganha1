/* Nội dung trẻ em Starters (Pre A1): hội thoại, phát âm, mẹo, truyện ngắn (+ tranh), đề thi thử ở exam-st.js.
   Nạp sau story-pics.js (tranh truyện được thêm vào A1_STORY_PICS). Id bắt đầu bằng st-. */
window.ST_DIALOGUES = [
{id:"st-ban-moi",title:"Chào bạn mới",en:"Hello, new friend",a:"Nam",b:"Lily",lines:[
["A","Hello! What's your name?","Chào bạn! Bạn tên là gì?"],
["B","Hi! My name's Lily. What's your name?","Chào bạn! Mình tên là Lily. Còn bạn tên gì?"],
["A","I'm Nam. How old are you?","Mình là Nam. Bạn mấy tuổi?"],
["B","I'm seven. And you?","Mình bảy tuổi. Còn bạn?"],
["A","I'm seven, too! Let's play!","Mình cũng bảy tuổi! Mình chơi đi!"],
["B","OK! Let's play football.","Được! Mình chơi bóng đá nhé."]]},
{id:"st-day-la-gi",title:"Đây là cái gì?",en:"What's this?",a:"Cô giáo",b:"Bin",lines:[
["A","Look, Bin. What's this?","Bin nhìn này. Đây là cái gì?"],
["B","It's a pencil.","Đó là bút chì ạ."],
["A","Good! What colour is it?","Giỏi lắm! Nó màu gì?"],
["B","It's green.","Nó màu xanh lá ạ."],
["A","And what are these?","Còn đây là những cái gì?"],
["B","They're books. Two books!","Là sách ạ. Hai quyển sách!"]]},
{id:"st-mau-yeu-thich",title:"Màu bạn thích",en:"Favourite colours",a:"Mai",b:"Tom",lines:[
["A","What's your favourite colour, Tom?","Tom ơi, bạn thích màu gì nhất?"],
["B","Blue! My bike is blue. What about you?","Màu xanh dương! Xe đạp của mình màu xanh. Còn bạn?"],
["A","I like pink. My bag is pink.","Mình thích màu hồng. Cặp của mình màu hồng."],
["B","Do you like yellow?","Bạn có thích màu vàng không?"],
["A","Yes, I do. I like yellow flowers.","Có. Mình thích hoa màu vàng."],
["B","Me too!","Mình cũng vậy!"]]},
{id:"st-ban-biet-khong",title:"Bạn biết làm không?",en:"Can you swim?",a:"Ben",b:"Hoa",lines:[
["A","Can you swim, Hoa?","Hoa ơi, bạn biết bơi không?"],
["B","Yes, I can. I swim with my dad.","Có, mình biết. Mình bơi cùng bố."],
["A","Can you ride a bike?","Bạn biết đạp xe không?"],
["B","No, I can't. Can you?","Không, mình không biết. Bạn thì sao?"],
["A","Yes, I can. I can help you!","Có, mình biết. Mình giúp bạn nhé!"],
["B","Thank you, Ben!","Cảm ơn Ben!"]]},
{id:"st-bua-trua",title:"Bữa trưa",en:"Lunch time",a:"Mẹ",b:"An",lines:[
["A","It's lunch time, An. Are you hungry?","Đến giờ ăn trưa rồi An. Con đói chưa?"],
["B","Yes, Mum! What's for lunch?","Rồi mẹ ơi! Trưa nay ăn gì ạ?"],
["A","Rice, fish and carrots.","Cơm, cá và cà rốt."],
["B","I don't like carrots. Can I have chips?","Con không thích cà rốt. Con ăn khoai tây chiên được không ạ?"],
["A","No chips today. Carrots are good for you!","Hôm nay không có khoai tây chiên. Cà rốt tốt cho con mà!"],
["B","OK, Mum. Can I have some juice, please?","Vâng ạ. Cho con xin ít nước ép nhé?"]]},
{id:"st-o-dau",title:"Ở đâu rồi?",en:"Where is it?",a:"Sam",b:"Bố",lines:[
["A","Dad, where's my ball?","Bố ơi, quả bóng của con đâu rồi?"],
["B","Is it under your bed?","Có phải ở dưới giường con không?"],
["A","No, it isn't.","Không phải ạ."],
["B","Look! It's in the garden, next to the tree.","Nhìn kìa! Nó ở trong vườn, cạnh cái cây."],
["A","Yes! Thank you, Dad.","Đúng rồi! Cảm ơn bố."],
["B","You're welcome. Have fun!","Không có gì. Chơi vui nhé!"]]}
];

window.ST_PRON = [
{id:"st-s-sh",title:"Âm /s/ và /ʃ/ (sea – she)",tip:"Âm /s/ như tiếng rắn kêu ssss, răng gần nhau, môi để bình thường. Âm /ʃ/ như khi nói \"suỵt\": chu môi ra phía trước. Bé thử đặt tay trước miệng: nói she thì thấy hơi ấm hơn.",pairs:[["sea","she"],["sip","ship"],["sock","shock"],["seat","sheet"],["sell","shell"],["save","shave"]],sents:["She sees the sea.","The ship has a shell."]},
{id:"st-th",title:"Âm /θ/ (three – tree)",tip:"Âm /θ/ trong three, thin, mouth: đưa đầu lưỡi ra giữa hai hàm răng rồi thổi hơi nhẹ. Đừng đọc thành /t/ hay /s/. Bé có thể soi gương để thấy đầu lưỡi thò ra một chút.",pairs:[["three","tree"],["thin","tin"],["think","sink"],["mouth","mouse"],["bath","bus"],["thank","tank"]],sents:["Three trees are in the garden.","Thank you for the bath toy."]},
{id:"st-am-cuoi",title:"Âm cuối của từ",tip:"Tiếng Anh cần đọc rõ âm cuối: cat khác cap, bed khác bet. Người Việt hay nuốt âm cuối, nên bé tập đọc chậm, phát ra âm cuối thật rõ rồi mới nhanh dần.",pairs:[["cat","cap"],["bed","bet"],["dog","dock"],["bag","back"],["kite","kids"],["five","fine"]],sents:["The cat has a red cap.","My dog is in my bag."]}
];

window.ST_TIPS = [
["Học cùng con mỗi ngày 10 phút","Trẻ nhỏ nhớ tốt khi học ngắn và đều. Mỗi tối ngồi cùng con 10 phút: nghe từ mới, chỉ vào đồ vật thật trong nhà và gọi tên bằng tiếng Anh (This is a door! The cup is blue!)."],
["Khen nỗ lực, đừng sửa lỗi quá nhiều","Khi con nói sai, hãy nhắc lại câu đúng một cách tự nhiên (\"Yes! The cat is black.\") thay vì nói \"Sai rồi\". Trẻ tự tin thì mới dám nói."],
["Chơi mà học","Tận dụng trò chơi trên trang (ghép cặp, xếp chữ) và đổi XP lấy quà ở mục Đổi quà để con có động lực. Hát và vận động theo từ (jump, clap, run) giúp con nhớ lâu hơn."]
];

window.ST_STORIES = [
{id:"st-meo-kiki",ic:"🐈",title:"Con mèo Kiki",vi:"Kiki thích những thứ màu gì?",topics:["st-mau-sac","st-dong-vat"],s:[
["This is my cat. Her name is Kiki.","Đây là con mèo của mình. Nó tên là Kiki."],
["Kiki is white and orange.","Kiki màu trắng và cam."],
["She likes my red ball.","Nó thích quả bóng đỏ của mình."],
["She sleeps on a blue chair.","Nó ngủ trên cái ghế xanh."],
["She drinks white milk.","Nó uống sữa trắng."],
["I love my cat Kiki!","Mình yêu con mèo Kiki!"]],
q:[["What colour is Kiki?",["White and orange","Black","Grey"],0],["Where does Kiki sleep?",["On a blue chair","In a box","On the bed"],0],["What does Kiki drink?",["Milk","Juice","Water"],0]]},
{id:"st-sinh-nhat-lan",ic:"🎂",title:"Sinh nhật của Lan",vi:"Lan được mấy tuổi?",topics:["st-so-dem","st-do-an"],s:[
["Today is Lan's birthday.","Hôm nay là sinh nhật Lan."],
["She is eight years old.","Bạn ấy tám tuổi."],
["There is a big cake on the table.","Có một cái bánh to trên bàn."],
["There are eight candles on the cake.","Trên bánh có tám cây nến."],
["Her friends eat cake and drink orange juice.","Các bạn ăn bánh và uống nước cam."],
["Lan gets ten balloons. She is very happy!","Lan được mười quả bóng bay. Bạn ấy rất vui!"]],
q:[["How old is Lan?",["Eight","Seven","Ten"],0],["What do her friends drink?",["Orange juice","Milk","Water"],0],["How many balloons does Lan get?",["Ten","Eight","Two"],0]]},
{id:"st-gia-dinh-minh",ic:"🏡",title:"Gia đình của Minh",vi:"Minh giới thiệu từng người trong nhà",topics:["st-gia-dinh","st-co-the"],s:[
["Hi! I'm Minh. This is my family.","Chào các bạn! Mình là Minh. Đây là gia đình mình."],
["This is my dad. He is tall.","Đây là bố mình. Bố cao."],
["This is my mum. She has long black hair.","Đây là mẹ mình. Mẹ có mái tóc đen dài."],
["This is my sister, Na. She is five.","Đây là em gái mình, Na. Em năm tuổi."],
["And this is our baby brother. He has big eyes.","Còn đây là em trai bé nhất. Em có đôi mắt to."],
["I love my family!","Mình yêu gia đình mình!"]],
q:[["Who is tall?",["Dad","Mum","Na"],0],["How old is Na?",["Five","Seven","Two"],0],["Who has big eyes?",["The baby","Dad","Minh"],0]]},
{id:"st-mac-do",ic:"🧥",title:"Mặc đồ đi chơi",vi:"Ben mặc gì khi trời lạnh?",topics:["st-quan-ao","st-co-the"],s:[
["It's cold today. Ben wants to go out.","Hôm nay trời lạnh. Ben muốn ra ngoài."],
["He puts on his blue jeans.","Bạn ấy mặc quần bò xanh."],
["He puts on a green jacket.","Bạn ấy mặc áo khoác xanh lá."],
["He puts a red hat on his head.","Bạn ấy đội mũ đỏ lên đầu."],
["Then he puts on his socks and shoes.","Rồi bạn ấy đi tất và giày."],
["\"I'm ready, Mum!\" says Ben.","\"Con xong rồi mẹ ơi!\" Ben nói."]],
q:[["What colour is Ben's jacket?",["Green","Blue","Red"],0],["What is on his head?",["A hat","Glasses","A bag"],0],["Is it hot today?",["No, it's cold","Yes, it's hot","It's raining"],0]]},
{id:"st-so-thu",ic:"🦒",title:"Đi sở thú",vi:"Lớp của Hoa gặp những con vật nào?",topics:["st-dong-vat","st-tinh-tu","st-thien-nhien"],s:[
["Hoa's class goes to the zoo.","Lớp của Hoa đi sở thú."],
["They see a big grey elephant.","Các bạn thấy một con voi xám to."],
["The giraffe has a very long neck.","Con hươu cao cổ có cái cổ rất dài."],
["Two monkeys are eating bananas in a tree.","Hai con khỉ đang ăn chuối trên cây."],
["The crocodile is in the water. It's ugly!","Con cá sấu ở dưới nước. Nó xấu quá!"],
["Hoa's favourite animal is the small brown monkey.","Con vật Hoa thích nhất là chú khỉ nâu nhỏ."]],
q:[["What colour is the elephant?",["Grey","Brown","White"],0],["What are the monkeys eating?",["Bananas","Apples","Cake"],0],["Where is the crocodile?",["In the water","In a tree","On a rock"],0]]},
{id:"st-o-truong",ic:"🏫",title:"Ở trường",vi:"Bàn học của Tom có gì?",topics:["st-truong-hoc","st-vi-tri"],s:[
["This is Tom's classroom.","Đây là lớp học của Tom."],
["His teacher is Miss Hoa.","Cô giáo của bạn ấy là cô Hoa."],
["Tom's desk is next to the window.","Bàn của Tom ở cạnh cửa sổ."],
["There is a book and a ruler on his desk.","Trên bàn của bạn ấy có một quyển sách và một cái thước."],
["His pencil is under the desk!","Bút chì của bạn ấy ở dưới bàn!"],
["Tom draws a big sun with his crayons.","Tom vẽ một mặt trời to bằng bút sáp màu."]],
q:[["Where is Tom's desk?",["Next to the window","Next to the door","Behind the board"],0],["Where is his pencil?",["Under the desk","On the desk","In his bag"],0],["What does Tom draw?",["A sun","A cat","A house"],0]]},
{id:"st-gau-bong",ic:"🧸",title:"Gấu bông ở đâu?",vi:"Mia đi tìm gấu bông trong nhà",topics:["st-do-choi","st-nha-cua","st-vi-tri"],s:[
["Mia can't find her teddy bear.","Mia không tìm thấy gấu bông của mình."],
["Is it in the bedroom? No, it isn't.","Nó có trong phòng ngủ không? Không có."],
["Is it under the sofa? No, there's a ball.","Có ở dưới sô-pha không? Không, chỉ có quả bóng."],
["Is it in the kitchen? No, there's the cat.","Có ở trong bếp không? Không, chỉ có con mèo."],
["Look! It's in the garden, behind the tree.","Nhìn kìa! Nó ở trong vườn, sau cái cây."],
["Mia gives her teddy a big hug.","Mia ôm gấu bông thật chặt."]],
q:[["What can't Mia find?",["Her teddy bear","Her ball","Her cat"],0],["What is under the sofa?",["A ball","The teddy","The cat"],0],["Where is the teddy?",["Behind the tree","In the kitchen","In the bedroom"],0]]},
{id:"st-bai-bien",ic:"🏖️",title:"Một ngày ở biển",vi:"Gia đình Sam làm gì ở bãi biển?",topics:["st-hanh-dong","st-the-thao","st-thien-nhien"],s:[
["Sam and his family go to the beach.","Sam và gia đình đi biển."],
["The sun is hot and the sea is blue.","Mặt trời nóng và biển xanh."],
["Sam swims in the sea with his dad.","Sam bơi ở biển cùng bố."],
["His sister plays in the sand.","Chị của bạn ấy chơi cát."],
["Mum and Sam play badminton.","Mẹ và Sam chơi cầu lông."],
["In the evening, they eat fish and sing songs.","Buổi tối cả nhà ăn cá và hát."]],
q:[["Who swims with Sam?",["His dad","His mum","His sister"],0],["Where does his sister play?",["In the sand","In the sea","In the park"],0],["What do they eat in the evening?",["Fish","Chicken","Cake"],0]]}
];

Object.assign(window.A1_STORY_PICS = window.A1_STORY_PICS || {}, {
"st-meo-kiki":["home|🐈|🏠 💛","home|🐈|🧡 🤍","home|🐈 🔴|⚽","home|🪑 🐈|😴 💤","kitchen|🐈 🥛|🥣","home|👧 🐈|❤️ 💕"],
"st-sinh-nhat-lan":["party|👧|🎉 🎈","party|👧|8️⃣ 🎂","party|🎂|🍰 🎁","party|🎂|🕯️ ✨","party|👦 👧 🧃|🍰 🍊","party|👧 🎈|🎈 🎉"],
"st-gia-dinh-minh":["home|👦|🏠 👋","home|👨|📏 👍","home|👩|💇 ❤️","home|👧|5️⃣ 🧸","home|👶|👀 🍼","home|👨 👩 👦 👧|❤️ 🏡"],
"st-mac-do":["home|👦|🥶 ❄️","home|👖|👦 💙","home|🧥|👦 💚","home|👒|👦 ❤️","home|🧦 👟|👦","home|👦 👩|👋 😊"],
"st-so-thu":["zoo|🚌 👧|🦁 🎒","zoo|🐘|🌳 💧","zoo|🦒|🌳 🌤️","zoo|🐵 🍌 🐵|🌳 🌴","zoo|🐊|💧 👹","zoo|👧 🐒|❤️ 🍌"],
"st-o-truong":["school|🧑‍🏫|🏫 📚","school|👩‍🏫|🍎 📘","school|👦 🪟|☀️ 🌳","school|📘 📏|✏️ 🖍️","school|✏️|👀 ⬇️","school|👦 🖍️|☀️ 🎨"],
"st-gau-bong":["home|👧|😟 ❓","home|🛏️|❌ 🌙","home|🛋️ ⚽|❌ 🔍","kitchen|🐈|❌ 🍳","park|🌳 🧸|👀 🌼","park|👧 🧸|💕 🌼"],
"st-bai-bien":["water|👨 👩 👦 👧|🏖️ ☀️","water|☀️ 🌊|🐚 ⛵","water|🏊 👨|🌊 💦","water|👧 🏖️|🐚 🪣","water|🏸 👩 👦|☀️ 🏖️","night|🐟 🎤|🔥 🌙"]
});
