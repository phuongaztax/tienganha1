/* Bé Mầm Tí Hon (Pre-Starters, bé 3–5 tuổi): từ vựng giai đoạn 1 "Nghe và chỉ".
   Mỗi chủ đề chỉ 4 từ (bé 3–5 tuổi nhớ ít); chủ đề <id>-2 là nửa sau của chủ đề gốc, dùng chung vè, vận động, hỏi đáp (content-pre.js).
   Mỗi dòng: từ|/phiên âm/|nghĩa|câu ví dụ|dịch câu|emoji (bắt buộc có emoji: bé nhận biết từ qua hình).
   Được trùng từ với các trình độ khác (phần lớn từ nằm trong danh sách từ Starters). Hoạt động của từng chủ đề ở content-pre.js. */
window.PRE_RAW = [
  ['pre-hello', 'Hello! · Chào hỏi', '🙋', `
hello|/həˈləʊ/|xin chào|Hello! I'm Mầm.|Xin chào! Mình là Mầm.|🙋
goodbye|/ɡʊdˈbaɪ/|tạm biệt|Goodbye, Mummy!|Tạm biệt mẹ!|👋
friend|/frend/|bạn|You are my friend.|Bạn là bạn của mình.|🤝
happy|/ˈhæpi/|vui|I'm happy!|Mình vui lắm!|😊`],
  ['pre-hello-2', 'Yes or no? · Vâng hay không', '👍', `
sad|/sæd/|buồn|The baby is sad.|Em bé đang buồn.|😢
yes|/jes/|có, vâng|Yes, please!|Vâng ạ!|👍
no|/nəʊ/|không|No, thank you.|Không, cảm ơn.|👎
teacher|/ˈtiːtʃə(r)/|cô giáo, thầy giáo|Hello, teacher!|Chào cô ạ!|🧑‍🏫`],
  ['pre-body', 'My face · Khuôn mặt', '👃', `
eye|/aɪ/|mắt|Close your eyes.|Nhắm mắt lại nào.|👁️
nose|/nəʊz/|mũi|Touch your nose.|Chạm vào mũi nào.|👃
mouth|/maʊθ/|miệng|Open your mouth.|Há miệng ra nào.|👄
ear|/ɪə(r)/|tai|I hear with my ears.|Bé nghe bằng tai.|👂`],
  ['pre-body-2', 'My body · Tay chân', '✋', `
hand|/hænd/|bàn tay|Clap your hands.|Vỗ tay nào.|✋
foot|/fʊt/|bàn chân|Stamp your foot.|Dậm chân nào.|🦶
arm|/ɑːm/|cánh tay|Arms up!|Giơ tay lên!|💪
leg|/leɡ/|cái chân|Shake your legs.|Lắc chân nào.|🦵`],
  ['pre-colours', 'Colours · Màu sắc', '🎨', `
red|/red/|màu đỏ|The apple is red.|Quả táo màu đỏ.|🔴
blue|/bluː/|màu xanh dương|The sky is blue.|Bầu trời màu xanh.|🔵
yellow|/ˈjeləʊ/|màu vàng|The sun is yellow.|Mặt trời màu vàng.|🟡
green|/ɡriːn/|màu xanh lá|The leaf is green.|Chiếc lá màu xanh.|🟢`],
  ['pre-colours-2', 'More colours · Thêm màu', '🟠', `
orange|/ˈɒrɪndʒ/|màu cam|My ball is orange.|Quả bóng của bé màu cam.|🟠
purple|/ˈpɜːpl/|màu tím|I like purple.|Bé thích màu tím.|🟣
black|/blæk/|màu đen|The cat is black.|Con mèo màu đen.|⚫
white|/waɪt/|màu trắng|The milk is white.|Sữa màu trắng.|⚪`],
  ['pre-family', 'My family · Bố mẹ em', '🏡', `
mum|/mʌm/|mẹ|I love my mum.|Bé yêu mẹ.|👩
dad|/dæd/|bố|This is my dad.|Đây là bố của bé.|👨
baby|/ˈbeɪbi/|em bé|The baby is sleeping.|Em bé đang ngủ.|👶
brother|/ˈbrʌðə(r)/|anh trai, em trai|My brother is tall.|Anh trai bé cao lắm.|👦`],
  ['pre-family-2', 'Big family · Đại gia đình', '👵', `
sister|/ˈsɪstə(r)/|chị gái, em gái|My sister can sing.|Chị gái bé hát được.|👧
grandma|/ˈɡrænmɑː/|bà|Hug Grandma!|Ôm bà nào!|👵
grandpa|/ˈɡrænpɑː/|ông|Hello, Grandpa!|Cháu chào ông ạ!|👴
family|/ˈfæməli/|gia đình|This is my family.|Đây là gia đình bé.|🏡`],
  ['pre-toys', 'My toys · Đồ chơi', '🧸', `
ball|/bɔːl/|quả bóng|Kick the ball!|Đá bóng nào!|⚽
teddy|/ˈtedi/|gấu bông|I love my teddy.|Bé yêu gấu bông.|🧸
car|/kɑː(r)/|ô tô|The car goes beep beep.|Ô tô kêu bíp bíp.|🚗
kite|/kaɪt/|cái diều|The kite is flying.|Con diều đang bay.|🪁`],
  ['pre-toys-2', 'More toys · Thêm đồ chơi', '🤖', `
robot|/ˈrəʊbɒt/|người máy|The robot can dance.|Người máy biết nhảy.|🤖
train|/treɪn/|tàu hỏa|Choo choo, the train!|Tu tu, tàu hỏa đây!|🚂
balloon|/bəˈluːn/|bóng bay|A big red balloon.|Một quả bóng bay to màu đỏ.|🎈
drum|/drʌm/|cái trống|Boom, boom, the drum!|Bùm bùm, cái trống!|🥁`],
  ['pre-farm', 'On the farm · Nông trại', '🐄', `
cow|/kaʊ/|con bò|The cow says moo.|Con bò kêu "moo".|🐄
pig|/pɪɡ/|con lợn|The pig says oink.|Con lợn kêu "oink".|🐷
duck|/dʌk/|con vịt|The duck says quack.|Con vịt kêu "quack".|🦆
chicken|/ˈtʃɪkɪn/|con gà|The chicken says cluck.|Con gà kêu "cluck".|🐔`],
  ['pre-farm-2', 'Animal friends · Thú nuôi', '🐴', `
horse|/hɔːs/|con ngựa|The horse can run.|Con ngựa chạy được.|🐴
sheep|/ʃiːp/|con cừu|The sheep says baa.|Con cừu kêu "baa".|🐑
dog|/dɒɡ/|con chó|The dog says woof.|Con chó kêu "gâu gâu".|🐶
cat|/kæt/|con mèo|The cat says meow.|Con mèo kêu "meo meo".|🐱`],
  ['pre-food', 'Yummy! · Đồ ăn', '🍎', `
apple|/ˈæpl/|quả táo|I like apples.|Bé thích táo.|🍎
banana|/bəˈnɑːnə/|quả chuối|A yellow banana.|Một quả chuối vàng.|🍌
milk|/mɪlk/|sữa|Drink your milk.|Uống sữa nào.|🥛
egg|/eɡ/|quả trứng|I eat an egg.|Bé ăn một quả trứng.|🥚`],
  ['pre-food-2', 'Lunch time · Bữa trưa', '🍞', `
bread|/bred/|bánh mì|Bread for breakfast.|Bánh mì cho bữa sáng.|🍞
rice|/raɪs/|cơm|I like rice.|Bé thích ăn cơm.|🍚
cake|/keɪk/|bánh ngọt|Yummy cake!|Bánh ngọt ngon quá!|🍰
water|/ˈwɔːtə(r)/|nước|Drink some water.|Uống chút nước nào.|💧`],
  ['pre-numbers', 'Numbers · Số đếm', '🔢', `
one|/wʌn/|số một|One nose.|Một cái mũi.|1️⃣
two|/tuː/|số hai|Two eyes.|Hai con mắt.|2️⃣
three|/θriː/|số ba|Three ducks.|Ba con vịt.|3️⃣
four|/fɔː(r)/|số bốn|Four legs.|Bốn cái chân.|4️⃣`]
];
