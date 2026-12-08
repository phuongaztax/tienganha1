/* Nội dung trẻ em Movers (A1): hội thoại, phát âm, mẹo, truyện ngắn (+ tranh), đề thi thử ở exam-mv.js.
   Nạp sau story-pics.js (tranh truyện được thêm vào A1_STORY_PICS). Id bắt đầu bằng mv-. */
window.MV_DIALOGUES = [
{id:"mv-kham-benh",title:"Đi khám bệnh",en:"At the doctor's",a:"Bác sĩ",b:"Minh",lines:[
["A","Hello, Minh. What's the matter?","Chào Minh. Cháu bị sao thế?"],
["B","I've got a headache and a cough.","Cháu bị đau đầu và ho ạ."],
["A","Have you got a temperature?","Cháu có bị sốt không?"],
["B","Yes, I'm very hot.","Có ạ, cháu thấy nóng lắm."],
["A","You must stay in bed and drink lots of water.","Cháu phải nằm nghỉ và uống thật nhiều nước nhé."],
["B","OK. Thank you, doctor.","Vâng. Cháu cảm ơn bác sĩ."]]},
{id:"mv-hoi-duong",title:"Hỏi đường",en:"Where's the library?",a:"Lily",b:"Chú công an",lines:[
["A","Excuse me. Where's the library, please?","Chú ơi cho cháu hỏi. Thư viện ở đâu ạ?"],
["B","Go straight on and turn left at the bank.","Cháu đi thẳng rồi rẽ trái ở ngân hàng."],
["A","Is it next to the cinema?","Có phải ở cạnh rạp chiếu phim không ạ?"],
["B","No, it's opposite the park.","Không, nó ở đối diện công viên."],
["A","Is it far?","Có xa không ạ?"],
["B","No, it's near. Five minutes on foot.","Không, gần thôi. Đi bộ năm phút."]]},
{id:"mv-cuoi-tuan",title:"Cuối tuần qua",en:"Last weekend",a:"Nam",b:"Mai",lines:[
["A","What did you do last weekend, Mai?","Cuối tuần trước bạn làm gì thế Mai?"],
["B","I went to the countryside with my grandparents.","Mình về quê với ông bà."],
["A","Wow! What did you see?","Ồ! Bạn thấy những gì?"],
["B","I saw lots of ducks and a big river.","Mình thấy nhiều vịt và một con sông lớn."],
["A","Did you swim in the river?","Bạn có bơi ở sông không?"],
["B","No, I didn't. I went fishing with Grandpa!","Không. Mình đi câu cá với ông!"]]},
{id:"mv-so-sanh",title:"Ai cao hơn?",en:"Who's taller?",a:"Ben",b:"Hoa",lines:[
["A","Hoa, you're taller than me!","Hoa ơi, bạn cao hơn mình rồi!"],
["B","Yes, but my brother is the tallest in my family.","Ừ, nhưng anh mình mới là người cao nhất nhà."],
["A","Is he older than you?","Anh ấy lớn tuổi hơn bạn à?"],
["B","Yes, he's twelve. He's a very fast runner.","Ừ, anh ấy mười hai tuổi. Anh ấy chạy rất nhanh."],
["A","Is he faster than you?","Anh ấy nhanh hơn bạn à?"],
["B","Yes, but I swim better than him!","Ừ, nhưng mình bơi giỏi hơn anh ấy!"]]},
{id:"mv-thoi-tiet",title:"Thời tiết hôm nay",en:"What's the weather like?",a:"Mẹ",b:"Bin",lines:[
["A","Bin, what's the weather like today?","Bin ơi, hôm nay thời tiết thế nào?"],
["B","It's cloudy and windy.","Trời nhiều mây và có gió ạ."],
["A","Take your jacket. It's going to rain.","Mang áo khoác theo nhé. Trời sắp mưa đấy."],
["B","Can I take my umbrella too?","Con mang cả ô được không ạ?"],
["A","Yes, good idea!","Được, ý hay đấy!"],
["B","Bye, Mum! See you after school.","Con chào mẹ! Tan học gặp mẹ ạ."]]},
{id:"mv-so-thich",title:"Sở thích",en:"What do you like doing?",a:"Tom",b:"An",lines:[
["A","What do you like doing at the weekend?","Cuối tuần bạn thích làm gì?"],
["B","I like skating and playing the guitar.","Mình thích trượt patin và chơi đàn ghi-ta."],
["A","How often do you play the guitar?","Bạn chơi đàn có thường xuyên không?"],
["B","Every day after dinner. What about you?","Ngày nào cũng chơi sau bữa tối. Còn bạn?"],
["A","I love climbing. I go climbing twice a week.","Mình thích leo núi. Mỗi tuần mình đi leo hai lần."],
["B","Cool! Can I come with you next time?","Hay quá! Lần sau mình đi cùng được không?"]]}
];

