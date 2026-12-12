/* Bé Mầm Tí Hon (Pre-Starters): hoạt động của từng chủ đề (từ vựng ở vocab-pre.js, cùng id).
   Giai đoạn: PRE_STAGES. Mỗi chủ đề (PRE_UNITS[id]):
   - stage: giai đoạn (1 Nghe và chỉ, 2 Nghe và làm, 3 Âm và chữ)
   - chant: bài vè tự viết [[câu, emoji minh họa]], đọc có nhịp
   - tpr: câu lệnh vận động [[tiếng Anh, tiếng Việt cho bố mẹ, emoji, kiểu động tác của Bé Mầm: jump|clap|wave|shake|nod|spin|stretch|bounce]]
   - tips: gợi ý "Chơi ngoài màn hình" cho bố mẹ
   - scene (không bắt buộc): tranh khám phá Codex vẽ {img, spots: {từ: [x%, y%, bán kính %]}}; chưa có thì web tự ghép cảnh bằng hình 3D. */
window.PRE_STAGES = [
  { n: 1, name: 'Nghe và chỉ', age: '3+', desc: 'Bé nghe từ rồi chỉ đúng hình; nghe vè, làm theo động tác.' },
  { n: 2, name: 'Nghe và làm', age: '3½+', desc: 'Bé làm theo câu lệnh, ghép hai từ (red ball), nghe âm đầu.' },
  { n: 3, name: 'Âm và chữ', age: '4+', desc: 'Bé nhận âm đầu và mặt chữ theo 5 nhóm s a t p, i n m d, g o c k, ck e u r, h b f l.' }
];

