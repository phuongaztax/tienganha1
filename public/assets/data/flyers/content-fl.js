/* Nội dung trẻ em Flyers (A2): hội thoại, phát âm, mẹo, truyện ngắn (+ tranh), đề thi thử ở exam-fl.js.
   Nạp sau story-pics.js (tranh truyện được thêm vào A1_STORY_PICS). Id bắt đầu bằng fl-. */
window.FL_DIALOGUES = [
{id:"fl-ke-hoach-he",title:"Kế hoạch mùa hè",en:"Summer plans",a:"Lily",b:"Nam",lines:[
["A","What are you going to do in the summer holidays?","Nghỉ hè bạn định làm gì?"],
["B","I'm going to visit my uncle in Da Nang.","Mình sẽ đi thăm chú ở Đà Nẵng."],
["A","Have you ever been there before?","Bạn đã từng đến đó chưa?"],
["B","Yes, I went there two years ago. It was wonderful.","Rồi, mình đi hai năm trước. Tuyệt lắm."],
["A","Are you going to swim in the sea?","Bạn có định tắm biển không?"],
["B","Of course! And I might go to a museum too.","Tất nhiên! Có thể mình còn đi bảo tàng nữa."]]},
{id:"fl-bao-tang",title:"Ở bảo tàng",en:"At the museum",a:"Hướng dẫn viên",b:"Tom",lines:[
["A","Welcome to the museum. This dinosaur is millions of years old.","Chào mừng đến bảo tàng. Con khủng long này đã hàng triệu năm tuổi."],
["B","Wow! Was it dangerous?","Ồ! Nó có nguy hiểm không ạ?"],
["A","Yes, it ate other animals. It was as tall as a house.","Có, nó ăn thịt con vật khác. Nó cao bằng một ngôi nhà."],
["B","Can I take a photo?","Cháu chụp ảnh được không ạ?"],
["A","Yes, but you mustn't touch it.","Được, nhưng cháu không được chạm vào nhé."],
["B","OK. This is the most interesting museum I've ever visited!","Vâng. Đây là bảo tàng thú vị nhất cháu từng đến!"]]},
{id:"fl-goi-dien",title:"Gọi điện thoại",en:"On the phone",a:"Mai",b:"Bà",lines:[
["A","Hello, Grandma! It's Mai.","Bà ơi, cháu Mai đây ạ!"],
["B","Hello, Mai! What have you been doing?","Chào Mai! Dạo này cháu làm gì thế?"],
["A","I've just finished my exams. I got an excellent mark in English!","Cháu vừa thi xong. Cháu được điểm tiếng Anh xuất sắc ạ!"],
["B","Well done! I'm very proud of you.","Giỏi quá! Bà rất tự hào về cháu."],
["A","Will you come to my birthday party next month?","Tháng sau bà có đến dự sinh nhật cháu không ạ?"],
["B","Of course I will. I wouldn't miss it!","Tất nhiên rồi. Bà không bỏ lỡ đâu!"]]},
{id:"fl-mat-do",title:"Mất đồ",en:"I've lost my key",a:"Ben",b:"Mẹ",lines:[
["A","Mum, I've lost my key!","Mẹ ơi, con làm mất chìa khóa rồi!"],
["B","When did you last see it?","Lần cuối con thấy nó là lúc nào?"],
["A","I had it this morning when I was getting on the bus.","Sáng nay lúc lên xe buýt con vẫn còn cầm."],
["B","Have you looked in your rucksack?","Con đã tìm trong ba lô chưa?"],
["A","Yes, but it isn't there. Oh wait, it's in my pocket!","Rồi ạ, nhưng không có. Ơ khoan, nó ở trong túi quần!"],
["B","You must be more careful next time.","Lần sau con phải cẩn thận hơn nhé."]]},
{id:"fl-moi-truong",title:"Bảo vệ môi trường",en:"Let's help the planet",a:"Cô giáo",b:"An",lines:[
["A","What can we do to help the environment?","Chúng ta có thể làm gì để giúp môi trường?"],
["B","We should use less plastic.","Chúng ta nên dùng ít nhựa hơn ạ."],
["A","Good. What else?","Tốt lắm. Còn gì nữa?"],
["B","If we walk or cycle to school, the air will be cleaner.","Nếu đi bộ hoặc đạp xe đến trường, không khí sẽ sạch hơn ạ."],
["A","Excellent idea! And we can plant more trees.","Ý hay! Và chúng ta có thể trồng thêm cây."],
["B","Let's start this weekend!","Mình bắt đầu từ cuối tuần này đi ạ!"]]},
{id:"fl-nghe-tuong-lai",title:"Nghề mơ ước",en:"When I grow up",a:"Ben",b:"Lucy",lines:[
["A","What do you want to be when you grow up?","Lớn lên bạn muốn làm gì?"],
["B","I'd like to be a scientist. I love doing experiments.","Mình muốn làm nhà khoa học. Mình rất thích làm thí nghiệm."],
["A","That sounds interesting. I want to be a photographer.","Nghe thú vị đấy. Mình muốn làm nhiếp ảnh gia."],
["B","Why?","Tại sao?"],
["A","Because I'd like to travel around the world and take photos.","Vì mình muốn đi vòng quanh thế giới và chụp ảnh."],
["B","Maybe you'll become famous one day!","Biết đâu một ngày bạn sẽ nổi tiếng!"]]}
];