window.MV_PRON = [
{id:"mv-ed",title:"Đuôi -ed (played, walked, wanted)",tip:"Động từ quá khứ có 3 cách đọc đuôi -ed: /t/ sau âm vô thanh (walked, jumped), /d/ sau âm hữu thanh (played, cleaned), /ɪd/ sau t, d (wanted, painted). Bé đọc chậm cho rõ âm cuối.",pairs:[["walk","walked"],["play","played"],["want","wanted"],["jump","jumped"],["clean","cleaned"],["paint","painted"]],sents:["I walked to the park and played football.","She wanted to paint a picture."]},
{id:"mv-v-w",title:"Âm /v/ và /w/ (vest – west)",tip:"Âm /v/: răng trên chạm nhẹ môi dưới rồi rung. Âm /w/: tròn môi như chữ \"u\" rồi mở ra, răng không chạm môi. Đừng đọc very thành \"wery\".",pairs:[["vest","west"],["vet","wet"],["vine","wine"],["very","worry"],["van","one"],["visit","window"]],sents:["The vet is very wet.","We visit the village in winter."]},
{id:"mv-i-ii",title:"Âm /ɪ/ ngắn và /iː/ dài (ship – sheep)",tip:"Âm /ɪ/ ngắn, gọn, miệng thả lỏng (ship, sit). Âm /iː/ kéo dài, miệng cười căng sang hai bên (sheep, seat). Bé thử kéo dài âm khi thấy chữ ee, ea.",pairs:[["ship","sheep"],["sit","seat"],["fill","feel"],["hill","heel"],["live","leave"],["bin","bean"]],sents:["The sheep is on the ship.","Please sit on this seat."]}
];

window.MV_TIPS = [
["Kể chuyện hôm qua bằng tiếng Anh","Movers bắt đầu học thì quá khứ. Mỗi tối hỏi con 2–3 câu: What did you eat today? Where did you go? Con trả lời ngắn (I ate rice. I went to school.) là đủ."],
["So sánh mọi thứ quanh nhà","Chơi trò so sánh: cầm hai đồ vật và hỏi Which is bigger? Who is taller, Dad or Mum? Con quen dần với -er, -est mà không cần học thuộc quy tắc."],
["Luyện nghe tên riêng và đánh vần","Bài thi Movers có phần nghe đánh vần tên người, tên đường. Hãy đánh vần tên các thành viên trong nhà, tên con vật nuôi bằng tiếng Anh để con quen chữ cái."]
];