window.PRE_UNITS = {
  'pre-hello': { stage: 1,
    chant: [['Hello, hello, how are you?', '🙋'], ["I'm happy, happy, how about you?", '😊'], ['Wave, wave, wave your hand,', '👋'], ['Goodbye, goodbye, see you again!', '🤝']],
    tpr: [['Wave your hand.', 'Vẫy tay', '👋', 'wave'], ['Clap your hands.', 'Vỗ tay', '👏', 'clap'], ['Jump!', 'Nhảy lên', '🤸', 'jump'], ['Sit down.', 'Ngồi xuống', '🪑', 'nod'], ['Stand up.', 'Đứng lên', '🧍', 'stretch'], ['Smile!', 'Cười thật tươi', '😊', 'bounce']],
    tips: ['Mỗi sáng chào bé "Hello!", tối đi ngủ chào "Goodnight!". Bé chưa nói theo cũng không sao, cứ để bé nghe nhiều lần.',
      'Trò "Vui hay buồn": bố mẹ làm mặt vui hoặc buồn, hỏi "Happy or sad?" để bé chỉ vào mặt bố mẹ hoặc nói theo.',
      'Khi bé đồng ý, nói giúp bé "Yes!" kèm giơ ngón cái; khi không đồng ý thì "No!" kèm lắc đầu.'] },
  'pre-body': { stage: 1,
    chant: [['Eyes and ears, a mouth, a nose,', '👀'], ['Clap my hands and touch my toes,', '👏'], ['Arms up high and stamp my feet,', '💪'], ['My body, my body, one, two, three!', '🎉']],
    tpr: [['Touch your nose.', 'Chạm vào mũi', '👃', 'nod'], ['Touch your ears.', 'Chạm vào tai', '👂', 'shake'], ['Open your mouth.', 'Há miệng', '👄', 'bounce'], ['Close your eyes.', 'Nhắm mắt', '😌', 'nod'], ['Arms up!', 'Giơ tay lên cao', '🙌', 'stretch'], ['Stamp your feet.', 'Dậm chân', '🦶', 'jump']],
    tips: ['Trò "Simon says": bố mẹ nói "Touch your nose!" rồi cùng chạm mũi, đổi dần sang ears, mouth, eyes.',
      'Lúc tắm cho bé, gọi tên từng bộ phận khi kỳ cọ: "Wash your hands, wash your feet!"'] },
  'pre-colours': { stage: 1,
    chant: [['Red and yellow, green and blue,', '🌈'], ['I see colours, how about you?', '👀'], ['Orange, purple, black and white,', '🎨'], ['Colours, colours, shining bright!', '✨']],
    tpr: [['Find something red!', 'Tìm một đồ vật màu đỏ trong nhà', '🔴', 'spin'], ['Find something blue!', 'Tìm đồ màu xanh dương', '🔵', 'spin'], ['Find something yellow!', 'Tìm đồ màu vàng', '🟡', 'spin'], ['Find something green!', 'Tìm đồ màu xanh lá', '🟢', 'spin'], ['Clap for white!', 'Vỗ tay khi thấy màu trắng', '👏', 'clap']],
    tips: ['Khi đi dạo hoặc đi chợ, chỉ đồ vật và hỏi "What colour?", rồi nói giúp bé: "Red!", "Green!".',
      'Lúc xếp quần áo, đồ chơi: cùng bé chia thành từng đống theo màu và gọi tên màu.',
      'Cho bé tô màu tranh ở mục Tô màu và nghe tên màu tiếng Anh.'] },
  'pre-family': { stage: 1,
    chant: [['Mummy, Daddy, baby too,', '👩'], ['Sister, brother, I love you!', '💞'], ['Grandma, Grandpa, hug, hug, hug,', '🤗'], ['My family, I love you so much!', '🏡']],
    tpr: [['Hug Mummy!', 'Ôm mẹ', '🤗', 'bounce'], ['Kiss Daddy!', 'Thơm bố', '😘', 'nod'], ['High five!', 'Đập tay', '🙌', 'clap'], ['Wave to Grandma.', 'Vẫy tay chào bà', '👋', 'wave'], ['Rock the baby.', 'Ru em bé', '👶', 'shake']],
    tips: ['Xem ảnh gia đình cùng bé: chỉ từng người và hỏi "Who is this?", rồi nói giúp "Mummy!", "Grandpa!".',
      'Gọi video cho ông bà: dạy bé chào "Hello, Grandma!" trước khi nói chuyện.'] },
  'pre-toys': { stage: 1,
    chant: [['Ball and teddy, car and train,', '🧸'], ["Let's play, let's play, again, again!", '🎉'], ['Up goes the kite, boom goes the drum,', '🪁'], ['Toys, toys, play with me, come!', '🤖']],
    tpr: [['Kick the ball!', 'Giả vờ đá bóng', '⚽', 'jump'], ['Fly the kite!', 'Giả vờ thả diều, tay giơ cao', '🪁', 'stretch'], ['Drive the car. Beep beep!', 'Giả vờ lái ô tô', '🚗', 'shake'], ['Play the drum. Boom boom!', 'Gõ trống trên đùi', '🥁', 'clap'], ['Hug your teddy.', 'Ôm gấu bông', '🧸', 'bounce']],
    tips: ['Lúc dọn đồ chơi, nói "Put the ball in the box!" và cùng bé cất từng món.',
      'Trò "Đâu rồi?": giấu một món đồ chơi sau lưng, hỏi "Where is the teddy?" rồi đưa ra "Here it is!".'] },
  'pre-farm': { stage: 1,
    chant: [['The cow says moo, moo, moo,', '🐄'], ['The duck says quack, quack, quack,', '🦆'], ['The sheep says baa, the pig says oink,', '🐑'], ['On the farm we clap, clap, clap!', '👏']],
    tpr: [['Moo like a cow!', 'Kêu "moo" như con bò', '🐄', 'nod'], ['Quack like a duck!', 'Kêu "quack" và đi lạch bạch như vịt', '🦆', 'shake'], ['Run like a horse!', 'Chạy tại chỗ như ngựa', '🐴', 'jump'], ['Flap like a chicken!', 'Vỗ cánh như gà', '🐔', 'clap'], ['Meow like a cat!', 'Kêu "meow" như mèo', '🐱', 'bounce']],
    tips: ['Trò "Con gì kêu?": bố mẹ kêu "moo", "quack" để bé đoán con vật rồi nói tên tiếng Anh.',
      'Xem sách tranh con vật: chỉ hình và hỏi "What is it?", "What does the duck say?".'] },
  'pre-food': { stage: 1,
    chant: [['Apple, banana, crunch and munch,', '🍎'], ['Egg and bread, yummy lunch,', '🍞'], ['Milk and water, glug, glug, glug,', '🥛'], ['Yummy, yummy in my tummy!', '😋']],
    tpr: [['Eat an apple. Crunch!', 'Giả vờ cắn táo', '🍎', 'nod'], ['Drink your milk.', 'Giả vờ uống sữa', '🥛', 'stretch'], ['Peel the banana.', 'Giả vờ bóc chuối', '🍌', 'shake'], ['Rub your tummy. Yummy!', 'Xoa bụng, nói "Yummy!"', '😋', 'spin'], ['Blow on the cake!', 'Thổi nến bánh', '🍰', 'bounce']],
    tips: ['Trong bữa ăn, gọi tên món bằng tiếng Anh: "Rice! Egg! Water!", và hỏi "Yummy?".',
      'Chơi bán hàng: bé "mua" trái cây, bố mẹ hỏi "Apple or banana?".'] },
  'pre-numbers': { stage: 1,
    chant: [['One, two, three, four, five,', '🖐️'], ['Bees are buzzing round the hive,', '🐝'], ['Five, four, three, two, one,', '⭐'], ['Counting, counting, so much fun!', '🎉']],
    tpr: [['Clap two times.', 'Vỗ tay 2 lần', '👏', 'clap'], ['Jump three times.', 'Nhảy 3 lần', '🤸', 'jump'], ['Show me four fingers.', 'Giơ 4 ngón tay', '✋', 'stretch'], ['Touch your nose one time.', 'Chạm mũi 1 lần', '👃', 'nod'], ['Stamp five times.', 'Dậm chân 5 lần', '🦶', 'jump']],
    tips: ['Đếm bậc cầu thang khi đi lên: "One, two, three…".',
      'Đếm đồ ăn trên đĩa: "One apple, two apples!". Bé đếm sai cũng không sao, đếm lại cùng bé.'] }
};