window.FL_PRON = [
{id:"fl-tu-nhan",title:"Trọng âm của từ (PHOtograph – phoTOgrapher)",tip:"Từ nhiều âm tiết có một âm tiết đọc mạnh hơn. Đổi dạng từ có thể đổi trọng âm: PHOtograph nhưng phoTOgrapher. Bé vỗ tay mạnh ở âm tiết nhấn để nhớ.",pairs:[["PHOtograph","phoTOgrapher"],["SCIence","scienTIFic"],["eLECtric","elecTRICity"],["DIFficult","imPORtant"],["CAMera","comPUter"],["BUTterfly","toMORrow"]],sents:["The photographer took a photograph.","Science is important and interesting."]},
{id:"fl-tr-dr",title:"Cụm phụ âm tr, dr, str (tree – dream – street)",tip:"Đọc liền hai, ba phụ âm, không chèn nguyên âm vào giữa: tree không phải \"tơ-ri\", street không phải \"xơ-tơ-rít\". Đọc chậm từng âm rồi nối nhanh dần.",pairs:[["tree","three"],["dream","drink"],["street","strong"],["train","drain"],["try","dry"],["true","drew"]],sents:["I dream of a strong train.","Try to cross the street carefully."]},
{id:"fl-noi-am",title:"Nối âm (an apple, get up)",tip:"Khi từ trước kết thúc bằng phụ âm và từ sau bắt đầu bằng nguyên âm, người bản xứ đọc nối liền: get up → \"ge-tup\", an orange → \"a-norange\". Nghe máy đọc rồi nhại theo cả cụm.",pairs:[["get up","get"],["turn off","turn"],["an apple","apple"],["look at","look"],["pick it up","pick"],["come in","come"]],sents:["Get up and turn off the light.","Pick up an apple and look at it."]}
];

window.FL_TIPS = [
["Viết nhật ký tiếng Anh 3 câu","Flyers có phần viết đoạn ngắn. Mỗi tối con viết 3 câu về ngày hôm đó (Today I went… I ate… I felt…). Bố mẹ không cần sửa hết lỗi, chỉ khen ý hay và gạch một lỗi để con tự sửa."],
["Kể lại truyện theo tranh","Phần Nói Flyers yêu cầu kể chuyện theo 5 tranh. Sau khi đọc truyện trên trang, che chữ đi rồi nhờ con kể lại theo tranh, dùng then, after that, finally."],
["Đặt câu hỏi Have you ever…?","Chơi trò hỏi nhanh: Have you ever eaten durian? Have you ever been to Ha Long Bay? Con trả lời Yes, I have / No, I haven't và kể thêm một câu. Cách này giúp con quen thì hiện tại hoàn thành."]
];