window.MV_STORIES = [
{id:"mv-cam-cum",ic:"🤒",title:"Bin bị cảm",vi:"Bin làm gì khi bị ốm?",topics:["mv-suc-khoe","mv-gia-dinh"],s:[
["Yesterday Bin felt ill.","Hôm qua Bin thấy mệt."],
["He had a cough and a temperature.","Cậu bé bị ho và bị sốt."],
["Mum took him to the doctor.","Mẹ đưa cậu đến bác sĩ."],
["The doctor said, \"You must stay in bed.\"","Bác sĩ nói: \"Cháu phải nằm nghỉ.\""],
["Grandma made some hot soup for him.","Bà nấu cho cậu một bát súp nóng."],
["Today Bin feels better. He can go to school!","Hôm nay Bin thấy khỏe hơn. Cậu được đi học rồi!"]],
q:[["What was the matter with Bin?",["A cough and a temperature","A toothache","A stomach-ache"],0],["Who made soup?",["Grandma","Mum","The doctor"],0],["How does Bin feel today?",["Better","Worse","Hungry"],0]]},
{id:"mv-ve-que",ic:"🌾",title:"Về quê",vi:"Mai thấy gì ở quê?",topics:["mv-thien-nhien","mv-dong-vat"],s:[
["Last summer Mai went to the countryside.","Hè năm ngoái Mai về quê."],
["Her grandparents live in a village near a river.","Ông bà bạn ấy sống ở một ngôi làng gần sông."],
["Every morning she fed the ducks and the chickens.","Sáng nào bạn ấy cũng cho vịt và gà ăn."],
["In the afternoon she climbed a hill with her cousin.","Buổi chiều bạn ấy leo đồi cùng anh họ."],
["At night they looked at the stars.","Buổi tối hai anh em ngắm sao."],
["Mai loved the countryside. It was quieter than the city.","Mai rất thích quê. Ở đó yên tĩnh hơn thành phố."]],
q:[["Where do Mai's grandparents live?",["In a village","In the city","At the beach"],0],["What did Mai do every morning?",["Fed the animals","Went swimming","Read books"],0],["Who did she climb the hill with?",["Her cousin","Her dad","Her teacher"],0]]},
{id:"mv-lac-duong",ic:"🗺️",title:"Lạc đường",vi:"Tom tìm đường đến thư viện",topics:["mv-noi-chon","mv-duong-di"],s:[
["Tom wanted to go to the library.","Tom muốn đến thư viện."],
["But he didn't know the way.","Nhưng cậu không biết đường."],
["He asked a police officer for help.","Cậu nhờ một chú công an giúp."],
["\"Go straight on and turn right at the market.\"","\"Đi thẳng rồi rẽ phải ở chợ nhé.\""],
["Tom went past the cinema and the bus station.","Tom đi qua rạp chiếu phim và bến xe buýt."],
["The library was opposite the park. He found it!","Thư viện ở đối diện công viên. Cậu đã tìm thấy!"]],
q:[["Where did Tom want to go?",["The library","The market","The park"],0],["Who helped Tom?",["A police officer","A doctor","His mum"],0],["Where was the library?",["Opposite the park","Next to the cinema","Behind the market"],0]]},
{id:"mv-cuoc-dua",ic:"🏃",title:"Cuộc chạy đua",vi:"Ai chạy nhanh nhất?",topics:["mv-the-thao","mv-tinh-tu"],s:[
["There was a race at school on Friday.","Thứ Sáu ở trường có một cuộc chạy đua."],
["Ben is fast, but Hoa is faster.","Ben chạy nhanh, nhưng Hoa còn nhanh hơn."],
["Lucy is the fastest girl in the class.","Lucy là bạn nữ chạy nhanh nhất lớp."],
["At the start, Ben ran very quickly.","Lúc đầu Ben chạy rất nhanh."],
["Then he fell over and hurt his knee.","Rồi cậu bị ngã và đau đầu gối."],
["Hoa and Lucy stopped and helped him. Everyone clapped!","Hoa và Lucy dừng lại giúp cậu. Mọi người cùng vỗ tay!"]],
q:[["When was the race?",["On Friday","On Sunday","On Monday"],0],["Who is the fastest girl?",["Lucy","Hoa","Mai"],0],["What happened to Ben?",["He fell over","He won","He went home"],0]]},
{id:"mv-mua-bao",ic:"🌧️",title:"Ngày mưa bão",vi:"Cả nhà làm gì khi trời mưa to?",topics:["mv-thoi-tiet","mv-nha-cua"],s:[
["On Saturday it was very windy and wet.","Thứ Bảy trời gió to và mưa ướt."],
["The children couldn't play outside.","Bọn trẻ không ra ngoài chơi được."],
["So they built a tent in the living room.","Thế là chúng dựng một cái lều trong phòng khách."],
["Dad made pancakes in the kitchen.","Bố làm bánh kếp trong bếp."],
["Then the rain stopped and the sun came out.","Rồi mưa tạnh và mặt trời ló ra."],
["They saw a beautiful rainbow from the balcony!","Cả nhà thấy cầu vồng tuyệt đẹp từ ban công!"]],
q:[["What was the weather like on Saturday?",["Windy and wet","Sunny","Snowy"],0],["What did Dad make?",["Pancakes","Soup","Pizza"],0],["What did they see from the balcony?",["A rainbow","A plane","A bird"],0]]},
{id:"mv-nghe-cua-bo",ic:"👨‍🍳",title:"Ước mơ của An",vi:"An muốn làm nghề gì?",topics:["mv-nghe-nghiep","mv-do-an"],s:[
["An's dad is a cook in a restaurant.","Bố của An là đầu bếp ở một nhà hàng."],
["He gets up early and goes to the market.","Bố dậy sớm và đi chợ."],
["He makes noodles, salad and fish soup.","Bố nấu mì, sa-lát và canh cá."],
["An's mum is a nurse. She helps sick people.","Mẹ An là y tá. Mẹ giúp người ốm."],
["An likes animals. She wants to be a vet.","An thích động vật. Bạn ấy muốn làm bác sĩ thú y."],
["\"Then you can help our dog!\" says Dad.","Bố nói: \"Thế thì con sẽ chữa cho chú chó nhà mình!\""]],
q:[["What is An's dad?",["A cook","A doctor","A farmer"],0],["What is An's mum?",["A nurse","A teacher","A pilot"],0],["What does An want to be?",["A vet","A cook","A singer"],0]]},
{id:"mv-cuop-bien",ic:"🏴‍☠️",title:"Bữa tiệc cướp biển",vi:"Các bạn hóa trang thành gì?",topics:["mv-quan-ao","mv-so-dem"],s:[
["It was Sam's tenth birthday party.","Đó là tiệc sinh nhật lần thứ mười của Sam."],
["All the children wore pirate clothes.","Các bạn nhỏ đều mặc đồ cướp biển."],
["Sam had a black hat and a big belt.","Sam đội mũ đen và đeo thắt lưng to."],
["His sister wore a striped T-shirt and a scarf.","Em gái cậu mặc áo phông kẻ sọc và quàng khăn."],
["They looked for treasure in the garden.","Các bạn đi tìm kho báu trong vườn."],
["The first child to find it was Lily. It was a box of chocolates!","Người đầu tiên tìm ra là Lily. Đó là một hộp sô-cô-la!"]],
q:[["How old is Sam now?",["Ten","Nine","Twelve"],0],["What did the children wear?",["Pirate clothes","School uniform","Pyjamas"],0],["What was the treasure?",["Chocolates","Money","Toys"],0]]},
{id:"mv-cho-lac",ic:"🐕",title:"Chú chó đi lạc",vi:"Cả nhà tìm chú chó Max",topics:["mv-dong-vat","mv-dong-tu"],s:[
["One morning Max the dog wasn't in the garden.","Một buổi sáng chú chó Max không có trong vườn."],
["Lucy looked everywhere, but she couldn't find him.","Lucy tìm khắp nơi nhưng không thấy."],
["She asked her neighbours, \"Have you seen my dog?\"","Bạn ấy hỏi hàng xóm: \"Bác có thấy chó của cháu không?\""],
["Then she heard a noise behind the shop.","Rồi bạn ấy nghe thấy tiếng động sau cửa hàng."],
["Max was there with three little puppies!","Max ở đó cùng ba chú cún con!"],
["Lucy laughed. Now she has four dogs!","Lucy bật cười. Giờ bạn ấy có bốn con chó!"]],
q:[["Where was Max usually?",["In the garden","In the kitchen","At school"],0],["Where did Lucy find Max?",["Behind the shop","In the park","Under the bed"],0],["How many dogs does Lucy have now?",["Four","Three","One"],0]]}
];

