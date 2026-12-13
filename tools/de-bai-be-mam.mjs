// Xuất đề bài vẽ bảng hình Bé Mầm Tí Hon (nhiều hình trên một tấm để cắt): npm run de-bai-be-mam
// Kết quả: de-bai-be-mam/bm-1..12.md + tam.json (thứ tự ô cho tools/be-mam-tam.py). Đừng sửa tay các file đó, sửa ở đây.
// Tấm 1–12 (giai đoạn 1, đã vẽ): 61 từ + 42 Vận động. Tấm 13–22: chủ đề giai đoạn 2 (hai chủ đề một tấm từ 2 × 4 và một tấm Vận động 3 × 4).
// Tấm 23–28: hình cho 72 câu vè; tấm 29–31: hình chủ đề (25) + cây Bé Mầm lớn dần (6), đều 3 × 4.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'de-bai-be-mam');
const w = {}; w.window = w; vm.createContext(w);
for (const f of ['vocab-pre.js', 'content-pre.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, 'public/assets/data/pre', f), 'utf8'), w);

// Mô tả từng ô (tiếng Anh, ghép sau câu mở đầu). Người trong hình là nhân vật chung của truyện Bé Mầm.
const D = {
  hello: 'Kim waving one hand hello, big smile, waist-up, facing the viewer',
  goodbye: 'Kim wearing a small backpack, standing at an open wooden door, turning back and waving goodbye',
  friend: 'Kim and her friend Bin (Vietnamese boy, 4, short black hair, light blue T-shirt) standing side by side, arms around each other\'s shoulders, smiling',
  happy: 'close-up face of Kim laughing with a big happy smile',
  sad: 'close-up face of Kim looking a little sad, pouting, one small tear (gentle, not distressing)',
  yes: 'Kim nodding and giving a thumbs up, smiling',
  no: 'Kim shaking her head and holding one palm forward in a clear "no" gesture, mild frown',
  teacher: 'Miss Lan, Kim\'s young preschool teacher (Vietnamese woman, long black hair in a low ponytail, light green blouse), holding an open picture book, smiling, waist-up',
  eye: 'close-up of one of Kim\'s eyes, open, with eyebrow and eyelashes',
  nose: 'close-up of Kim\'s nose, from below the eyes to above the lips',
  mouth: 'close-up of Kim\'s smiling mouth showing lips and small teeth',
  ear: 'close-up side view of Kim\'s ear, a little of her black hair around it',
  hand: 'Kim\'s open hand, palm facing the viewer, five fingers spread',
  foot: 'Kim\'s bare foot, side view, toes visible',
  arm: 'Kim\'s whole arm bent and flexing proudly, from shoulder to hand, pink sleeve',
  leg: 'Kim\'s leg in black trousers rolled up, from hip to bare foot, standing, side view',
  red: 'a red crayon, a red strawberry and a red toy fire truck grouped together, everything red',
  blue: 'a blue crayon, a blue plastic bucket and a blue cap grouped together, everything blue',
  yellow: 'a yellow crayon, a yellow rubber duck and a lemon grouped together, everything yellow',
  green: 'a green crayon, a green leaf and a small green frog grouped together, everything green',
  orange: 'an orange crayon, an orange (fruit) and a carrot grouped together, everything orange',
  purple: 'a purple crayon, a bunch of purple grapes and a purple flower grouped together, everything purple',
  black: 'a black crayon, a closed black umbrella and a pair of small black shoes grouped together, everything black',
  white: 'a white crayon, a white cup and a pair of small white sneakers grouped together, everything white, on a very light grey patch so they stand out',
  mum: 'Kim\'s Mum: young Vietnamese woman, shoulder-length black hair, light yellow blouse, warm smile, waist-up',
  dad: 'Kim\'s Dad: young Vietnamese man, short black hair, light blue shirt, smiling, waist-up',
  baby: 'Kim\'s baby brother, about 1 year old, sitting on a little mat and smiling, white onesie',
  brother: 'Kim\'s big brother Nam, Vietnamese boy about 7, short hair, orange T-shirt, smiling, waist-up',
  sister: 'Kim\'s big sister Mai, Vietnamese girl about 9, long hair in two braids, lilac dress, smiling, waist-up',
  grandma: 'Grandma: grey hair in a bun, light purple áo bà ba, kind smile, waist-up',
  grandpa: 'Grandpa: white hair, round metal-rimmed glasses, white moustache and small goatee, brown shirt, kind smile, waist-up',
  family: 'the whole family together, full bodies, standing close and smiling: Grandpa, Grandma, Mum, Dad, Nam, Mai and Kim holding the baby\'s hand',
  ball: 'a colourful children\'s rubber play ball',
  teddy: 'a soft brown plush teddy bear sitting',
  car: 'a small red toy car, three-quarter view',
  kite: 'a colourful diamond-shaped kite with a long ribbon tail',
  robot: 'a friendly toy robot standing, silver and blue',
  train: 'a wooden toy train with an engine and two carriages',
  balloon: 'one shiny red balloon with a curly string',
  drum: 'a children\'s toy drum with two drumsticks',
  cow: 'a brown cow standing on a little grass',
  pig: 'a pink pig standing on a little grass',
  duck: 'a white farm duck standing',
  chicken: 'a brown hen standing',
  horse: 'a brown horse standing',
  sheep: 'a fluffy white sheep standing on a little grass',
  dog: 'a friendly golden puppy sitting',
  cat: 'a tabby cat sitting',
  apple: 'one shiny red apple with a leaf on the stem',
  banana: 'one ripe yellow banana',
  milk: 'a clear glass full of milk',
  egg: 'one whole brown chicken egg',
  bread: 'a small Vietnamese bánh mì loaf, golden crust',
  rice: 'a small bowl of cooked white rice with a pair of chopsticks resting on it',
  cake: 'a small round cream cake decorated with strawberries',
  water: 'a clear glass of water',
  one: 'exactly ONE ripe orange (fruit)',
  two: 'exactly TWO ripe oranges in one neat row, evenly spaced',
  three: 'exactly THREE ripe oranges in one neat row, evenly spaced',
  four: 'exactly FOUR ripe oranges in one neat row, evenly spaced',
  five: 'exactly FIVE ripe oranges in one neat row, evenly spaced',
  // ----- Giai đoạn 2
  hat: 'a small yellow straw sun hat for a child, with a pink ribbon',
  shoes: 'a pair of small red children\'s shoes',
  shirt: 'a small light blue children\'s T-shirt, laid flat',
  socks: 'a pair of small striped children\'s socks, pink and white',
  sun: 'a bright warm yellow sun with soft rays, no face',
  rain: 'a grey cloud with raindrops falling into a small puddle',
  wind: 'swirling wind lines blowing a few green leaves and bending a small tree',
  cloud: 'one big fluffy white cloud on a small patch of light blue sky',
  bed: 'Kim sitting on a small wooden bed with a pink blanket and a pillow',
  door: 'Kim knocking on a closed blue wooden door (no backpack)',
  chair: 'Kim sitting on a small wooden chair, hands on her knees',
  table: 'Kim crouching under a wooden table, peeking out and smiling',
  soap: 'a bar of pink soap with a few soap bubbles',
  towel: 'a soft folded yellow towel',
  bath: 'Kim sitting in a small bathtub full of bubbles, laughing',
  toothbrush: 'a child\'s pink toothbrush with a little toothpaste',
  bus: 'a big yellow bus, side view',
  bike: 'a small red children\'s bicycle, side view',
  boat: 'a small wooden boat with a white sail on a little blue water',
  plane: 'a white passenger plane flying, a small cloud behind',
  lion: 'a friendly lion with a big golden mane, sitting',
  monkey: 'a cheeky brown monkey hanging from a branch by one arm',
  elephant: 'a grey elephant standing, trunk raised',
  fish: 'a bright orange fish jumping from a little blue water splash',
  mango: 'one ripe yellow mango with a green leaf',
  watermelon: 'half a watermelon and one slice, red flesh with black seeds',
  grapes: 'a bunch of green grapes',
  pineapple: 'one whole pineapple with green spiky leaves',
  circle: 'a simple flat red circle shape',
  square: 'a simple flat blue square shape',
  star: 'a simple flat yellow five-pointed star shape',
  heart: 'a simple flat pink heart shape',
  run: 'Kim running fast, hair flying, motion lines',
  jump: 'Kim jumping over a small puddle',
  swim: 'Kim swimming with a pink float ring in blue water',
  sleep: 'Kim fast asleep, eyes closed, cheek on a pillow, a small moon and stars nearby',
  big: 'Kim standing next to a very big red ball that is taller than her, Kim looking up amazed',
  small: 'Kim holding a tiny red ball on her open palm, looking at it',
  hot: 'Kim fanning her flushed face beside a steaming bowl of soup',
  cold: 'Kim in a warm scarf and woolly hat, shivering, a few snowflakes',
};
// Câu lệnh Vận động: Kim làm động tác (có vệt chuyển động nhẹ), toàn thân trừ khi ghi khác
const T = {
  'Wave your hand.': 'Kim waving one hand high, smiling',
  'Clap your hands.': 'Kim clapping her hands, small motion marks around the hands',
  'Jump!': 'Kim jumping in the air, both feet off the ground, arms up',
  'Sit down.': 'Kim sitting down on a small bamboo stool',
  'Stand up.': 'Kim standing up straight from a small bamboo stool, arms by her sides',
  'Smile!': 'Kim giving a big bright smile, waist-up',
  'Touch your nose.': 'Kim touching her nose with one finger, waist-up',
  'Touch your ears.': 'Kim touching both ears with her hands, waist-up',
  'Open your mouth.': 'Kim opening her mouth wide like saying "aah", waist-up',
  'Close your eyes.': 'Kim with eyes gently closed, calm smile, waist-up',
  'Arms up!': 'Kim raising both arms high above her head',
  'Stamp your feet.': 'Kim stamping her feet, one foot lifted, small dust puffs',
  'Find something red!': 'Kim holding a magnifying glass and pointing happily at a red ball',
  'Find something blue!': 'Kim holding a magnifying glass and pointing happily at a blue bucket',
  'Find something yellow!': 'Kim holding a magnifying glass and pointing happily at a yellow rubber duck',
  'Find something green!': 'Kim holding a magnifying glass and pointing happily at a green leaf',
  'Clap for white!': 'Kim clapping beside a white cup and white sneakers',
  'Hug Mummy!': 'Kim hugging Mum tightly, both smiling',
  'Kiss Daddy!': 'Kim kissing Dad on the cheek, Dad crouching and smiling',
  'High five!': 'Kim giving a high five to her brother Nam',
  'Wave to Grandma.': 'Kim waving to Grandma, Grandma waving back',
  'Rock the baby.': 'Kim gently rocking a baby doll in her arms',
  'Kick the ball!': 'Kim kicking a colourful ball, ball flying forward',
  'Fly the kite!': 'Kim running and holding the string of a colourful kite in the sky',
  'Drive the car. Beep beep!': 'Kim sitting in a small red pedal car, hands on the wheel',
  'Play the drum. Boom boom!': 'Kim playing a toy drum with two drumsticks',
  'Hug your teddy.': 'Kim hugging a brown teddy bear, eyes closed happily',
  'Moo like a cow!': 'Kim with hands cupped at her mouth pretending to moo, a brown cow beside her',
  'Quack like a duck!': 'Kim making a duck beak with her hands, a white duck beside her',
  'Run like a horse!': 'Kim galloping like a horse, a brown horse running beside her',
  'Flap like a chicken!': 'Kim flapping her elbows like wings, a brown hen beside her',
  'Meow like a cat!': 'Kim on hands and knees with a cute cat face, a tabby cat beside her',
  'Eat an apple. Crunch!': 'Kim biting a red apple, waist-up',
  'Drink your milk.': 'Kim drinking a glass of milk, waist-up',
  'Peel the banana.': 'Kim peeling a yellow banana, waist-up',
  'Rub your tummy. Yummy!': 'Kim rubbing her tummy with a happy satisfied face',
  'Blow on the cake!': 'Kim blowing out one candle on a small cream cake',
  'Clap two times.': 'Kim clapping, with exactly TWO small star bursts near her hands',
  'Jump three times.': 'Kim jumping, with exactly THREE small arc lines under her feet',
  'Show me four fingers.': 'Kim holding up exactly FOUR fingers on one hand, waist-up',
  'Touch your nose one time.': 'Kim touching her nose with one finger, one small star burst',
  'Stamp five times.': 'Kim stamping one foot, with exactly FIVE small dust puffs on the ground',
  // ----- Giai đoạn 2
  'Put on your hat.': 'Kim putting a yellow straw hat on her head',
  'Take off your shoes.': 'Kim sitting and pulling off one red shoe',
  'Button your shirt.': 'Kim buttoning a light blue shirt, waist-up',
  'Pull up your socks.': 'Kim bending down pulling up striped socks',
  'Hang up your coat.': 'Kim hanging a small coat on a wall hook, on tiptoe',
  'Wave to the sun!': 'Kim waving up at a bright yellow sun',
  'Hide from the rain!': 'Kim covering her head with her hands under falling raindrops',
  'Blow like the wind!': 'Kim puffing her cheeks and blowing, wind lines and leaves flying',
  'Float like a cloud.': 'Kim with arms spread gently, standing on tiptoe beside a fluffy cloud',
  'Splash in the puddle!': 'Kim in rain boots jumping into a puddle, water splashing',
  'Open the door.': 'Kim opening a blue wooden door wide',
  'Knock on the door.': 'Kim knocking on a closed blue door with her small fist, close view',
  'Sit on the chair.': 'Kim about to sit down on a small wooden chair',
  'Lie on the bed.': 'Kim lying on her back on a bed, arms open, smiling',
  'Hide under the table!': 'Kim hiding under a table with hands over her eyes, giggling',
  'Wash your hands.': 'Kim washing her soapy hands under a tap',
  'Brush your teeth.': 'Kim brushing her teeth with a pink toothbrush, waist-up',
  'Dry your face.': 'Kim drying her face with a yellow towel, waist-up',
  'Splash, splash!': 'Kim in a bathtub splashing water with both hands',
  'Comb your hair.': 'Kim combing her hair with a small comb, waist-up',
  'Drive the bus!': 'Kim pretending to drive, holding an imaginary steering wheel, a small yellow bus behind',
  'Ride the bike!': 'Kim riding a small red bicycle',
  'Row the boat!': 'Kim in a small wooden boat rowing with two oars',
  'Fly like a plane!': 'Kim running with arms spread wide like plane wings',
  'Ring the bell!': 'Kim ringing a small bicycle bell with her thumb, close view',
  'Roar like a lion!': 'Kim making claws with her hands and roaring, a friendly lion beside her',
  'Jump like a monkey!': 'Kim jumping with arms up like a monkey, a small monkey beside her',
  'Stomp like an elephant!': 'Kim stomping with one arm swinging like a trunk, an elephant beside her',
  'Swim like a fish!': 'Kim with palms together wiggling like a fish, an orange fish beside her',
  'Hop like a frog!': 'Kim squatting and hopping like a frog, a green frog beside her',
  'Cut the watermelon.': 'Kim pretending to cut a watermelon with a toy knife, Mum helping',
  'Peel the mango.': 'Kim holding a mango and peeling it, waist-up',
  'Eat the grapes.': 'Kim eating one green grape from a bunch, waist-up',
  'Smell the pineapple.': 'Kim sniffing a pineapple with eyes closed, waist-up',
  'Share with a friend.': 'Kim giving a slice of watermelon to her friend Bin',
  'Draw a circle!': 'Kim drawing a big circle in the air with one finger, a dotted circle path',
  'Draw a square!': 'Kim drawing a square in the air with one finger, a dotted square path',
  'Make a heart with your hands.': 'Kim making a heart shape with both hands, waist-up',
  'Twinkle like a star!': 'Kim opening and closing her hands like twinkling stars, small stars around',
  'Turn around!': 'Kim spinning around, a curved arrow of motion lines around her',
  'Run on the spot!': 'Kim running on the spot, knees up, small motion lines',
  'Jump up high!': 'Kim jumping very high, arms stretched to the sky',
  'Swim, swim, swim!': 'Kim standing and moving her arms in swimming strokes',
  'Sleep… shh!': 'Kim with hands together under her cheek, eyes closed, a finger-to-lips "shh" feeling (no text)',
  'Wake up!': 'Kim stretching her arms and yawning, morning sun',
  'Make yourself big!': 'Kim standing wide with arms and legs spread as big as possible',
  'Make yourself small!': 'Kim curled up small, hugging her knees',
  "It's hot! Fan your face.": 'Kim fanning her face with her hand, a hot sun behind',
  "It's cold! Shiver, shiver!": 'Kim hugging herself and shivering, small snowflakes',
  'Stretch up tall!': 'Kim on tiptoe stretching up tall, arms high',
};

// Vè: mỗi câu một hình minh họa (khóa = <chủ đề gốc bỏ "pre-">-<số câu>), Kim làm theo lời vè
const V = {
  'hello-1': 'Kim waving hello to her friend Bin, both smiling',
  'hello-2': 'Kim with a big happy smile pointing to herself, little sparkles of joy',
  'hello-3': 'Kim waving one hand side to side, motion lines',
  'hello-4': 'Kim waving goodbye to Bin at the school gate, both waving',
  'body-1': 'Kim pointing to her eyes and ears with both hands, waist-up',
  'body-2': 'Kim bending down touching her toes',
  'body-3': 'Kim with arms up high, one foot stamping',
  'body-4': 'Kim proudly showing her whole body, arms wide, three small stars',
  'colours-1': 'a rainbow with Kim under it holding red, yellow, green and blue crayons',
  'colours-2': 'Kim looking through a cardboard tube like a telescope at colourful flowers',
  'colours-3': 'Kim painting with a brush on paper, splashes of orange, purple, black and white',
  'colours-4': 'Kim holding up a bright painting of colourful stars that shine',
  'family-1': 'Mum and Dad holding the baby, smiling, waist-up',
  'family-2': 'Kim hugging her brother Nam and sister Mai, small hearts',
  'family-3': 'Kim hugging Grandma and Grandpa together',
  'family-4': 'the whole family in front of a small Vietnamese house, a big heart above',
  'toys-1': 'a ball, a teddy bear, a toy car and a wooden train on the floor',
  'toys-2': 'Kim and Bin playing happily with toys on a mat',
  'toys-3': 'a kite flying high and Kim playing a toy drum below',
  'toys-4': 'a friendly toy robot holding Kim\'s hand, walking together',
  'farm-1': 'a brown cow mooing, small musical notes',
  'farm-2': 'a white duck quacking beside a pond',
  'farm-3': 'a fluffy sheep and a pink pig standing together, both calling',
  'farm-4': 'Kim and Grandpa clapping in a farmyard with a cow and a duck nearby',
  'food-1': 'Kim crunching an apple, a banana in her other hand',
  'food-2': 'a plate with a boiled egg and a small bánh mì, Kim smiling at it',
  'food-3': 'Kim drinking from a glass, a glass of milk and a glass of water on the table',
  'food-4': 'Kim rubbing her full tummy, very happy',
  'numbers-1': 'Kim holding up one open hand showing five fingers',
  'numbers-2': 'three cute bees flying around a round beehive',
  'numbers-3': 'Kim counting down on her fingers, a few small stars falling',
  'numbers-4': 'Kim jumping happily with confetti',
  'clothes-1': 'Kim wearing a straw hat and red shoes, pointing to her head and feet',
  'clothes-2': 'Kim in a light blue T-shirt and striped socks, standing neatly',
  'clothes-3': 'Kim getting dressed, pulling a T-shirt over her head, clothes around',
  'clothes-4': 'Kim posing proudly in hat, shirt, socks and shoes, arms out "ta-da"',
  'weather-1': 'a bright sun shining over Kim wearing a sun hat',
  'weather-2': 'Kim under a small umbrella, raindrops falling',
  'weather-3': 'Kim holding a pinwheel spinning in the wind, leaves flying',
  'weather-4': 'Kim lying on grass pointing up at fluffy clouds in the sky',
  'house-1': 'Kim knocking on the blue front door of a small house',
  'house-2': 'Kim sitting on a small wooden chair',
  'house-3': 'Kim eating a bowl of rice at a wooden table',
  'house-4': 'Kim asleep in bed under a blanket',
  'bath-1': 'a bar of soap with big soap bubbles, one bubble popping',
  'bath-2': 'Kim splashing in a bubble bath, water drops flying',
  'bath-3': 'Kim wrapped in a yellow towel, drying her hair',
  'bath-4': 'Kim brushing her teeth in front of a small mirror, sparkly clean smile',
  'go-1': 'a yellow bus on a road, Kim waving from the window',
  'go-2': 'Kim riding a red bike, ringing the bell',
  'go-3': 'a small sailing boat on a calm river, Kim and Grandpa in it',
  'go-4': 'a plane flying up into the sky, Kim pointing at it from below',
  'zoo-1': 'a friendly lion roaring, mouth open (not scary)',
  'zoo-2': 'a monkey swinging on a branch, cheeky face',
  'zoo-3': 'an elephant stomping, small dust puffs',
  'zoo-4': 'two orange fish swimming in blue water with bubbles',
  'fruits-1': 'Kim holding a big yellow mango',
  'fruits-2': 'a big round watermelon, one slice cut showing red flesh',
  'fruits-3': 'Kim picking green grapes one by one from a bunch',
  'fruits-4': 'Kim hugging a pineapple, smiling, licking her lips',
  'shapes-1': 'Kim spinning a big red hoop around her waist',
  'shapes-2': 'Kim sitting on a blue square mat on the ground',
  'shapes-3': 'a yellow star twinkling high in a night sky, Kim looking up',
  'shapes-4': 'Kim holding a pink heart-shaped card and waving bye',
  'actions-1': 'Kim running in a park, hair flying',
  'actions-2': 'Kim jumping on the spot, arms up',
  'actions-3': 'Kim swimming with a float ring in a pool',
  'actions-4': 'Kim sleeping peacefully, finger to lips "shh", moon outside',
  'size-1': 'Kim standing beside a very big tree, looking up',
  'size-2': 'a tiny bee sitting on Kim\'s fingertip',
  'size-3': 'a big hot sun, Kim fanning herself',
  'size-4': 'Kim licking an ice cream cone, shivering a little and smiling',
};
// Hình đại diện chủ đề (ô màn chính, sổ sticker, trang bố mẹ) và cây Bé Mầm lớn dần (grow-0..5).
// Hình chủ đề là khung cảnh nhỏ gói cả chủ đề, khác hình từ để bé nhận ra chủ đề.
const C = {
  'pre-hello': 'Kim and Bin waving hello to each other in front of a preschool gate',
  'pre-hello-2': 'Kim giving a thumbs up and Miss Lan smiling beside her',
  'pre-body': 'Kim\'s face close-up with a hand mirror, pointing to her nose',
  'pre-body-2': 'Kim doing a star jump, arms and legs spread',
  'pre-colours': 'a painter\'s palette with red, blue, yellow and green paint, and a brush',
  'pre-colours-2': 'four crayons: orange, purple, black and white, standing in a cup',
  'pre-family': 'Mum, Dad, the baby and Nam together, a small house behind',
  'pre-family-2': 'Grandma and Grandpa with Mai and Kim on a bamboo bench',
  'pre-toys': 'a toy box overflowing with a ball, a teddy bear, a car and a kite',
  'pre-toys-2': 'a toy robot, a wooden train, a red balloon and a drum together',
  'pre-farm': 'a red barn with a cow, a pig, a duck and a hen in front',
  'pre-farm-2': 'a horse, a sheep, a puppy and a cat together on grass',
  'pre-food': 'a basket with an apple, a banana, a glass of milk and an egg',
  'pre-food-2': 'a lunch table with a bowl of rice, bánh mì, a small cake and a glass of water',
  'pre-numbers': 'four colourful wooden building blocks with 1, 2, 3, 4 dots on them (dots, no digits)',
  'pre-clothes': 'a small clothes rack with a hat, a T-shirt, socks and shoes',
  'pre-weather': 'half sunny and half rainy sky with a sun, a cloud and raindrops',
  'pre-house': 'a cosy small Vietnamese house with a blue door and a tiled roof',
  'pre-bath': 'a bathtub full of bubbles with a rubber duck and a toothbrush beside it',
  'pre-go': 'a bus, a bike, a boat and a plane together in a small round scene',
  'pre-zoo': 'a zoo gate with a lion, a monkey and an elephant peeking out',
  'pre-fruits': 'a fruit basket with a mango, grapes, a watermelon slice and a pineapple',
  'pre-shapes': 'a red circle, a blue square, a yellow star and a pink heart as toy blocks',
  'pre-actions': 'Kim running, jumping and swimming shown as three little Kims in a row',
  'pre-size': 'a big elephant next to a tiny mouse, both smiling',
  // Cây đậu xanh 6 giai đoạn: dùng chung cho cây Bé Mầm (Chế độ bé) và biểu tượng khóa A1–C2. Cùng một cây, cùng chậu đất nâu, cùng góc nhìn.
  'grow-0': 'stage 1 seed: three small dry mung beans (shiny green seed coat, tiny white mark) resting on moist brown soil in a small round clay pot',
  'grow-1': 'stage 2 germination: the same pot, one mung bean swollen and split open, a little white root going down and a tiny pale-green hooked shoot coming up',
  'grow-2': 'stage 3 seedling: the same pot, a thin green stem with two round seed leaves opened and the first two small true leaves (trifoliate) on top',
  'grow-3': 'stage 4 mature plant: the same pot, a bushy leafy mung bean plant about knee high, several branches, many green trifoliate leaves, no flowers yet',
  'grow-4': 'stage 5 flowering: the same plant with small pale-yellow flowers in clusters and a few thin young green bean pods',
  'grow-5': 'stage 6 ripe pods: the same plant with long ripe pods turning brown-black, one pod split open showing a row of green mung beans, a few beans in a tiny bowl beside the pot',
};

const slug = (s) => s.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
// Tấm bm-1..12 (giai đoạn 1) đã vẽ xong: giữ nguyên trong tam.json, không xuất lại đề bài.
// Tấm mới: các chủ đề giai đoạn 2 trở đi, hai chủ đề một tấm từ (2 × 4) và một tấm Vận động (3 × 4), đánh số tiếp theo.
const OLD = (() => { try { return JSON.parse(fs.readFileSync(path.join(OUT, 'tam.json'), 'utf8')).filter((s) => +s.f.slice(3) <= 12); } catch { return []; } })();
const units = w.PRE_RAW.filter((t) => (w.PRE_UNITS[t[0]] || {}).stage >= 2)
  .map((t) => ({ id: t[0], name: t[1], words: t[3].trim().split(/\r?\n/).map((l) => l.split('|')).map((p) => ({ en: p[0].trim(), vi: p[2].trim() })) }));
const sheets = [], tprs = [];
for (let i = 0; i < units.length; i += 2) {
  const us = units.slice(i, i + 2), title = us.map((u) => u.name).join(' + ');
  sheets.push({ kind: 'tu', title, cols: 2, rows: 4, cells: us.flatMap((u) => u.words.map((x) => ({ key: x.en, en: x.en, vi: x.vi, d: D[x.en] }))) });
  tprs.push({ kind: 'tpr', title, cols: 3, rows: 4, cells: us.flatMap((u) => w.PRE_UNITS[u.id].tpr.map(([en, vi]) => ({ key: slug(en), en, vi, d: T[en] }))) });
}
sheets.push(...tprs);
// Đợt 3: vè (3 chủ đề gốc một tấm, 4 câu mỗi chủ đề) rồi hình chủ đề + cây Bé Mầm (12 ô một tấm)
const base = w.PRE_RAW.filter((t) => !/-2$/.test(t[0]));
for (let i = 0; i < base.length; i += 3) {
  const bs = base.slice(i, i + 3);
  sheets.push({ kind: 've', title: 'Vè ' + bs.map((t) => t[1].split(' · ')[1]).join(' + '), cols: 3, rows: 4,
    cells: bs.flatMap((t) => w.PRE_UNITS[t[0]].chant.map(([en], k) => { const key = t[0].slice(4) + '-' + (k + 1); return { key, en, vi: t[1].split(' · ')[1], d: V[key] }; })) });
}
const chu = [...w.PRE_RAW.map((t) => ({ key: t[0], en: t[1].split(' · ')[0], vi: t[1].split(' · ')[1] })),
  ...['Hạt giống · A1', 'Nảy mầm · A2', 'Cây con · B1', 'Cây trưởng thành · B2', 'Ra hoa, đậu quả · C1', 'Quả chín · C2'].map((vi, k) => ({ key: 'grow-' + k, en: 'Đậu xanh ' + (k + 1), vi }))];
for (let i = 0; i < chu.length; i += 12)
  sheets.push({ kind: 'chu', title: 'Hình chủ đề ' + (i / 12 + 1), cols: 3, rows: 4, cells: chu.slice(i, i + 12).map((c) => ({ ...c, d: C[c.key] })) });
const miss = sheets.flatMap((s) => s.cells.filter((c) => !c.d).map((c) => c.en));
if (miss.length) { console.log('Thiếu mô tả: ' + miss.join(', ')); process.exit(1); }

fs.mkdirSync(OUT, { recursive: true });
const KN = {
  tu: ['từ vựng', 'Từ', '- Các ô trong tấm phải khác nhau rõ ràng (trò chơi bắt bé chọn 1 trong 2–4 hình).'],
  tpr: ['Vận động', 'Câu lệnh', '- Kim làm động tác thật rõ, dễ bắt chước; được thêm vệt chuyển động nhẹ.'],
  ve: ['vè', 'Câu vè', '- Mỗi ô minh họa đúng một câu vè (hiện cạnh câu đó khi bé đọc theo), cảnh đơn giản, nhân vật to rõ.'],
  chu: ['hình chủ đề', 'Chủ đề', '- Hình chủ đề là khung cảnh nhỏ gói cả chủ đề (ô bấm ở màn chính của bé), dễ nhận ra khi nhỏ cỡ 80px, mỗi ô khác hẳn nhau. Ô "Bé Mầm 1–6" là cây đậu xanh lớn dần (cũng là biểu tượng 6 khóa A1 → C2): cùng một chậu, cùng góc nhìn, đúng hình dạng cây đậu xanh thật (cây thân thảo lá kép ba lá chét, hoa vàng nhạt, quả dài), **không** vẽ thành cây gỗ; nét đơn giản, nhìn rõ khi nhỏ 40px.'],
};
const OPEN = 'Soft, warm picture-book illustration with gentle watercolour texture and rounded shapes (same style as the Bé Mầm Tí Hon stories), for Vietnamese toddlers aged 3–5.';
sheets.forEach((s, i) => {
  const n = OLD.length + i + 1, f = `bm-${n}`, W = 1024, H = 1536, tot = s.cols * s.rows;
  s.f = f;
  const md = `# Bảng hình Bé Mầm ${f}: ${s.title} (${KN[s.kind][0]})

Cách gọi Codex: **"Đọc LENH-BE-MAM-TAM.md và de-bai-be-mam/${f}.md, vẽ tấm ${f}"**.
Lưu **một** ảnh dọc **${W}×${H}** vào \`D:\\VideWeb02\\TiengAnhA1\\image-be-mam\\${f}.png\`.

## Yêu cầu
- Lưới đều **${s.cols} cột × ${s.rows} hàng = ${tot} ô**, đọc trái → phải, trên → dưới, **đúng thứ tự bảng dưới**${s.cells.length < tot ? ` (${s.cells.length} ô có hình, ${tot - s.cells.length} ô cuối để trắng trơn)` : ''}.
- Phong cách: ${OPEN}
- Nhân vật giống hệt mẫu \`mau-nhan-vat/kim-ong.png\` và mô tả trong \`LENH-BE-MAM-TAM.md\`.
- **Đồng bộ phong cách với các tấm đã vẽ**: mở \`D:\\VideWeb02\\TiengAnhA1\\image-be-mam\\bm-1.png\` (từ) và \`bm-9.png\` (Vận động) làm mẫu: cùng nét, màu, ánh sáng, cỡ nhân vật, gương mặt Kim.
- Mỗi ô một hình, đặt giữa ô, chiếm khoảng 75% ô; **nền trắng tinh**, khe trắng rộng (≥ 40px) giữa các ô; không hình nào chạm nhau, không khung viền.
- **Không chữ, không chữ số, không logo** trong ô. Số lượng chỉ thể hiện bằng số đồ vật.
${KN[s.kind][2]}

## Thứ tự ${s.cells.length} ô

| Ô | ${KN[s.kind][1]} | Nghĩa | Vẽ gì (tiếng Anh) |
|---|---|---|---|
${s.cells.map((c, k) => `| ${k + 1} | **${c.en}** | ${c.vi} | ${c.d} |`).join('\n')}
`;
  fs.writeFileSync(path.join(OUT, f + '.md'), md);
});
fs.writeFileSync(path.join(OUT, 'tam.json'), JSON.stringify([...OLD, ...sheets.map((s) => ({ f: s.f, kind: s.kind, cols: s.cols, rows: s.rows, keys: s.cells.map((c) => c.key) }))], null, 1));
console.log(`Đã xuất ${sheets.length} đề bài vào de-bai-be-mam/ (${Object.keys(KN).map((k) => sheets.filter((s) => s.kind === k).length + ' tấm ' + KN[k][0]).join(', ')}).`);