window.FL_STORIES = [
{id:"fl-phi-hanh-gia",ic:"🚀",title:"Phi hành gia nhí",vi:"Giấc mơ bay vào vũ trụ của Nam",topics:["fl-vu-tru","fl-nghe-nghiep"],s:[
["Nam has always wanted to be an astronaut.","Nam luôn mơ ước làm phi hành gia."],
["One night he looked at the moon through his telescope.","Một đêm cậu ngắm mặt trăng qua kính thiên văn."],
["Then he fell asleep and had a strange dream.","Rồi cậu ngủ thiếp đi và có một giấc mơ lạ."],
["He was flying a rocket to a red planet.","Cậu đang lái tên lửa bay tới một hành tinh màu đỏ."],
["A friendly alien said, \"Welcome to our world!\"","Một người ngoài hành tinh thân thiện nói: \"Chào mừng đến thế giới của chúng tôi!\""],
["When Nam woke up, he decided to study science harder.","Khi tỉnh dậy, Nam quyết định học khoa học chăm hơn."]],
q:[["What has Nam always wanted to be?",["An astronaut","A pilot","A doctor"],0],["What did he look through?",["A telescope","A window","A camera"],0],["What colour was the planet?",["Red","Blue","Green"],0]]},
{id:"fl-hang-dong",ic:"🔦",title:"Khám phá hang động",vi:"Ba bạn nhỏ tìm thấy gì trong hang?",topics:["fl-thien-nhien","fl-do-vat"],s:[
["Last autumn, Lucy and her cousins went camping near a hill.","Mùa thu năm ngoái, Lucy và các anh chị họ đi cắm trại gần một ngọn đồi."],
["They put up their tent and collected some wood.","Các bạn dựng lều và nhặt củi."],
["The next morning they discovered a small cave.","Sáng hôm sau các bạn khám phá ra một hang động nhỏ."],
["It was dark inside, so they used a torch.","Bên trong tối nên các bạn dùng đèn pin."],
["On the wall, there were old pictures of animals.","Trên vách có những bức vẽ con vật rất cổ."],
["They told a scientist, and now the cave is famous!","Các bạn báo cho một nhà khoa học, và giờ hang động đã nổi tiếng!"]],
q:[["When did they go camping?",["Last autumn","Last winter","Last spring"],0],["What did they use in the cave?",["A torch","A candle","A phone"],0],["What was on the wall?",["Old pictures of animals","A map","A clock"],0]]},
{id:"fl-cuoc-thi-ve",ic:"🎨",title:"Cuộc thi vẽ",vi:"Mai vẽ gì để đoạt giải?",topics:["fl-the-thao","fl-tinh-tu"],s:[
["Mai entered a drawing competition in May.","Tháng Năm Mai tham gia một cuộc thi vẽ."],
["The topic was \"Our beautiful environment\".","Chủ đề là \"Môi trường tươi đẹp của chúng ta\"."],
["She drew a clean ocean with dolphins and turtles.","Bạn ấy vẽ đại dương sạch với cá heo và rùa biển."],
["It was difficult, but she practised every day.","Việc đó khó nhưng ngày nào bạn ấy cũng luyện tập."],
["On the last day, the judges said her picture was excellent.","Ngày cuối, ban giám khảo khen bức tranh xuất sắc."],
["Mai won first prize: a gold medal and a big box of paints!","Mai đoạt giải nhất: huy chương vàng và một hộp màu to!"]],
q:[["When was the competition?",["In May","In June","In December"],0],["What did Mai draw?",["A clean ocean","A castle","A rocket"],0],["What prize did she get?",["A gold medal and paints","A bike","A book"],0]]},
{id:"fl-lau-dai",ic:"🏰",title:"Hoàng tử và chiếc chìa khóa",vi:"Hoàng tử mở được cánh cửa bí mật không?",topics:["fl-nghe-nghiep","fl-noi-chon"],s:[
["A long time ago, a young prince lived in a castle.","Ngày xửa ngày xưa, có một hoàng tử trẻ sống trong lâu đài."],
["The king gave him an old silver key.","Nhà vua trao cho chàng một chiếc chìa khóa bạc cũ."],
["\"Don't lose it. It opens a special door,\" said the king.","Nhà vua nói: \"Đừng làm mất. Nó mở một cánh cửa đặc biệt.\""],
["The prince looked for the door for many weeks.","Hoàng tử đi tìm cánh cửa suốt nhiều tuần."],
["Finally he found it behind a picture in the library.","Cuối cùng chàng tìm thấy nó sau một bức tranh trong thư viện."],
["Inside there were thousands of books. The prince became the wisest king!","Bên trong có hàng nghìn cuốn sách. Hoàng tử trở thành vị vua thông thái nhất!"]],
q:[["Where did the prince live?",["In a castle","In a village","In a cave"],0],["What was the key made of?",["Silver","Gold","Wood"],0],["What was behind the door?",["Thousands of books","Gold","A dragon"],0]]},
{id:"fl-chim-canh-cut",ic:"🐧",title:"Chú chim cánh cụt lạc đường",vi:"Pip về được nhà không?",topics:["fl-dong-vat","fl-thang-mua"],s:[
["Pip is a little penguin. He lives where it's always winter.","Pip là một chú chim cánh cụt nhỏ. Chú sống ở nơi lúc nào cũng là mùa đông."],
["One day in January, Pip swam too far and got lost.","Một ngày tháng Một, Pip bơi quá xa và bị lạc."],
["He met an octopus. \"Have you seen my family?\" he asked.","Chú gặp một con bạch tuộc. Chú hỏi: \"Bác có thấy gia đình cháu không?\""],
["\"No, but the eagle might help you,\" said the octopus.","Bạch tuộc đáp: \"Không, nhưng đại bàng có thể giúp cháu đấy.\""],
["The eagle flew high and saw Pip's family on the ice.","Đại bàng bay cao và thấy gia đình Pip trên băng."],
["Pip was home again. He promised never to swim so far!","Pip đã về nhà. Chú hứa sẽ không bao giờ bơi xa như thế nữa!"]],
q:[["When did Pip get lost?",["In January","In July","In October"],0],["Who did Pip meet first?",["An octopus","A swan","A wolf"],0],["Who helped Pip find his family?",["The eagle","The octopus","A fish"],0]]},
{id:"fl-banh-cua-ba",ic:"🍯",title:"Công thức của bà",vi:"Bánh mật ong của bà có gì đặc biệt?",topics:["fl-do-an","fl-thoi-gian"],s:[
["Grandma has the best recipe for honey cake.","Bà có công thức bánh mật ong ngon nhất."],
["Last Sunday, Tom helped her make it for the first time.","Chủ nhật vừa rồi, Tom lần đầu giúp bà làm bánh."],
["They mixed flour, butter, sugar and three eggs.","Hai bà cháu trộn bột mì, bơ, đường và ba quả trứng."],
["Then Grandma added some honey. \"This is the secret!\" she said.","Rồi bà cho thêm mật ong. Bà nói: \"Đây là bí quyết!\""],
["While the cake was cooking, the kitchen smelled wonderful.","Trong lúc bánh đang nướng, cả bếp thơm lừng."],
["Tom has already written the recipe in his diary.","Tom đã chép công thức vào nhật ký rồi."]],
q:[["What is the secret of the cake?",["Honey","Salt","Pepper"],0],["How many eggs did they use?",["Three","Two","Five"],0],["Where did Tom write the recipe?",["In his diary","On the fridge","On his phone"],0]]},
{id:"fl-email-ban",ic:"📧",title:"Thư gửi bạn ở xa",vi:"Lily kể gì trong email?",topics:["fl-lien-lac","fl-quan-ao"],s:[
["Dear Anna, I've just moved to a new city.","Anna thân mến, mình vừa chuyển đến một thành phố mới."],
["My new school has a blue uniform with a white belt.","Trường mới của mình có đồng phục xanh với thắt lưng trắng."],
["I haven't made many friends yet, but my teacher is very kind.","Mình chưa có nhiều bạn, nhưng cô giáo rất tốt bụng."],
["Last week we visited a museum and a post office.","Tuần trước lớp mình đi thăm bảo tàng và bưu điện."],
["I bought a stamp and sent you a postcard. Have you got it?","Mình mua tem và gửi cho bạn một tấm bưu thiếp. Bạn nhận được chưa?"],
["Please write soon! Love, Lily.","Viết thư cho mình sớm nhé! Thương bạn, Lily."]],
q:[["What colour is Lily's uniform?",["Blue","Red","Green"],0],["Who is very kind?",["Her teacher","Her cousin","The manager"],0],["What did Lily send Anna?",["A postcard","A present","A photo"],0]]},
{id:"fl-con-bao",ic:"⛈️",title:"Cơn bão đêm qua",vi:"Gia đình Ben làm gì khi bão đến?",topics:["fl-thien-nhien","fl-dong-tu"],s:[
["Last night there was a terrible storm.","Đêm qua có một cơn bão khủng khiếp."],
["Ben was reading in bed when he heard loud thunder.","Ben đang đọc sách trên giường thì nghe tiếng sấm to."],
["Suddenly the lights went out. Everything was dark.","Bỗng nhiên đèn tắt. Mọi thứ tối om."],
["Dad found a torch and Mum lit some candles.","Bố tìm thấy đèn pin và mẹ thắp mấy cây nến."],
["They sat together and told stories until the storm stopped.","Cả nhà ngồi bên nhau kể chuyện đến khi bão tạnh."],
["\"That was the best evening ever!\" said Ben.","Ben nói: \"Đó là buổi tối tuyệt nhất từ trước đến giờ!\""]],
q:[["What was Ben doing when he heard the thunder?",["Reading in bed","Watching TV","Eating dinner"],0],["What did Dad find?",["A torch","A key","A phone"],0],["How did Ben feel about the evening?",["It was the best","It was terrible","It was boring"],0]]}
];