Object.assign(window.A1_STORY_PICS = window.A1_STORY_PICS || {}, {
"mv-cam-cum":["home|👦|🤒 🌡️","home|👦 🤧|🌡️ 🔥","hospital|👩 👦|🏥","hospital|🧑‍⚕️|🛏️ 💊","kitchen|👵 🍲|♨️","school|👦|😊 🎒"],
"mv-ve-que":["village|👧|🚌 🌾","village|👴 👵|🏡 🌊","village|👧 🦆 🐔|🌾","village|👧 👦|⛰️ 🌳","night|👧 👦|⭐ 🌙","village|👧|❤️ 🌾"],
"mv-lac-duong":["city|👦|📚 ❓","street|👦|🤔 🗺️","street|👮 👦|❓","street|👮|⬆️ ➡️","city|👦|🎬 🚌","park|👦 🏛️|📚 🌳"],
"mv-cuoc-dua":["school|🏃 🏃‍♀️|🏁","school|👦 👧|💨","school|👧|🥇 💨","school|🏃|💨 💨","school|👦 🤕|🩹","school|👧 👦 👧|👏 ❤️"],
"mv-mua-bao":["rain|🏠|🌧️ 💨","rain|👦 👧|🪟 😞","home|⛺ 👦 👧|🛋️","kitchen|👨 🥞|🍳","sky|☀️|🌤️","sky|🌈 👨 👦 👧|☀️"],
"mv-nghe-cua-bo":["kitchen|👨‍🍳|🍽️","market|👨‍🍳|🐟 🥦","kitchen|🍜 🥗|🍲","hospital|👩‍⚕️|🏥 ❤️","home|👧 🐕|🐈 🐰","home|👨 👧 🐕|😄"],
"mv-cuop-bien":["party|👦|🎂 🔟","party|👦 👧 👦|🏴‍☠️","party|👦 🎩|⚫","party|👧 🧣|👕","park|👦 👧|🗺️ 🔍","park|👧 🎁|🍫 🎉"],
"mv-cho-lac":["home|🏡|❓ 🐕","street|👧|🔍 😟","street|👧 👵|❓","market|👧|👂 🏪","street|🐕 🐶 🐶 🐶|❤️","home|👧 🐕 🐶|😄"]
});