/* Hỏi đáp mỗi bài (hoạt động "qa"): mỗi bài chỉ 4 từ (bài 1–2: 4 từ đầu, bài 3–4: 4 từ sau, bài 5: ôn 4 từ trộn hai nhóm).
   PRE_QA[chủ đề] = [câu hỏi tiếng Anh, câu hỏi tiếng Việt cho bố mẹ, {từ: [câu trả lời tiếng Anh, tiếng Việt]}]: cùng một câu hỏi, trả lời theo từng từ. */
window.PRE_QA = {
  'pre-hello': ['What do you say?', 'Con nói gì nào?', { hello: ['Hello!', 'Xin chào!'], goodbye: ['Goodbye!', 'Tạm biệt!'], friend: ['You are my friend!', 'Bạn là bạn của mình!'],
    happy: ["I'm happy!", 'Con vui lắm!'], sad: ["I'm sad.", 'Con buồn.'], yes: ['Yes, please!', 'Vâng ạ!'], no: ['No, thank you.', 'Không, cảm ơn.'], teacher: ['Hello, teacher!', 'Con chào cô ạ!'] }],
  'pre-body': ['What is this?', 'Đây là gì?', { eye: ["It's my eye.", 'Đây là mắt của con.'], nose: ["It's my nose.", 'Đây là mũi của con.'], mouth: ["It's my mouth.", 'Đây là miệng của con.'],
    ear: ["It's my ear.", 'Đây là tai của con.'], hand: ["It's my hand.", 'Đây là bàn tay của con.'], foot: ["It's my foot.", 'Đây là bàn chân của con.'], arm: ["It's my arm.", 'Đây là cánh tay của con.'], leg: ["It's my leg.", 'Đây là chân của con.'] }],
  'pre-colours': ['What colour is it?', 'Màu gì đây?', { red: ["It's red.", 'Màu đỏ.'], blue: ["It's blue.", 'Màu xanh dương.'], yellow: ["It's yellow.", 'Màu vàng.'], green: ["It's green.", 'Màu xanh lá.'],
    orange: ["It's orange.", 'Màu cam.'], purple: ["It's purple.", 'Màu tím.'], black: ["It's black.", 'Màu đen.'], white: ["It's white.", 'Màu trắng.'] }],
  'pre-family': ['Who is this?', 'Đây là ai?', { mum: ['This is my mum.', 'Đây là mẹ của con.'], dad: ['This is my dad.', 'Đây là bố của con.'], baby: ['This is my baby.', 'Đây là em bé của con.'],
    brother: ['This is my brother.', 'Đây là anh/em trai của con.'], sister: ['This is my sister.', 'Đây là chị/em gái của con.'], grandma: ['This is my grandma.', 'Đây là bà của con.'],
    grandpa: ['This is my grandpa.', 'Đây là ông của con.'], family: ['This is my family.', 'Đây là gia đình của con.'] }],
  'pre-toys': ['What is it?', 'Đây là gì?', { ball: ["It's a ball.", 'Đây là quả bóng.'], teddy: ["It's a teddy.", 'Đây là gấu bông.'], car: ["It's a car.", 'Đây là ô tô.'], kite: ["It's a kite.", 'Đây là con diều.'],
    robot: ["It's a robot.", 'Đây là rô-bốt.'], train: ["It's a train.", 'Đây là tàu hỏa.'], balloon: ["It's a balloon.", 'Đây là bóng bay.'], drum: ["It's a drum.", 'Đây là cái trống.'] }],
  'pre-farm': ['What is it?', 'Con gì đây?', { cow: ["It's a cow.", 'Con bò.'], pig: ["It's a pig.", 'Con lợn.'], duck: ["It's a duck.", 'Con vịt.'], chicken: ["It's a chicken.", 'Con gà.'],
    horse: ["It's a horse.", 'Con ngựa.'], sheep: ["It's a sheep.", 'Con cừu.'], dog: ["It's a dog.", 'Con chó.'], cat: ["It's a cat.", 'Con mèo.'] }],
  'pre-food': ['What do you like?', 'Con thích gì?', { apple: ['I like apples.', 'Con thích táo.'], banana: ['I like bananas.', 'Con thích chuối.'], milk: ['I like milk.', 'Con thích sữa.'], egg: ['I like eggs.', 'Con thích trứng.'],
    bread: ['I like bread.', 'Con thích bánh mì.'], rice: ['I like rice.', 'Con thích cơm.'], cake: ['I like cake.', 'Con thích bánh ngọt.'], water: ['I like water.', 'Con thích nước.'] }],
  'pre-numbers': ['How many?', 'Có mấy cái?', { one: ['One!', 'Một!'], two: ['Two!', 'Hai!'], three: ['Three!', 'Ba!'], four: ['Four!', 'Bốn!'], five: ['Five!', 'Năm!'] }]
};
// Chủ đề <id>-2 (nửa sau, 4 từ) dùng chung vè, vận động, gợi ý, hỏi đáp với chủ đề gốc
(window.PRE_RAW || []).forEach(([id]) => { const b = id.replace(/-2$/, ''); if (b === id) return;
  if (!window.PRE_UNITS[id] && window.PRE_UNITS[b]) window.PRE_UNITS[id] = Object.assign({}, window.PRE_UNITS[b], { scene: undefined });
  if (!window.PRE_QA[id] && window.PRE_QA[b]) window.PRE_QA[id] = window.PRE_QA[b]; });