Object.assign(window.A1_STORY_PICS = window.A1_STORY_PICS || {}, {
"fl-phi-hanh-gia":["night|👦|🚀 ⭐","night|👦 🔭|🌕 ⭐","night|👦 🛏️|💤 ✨","sky|🚀|🪐 ⭐","sky|👽 🧑‍🚀|🪐 👋","school|👦|🧪 📚"],
"fl-hang-dong":["park|👧 👦 👧|⛰️ 🍂","park|⛺ 👧|🪵 🔥","park|👧 👦|🕳️ ⛰️","night|👧 🔦|🕳️","night|🐘 🦌|🖼️ ✨","city|🧑‍🔬 👧|🌟 📸"],
"fl-cuoc-thi-ve":["school|👧|🎨 🏆","school|👧|🌍 ♻️","water|🐬 🐢|🌊 🎨","home|👧 🖌️|🎨 ⏰","stage|🧑‍⚖️ 🖼️|👍 ⭐","stage|👧 🥇|🎨 🎉"],
"fl-lau-dai":["village|🏰|🤴 🌳","home|🤴 👑|🔑","home|👑|🔑 🚪","home|🤴|🔍 ❓","home|🤴 🖼️|🚪 📚","home|🤴 📚|📚 📚"],
"fl-chim-canh-cut":["water|🐧|🧊 ❄️","water|🐧|🌊 😟","water|🐧 🐙|❓","water|🐙|🦅 ☁️","sky|🦅|🐧 🧊","water|🐧 🐧 🐧|❤️ 🧊"],
"fl-banh-cua-ba":["kitchen|👵|🍯 🍰","kitchen|👵 👦|🍳 📜","kitchen|🌾 🧈 🥚|🍬","kitchen|👵 🍯|🤫 ✨","kitchen|🍰|♨️ 😋","home|👦 📔|✏️ 🍰"],
"fl-email-ban":["home|👧 💻|📧 🏙️","school|👧|🥋 🏫","school|👩‍🏫 👧|😊","city|🏛️ 🏤|👧","city|👧 ✉️|🏷️ 📮","home|👧|💌 ❤️"],
"fl-con-bao":["night|🏠|⛈️ ⚡","night|👦 📖|🌩️ 😱","night|👦|🌑 ❓","night|👨 🔦 👩|🕯️","night|👨 👩 👦|🕯️ 📖","home|👦|😄 ☀️"]
});
