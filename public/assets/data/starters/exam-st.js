/* Đề thi thử Starters (mô phỏng 3 kỹ năng: Nghe, Đọc & Viết, Nói). Màn hình: js/views-exam.js.
   Mỗi đề: {id, title, parts:[{sk:'L'|'R'|'S', kind, title (tiếng Anh), vi (hướng dẫn), scene?, items:[…]}]}
   kind và dạng câu (items):
   - listen-pick : [câu AI đọc, [3 hình emoji], vị trí đúng, hình gợi ý?]   nghe rồi chọn hình
   - listen-write: [câu AI đọc, đáp án (nhiều cách viết cách nhau bằng |), câu hỏi hiện ra]
   - look-tick   : [hình, chữ, đúng/sai]                                 nhìn hình, chữ có đúng không
   - yes-no      : [câu, đúng/sai]  (dùng tranh scene của phần)          đọc câu về tranh, chọn Yes/No
   - spell       : [hình, từ]                                            xếp chữ cái thành từ
   - read-pick   : [câu có ___, [lựa chọn], vị trí đúng]                 chọn từ điền chỗ trống
   - answer      : [câu hỏi, đáp án (|)]  (dùng tranh scene của phần)     viết một từ trả lời
   - speak       : [hình (emoji, hoặc "img:<đường dẫn trong /assets/img/>"), câu hỏi AI đọc, đáp án chấp nhận (| ; * = câu nào cũng được), câu mẫu]
   Tranh scene: "nền|hình chính|hình phụ" như tranh truyện. */
