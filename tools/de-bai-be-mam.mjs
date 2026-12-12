// Xuất đề bài vẽ bảng hình Bé Mầm Tí Hon (nhiều hình trên một tấm để cắt): npm run de-bai-be-mam
// Kết quả: de-bai-be-mam/bm-1..12.md + tam.json (thứ tự ô cho tools/be-mam-tam.py). Đừng sửa tay các file đó, sửa ở đây.
// Tấm 1–8: 61 từ vựng (mỗi chủ đề một tấm, lưới 2 cột × 4 hàng); tấm 9–12: 42 câu lệnh Vận động (hai chủ đề một tấm, lưới 3 × 4).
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
};

const slug = (s) => s.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
const units = w.PRE_RAW.map((t) => ({ id: t[0], name: t[1], words: t[3].trim().split(/\r?\n/).map((l) => l.split('|')).map((p) => ({ en: p[0].trim(), vi: p[2].trim() })) }));
const sheets = [];
units.forEach((u) => sheets.push({ kind: 'tu', title: u.name, cols: 2, rows: 4, cells: u.words.map((x) => ({ key: x.en, en: x.en, vi: x.vi, d: D[x.en] })) }));
for (let i = 0; i < units.length; i += 2) {
  const us = units.slice(i, i + 2);
  sheets.push({ kind: 'tpr', title: us.map((u) => u.name).join(' + '), cols: 3, rows: 4,
    cells: us.flatMap((u) => w.PRE_UNITS[u.id].tpr.map(([en, vi]) => ({ key: slug(en), en, vi, d: T[en] }))) });
}
const miss = sheets.flatMap((s) => s.cells.filter((c) => !c.d).map((c) => c.en));
if (miss.length) { console.log('Thiếu mô tả: ' + miss.join(', ')); process.exit(1); }

fs.mkdirSync(OUT, { recursive: true });
const OPEN = 'Soft, warm picture-book illustration with gentle watercolour texture and rounded shapes (same style as the Bé Mầm Tí Hon stories), for Vietnamese toddlers aged 3–5.';
sheets.forEach((s, i) => {
  const n = i + 1, f = `bm-${n}`, W = 1024, H = 1536, tot = s.cols * s.rows;
  s.f = f;
  const md = `# Bảng hình Bé Mầm ${f}: ${s.title} (${s.kind === 'tu' ? 'từ vựng' : 'Vận động'})

Cách gọi Codex: **"Đọc LENH-BE-MAM-TAM.md và de-bai-be-mam/${f}.md, vẽ tấm ${f}"**.
Lưu **một** ảnh dọc **${W}×${H}** vào \`D:\\VideWeb02\\TiengAnhA1\\image-be-mam\\${f}.png\`.

## Yêu cầu
- Lưới đều **${s.cols} cột × ${s.rows} hàng = ${tot} ô**, đọc trái → phải, trên → dưới, **đúng thứ tự bảng dưới**${s.cells.length < tot ? ` (${s.cells.length} ô có hình, ${tot - s.cells.length} ô cuối để trắng trơn)` : ''}.
- Phong cách: ${OPEN}
- Nhân vật giống hệt mẫu \`mau-nhan-vat/kim-ong.png\` và mô tả trong \`LENH-BE-MAM-TAM.md\`.
- Mỗi ô một hình, đặt giữa ô, chiếm khoảng 75% ô; **nền trắng tinh**, khe trắng rộng (≥ 40px) giữa các ô; không hình nào chạm nhau, không khung viền.
- **Không chữ, không chữ số, không logo** trong ô. Số lượng chỉ thể hiện bằng số đồ vật.
${s.kind === 'tu' ? '- Các ô trong tấm phải khác nhau rõ ràng (trò chơi bắt bé chọn 1 trong 2–4 hình).' : '- Kim làm động tác thật rõ, dễ bắt chước; được thêm vệt chuyển động nhẹ.'}

## Thứ tự ${s.cells.length} ô

| Ô | ${s.kind === 'tu' ? 'Từ' : 'Câu lệnh'} | Nghĩa | Vẽ gì (tiếng Anh) |
|---|---|---|---|
${s.cells.map((c, k) => `| ${k + 1} | **${c.en}** | ${c.vi} | ${c.d} |`).join('\n')}
`;
  fs.writeFileSync(path.join(OUT, f + '.md'), md);
});
fs.writeFileSync(path.join(OUT, 'tam.json'), JSON.stringify(sheets.map((s) => ({ f: s.f, kind: s.kind, cols: s.cols, rows: s.rows, keys: s.cells.map((c) => c.key) })), null, 1));
console.log(`Đã xuất ${sheets.length} đề bài vào de-bai-be-mam/ (${sheets.filter((s) => s.kind === 'tu').length} tấm từ, ${sheets.filter((s) => s.kind === 'tpr').length} tấm Vận động).`);