/* Truyện tranh Bé Mầm: "Kim về quê thăm ông". Mỗi chủ đề một truyện, câu rất ngắn, máy đọc từng trang (nút "Nghe cả truyện").
   Nhân vật: Kim (bé gái 4 tuổi) và ông ngoại ở làng quê Việt Nam. Tranh: Codex vẽ theo de-bai-tranh/pre/, chưa có thì web ghép cảnh 3D (story-pics.js). */
window.PRE_STORIES = [
{id:"pre-kim-chao-ong",ic:"🙋",title:"Kim chào ông",vi:"Kim về quê, chào ông và bạn mới",topics:["pre-hello"],s:[
["Kim goes to Grandpa's house.","Kim về nhà ông ngoại."],
["\"Hello, Grandpa!\" says Kim.","Kim nói: \"Con chào ông!\""],
["\"Hello, Kim! I am so happy!\"","\"Ông chào Kim! Ông vui quá!\""],
["Kim meets a new friend, Bin.","Kim gặp một bạn mới tên là Bin."],
["\"Hello, Bin!\" Bin waves. \"Hello!\"","\"Chào Bin!\" Bin vẫy tay: \"Chào bạn!\""],
["\"Goodbye, Bin!\" Kim is happy.","\"Tạm biệt Bin!\" Kim rất vui."]],
q:[["Who does Kim visit?",["Grandpa","Her teacher","Bin"],0],["Is Kim happy?",["Yes","No"],0]]},
{id:"pre-kim-cham-mui",ic:"👃",title:"Trò chơi chạm mũi",vi:"Ông và Kim chơi trò chạm vào cơ thể",topics:["pre-body"],s:[
["Grandpa and Kim play a game.","Ông và Kim chơi một trò chơi."],
["\"Touch your nose!\" Kim touches her nose.","\"Chạm vào mũi!\" Kim chạm vào mũi."],
["\"Touch your ears!\" Kim touches her ears.","\"Chạm vào tai!\" Kim chạm vào tai."],
["\"Clap your hands!\" Clap, clap, clap!","\"Vỗ tay nào!\" Bốp, bốp, bốp!"],
["\"Stamp your feet!\" Stamp, stamp!","\"Dậm chân nào!\" Thình, thình!"],
["Kim and Grandpa laugh. \"Again!\"","Kim và ông cười vang. \"Chơi nữa đi!\""]],
q:[["What does Kim touch first?",["Her nose","Her foot","Her arm"],0],["What do they play?",["A game","Football","Music"],0]]},
{id:"pre-kim-vuon-mau",ic:"🌈",title:"Khu vườn nhiều màu",vi:"Kim và ông tìm màu sắc trong vườn",topics:["pre-colours"],s:[
["Kim and Grandpa go to the garden.","Kim và ông ra vườn."],
["\"Look, Kim! A red flower.\"","\"Nhìn kìa Kim! Một bông hoa đỏ.\""],
["\"A yellow flower!\" says Kim.","Kim nói: \"Một bông hoa vàng!\""],
["A green frog jumps. Jump, jump!","Một chú ếch xanh nhảy. Nhảy, nhảy!"],
["The sky is blue. The clouds are white.","Bầu trời màu xanh dương. Mây màu trắng."],
["\"I like colours!\" says Kim.","Kim nói: \"Con thích màu sắc!\""]],
q:[["What colour is the frog?",["Green","Red","Blue"],0],["What colour is the sky?",["Blue","Yellow","Black"],0]]},
{id:"pre-kim-anh-gia-dinh",ic:"🏡",title:"Cuốn ảnh gia đình",vi:"Ông cho Kim xem ảnh cả nhà",topics:["pre-family"],s:[
["Grandpa has a big photo book.","Ông có một cuốn ảnh to."],
["\"Who is this?\" \"It's Mum!\"","\"Ai đây?\" \"Là mẹ ạ!\""],
["\"Who is this?\" \"It's Dad!\"","\"Ai đây?\" \"Là bố ạ!\""],
["\"And this is baby Kim!\" Kim laughs.","\"Còn đây là em bé Kim!\" Kim bật cười."],
["Grandma comes. \"Hello, Grandma!\"","Bà đi tới. \"Con chào bà!\""],
["\"I love my family!\" says Kim.","Kim nói: \"Con yêu gia đình mình!\""]],
q:[["Who is the baby in the photo?",["Kim","Mum","Grandpa"],0],["Who comes?",["Grandma","Dad","Bin"],0]]},
{id:"pre-kim-con-dieu",ic:"🪁",title:"Con diều của ông",vi:"Ông làm diều tặng Kim",topics:["pre-toys"],s:[
["Grandpa has a present for Kim.","Ông có một món quà cho Kim."],
["\"What's this?\" \"It's a kite!\"","\"Cái gì đây ạ?\" \"Là con diều!\""],
["They fly the kite. Up, up, up!","Hai ông cháu thả diều. Lên, lên, lên cao!"],
["Kim has a red ball, too.","Kim còn có một quả bóng đỏ."],
["The dog runs to the ball. Woof!","Chú chó chạy tới quả bóng. Gâu!"],
["\"Thank you, Grandpa!\"","\"Con cảm ơn ông!\""]],
q:[["What is the present?",["A kite","A car","A teddy"],0],["What colour is the ball?",["Red","Blue","Green"],0]]},
{id:"pre-kim-con-gi-day",ic:"🐄",title:"Ông ơi, con gì đây?",vi:"Kim hỏi ông tên các con vật trong vườn nhà",topics:["pre-farm"],s:[
["Grandpa has many animals.","Ông có nhiều con vật."],
["\"Grandpa, what's this?\" \"It's a cow.\" Moo!","\"Ông ơi, con gì đây?\" \"Con bò đấy.\" Ụm bò!"],
["\"What's this?\" \"It's a duck.\" Quack, quack!","\"Con gì đây?\" \"Con vịt đấy.\" Cạp, cạp!"],
["\"What's this?\" \"It's a pig.\" Oink, oink!","\"Con gì đây?\" \"Con heo đấy.\" Ụt, ụt!"],
["\"And this?\" \"It's a chicken.\" Cluck, cluck!","\"Còn con này?\" \"Con gà đấy.\" Cục, cục!"],
["The cat sleeps. The dog says, \"Woof!\"","Con mèo ngủ. Con chó kêu: \"Gâu!\""]],
q:[["Who says \"Moo\"?",["The cow","The duck","The pig"],0],["Who says \"Quack\"?",["The duck","The cat","The cow"],0]]},
{id:"pre-kim-bua-trua",ic:"🍚",title:"Bữa trưa ở nhà ông",vi:"Kim ăn trưa cùng ông bà",topics:["pre-food"],s:[
["It's lunch time.","Đến giờ ăn trưa rồi."],
["Grandma makes rice and eggs.","Bà nấu cơm và trứng."],
["Kim eats rice. \"Yummy!\"","Kim ăn cơm. \"Ngon quá!\""],
["Kim drinks water. Grandpa eats a banana.","Kim uống nước. Ông ăn một quả chuối."],
["Then, a big cake!","Sau đó là một cái bánh to!"],
["\"Thank you, Grandma!\" says Kim.","Kim nói: \"Con cảm ơn bà!\""]],
q:[["What does Grandma make?",["Rice and eggs","Bread","Cake"],0],["What does Kim drink?",["Water","Milk","Juice"],0]]},
{id:"pre-kim-dem-ga-con",ic:"🐥",title:"Đếm gà con",vi:"Kim đếm gà con, rồi chào ông về nhà",topics:["pre-numbers"],s:[
["Kim counts the chicks.","Kim đếm đàn gà con."],
["One, two, three chicks!","Một, hai, ba con gà con!"],
["Four, five! Five little chicks.","Bốn, năm! Năm chú gà con."],
["Kim counts the ducks. One, two!","Kim đếm vịt. Một, hai!"],
["Grandpa gives Kim four apples.","Ông cho Kim bốn quả táo."],
["\"Goodbye, Grandpa! See you soon!\"","\"Con chào ông! Hẹn gặp lại ông!\""]],
q:[["How many chicks?",["Five","Two","Three"],0],["How many apples?",["Four","One","Five"],0]]}
];