window.ST_EXAMS = [
{id:"st-de-1",title:"Đề thi thử số 1",parts:[
{sk:"L",kind:"listen-pick",title:"Listen and choose the picture",vi:"Nghe và chọn hình đúng.",items:[
["The cat is sleeping.",["🐶","🐱","🐦"],1],
["I've got a new kite.",["🪁","⚽","🧸"],0],
["My brother is eating an apple.",["🍌","🍎","🥕"],1],
["Look! A big bus.",["🚗","🚲","🚌"],2],
["She's got a new dress.",["👗","👖","🧥"],0]]},
{sk:"L",kind:"listen-write",title:"Listen and write",vi:"Nghe và viết tên hoặc số.",items:[
["What's the girl's name? Her name is Anna. A, N, N, A.","Anna","Tên bạn gái là gì?"],
["How old is Tom? Tom is seven.","7|seven","Tom mấy tuổi?"],
["How many fish are there? There are four fish.","4|four","Có mấy con cá?"],
["What's the dog's name? It's Max. M, A, X.","Max","Con chó tên là gì?"],
["How many pencils has Lucy got? She's got nine pencils.","9|nine","Lucy có mấy cây bút chì?"]]},
{sk:"L",kind:"listen-pick",title:"Listen and colour",vi:"Nghe và chọn màu để tô.",items:[
["Colour the ball. Make it red.",["🔴","🔵","🟢"],0,"⚽"],
["Can you see the bird? Colour it yellow.",["🟣","🟡","⚫"],1,"🐦"],
["Now the hat. Make the hat blue.",["🟠","🟤","🔵"],2,"👒"],
["Colour the frog green, please.",["🟢","🔴","⚪"],0,"🐸"],
["And the car. Colour it orange.",["🔵","🟠","🟡"],1,"🚗"]]},
{sk:"R",kind:"look-tick",title:"Look and read. Is it right?",vi:"Nhìn hình và đọc. Chữ có đúng với hình không?",items:[
["🦒","a giraffe",true],["🍌","an orange",false],["🚲","a bike",true],["🪑","a table",false],["🐟","a fish",true]]},
{sk:"R",kind:"yes-no",title:"Look and read. Write yes or no.",vi:"Nhìn tranh, đọc câu rồi chọn Yes (đúng) hoặc No (sai).",scene:"park|👦 ⚽ 🐶|🌳 🦆 ☀️",items:[
["The boy has got a ball.",true],["There is a cat in the park.",false],["The sun is in the sky.",true],["The dog is next to the boy.",true],["There are three ducks.",false]]},
{sk:"R",kind:"spell",title:"Look at the pictures. Write the words.",vi:"Nhìn hình rồi bấm các chữ cái theo đúng thứ tự.",items:[
["🐸","frog"],["🍞","bread"],["🦆","duck"],["🧦","socks"],["🐴","horse"]]},
{sk:"R",kind:"read-pick",title:"Read and choose a word",vi:"Đọc câu chuyện về con khỉ và chọn từ đúng.",items:[
["I am a monkey. I live in a ___.",["tree","bed","bus"],0],
["I've got a long ___.",["tail","hat","book"],0],
["I like eating ___.",["bananas","pencils","shoes"],0],
["I can ___ very well.",["jump","read","write"],0],
["My friends are ___ and birds.",["monkeys","chairs","cakes"],0]]},
{sk:"R",kind:"answer",title:"Look at the picture and answer",vi:"Nhìn tranh và viết MỘT từ để trả lời.",scene:"kitchen|👩 🍳|🐈 🥛 🍎",items:[
["Who is cooking?","mum|woman|mother|the woman|a woman"],["What is the animal?","cat|a cat|the cat"],["What is the fruit?","apple|an apple|apples"]]},
{sk:"S",kind:"speak",title:"Speaking",vi:"Nghe câu hỏi rồi trả lời bằng tiếng Anh (nói vào micro hoặc gõ câu trả lời).",items:[
["🐶","What's this?","dog","It's a dog."],
["🍎🍎🍎","How many apples are there?","three|3","There are three apples."],
["img:exam/ball-black-white.webp","What colour is the ball?","black|white|black and white","It's black and white."],
["👦","How old are you?","*","I'm seven."],
["🍦","Do you like ice cream?","yes|no","Yes, I do."]]}
]},
{id:"st-de-2",title:"Đề thi thử số 2",parts:[
{sk:"L",kind:"listen-pick",title:"Listen and choose the picture",vi:"Nghe và chọn hình đúng.",items:[
["The girl is reading a book.",["📘","🎤","⚽"],0],
["Grandpa has got glasses.",["👒","👓","⌚"],1],
["We're going to the beach.",["🏫","🏪","🏖️"],2],
["Look at the elephant!",["🐘","🐯","🐵"],0],
["My dad rides a motorbike.",["🚗","🛵","🚂"],1]]},
{sk:"L",kind:"listen-write",title:"Listen and write",vi:"Nghe và viết tên hoặc số.",items:[
["What's the boy's name? His name is Ben. B, E, N.","Ben","Tên bạn trai là gì?"],
["How old is Ben's sister? She's five.","5|five","Em gái Ben mấy tuổi?"],
["What's the teacher's name? Her name is Miss Lee. L, E, E.","Lee|Miss Lee","Cô giáo tên là gì?"],
["How many children are in the garden? There are eight children.","8|eight","Có mấy bạn nhỏ trong vườn?"],
["How many balloons are there? Ten balloons!","10|ten","Có mấy quả bóng bay?"]]},
{sk:"L",kind:"listen-pick",title:"Listen and colour",vi:"Nghe và chọn màu để tô.",items:[
["Can you see the kite? Colour it purple.",["🟣","🟢","🔴"],0,"🪁"],
["Colour the fish blue.",["⚪","🔵","🟤"],1,"🐟"],
["Now the flower. Make it pink.",["⚫","🟡","🩷"],2,"🌼"],
["Colour the bag brown, please.",["🟤","🔵","🟢"],0,"🎒"],
["And the teddy bear. Colour it yellow.",["🔴","🟡","🟣"],1,"🧸"]]},
{sk:"R",kind:"look-tick",title:"Look and read. Is it right?",vi:"Nhìn hình và đọc. Chữ có đúng với hình không?",items:[
["🛏️","a bed",true],["🐔","a duck",false],["🥕","a carrot",true],["✈️","a boat",false],["👟","shoes",true]]},
{sk:"R",kind:"yes-no",title:"Look and read. Write yes or no.",vi:"Nhìn tranh, đọc câu rồi chọn Yes (đúng) hoặc No (sai).",scene:"home|👧 🐈|🛋️ 📺 🧸",items:[
["The girl is sitting with a cat.",true],["There is a dog in the living room.",false],["There's a teddy bear.",true],["The girl is sleeping.",false],["There is a TV.",true]]},
{sk:"R",kind:"spell",title:"Look at the pictures. Write the words.",vi:"Nhìn hình rồi bấm các chữ cái theo đúng thứ tự.",items:[
["🐮","cow"],["🪁","kite"],["🍐","pear"],["🚪","door"],["🦵","leg"]]},
{sk:"R",kind:"read-pick",title:"Read and choose a word",vi:"Đọc câu chuyện về Linh và chọn từ đúng.",items:[
["My name is Linh. I'm eight years ___.",["old","big","long"],0],
["I go to school by ___.",["bus","cake","bed"],0],
["My teacher is very ___.",["kind","green","small"],0],
["After school, I play ___ with my friends.",["football","milk","rice"],0],
["In the evening, I ___ a book.",["read","eat","swim"],0]]},
{sk:"R",kind:"answer",title:"Look at the picture and answer",vi:"Nhìn tranh và viết MỘT từ để trả lời.",scene:"water|👦 ⛵|☀️ 🐟",items:[
["Where is the boy?","boat|a boat|sea|the sea|beach"],["What is in the water?","fish|a fish|the fish"],["Is it sunny? (yes / no)","yes"]]},
{sk:"S",kind:"speak",title:"Speaking",vi:"Nghe câu hỏi rồi trả lời bằng tiếng Anh (nói vào micro hoặc gõ câu trả lời).",items:[
["🐱","What's this?","cat","It's a cat."],
["🍌🍌","How many bananas are there?","two|2","There are two bananas."],
["🚌","What colour is the bus?","yellow|blue|red|green|orange|white","It's yellow."],
["🙂","What's your name?","*","My name is Lan."],
["🏊","Can you swim?","yes|no","Yes, I can."]]}
]}
];
