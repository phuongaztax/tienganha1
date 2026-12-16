/* Đề thi thử Starters số 9–108: TỰ SINH theo khuôn 9 phần Cambridge Pre A1 Starters (giống đề 1–8), không chép đề thật.
   Nguyên liệu: kho từ có hình (chỉ emoji đã có hình từ vựng), mẫu câu, bài đọc điền từ (READ) và ngân hàng tranh (ST_SCENE_BANK).
   Mỗi đề dùng bộ số ngẫu nhiên cố định theo số đề, nên đề không đổi giữa các lần mở trang.
   CHÚ Ý: sửa/chèn vào giữa các danh sách sẽ làm đổi nội dung đề đã sinh; muốn thêm thì thêm vào CUỐI danh sách.
   Tranh phần "Look and read": part.img = "bank/<id tranh>" → EXAM_IMG.scene["bank/<id>"] (Codex vẽ theo de-bai-de-thi, mô tả ở desc).
   Định dạng đề: xem data/starters/exam-st.js. Nạp sau exam-st-3.js. */
(function () {
  const W = window;
  // ===== Kho từ: từ|emoji|nhóm|số nhiều|loại (u = không đếm được, p = luôn số nhiều)|nghĩa
  const NOUN = `dog|🐶|animal|dogs||con chó
cat|🐱|animal|cats||con mèo
bird|🐦|animal|birds||con chim
fish|🐟|animal|fish||con cá
duck|🦆|animal|ducks||con vịt
horse|🐴|animal|horses||con ngựa
cow|🐮|animal|cows||con bò
frog|🐸|animal|frogs||con ếch
monkey|🐵|animal|monkeys||con khỉ
elephant|🐘|animal|elephants||con voi
giraffe|🦒|animal|giraffes||con hươu cao cổ
crocodile|🐊|animal|crocodiles||con cá sấu
tiger|🐯|animal|tigers||con hổ
snake|🐍|animal|snakes||con rắn
spider|🕷️|animal|spiders||con nhện
chicken|🐔|animal|chickens||con gà
goat|🐐|animal|goats||con dê
sheep|🐑|animal|sheep||con cừu
apple|🍎|food|apples||quả táo
banana|🍌|food|bananas||quả chuối
orange|🍊|food|oranges||quả cam
pear|🍐|food|pears||quả lê
egg|🥚|food|eggs||quả trứng
bread|🍞|food|bread|u|bánh mì
rice|🍚|food|rice|u|cơm
cake|🎂|food|cakes||cái bánh ngọt
ice cream|🍦|food|ice creams||cây kem
burger|🍔|food|burgers||bánh mì kẹp
carrot|🥕|food|carrots||củ cà rốt
ball|⚽|toy|balls||quả bóng
kite|🪁|toy|kites||con diều
teddy bear|🧸|toy|teddy bears||gấu bông
balloon|🎈|toy|balloons||quả bóng bay
car|🚗|transport|cars||chiếc ô tô
bike|🚲|transport|bikes||chiếc xe đạp
bus|🚌|transport|buses||chiếc xe buýt
train|🚂|transport|trains||đoàn tàu
plane|✈️|transport|planes||máy bay
boat|⛵|transport|boats||chiếc thuyền
helicopter|🚁|transport|helicopters||trực thăng
motorbike|🛵|transport|motorbikes||xe máy
dress|👗|clothes|dresses||váy liền
trousers|👖|clothes|trousers|p|quần dài
jacket|🧥|clothes|jackets||áo khoác
hat|👒|clothes|hats||cái mũ
socks|🧦|clothes|socks|p|đôi tất
shoes|👟|clothes|shoes|p|đôi giày
T-shirt|👕|clothes|T-shirts||áo phông
glasses|👓|clothes|glasses|p|kính
watch|⌚|clothes|watches||đồng hồ đeo tay
bag|🎒|clothes|bags||cái cặp
book|📘|school|books||quyển sách
pencil|✏️|school|pencils||cây bút chì
crayon|🖍️|school|crayons||bút sáp màu
pen|🖊️|school|pens||cây bút mực
chair|🪑|home|chairs||cái ghế
bed|🛏️|home|beds||cái giường
mirror|🪞|home|mirrors||cái gương
door|🚪|home|doors||cái cửa
phone|📱|home|phones||điện thoại
piano|🎹|home|pianos||đàn piano
flower|🌼|nature|flowers||bông hoa
tree|🌳|nature|trees||cái cây`.split('\n').map((l) => { const [en, e, cat, pl, t, vi] = l.split('|'); return { en, e, cat, pl, t, vi }; });
  const BY = (c) => NOUN.filter((w) => w.cat === c);
  const art = (w) => w.t === 'u' ? 'some ' + w.en : w.t === 'p' ? w.en : (/^[aeiou]/i.test(w.en) ? 'an ' : 'a ') + w.en;
  const lab = (w) => w.t ? w.en : art(w);
  const isP = (w) => w.t === 'p';
  const GIRL = ['Anna', 'Ann', 'Eva', 'Grace', 'Jill', 'Kim', 'Lucy', 'May', 'Sue', 'Pat', 'Jane', 'Kate', 'Lily'];
  const BOY = ['Alex', 'Ben', 'Bill', 'Dan', 'Hugo', 'Matt', 'Nick', 'Sam', 'Tom', 'Tony', 'Max', 'Tim', 'Jack'];
  const NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  const spellOut = (n) => n.toUpperCase().split('').join(', ');

  // ===== Phần 1: nghe chọn hình. Mẫu câu theo nhóm (w = từ, n = tên người)
  const T1 = {
    animal: [(w) => `Look! The ${w.en} is sleeping.`, (w, n) => `${n} is drawing ${art(w)}.`, (w) => `Where's the ${w.en}? Oh, there it is!`, (w) => `I like the ${w.en} in this book.`, (w) => `Look at the ${w.en}! It's very funny.`],
    food: [(w) => `I'm eating ${art(w)}.`, (w, n) => `${n} likes ${w.pl}.`, (w) => `Can I have ${art(w)}, please?`, (w) => `There's ${art(w)} on the table.`, (w) => `My favourite food is ${w.pl}.`],
    toy: [(w) => `I've got a new ${w.en}.`, (w) => `Let's play with the ${w.en}!`, (w, n) => `${n}'s ${w.en} is in the garden.`, (w) => `Where's my ${w.en}? It's in the box.`],
    transport: [(w) => `Look! A big ${w.en}.`, (w, n) => `${n} is drawing ${art(w)}.`, (w) => `I like this ${w.en}. It's my favourite.`, (w) => `My brother likes the ${w.en} in this picture.`],
    clothes: [(w, n) => `${n} has got ${isP(w) ? 'new ' + w.en : 'a new ' + w.en}.`, (w) => `I don't like ${isP(w) ? 'these' : 'this'} ${w.en}.`, (w) => `Look at my ${w.en}! ${isP(w) ? "They're" : "It's"} new.`, (w) => `Where ${isP(w) ? 'are' : 'is'} my ${w.en}? ${isP(w) ? "They're" : "It's"} on the bed.`],
    school: [(w) => `I've got ${art(w)} in my bag.`, (w) => `Can I have your ${w.en}, please?`, (w) => `There's ${art(w)} on the desk.`, (w, n) => `${n} has got a new ${w.en}.`],
    home: [(w) => `There's ${art(w)} in my bedroom.`, (w) => `Look! The cat is next to the ${w.en}.`, (w) => `We've got a new ${w.en}.`, (w) => `I can see ${art(w)} in this picture.`],
  };
  // câu đặc biệt: [câu, emoji đúng, [emoji khác cùng loại]]
  const SP1 = [
    ['I\'m drinking some milk.', '🥛', ['🧃', '🍞', '🍎']], ['Can I have some orange juice, please?', '🧃', ['🥛', '🍔', '🍌']],
    ['My brother is swimming.', '🏊', ['🚴', '🏃', '😴']], ['Look! She\'s riding her bike.', '🚴', ['🏊', '🏃', '😴']],
    ['Tom is running in the park.', '🏃', ['🏊', '🚴', '😴']], ['Shh! The baby is sleeping.', '😴', ['🏊', '🏃', '🚴']],
    ['Look at the baby! He\'s very small.', '👶', ['👧', '👦', '👵']], ['This is my grandma. She\'s seventy.', '👵', ['👶', '👧', '👦']],
    ['That girl is my sister.', '👧', ['👦', '👵', '👶']], ['This boy is my friend Ben.', '👦', ['👧', '👶', '👵']],
    ['The boy is happy today.', '😄', ['😢', '😴']], ['Oh no! The girl is sad.', '😢', ['😄', '😴']],
    ['I can sing a song.', '🎤', ['🎹', '📘', '⚽']], ['Grandpa is reading a book.', '📖', ['🎤', '🎹', '⚽']],
  ];
  // ===== Phần 3: nghe và tô màu
  const COLS = [['red', '🔴'], ['blue', '🔵'], ['green', '🟢'], ['yellow', '🟡'], ['orange', '🟠'], ['pink', '🩷'], ['purple', '🟣'], ['brown', '🟤'], ['black', '⚫'], ['grey', '🩶']];
  const PAINT = ['⚽ ball', '🪁 kite', '👒 hat', '🚗 car', '🚲 bike', '🚌 bus', '👗 dress', '🎒 bag', '🎈 balloon', '⛵ boat', '🐟 fish', '🐦 bird', '🧸 teddy bear', '👕 T-shirt', '🧥 jacket', '🪑 chair', '🚪 door', '📘 book', '🐱 cat', '🐶 dog'].map((s) => { const i = s.indexOf(' '); return [s.slice(0, i), s.slice(i + 1)]; });
  const T3 = [(x, c) => `Colour the ${x} ${c}.`, (x, c) => `Can you see the ${x}? Colour it ${c}.`, (x, c) => `Now the ${x}. Make it ${c}.`, (x, c) => `And the ${x}? Colour it ${c}, please.`, (x, c) => `Look at the ${x}. Make the ${x} ${c}.`];
  // ===== Phần 2: nghe và viết (đếm): [số nhiều, nghĩa]
  const CNT = NOUN.filter((w) => !w.t && ['animal', 'food', 'toy', 'school'].includes(w.cat) && w.en !== 'ice cream');
  // ===== Phần 9: nói
  const FIXC = [['🍌', 'banana', 'yellow'], ['🐸', 'frog', 'green'], ['🥕', 'carrot', 'orange'], ['🐘', 'elephant', 'grey|gray'], ['🥛', 'milk', 'white'], ['🍊', 'orange', 'orange'], ['🌳', 'tree', 'green|brown|green and brown']];
  const ACT = [['🏊', 'swimming|swim', 'The child is swimming.'], ['🚴', 'riding|ride|riding a bike', 'The child is riding a bike.'], ['🏃', 'running|run', 'The child is running.'], ['😴', 'sleeping|sleep', 'The child is sleeping.']];
  const ME = [['👦', "What's your name?", '*', 'My name is Nam.'], ['👧', 'How old are you?', '*', "I'm seven."], ['🖍️', "What's your favourite colour?", '*', 'My favourite colour is blue.'],
    ['🐶', "What's your favourite animal?", '*', 'My favourite animal is the dog.'], ['🏊', 'Can you swim?', 'yes|no', 'Yes, I can.'], ['🚲', 'Can you ride a bike?', 'yes|no', 'Yes, I can.'],
    ['🐱', 'Have you got a pet?', 'yes|no', 'Yes, I have.'], ['🍦', 'Do you like ice cream?', 'yes|no', 'Yes, I do.'], ['🍌', 'Do you like bananas?', 'yes|no', 'Yes, I do.'],
    ['🥕', 'Do you like carrots?', 'yes|no', "No, I don't."], ['🎂', 'Do you like cake?', 'yes|no', 'Yes, I do.'], ['🏫', "What's the name of your school?", '*', 'My school is Hoa Sen School.'],
    ['⚽', 'Do you like football?', 'yes|no', 'Yes, I do.'], ['🎹', 'Can you play the piano?', 'yes|no', "No, I can't."], ['📘', 'Do you like reading books?', 'yes|no', 'Yes, I do.']];

  // ===== Phần 7: đọc và chọn từ (đáp án đúng viết đầu, views-exam.js tự xoay)
  const READ = [
    ['con cá', [['I\'m a fish. I live in the ___.', 'sea', 'tree', 'kitchen'], ['I can ___ but I can\'t walk.', 'swim', 'read', 'draw'], ['I haven\'t got ___.', 'legs', 'eyes', 'a mouth'], ['My friends are ducks and ___.', 'frogs', 'chairs', 'cakes'], ['Children like ___ me in the water.', 'watching', 'eating', 'wearing']]],
    ['con mèo', [['I\'m a cat. I live in a ___ with a family.', 'house', 'tree', 'bus'], ['I like drinking ___.', 'milk', 'rice', 'paper'], ['I\'ve got four ___ and a long tail.', 'legs', 'arms', 'hands'], ['I sleep on the ___ in the living room.', 'sofa', 'bath', 'board'], ['I don\'t like ___. They are very noisy!', 'dogs', 'apples', 'pencils']]],
    ['con voi', [['I\'m an elephant. I\'m very ___.', 'big', 'small', 'short'], ['I\'m ___ and I\'ve got big ears.', 'grey', 'pink', 'purple'], ['I\'ve got a very long ___.', 'nose', 'foot', 'hand'], ['You can see me at the ___.', 'zoo', 'school', 'shop'], ['I like eating grass and ___.', 'fruit', 'socks', 'clocks']]],
    ['con chim', [['I\'m a bird. I can ___ in the sky.', 'fly', 'swim', 'read'], ['I sleep in a ___.', 'tree', 'car', 'bath'], ['I can ___ beautiful songs.', 'sing', 'eat', 'wear'], ['My ___ is red and blue.', 'body', 'house', 'bus'], ['Children give me ___ in the park.', 'bread', 'shoes', 'pens']]],
    ['con ếch', [['I\'m a frog. I\'m small and ___.', 'green', 'pink', 'white'], ['I can ___ very well.', 'jump', 'draw', 'write'], ['I live next to the ___.', 'water', 'school', 'shop'], ['I like eating ___.', 'spiders', 'cakes', 'rice'], ['I\'ve got big ___ and a big mouth.', 'eyes', 'ears', 'hands']]],
    ['con chó', [['I\'m a dog. I live with a ___.', 'family', 'tiger', 'fish'], ['I like ___ with a ball in the park.', 'playing', 'writing', 'drawing'], ['My favourite food is ___.', 'meat', 'crayons', 'glasses'], ['I can ___ very fast.', 'run', 'read', 'draw'], ['At night I sleep in my small ___.', 'house', 'bag', 'bath']]],
    ['con hươu cao cổ', [['I\'m a giraffe. I\'m yellow and ___.', 'brown', 'blue', 'pink'], ['My legs are very ___.', 'long', 'short', 'small'], ['You can see me at the ___.', 'zoo', 'school', 'beach'], ['I can see the birds in the ___.', 'trees', 'bath', 'box'], ['I can\'t ___.', 'swim', 'eat', 'walk']]],
    ['quả táo', [['I\'m an apple. I\'m a ___.', 'fruit', 'toy', 'pet'], ['I can be red, green or ___.', 'yellow', 'blue', 'black'], ['I live on a ___.', 'tree', 'bus', 'chair'], ['You can eat me for ___.', 'lunch', 'shoes', 'desks'], ['Children put me in their school ___.', 'bags', 'beds', 'baths']]],
    ['quả bóng', [['I\'m a ball. I\'m a ___.', 'toy', 'fruit', 'animal'], ['Children ___ me in the park.', 'kick', 'eat', 'read'], ['Boys and girls play ___ with me.', 'football', 'the piano', 'the guitar'], ['I\'m black and ___.', 'white', 'purple', 'pink'], ['After the game I sleep in a big ___.', 'box', 'cake', 'fish']]],
    ['chiếc xe đạp', [['I\'m a bike. You can ___ me.', 'ride', 'eat', 'read'], ['I go on the ___, not on the sea.', 'street', 'table', 'bed'], ['Children ride me to ___.', 'school', 'the kitchen', 'the bath'], ['My friend Ben is a ___. He rides me every day.', 'boy', 'fish', 'cake'], ['At night I sleep next to the ___.', 'door', 'cake', 'fish']]],
    ['con khỉ', [['I\'m a monkey. I live in the ___.', 'trees', 'sea', 'bath'], ['I\'ve got long ___ and a long tail.', 'arms', 'ears', 'teeth'], ['My favourite fruit is ___.', 'bananas', 'pencils', 'shoes'], ['I can ___ from tree to tree.', 'jump', 'read', 'write'], ['People come to the zoo and ___ at me.', 'look', 'eat', 'sleep']]],
    ['con cá sấu', [['I\'m a crocodile. I\'m long and ___.', 'green', 'pink', 'white'], ['I\'ve got a big mouth and lots of ___.', 'teeth', 'hair', 'books'], ['I like ___ in the water.', 'swimming', 'reading', 'singing'], ['I sleep in the ___ next to the water.', 'sun', 'bed', 'bus'], ['Children are ___ of me!', 'afraid', 'happy', 'clean']]],
    ['con rắn', [['I\'m a snake. I\'m very ___.', 'long', 'old', 'happy'], ['I haven\'t got any ___.', 'legs', 'eyes', 'mouth'], ['I can ___ in the water.', 'swim', 'read', 'sing'], ['I sometimes sleep in a ___.', 'tree', 'bed', 'bus'], ['My body is green and ___.', 'brown', 'pink', 'white']]],
    ['con hổ', [['I\'m a tiger. I\'m orange and ___.', 'black', 'blue', 'pink'], ['I\'m a big ___.', 'cat', 'bird', 'fish'], ['I can ___ very fast.', 'run', 'read', 'sing'], ['I like eating ___.', 'meat', 'ice cream', 'bananas'], ['In the afternoon I ___ under a tree.', 'sleep', 'write', 'cook']]],
    ['con bò', [['I\'m a cow. I live on a ___.', 'farm', 'boat', 'bus'], ['I\'m black and ___.', 'white', 'purple', 'pink'], ['I eat green ___ all day.', 'grass', 'pens', 'socks'], ['Children drink my ___.', 'milk', 'juice', 'water'], ['My friends are ___ and goats.', 'sheep', 'tables', 'cakes']]],
    ['con gà', [['I\'m a chicken. I live on a ___.', 'farm', 'boat', 'plane'], ['I\'ve got two ___.', 'legs', 'tails', 'noses'], ['I give people ___ for breakfast.', 'eggs', 'pens', 'shoes'], ['I like eating ___.', 'rice', 'socks', 'books'], ['In the morning I get up when the ___ comes up.', 'sun', 'bus', 'cake']]],
    ['cái diều', [['I\'m a kite. I\'m a ___.', 'toy', 'fruit', 'pet'], ['I can ___ in the sky.', 'fly', 'swim', 'eat'], ['Children play with me in the ___.', 'park', 'bath', 'kitchen'], ['I\'ve got a very long ___.', 'tail', 'nose', 'arm'], ['When there\'s no wind I sit on the ___.', 'grass', 'cake', 'fish']]],
    ['quả chuối', [['I\'m a banana. I\'m long and ___.', 'yellow', 'blue', 'purple'], ['I\'m a ___.', 'fruit', 'toy', 'bird'], ['Monkeys like ___ me.', 'eating', 'wearing', 'reading'], ['You can put me in your school ___.', 'bag', 'shoe', 'hat'], ['I grow on a big ___.', 'tree', 'bus', 'bed']]],
    ['con vịt', [['I\'m a duck. I can ___ on the water.', 'swim', 'read', 'draw'], ['I\'ve got two ___ and two legs.', 'eyes', 'tails', 'noses'], ['I\'m white and ___.', 'yellow', 'purple', 'pink'], ['Children give me ___ at the park.', 'bread', 'shoes', 'pens'], ['I live next to the ___ with my friends.', 'water', 'school', 'shop']]],
    ['cái giường', [['I\'m a bed. I\'m in the ___.', 'bedroom', 'garden', 'street'], ['Children ___ on me at night.', 'sleep', 'eat', 'swim'], ['There\'s a teddy bear ___ me.', 'on', 'in', 'under'], ['My friend the ___ is next to me. It has got a light.', 'lamp', 'car', 'fish'], ['In the morning the children get ___.', 'up', 'down', 'in']]],
  ];

  // ===== Ngân hàng tranh "Look and read": raw = tranh ghép tạm; desc = mô tả cho Codex (phải khớp mọi câu)
  // yes: câu ĐÚNG với tranh, no: câu SAI, ans: [câu hỏi, đáp án (|)]
  const B = {};
  const S = (id, raw, desc, yes, no, ans) => { B[id] = { raw, desc, yes, no, ans }; };
  S('park-kite', 'park|👧 🪁|🐶 🌳 🌳 ☀️', 'A sunny park: one girl flies a kite; one brown dog runs next to her; exactly TWO trees; the sun in the sky. Do NOT draw: a boy, a ball, birds, rain.',
    ['The girl has got a kite.', 'There is a dog in the park.', 'The sun is in the sky.', 'There are two trees.', 'The dog is next to the girl.'],
    ['The boy is flying a kite.', 'There is a ball in the park.', 'The dog is sleeping.', 'There are three trees.', 'There are birds in the sky.'],
    [['What has the girl got?', 'kite|a kite'], ['What animal is in the park?', 'dog|a dog'], ['How many trees are there?', '2|two']]);
  S('kitchen-dad', 'kitchen|👨 🍳|🥚 🥚 🥚 🥛 🐱', 'A kitchen: a dad (man) cooks at the cooker; exactly THREE eggs on the table; one glass of milk on the table; a cat sits on a chair. Do NOT draw: a woman, bananas, a dog.',
    ['The man is cooking.', 'There are three eggs on the table.', 'There is a glass of milk.', 'The cat is on a chair.', 'Dad is in the kitchen.'],
    ['The woman is cooking.', 'There are bananas on the table.', 'The cat is drinking milk.', 'There are five eggs.', 'There is a dog in the kitchen.'],
    [['Who is cooking?', 'dad|the dad|man|the man|father|daddy'], ['How many eggs are there?', '3|three'], ['Where is the cat?', 'chair|on a chair|on the chair']]);
  S('bedroom-boy', 'home|👦 😴|🧸 🛏️ 🐈', 'A bedroom at night: a boy sleeps in his bed; a brown teddy bear is on the bed next to him; one cat sleeps on the floor; the window shows a dark night sky. Do NOT draw: a girl, a book, a second cat.',
    ['The boy is sleeping.', 'There is a teddy bear on the bed.', 'The cat is on the floor.', 'It is night.'],
    ['The boy is reading.', 'There are two cats.', 'The teddy bear is on the floor.', 'The girl is sleeping.'],
    [['Who is sleeping in the bed?', 'boy|the boy|a boy'], ['What is on the bed?', 'teddy|teddy bear|bear|a teddy bear'], ['Where is the cat?', 'floor|on the floor']]);
  S('beach-ball', 'water|👦 👧|⛵ 🐟 🐟 ☀️', 'A sunny beach: one boy and one girl play with a ball on the sand; one boat on the sea; exactly TWO fish jump out of the water; the sun in the sky. Do NOT draw: a dog, a third child, anyone swimming.',
    ['The children are on the beach.', 'There is a boat on the sea.', 'There are two fish.', 'The children have got a ball.', 'It is sunny.'],
    ['There are three children.', 'The boy is swimming.', 'There is a dog on the beach.', 'There are four fish.', 'It is raining.'],
    [['How many fish are there?', '2|two'], ['What is on the sea?', 'boat|a boat'], ['What have the children got?', 'ball|a ball']]);
  S('zoo-giraffe', 'zoo|👦 👩|🦒 🐘 🐒', 'A zoo: a mum (woman) and a boy look at one giraffe; one elephant drinks water; one monkey sits in a tree eating a banana. Do NOT draw: a tiger, a dad, a second giraffe.',
    ['There is a giraffe.', 'The monkey is in the tree.', 'The monkey has got a banana.', 'The boy is with his mum.', 'The elephant is drinking water.'],
    ['There is a tiger.', 'The elephant is in the tree.', 'The monkey has got an apple.', 'The boy is with his dad.', 'There are two giraffes.'],
    [['Where is the monkey?', 'tree|in the tree|in a tree'], ['What is the monkey eating?', 'banana|a banana'], ['Who is with the boy?', 'mum|his mum|mother|woman|the woman|mummy']]);
  S('class-read', 'school|👩‍🏫 👧 👦|📘 ✏️ 🎒', 'A classroom: a woman teacher stands at the board; a girl reads a book at her desk; a boy writes with a pencil; one school bag on the floor; a clock on the wall (no numbers). Do NOT draw: a man teacher, a dog, a second bag.',
    ['The teacher is a woman.', 'The girl is reading a book.', 'The boy has got a pencil.', 'There is a bag on the floor.', 'There is a clock on the wall.'],
    ['The boy is reading.', 'The teacher is a man.', 'There are two bags.', 'The girl is sleeping.', 'There is a dog in the classroom.'],
    [['What is the girl reading?', 'book|a book'], ['What has the boy got?', 'pencil|a pencil'], ['Where is the bag?', 'floor|on the floor']]);
  S('street-bike', 'street|👧 🚲|🚌 🚗 🌳', 'A town street: a girl rides a red bike; one YELLOW bus; one RED car; one tree. Do NOT draw: a boy, a motorbike, a second bus, a blue car.',
    ['The girl is riding a bike.', 'There is a bus.', 'The car is red.', 'The bus is yellow.', 'There is a tree.'],
    ['The boy is riding a bike.', 'There are two buses.', 'The car is blue.', 'There is a motorbike.', 'The girl is walking.'],
    [['What is the girl riding?', 'bike|a bike'], ['What colour is the bus?', 'yellow'], ['What colour is the car?', 'red']]);
  S('party-cake', 'party|👧 🎂|🎈 🎈 🎈 🎈 🧃 🧃 🐶', 'A birthday party: a girl stands next to a table with a big cake; exactly FOUR balloons; exactly TWO glasses of orange juice on the table; one dog under the table. Do NOT draw: a cat, an ice cream, a boy.',
    ['There is a cake on the table.', 'There are four balloons.', 'The dog is under the table.', 'There are two glasses of juice.'],
    ['There are three balloons.', 'The cat is under the table.', 'There is an ice cream.', 'The boy has got a cake.'],
    [['How many balloons are there?', '4|four'], ['What animal is under the table?', 'dog|a dog'], ['What is on the table?', 'cake|a cake|juice|cake and juice']]);
  S('farm-cow', 'village|👴 🐮|🐔 🐔 🐔 🐐 🐴', 'A farm: a grandpa (old man) stands next to one black-and-white cow; exactly THREE chickens; one goat; one brown horse. Do NOT draw: a sheep, a second cow, a dog.',
    ['There is a cow.', 'Grandpa is next to the cow.', 'There are three chickens.', 'There is a horse.', 'There is a goat.'],
    ['There are two cows.', 'There is a sheep.', 'There are five chickens.', 'The horse is white.', 'There is a dog on the farm.'],
    [['How many chickens are there?', '3|three'], ['Who is next to the cow?', 'grandpa|grandfather|the grandpa|old man|man|the man'], ['What colour is the horse?', 'brown']]);
  S('living-tv', 'home|👧 🐱|🛋️ 📺 🧸', 'A living room: a girl sits on the sofa watching TV; a cat sits on the sofa next to her; one teddy bear on the floor; a lamp. Do NOT draw: a boy, a dog, a second teddy bear.',
    ['The girl is on the sofa.', 'The girl is watching TV.', 'There is a cat.', 'The teddy bear is on the floor.', 'There is a lamp.'],
    ['The girl is drawing.', 'The cat is on the TV.', 'There are two teddy bears.', 'The dog is on the sofa.', 'The boy is watching TV.'],
    [['Where is the girl?', 'sofa|on the sofa'], ['What is the girl watching?', 'tv|the tv|television'], ['What is on the floor?', 'teddy|teddy bear|bear|a teddy bear']]);
  S('garden-grandma', 'park|👵 🌼|🐦 🐦 🐱 🌳', 'A garden: a grandma (old woman) stands next to YELLOW flowers; exactly TWO birds sit in one tree; one cat sits under the tree. Do NOT draw: a grandpa, red flowers, a third bird.',
    ['Grandma is in the garden.', 'The flowers are yellow.', 'There are two birds.', 'The cat is under the tree.'],
    ['The flowers are red.', 'There are three birds.', 'Grandpa is in the garden.', 'The cat is in the tree.'],
    [['Who is in the garden?', 'grandma|grandmother|the grandma|old woman|woman'], ['What colour are the flowers?', 'yellow'], ['How many birds are there?', '2|two']]);
  S('lake-boat', 'water|👨 👦|⛵ 🦆 🦆 🦆 🐸', 'A lake: a dad (man) and a boy sit in a small boat; exactly THREE ducks swim near the boat; one frog sits on a rock. Do NOT draw: a girl, a crocodile, a fourth duck.',
    ['The man and the boy are in a boat.', 'There are three ducks.', 'There is a frog.', 'The frog is on a rock.'],
    ['There are two ducks.', 'The girl is in the boat.', 'The frog is in the boat.', 'There is a crocodile.'],
    [['How many ducks are there?', '3|three'], ['Where is the frog?', 'rock|on a rock|on the rock'], ['What animal is on the rock?', 'frog|a frog']]);
  S('market-fruit', 'market|👩 👦|🍌 🍎 🍊', 'A fruit market: a woman sells fruit: boxes of bananas, apples and oranges; a boy holds one orange. Do NOT draw: carrots, a girl, pears, a man.',
    ['There are apples.', 'The boy has got an orange.', 'There are bananas.', 'The woman is selling fruit.'],
    ['There are carrots.', 'The boy has got an apple.', 'There is a man at the market.', 'There is a girl at the market.'],
    [['What has the boy got?', 'orange|an orange'], ['Who is selling fruit?', 'woman|the woman|a woman'], ['What yellow fruit can you see?', 'banana|bananas']]);
  S('rain-walk', 'rain|👧 👦|🐶 🦆 🌧️', 'A rainy day in the street: a girl and a boy walk in the rain; one dog walks with them; one duck stands in the water on the ground. Do NOT draw: the sun, a cat, a second duck, anyone swimming.',
    ['It is raining.', 'The children are walking.', 'There is a duck.', 'There is a dog.'],
    ['It is sunny.', 'There are two ducks.', 'There is a cat.', 'The girl is swimming.'],
    [['What animal is in the water?', 'duck|a duck'], ['What animal is walking with the children?', 'dog|a dog'], ['How many children are there?', '2|two']]);
  S('park-football', 'park|👦 👦 ⚽|👧 📘 🐶', 'A park: exactly TWO boys play football; a girl sits on the grass reading a book; one dog watches the boys. Do NOT draw: a cat, a third boy, the girl playing football.',
    ['Two boys are playing football.', 'The girl is reading.', 'There is a dog.', 'The girl is sitting on the grass.'],
    ['Three boys are playing football.', 'The girl is playing football.', 'The dog has got the ball.', 'There is a cat.'],
    [['How many boys are there?', '2|two'], ['What are the boys playing?', 'football'], ['What is the girl doing?', 'reading|read|she is reading|reading a book']]);
  S('toys-room', 'home|👦 🚗|⚽ 🪁 🧸 🛏️', 'A boy\'s bedroom: a boy plays with a toy car on the floor; one ball under the bed; one kite on the wall; one teddy bear on the bed. Do NOT draw: a girl, a doll, a second teddy bear.',
    ['The boy has got a car.', 'The ball is under the bed.', 'The teddy bear is on the bed.', 'There is a kite.'],
    ['The ball is on the bed.', 'There are two teddy bears.', 'A girl is playing.', 'There is a doll.'],
    [['Where is the ball?', 'under the bed|under|bed'], ['What is on the bed?', 'teddy|teddy bear|bear|a teddy bear'], ['What is the boy playing with?', 'car|a car']]);
  S('cafe-lunch', 'cafe|👦 👧|🍔 🍦 🧃 🧃', 'A café: a boy eats a burger; a girl eats an ice cream; exactly TWO glasses of juice on the table. Do NOT draw: a cake, a third glass, an adult.',
    ['The boy is eating a burger.', 'The girl has got an ice cream.', 'There are two glasses of juice.'],
    ['The girl is eating a burger.', 'The boy has got an ice cream.', 'There is a cake.', 'There are three glasses.'],
    [['What is the boy eating?', 'burger|a burger'], ['What has the girl got?', 'ice cream|an ice cream'], ['How many glasses are there?', '2|two']]);
  S('station-train', 'travel|👩 👧|🚂 🎒', 'A train station: a mum (woman, hands empty) and a girl wait on the platform; the girl carries a school bag; one train is coming. Do NOT draw: a dad, a plane, a second train.',
    ['There is a train.', 'The girl has got a bag.', 'The girl is with her mum.'],
    ['There is a plane.', 'The girl is with her dad.', 'The mum has got a bag.', 'There are two trains.'],
    [['What is coming?', 'train|a train|the train'], ['What has the girl got?', 'bag|a bag'], ['Who is with the girl?', 'mum|her mum|mother|woman|the woman']]);
  S('sky-plane', 'sky|✈️ 🚁|🐦 🐦 🐦 ☀️', 'A blue sky: one plane, and one helicopter flying next to the plane; exactly THREE birds; the sun. Do NOT draw: a boat, a second plane, rain clouds.',
    ['There is a plane.', 'There is a helicopter.', 'There are three birds.', 'The sun is in the sky.'],
    ['There are two planes.', 'There is a boat.', 'There are five birds.', 'It is raining.'],
    [['How many birds are there?', '3|three'], ['What is next to the plane?', 'helicopter|a helicopter'], ['How many planes are there?', '1|one']]);
  S('zoo-tiger', 'zoo|🐯 🐊|🐍 🌳', 'A zoo: one tiger sleeps on the grass; one crocodile is in the water; one snake is in a tree. Do NOT draw: a lion, a giraffe, a second tiger, people.',
    ['The tiger is sleeping.', 'The crocodile is in the water.', 'The snake is in the tree.'],
    ['The snake is in the water.', 'There are two tigers.', 'There is a giraffe.', 'The crocodile is in the tree.'],
    [['Which animal is sleeping?', 'tiger|the tiger|a tiger'], ['Where is the crocodile?', 'water|in the water'], ['Where is the snake?', 'tree|in the tree|in a tree']]);
  S('bath-baby', 'home|👶 👩|🦆 🪞', 'A bathroom: a baby sits in the bath with one yellow toy duck; the mum (woman) kneels next to the bath; a mirror on the wall. Do NOT draw: a dad, a dog, a second duck.',
    ['The baby is in the bath.', 'There is a duck.', 'Mum is with the baby.', 'There is a mirror.'],
    ['The baby is sleeping.', 'Dad is with the baby.', 'There are two ducks.', 'The dog is in the bath.'],
    [['Where is the baby?', 'bath|in the bath'], ['Who is with the baby?', 'mum|mother|woman|the woman|the mum|mummy'], ['What toy is in the bath?', 'duck|a duck']]);
  S('music-stage', 'stage|👧 🎹|👦 🎤', 'A school music show: a girl plays the piano; a boy sings with a microphone. Only these two children. Do NOT draw: a guitar, a third child.',
    ['The girl is playing the piano.', 'The boy is singing.', 'There are two children.'],
    ['The boy is playing the piano.', 'The girl is singing.', 'There is a guitar.', 'There are three children.'],
    [['What is the girl playing?', 'piano|the piano'], ['What is the boy doing?', 'singing|sing|he is singing'], ['How many children are there?', '2|two']]);
  S('picnic-family', 'park|👨 👩 👶|🍎 🍞', 'A picnic in the park: a dad, a mum and a baby (awake, smiling, on mum\'s legs) sit on the grass; apples and bread on a cloth. Do NOT draw: a cake, a dog, a grandpa.',
    ['The family is in the park.', 'There is some bread.', 'There are apples.', 'The baby is with mum.'],
    ['There is a cake.', 'The baby is sleeping.', 'There is a dog.', 'Grandpa is in the park.'],
    [['Who is with mum?', 'baby|the baby|dad|the dad'], ['What fruit can you see?', 'apple|apples|an apple'], ['Where is the family?', 'park|in the park']]);
  S('class-draw', 'school|👦 👧|🖍️ 🍎 🐟', 'An art class: a boy draws a big red apple with a red crayon; a girl draws a fish; crayons on the desk. Do NOT draw: a dog picture, books, anyone reading.',
    ['The boy is drawing an apple.', 'The girl is drawing a fish.', 'There is a red crayon.'],
    ['The girl is drawing a dog.', 'The boy is reading.', 'The crayons are on the floor.', 'The boy is drawing a banana.'],
    [['What is the boy drawing?', 'apple|an apple'], ['What is the girl drawing?', 'fish|a fish'], ['What colour is the apple?', 'red']]);
  W.ST_SCENE_BANK = B;
  const SC = Object.keys(B);

  // ===== Bộ số ngẫu nhiên cố định (mulberry32) và trợ giúp
  const rng = (seed) => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const mk = (r) => {
    const int = (n) => Math.floor(r() * n), one = (a) => a[int(a.length)];
    const shuf = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = int(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    return { int, one, shuf, take: (a, n) => shuf(a).slice(0, n) };
  };
  const opts3 = (R, right, others) => { const o = R.take(others.filter((x) => x !== right), 2), k = R.int(3); o.splice(k, 0, right); return [o, k]; };

  const build = (no) => {
    const R = mk(rng(no * 7919 + 17)), used = new Set();
    const fresh = (pool) => { const c = R.shuf(pool).find((w) => !used.has(w.en)) || R.one(pool); used.add(c.en); return c; };
    const name = () => R.int(2) ? ['g', R.one(GIRL)] : ['b', R.one(BOY)];
    // Phần 1
    const cats = R.take([...Object.keys(T1), 'sp', 'sp'], 5);
    const p1 = cats.map((c) => {
      if (c === 'sp') { const s = R.shuf(SP1).find((x) => !used.has(x[0])); used.add(s[0]); const [o, k] = opts3(R, s[1], s[2]); return [s[0], o, k]; }
      const w = fresh(BY(c)), [o, k] = opts3(R, w.e, BY(c).map((x) => x.e));
      return [R.one(T1[c])(w, name()[1]), o, k];
    });
    // Phần 2
    const nm = () => { const [g, n] = name(); return R.one([
      [`What's the ${g === 'g' ? 'girl' : 'boy'}'s name? ${g === 'g' ? 'Her' : 'His'} name is ${n}. ${spellOut(n)}.`, n, `Tên bạn ${g === 'g' ? 'gái' : 'trai'} là gì?`],
      [`What's the dog's name? It's ${n}. ${spellOut(n)}.`, n, 'Con chó tên là gì?'],
      [`What's the cat's name? Its name is ${n}. ${spellOut(n)}.`, n, 'Con mèo tên là gì?'],
      [`What's the teacher's name? ${g === 'g' ? 'Her name is Miss' : 'His name is Mr'} ${n}. ${spellOut(n)}.`, `${n}|${g === 'g' ? 'Miss' : 'Mr'} ${n}`, `${g === 'g' ? 'Cô' : 'Thầy'} giáo tên là gì?`],
      [`Who is your new friend? My friend's name is ${n}. ${spellOut(n)}.`, n, 'Bạn mới tên là gì?']]); };
    const age = () => { const [g, n] = name(), a = 4 + R.int(9); return [`How old is ${n}? ${g === 'g' ? 'She' : 'He'} is ${NUM[a]}.`, `${a}|${NUM[a]}`, `${n} mấy tuổi?`]; };
    const cnt = () => { const w = fresh(CNT), c = 2 + R.int(18), [g, n] = name(); return ['school', 'toy', 'food'].includes(w.cat) && R.int(2)
      ? [`How many ${w.pl} has ${n} got? ${g === 'g' ? 'She' : 'He'} has got ${NUM[c]} ${w.pl}.`, `${c}|${NUM[c]}`, `${n} có mấy ${w.vi}?`]
      : [`How many ${w.pl} can you see? I can see ${NUM[c]} ${w.pl}.`, `${c}|${NUM[c]}`, `Bạn nhìn thấy mấy ${w.vi}?`]; };
    const p2 = [nm(), age(), cnt(), nm(), cnt()];
    if (p2[0][1] === p2[3][1]) p2[3] = age();
    // Phần 3
    const objs = R.take(PAINT, 5), cs = R.take(COLS, 5);
    const p3 = objs.map(([e, x], i) => { const c = cs[i], [o, k] = opts3(R, c[1], COLS.map((y) => y[1]).concat('⚪')); return [R.one(T3)(x, c[0]), o, k, e]; });
    // Phần 4
    const t4 = R.shuf([true, true, true, false, false]);
    const p4 = t4.map((ok) => { const w = fresh(NOUN); if (ok) return [w.e, lab(w), true];
      const o = R.one(BY(w.cat).filter((x) => x.en !== w.en)); return [w.e, lab(o), false]; });
    // Phần 5, 8: hai tranh khác nhau
    const s5 = B[SC[(no * 5) % SC.length]], id5 = SC[(no * 5) % SC.length], id8 = SC[(no * 7 + 11) % SC.length], s8 = B[id8];
    const ny = 2 + R.int(2), p5 = R.shuf([...R.take(s5.yes, ny).map((s) => [s, true]), ...R.take(s5.no, 5 - ny).map((s) => [s, false])]);
    const p8 = s8.ans.slice();
    // Phần 6
    const p6 = Array.from({ length: 5 }, () => { const w = fresh(NOUN.filter((x) => /^[a-z]{3,9}$/.test(x.en))); return [w.e, w.en]; });
    // Phần 7
    const rd = READ[(no * 3) % READ.length], p7 = rd[1].map(([s, ...o]) => [s, o, 0]);
    // Phần 9
    const w9 = fresh(NOUN.filter((x) => x.cat !== 'home' || x.en === 'chair'));
    const q1 = isP(w9) ? [w9.e, 'What are these?', w9.en, `They're ${w9.en}.`] : [w9.e, "What's this?", w9.en, w9.t === 'u' ? `It's ${w9.en}.` : `It's ${art(w9)}.`];
    const wc = fresh(CNT), nc = 2 + R.int(5);
    const q2 = [wc.e.repeat(nc), `How many ${wc.pl} are there?`, `${nc}|${NUM[nc]}`, `There are ${NUM[nc]} ${wc.pl}.`];
    let q3;
    if (R.int(2)) { const [e, x, c] = R.one(FIXC); q3 = [e, `What colour is the ${x}?`, c, `It's ${c.split('|')[0]}.`]; }
    else { const [e, a, s] = R.one(ACT); q3 = [e, 'What is the child doing?', a, s]; }
    const p9 = [q1, q2, q3, ...R.take(ME, 2)];
    return { id: 'st-de-' + no, title: 'Đề thi thử số ' + no, gen: 1, parts: [
      { sk: 'L', kind: 'listen-pick', title: 'Listen and choose the picture', vi: 'Nghe và chọn hình đúng.', items: p1 },
      { sk: 'L', kind: 'listen-write', title: 'Listen and write', vi: 'Nghe và viết tên hoặc số.', items: p2 },
      { sk: 'L', kind: 'listen-pick', title: 'Listen and colour', vi: 'Nghe và chọn màu để tô.', items: p3 },
      { sk: 'R', kind: 'look-tick', title: 'Look and read. Is it right?', vi: 'Nhìn hình và đọc. Chữ có đúng với hình không?', items: p4 },
      { sk: 'R', kind: 'yes-no', title: 'Look and read. Write yes or no.', vi: 'Nhìn tranh, đọc câu rồi chọn Yes (đúng) hoặc No (sai).', scene: s5.raw, img: 'bank/' + id5, items: p5 },
      { sk: 'R', kind: 'spell', title: 'Look at the pictures. Write the words.', vi: 'Nhìn hình rồi bấm các chữ cái theo đúng thứ tự.', items: p6 },
      { sk: 'R', kind: 'read-pick', title: 'Read and choose a word', vi: `Đọc đoạn văn về ${rd[0]} và chọn từ đúng.`, items: p7 },
      { sk: 'R', kind: 'answer', title: 'Look at the picture and answer', vi: 'Nhìn tranh và viết MỘT từ để trả lời.', scene: s8.raw, img: 'bank/' + id8, items: p8 },
      { sk: 'S', kind: 'speak', title: 'Speaking', vi: 'Nghe câu hỏi rồi trả lời bằng tiếng Anh (nói vào micro hoặc gõ câu trả lời).', items: p9 },
    ] };
  };
  if (!W.ST_EXAMS) return;
  for (let no = 9; no <= 108; no++) W.ST_EXAMS.push(build(no));
})();
