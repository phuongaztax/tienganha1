// Đề bài Codex vẽ hình cho đề thi thử Starters/Movers/Flyers: node tools/de-bai-de-thi.mjs   (npm run de-bai-de-thi)
// - Hình trong câu hỏi (emoji) trùng hình một từ đã vẽ (WORD_IMG) thì dùng lại: tự ghép theo emoji của từ, sửa tay ở OVR.
// - Emoji không có từ tương ứng: Codex vẽ (PIC). Tranh cảnh của phần "Look and read" (scene): Codex vẽ (SCENE).
// Kết quả: de-bai-de-thi/dt-N.md + tam.json (python tools/de-thi-tam.py đọc để cắt và ghi data/chung/exam-img.js).
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

const ROOT = path.dirname(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')));
const DATA = path.join(ROOT, 'public/assets/data');
const OUT = path.join(ROOT, 'de-bai-de-thi');
const ctx = { window: {} }; ctx.window.window = ctx.window; vm.createContext(ctx);
// mọi file đề (gốc + -2, -3 nối bằng push), đúng thứ tự nạp
for (const f of ['chung/word-img.js', 'starters/vocab-st.js', 'movers/vocab-mv.js', 'flyers/vocab-fl.js',
  ...['starters/exam-st', 'movers/exam-mv', 'flyers/exam-fl'].flatMap((b) => [b + '.js', b + '-2.js', b + '-3.js', b + '-bank.js'])])
  if (fs.existsSync(path.join(DATA, f))) vm.runInContext(fs.readFileSync(path.join(DATA, f), 'utf8'), ctx, { filename: f });
const W = ctx.window, WI = W.WORD_IMG;
const n = (e) => String(e).replace(/\uFE0F/g, '').trim();
const SEG = new Intl.Segmenter('en', { granularity: 'grapheme' });
const words = (R) => W[R].flatMap((t) => t[3].trim().split('\n').map((l) => { const p = l.split('|'); return { key: t[0] + '/' + p[0], en: p[0], img: p[5] || '' }; }));
const LV = { st: ['ST_RAW', 'MV_RAW', 'FL_RAW'], mv: ['MV_RAW', 'ST_RAW', 'FL_RAW'], fl: ['FL_RAW', 'ST_RAW', 'MV_RAW'] };

// Sửa tay: emoji → từ tiếng Anh có hình (tìm trong trình độ đó trước), null = giữ hình 3D
const OVR = {
  // ☕ 📰 🎁 🍓 🎸: hình từ vựng tự ghép sai nghĩa (quán cà phê, nhà báo, special, mứt, ban nhạc) → Codex vẽ (PIC)
  st: { '🍎': 'apple', '🪑': 'chair', '👦': 'boy', '📚': 'book', '🌸': 'spring', '☕': null, '📰': null, '🎁': null, '🍓': null, '🎸': null, '🐘': 'elephant', '🐭': 'mouse', '🦁': 'lion', '🧺': 'basket', '🐒': 'monkey', '🐄': 'cow', '🐇': 'rabbit', '🐎': 'horse', '🐳': 'whale', '🐪': 'camel', '🚂': 'train' },
  mv: { '🧤': 'gloves', '🤸': null, '🧑‍🏫': null, '💨': 'wind', '🎟': 'ticket', '🍎': 'apple', '🌷': 'flower', '👕': 't-shirt', '☕': null, '📰': null, '🎁': null, '🍓': null, '🎸': null, '🐘': 'elephant', '🐭': 'mouse', '🦁': 'lion', '🧺': 'basket', '🐒': 'monkey', '🐄': 'cow', '🐇': 'rabbit', '🐎': 'horse', '🐳': 'whale', '🐪': 'camel', '🚂': 'train' },
  fl: { '🌷': null, '🌈': 'rainbow', '🏷': null, '🎨': 'colour', '🍁': 'autumn', '☕': null, '📰': null, '🎁': null, '🍓': null, '🎸': null, '🐘': 'elephant', '🐭': 'mouse', '🦁': 'lion', '🧺': 'basket', '🐒': 'monkey', '🐄': 'cow', '🐇': 'rabbit', '🐎': 'horse', '🐳': 'whale', '🐪': 'camel', '🚂': 'train' },
};
// Hình Codex vẽ mới: emoji → [tên file, mô tả tiếng Anh, nghĩa]
const PIC = {
  '🎣': ['fishing', 'a fishing rod with a small fish hanging on the line, by a little pond', 'đi câu cá'],
  '🍕': ['pizza', 'a whole round pizza with tomato, cheese and a few slices cut', 'bánh pizza'],
  '👨‍🦱': ['curly-hair-boy', 'a Vietnamese teenage boy (about 14) with very curly black hair, smiling, head and shoulders', 'anh trai tóc xoăn'],
  '👨‍🦲': ['bald-man', 'a friendly Vietnamese man (about 40) who is completely bald, smiling, head and shoulders', 'người đàn ông hói'],
  '🥽': ['goggles', 'a pair of blue swimming goggles', 'kính bơi'],
  '📮': ['postbox', 'a red street postbox (mailbox) with a letter slot, no text', 'hòm thư'],
  '📒': ['notebook', 'a yellow school exercise notebook, closed', 'quyển vở'],
  '🌹': ['rose', 'one red rose with green leaves', 'hoa hồng'],
  '🌵': ['cactus', 'a small green cactus in a clay pot', 'cây xương rồng'],
  '🦉': ['owl', 'a brown owl with big round eyes sitting on a branch', 'con cú'],
  '🖱': ['computer-mouse', 'a white computer mouse with a cable', 'chuột máy tính'],
  '🔬': ['microscope', 'a school microscope', 'kính hiển vi'],
  '🪙': ['coins', 'a small stack of shiny gold coins', 'đồng xu'],
  '🚢': ['ship', 'a big white passenger ship on blue water', 'con tàu thủy'],
  '🌤': ['sun-cloud', 'a bright sun partly behind a small white cloud', 'trời nắng có mây'],
  '🎃': ['pumpkin', 'a carved orange Halloween pumpkin lantern with a friendly face', 'bí ngô Halloween'],
  '🧧': ['lucky-money', 'a red Vietnamese Tet lucky-money envelope with gold flower pattern, no text', 'bao lì xì'],
  // Đợt 2 (đề 3–8 và emoji còn lại)
  '☕': ['coffee', 'a white cup of hot coffee on a saucer, a little steam', 'tách cà phê'],
  '📰': ['newspaper', 'a folded newspaper with grey lines and a small picture, no readable text', 'tờ báo'],
  '🎁': ['present', 'a wrapped birthday present box with a red ribbon and bow', 'hộp quà'],
  '🍓': ['strawberry', 'two red strawberries with green leaves', 'quả dâu tây'],
  '🎸': ['guitar', 'an acoustic guitar', 'đàn ghi-ta'],
  '🐭': ['mouse', 'a small white mouse with pink ears', 'con chuột'],
  '🧺': ['basket', 'a woven basket with a handle', 'cái giỏ'],
  '♟': ['chess', 'a chessboard with a few black and white chess pieces', 'cờ vua'],
  '⚓': ['harbour', 'a small harbour with a big ship tied up, a large anchor on the quay', 'bến cảng'],
  '⛽': ['petrol-pump', 'a petrol pump with its hose and nozzle, no text', 'cây xăng'],
  '🃏': ['playing-cards', 'a fan of playing cards held in a hand, simple shapes, no letters or numbers', 'chơi bài'],
  '🌪': ['tornado', 'a grey tornado spinning across a field', 'lốc xoáy'],
  '🌻': ['sunflower', 'one tall yellow sunflower', 'hoa hướng dương'],
  '🍇': ['grapes', 'a bunch of purple grapes', 'chùm nho'],
  '🍉': ['watermelon', 'a whole watermelon and one red slice', 'dưa hấu'],
  '🍋': ['lemon', 'a yellow lemon with a leaf', 'quả chanh vàng'],
  '🍍': ['pineapple', 'a pineapple', 'quả dứa'],
  '🍗': ['chicken-leg', 'a roast chicken leg on a small plate', 'đùi gà'],
  '🍫': ['chocolate', 'a bar of chocolate, partly unwrapped', 'sô-cô-la'],
  '🍰': ['cake-slice', 'a slice of strawberry cream cake on a plate', 'miếng bánh kem'],
  '🎆': ['fireworks', 'colourful fireworks in a night sky', 'pháo hoa'],
  '🎢': ['roller-coaster', 'a roller coaster with a small train of cars on a big loop', 'tàu lượn siêu tốc'],
  '🎨': ['painting', 'a palette with paints and a brush next to a small painting on an easel', 'vẽ tranh'],
  '🎭': ['mask', 'a colourful festival mask with feathers', 'mặt nạ'],
  '🎺': ['trumpet', 'a shiny golden trumpet', 'kèn trumpet'],
  '🎻': ['violin', 'a violin with its bow', 'đàn violin'],
  '🏄': ['surfing', 'a boy surfing on a big blue wave', 'lướt sóng'],
  '🏔': ['mountain', 'a high mountain with snow on top', 'núi cao'],
  '🏮': ['lantern', 'a red Vietnamese Mid-Autumn star lantern, glowing', 'đèn lồng'],
  '🐄': ['cow', 'a black-and-white cow standing on grass', 'con bò'],
  '🐇': ['rabbit', 'a white rabbit', 'con thỏ'],
  '🐉': ['dragon', 'a friendly green cartoon dragon', 'con rồng'],
  '🐎': ['horse', 'a brown horse', 'con ngựa'],
  '🐒': ['monkey', 'a brown monkey sitting', 'con khỉ'],
  '🐚': ['shell', 'a pretty pink seashell on sand', 'vỏ sò'],
  '🐝': ['bee', 'a yellow and black bee flying', 'con ong'],
  '🐞': ['ladybird', 'a red ladybird with black spots on a leaf', 'con bọ rùa'],
  '🐪': ['camel', 'a camel in the desert', 'con lạc đà'],
  '🐳': ['whale', 'a big blue whale spouting water', 'cá voi'],
  '🐿': ['squirrel', 'a red squirrel holding a nut', 'con sóc'],
  '👛': ['purse', 'a small pink purse with a clasp', 'ví nhỏ'],
  '👻': ['ghost', 'a friendly white cartoon ghost, not scary', 'con ma'],
  '📺': ['television', 'a television on a small table, the screen shows a simple landscape', 'ti vi'],
  '📻': ['radio', 'an old-style radio', 'đài radio'],
  '🔔': ['bike-bell', 'a silver bicycle bell on a handlebar', 'chuông xe đạp'],
  '🔥': ['fire', 'a campfire with orange flames and logs', 'lửa'],
  '🕐': ['clock', 'a round wall clock with hands, no numbers', 'đồng hồ treo tường'],
  '🖼': ['picture', 'a framed painting of a landscape', 'bức tranh'],
  '🚂': ['train', 'a red toy-like steam train', 'tàu hỏa'],
  '🚉': ['train-station', 'a train station platform with a train waiting', 'ga tàu'],
  '🚰': ['glass-of-water', 'a clear glass of water (transparent, no colour), same glass shape as the milk and orange juice glasses', 'ly nước lọc'],
  '🛞': ['tyre', 'a black car tyre', 'lốp xe'],
  '🥁': ['drum', 'a red drum with two drumsticks', 'cái trống'],
  '🥭': ['mango', 'a ripe yellow mango', 'quả xoài'],
  '🦐': ['shrimp', 'a pink shrimp', 'con tôm'],
  '🦓': ['zebra', 'a zebra', 'ngựa vằn'],
  '🧑‍🔧': ['mechanic', 'a Vietnamese mechanic in blue overalls holding a spanner', 'thợ sửa xe'],
  '🧙': ['wizard', 'a friendly wizard with a long beard, a blue hat with stars and a wand', 'phù thủy'],
  '🧢': ['cap', 'a blue baseball cap', 'mũ lưỡi trai'],
  '🧭': ['compass', 'a compass with a red needle, no letters', 'la bàn'],
  '🧲': ['magnet', 'a red and silver horseshoe magnet', 'nam châm'],
  '🧹': ['broom', 'a broom', 'cái chổi'],
  '🎄': ['christmas-tree', 'a decorated green Christmas tree with a star, balls and presents underneath', 'cây thông Noel'],
};
// Tranh phần "Look and read": mô tả phải khớp câu hỏi (câu sai thì vật đó KHÔNG có trong tranh)
const SCENE = {
  'st-de-1/4': 'A sunny park. Nam (boy, 7, orange T-shirt) holds a football; a brown dog stands right next to him. A big tree, the sun in the blue sky, and exactly TWO ducks on a small pond. No cat anywhere.',
  'st-de-1/7': 'A kitchen. A Vietnamese mum (pale yellow top) is cooking with a frying pan at the stove. A cat sits on the floor, a glass of milk and a red apple are on the table.',
  'st-de-2/4': 'A living room. A girl (about 7) sits on a sofa, awake and smiling, stroking a cat on her lap. A TV is on a cabinet, a teddy bear sits on the floor. No dog.',
  'st-de-2/7': 'A sunny sea. A boy (Nam, orange T-shirt) sits in a small sailing boat on the sea; fish swim in the clear water below; a bright sun in the sky.',
  'mv-de-1/4': 'A park on a cloudy day (grey-white clouds, no rain). In front: Mai (girl, 9, two plaits, light purple dress) flies a kite; a boy rides a bicycle. A big tree behind the children, some ducks on a pond. No horse.',
  'mv-de-1/7': 'A kitchen. A Vietnamese dad (light blue shirt) cooks pancakes in a pan. A cat sits on a chair; a glass of milk and a cup of coffee are on the table.',
  'mv-de-2/4': 'A Vietnamese outdoor market in the daytime. A woman carries a basket; a boy walks next to her. Stalls show red apples, fresh fish and carrots. No bikes for sale.',
  'mv-de-2/7': 'A zoo. A black-and-white panda eats bamboo; a monkey sits next to the panda; a colourful parrot sits in a tree.',
  'fl-de-1/4': 'Night on the moon or a rocky planet: an astronaut in a white spacesuit stands next to a rocket. In the dark sky: the moon, many stars and a ringed planet. No sun, no tent.',
  'fl-de-1/7': 'A camp in a park at night: Mai and a boy sit by a small campfire in front of a tent; tall pine trees; an owl sits in one tree.',
  'fl-de-2/4': 'A kitchen. A grandmother and a boy (normal T-shirt, not a uniform) have just made a cake, which is on the table with a jar of honey, eggs and butter. No dog.',
  // Đợt 2: đề 3–8
  'st-de-3/4': 'A living room. A girl (about 7) sits on the floor with exactly ONE cat. A TV, a sofa and a teddy bear. She is NOT eating anything; no cake anywhere.',
  'st-de-3/7': 'A sunny park: a boy rides a bike on a path, a dog runs next to him, a big tree, a bright sun. No rain.',
  'st-de-4/4': 'A classroom: a woman teacher stands at the board; exactly TWO children (a boy and a girl) sit at desks with books, pencils and school bags. No dog. Nobody is swimming.',
  'st-de-4/7': 'A girl sits in a small boat on a lake; a fish swims under the water; a duck floats on the water; sunny.',
  'st-de-5/4': 'A kitchen: exactly ONE man is cooking with a frying pan. On the table: some bananas and a glass of milk. A cat sits on the floor, not drinking anything (no bowl of water).',
  'st-de-5/7': 'A park on a cloudy day: a girl flies a kite; one bird flies in the sky; a big green tree.',
  'st-de-6/4': 'A zoo: a boy and his mum (exactly ONE child) look at an elephant, a giraffe and a monkey. The monkey is NOT eating; no apple anywhere.',
  'st-de-6/7': 'A classroom: a boy sits at his desk reading a book; a red apple, a pencil and a school bag are on the desk.',
  'st-de-7/4': 'A street: a boy rides a bike; a car drives on the road; a tree; a dog stands on the pavement awake (no bed). No bus.',
  'st-de-7/7': 'A living room: a woman holds a baby; a teddy bear on the floor, a TV, a cat on the rug.',
  'st-de-8/4': 'A sunny beach: a boy and a girl (exactly TWO children) play on the sand; a boat on the sea; a fish jumps out of the water. No rain, no horse.',
  'st-de-8/7': 'A birthday party: a girl stands behind a table with a birthday cake and an ice cream; balloons float in the air; a present.',
  'mv-de-3/4': 'A Vietnamese outdoor market in the daytime: a woman shops with a basket; a boy stands next to her with empty hands (he carries nothing). A stall with apples and bananas; a chicken walks on the ground.',
  'mv-de-3/7': 'A rainy street: a grandma with an umbrella waits at a bus stop as a bus arrives; a dog in the street; a tree.',
  'mv-de-4/4': 'A café: a man and a girl sit at a table. The girl eats an ice cream; there is exactly ONE cupcake on a plate and the man has a cup of coffee. No soup.',
  'mv-de-4/7': 'A zoo: a boy and his dad look at a tall giraffe; a monkey sits next to a bunch of bananas.',
  'mv-de-5/4': 'A hospital room: a boy lies in a bed, looking ill; exactly ONE doctor stands next to him; a box of pills on the table. No football.',
  'mv-de-5/7': 'A market: a woman and her daughter at a stall with a big watermelon, fish and a basket.',
  'mv-de-6/4': 'The countryside: a farmer stands next to exactly ONE cow; carrots grow in a field; a small house; a chicken. No bus.',
  'mv-de-6/7': 'A city street: a police officer directs traffic next to traffic lights; a car and a bus on the road; tall office buildings.',
  'mv-de-7/4': 'A sunny day in the mountains: a climber with a rope climbs a high rocky mountain; a big eagle flies in the sky; a few white clouds; the sun. No snow falling, no river, no boat.',
  'mv-de-7/7': 'A concert stage with lights: a girl sings into a microphone; a guitar on a stand next to her; people clap.',
  'mv-de-8/4': 'A birthday party: exactly TWO children (a boy and a girl) eat pizza at a table with a birthday cake and a present; colourful balloons float above. Nobody is sleeping.',
  'mv-de-8/7': 'An office: a man works on a computer; a cup of coffee, a telephone and a green plant in a pot on the desk.',
  'fl-de-3/4': 'An airport in good weather (no rain): a family of three (dad, mum, daughter) walk with a suitcase; the mum holds a map; a plane outside the big window; a wall clock without numbers. No ship.',
  'fl-de-3/7': 'A concert stage: a girl plays the violin; the audience claps; stage lights.',
  'fl-de-4/4': 'The Vietnamese countryside: an old farmer works in a rice field; a water buffalo stands next to him; a small house and a chicken. No tractor, no tall buildings.',
  'fl-de-4/7': 'Night in a garden: a boy looks through a telescope; a full moon and stars in the sky; an owl sits on a branch.',
  'fl-de-5/4': 'Night camping in a park: a boy and a girl sit next to a tent; a campfire burns near the tent; pine trees; a moon in the sky. No lake, nobody swimming.',
  'fl-de-5/7': 'An office: a woman reads a newspaper at her desk; a laptop, a cup of coffee and a telephone on the desk.',
  'fl-de-6/4': 'A warm sunny beach: a girl in summer clothes (no helmet) holds a shell she found; a boat on the sea; a fish in the water. No snow.',
  'fl-de-6/7': 'A classroom: a teacher helps a boy use a computer; a big red dictionary and a globe on the desk.',
  'fl-de-7/4': 'A stormy sea: a sailing boat on big waves, dark storm clouds and lightning, a bird flying. No sun. Nobody in the water.',
  'fl-de-7/7': 'A living room: a woman holds a bunch of keys next to a chest of drawers with one drawer open; a cat on the sofa.',
  'fl-de-8/4': 'An airport hall: exactly ONE man with a suitcase looks at a big wall clock (no numbers); a plane outside the window; he holds a map. No horse, no children.',
  'fl-de-8/7': 'The Mid-Autumn Festival at night: a girl and a boy carry red star lanterns; a full moon and stars; a plate of mooncakes on a small table.',
  'fl-de-2/7': 'A city street: a firefighter in uniform holds a hose next to a red fire engine; an office building has fire and smoke coming from a window.',
};

// Emoji màu (phần Listen and colour): dùng hình vệt sơn img/exam/mau/, không vẽ
const COLOR = new Set(['🔴', '🟠', '🟡', '🟢', '🔵', '🟣', '🩷', '🟤', '⚫', '🩶', '⚪']);
const auto = {}, need = {}, scenes = [], unknown = new Set();
for (const lv of ['st', 'mv', 'fl']) {
  const M = {}, all = LV[lv].flatMap(words);
  for (const w of all) { const e = n(w.img); if (e && e[0] !== '#' && WI[w.key] && !M[e]) M[e] = WI[w.key]; }
  for (const [e, en] of Object.entries(OVR[lv])) { const w = en && all.find((x) => x.en === en && WI[x.key]); M[n(e)] = w ? WI[w.key] : null; }
  auto[lv] = {};
  for (const ex of W[lv.toUpperCase() + '_EXAMS']) ex.parts.forEach((p, pi) => {
    // tranh ngân hàng (part.img = "bank/<id>", đề tự sinh exam-st-bank.js) dùng chung cho nhiều đề: xuất một lần
    if (p.scene) { const k = p.img || `${ex.id}/${pi}`; if (!scenes.some(([x]) => x === k)) scenes.push([k, p]); }
    for (const it of p.items) {
      const pics = p.kind === 'listen-pick' ? [...it[1], it[3]].filter(Boolean) : ['look-tick', 'spell', 'speak'].includes(p.kind) ? [it[0]] : [];
      for (const x of pics.flatMap((y) => /^img:/.test(y) ? [y] : [...SEG.segment(String(y))].map((g) => g.segment).filter((g) => g.trim()))) { const e = n(x); if (/^img:/.test(x) || COLOR.has(e)) continue; if (M[e]) auto[lv][e] = M[e]; else if (PIC[e]) (need[e] = need[e] || []).push(lv); else if (M[e] !== null) unknown.add(e + ' (' + ex.id + ')'); }
    }
  });
}
const BANK = W.ST_SCENE_BANK || {};
for (const [k, b] of Object.entries(BANK)) SCENE['bank/' + k] = b.desc + ' (Scene bank: many tests ask different questions about this same picture, so EVERY sentence below must be right.)';
const miss = scenes.filter(([k]) => !SCENE[k]).map(([k]) => k);
if (miss.length || unknown.size) { if (miss.length) console.error('Thiếu mô tả tranh (SCENE):', miss.join(', ')); if (unknown.size) console.error('Emoji chưa có hình, thêm vào PIC (hoặc OVR = null để giữ hình 3D):', [...unknown].join(' ')); process.exit(1); }

// Tấm đã có (đã vẽ) giữ nguyên số và thứ tự; tranh/hình mới xếp vào tấm mới đánh số tiếp
const old = fs.existsSync(path.join(OUT, 'tam.json')) ? JSON.parse(fs.readFileSync(path.join(OUT, 'tam.json'), 'utf8')).sheets : [];
const sheets = old.slice(), done = new Set(old.flatMap((x) => x.keys));
fs.mkdirSync(OUT, { recursive: true });
const STYLE = 'Phong cách màu nước sách thiếu nhi như bộ hình từ vựng (`D:\\VideWeb02\\TiengAnhA1\\image-tu-tre-em\\mv-1.png`) và `LENH-TU-TRE-EM.md`; nhân vật Nam, Mai, bố mẹ theo `LENH-TU-TRE-EM.md`. Xem tấm `D:\\VideWeb02\\TiengAnhA1\\image-de-thi\\dt-1.png` (tranh) và `dt-4.png` (hình lẻ) đã vẽ để giữ cùng phong cách.';
const LVN = { st: 'Starters', mv: 'Movers', fl: 'Flyers' };
// Tranh: tấm ngang 1536×1024, 2 × 2 ô
const newScenes = scenes.filter(([k]) => !done.has(k));
for (let i = 0; i < newScenes.length; i += 4) {
  const ks = newScenes.slice(i, i + 4), f = `dt-${sheets.length + 1}`;
  sheets.push({ f, kind: 'scene', cols: 2, rows: 2, keys: ks.map(([k]) => k), files: ks.map(([k]) => k.replace('/', '-')) });
  const rows = ks.map(([k, p], j) => `| ${j + 1} | ${k} (${LVN[k.slice(0, 2)] || 'Starters, tranh dùng chung'}) | ${SCENE[k]} | ${BANK[k.slice(5)] && k.startsWith('bank/') ? [...BANK[k.slice(5)].yes.map((x) => x + ' → ĐÚNG'), ...BANK[k.slice(5)].no.map((x) => x + ' → SAI'), ...BANK[k.slice(5)].ans.map(([q, a]) => q + ' → đáp án: ' + a.split('|')[0])].join('<br>') : p.items.map((it) => it[0] + (p.kind === 'yes-no' ? (it[1] ? ' → tranh phải làm câu này ĐÚNG' : ' → tranh phải làm câu này SAI') : ' → đáp án: ' + String(it[1]).split('|')[0])).join('<br>')} |`).join('\n');
  fs.writeFileSync(path.join(OUT, f + '.md'), `# Tranh đề thi thử trẻ em: tấm ${f}

Cách gọi Codex: **"Đọc de-bai-de-thi/${f}.md, vẽ tấm ${f}"**.
Lưu **một** ảnh ngang **1536×1024** vào \`D:\\VideWeb02\\TiengAnhA1\\image-de-thi\\${f}.png\`.

## Yêu cầu
- Lưới **2 cột × 2 hàng = ${ks.length} tranh**${ks.length < 4 ? ` (${4 - ks.length} ô cuối để trắng)` : ''}, đọc trái → phải, trên → dưới, đúng thứ tự bảng dưới. Mỗi tranh là một cảnh trọn vẹn (khung ngang 3:2), khe trắng ≥ 40px giữa các tranh, không viền.
- ${STYLE}
- Bé đọc câu hỏi rồi nhìn tranh để trả lời: **mọi vật trong câu đúng phải thấy rõ, vật trong câu sai tuyệt đối không có**, đúng số lượng. Vật chính to, rõ.
- **Không chữ, không chữ số, không logo**.

| Ô | Mã | Cảnh cần vẽ | Câu hỏi đi kèm tranh |
|---|---|---|---|
${rows}

Không commit, không deploy: chỉ lưu ảnh.
`);
}
// Hình lẻ: tấm vuông 1024×1024, 3 × 3 ô
const picE = Object.keys(need).filter((e) => !done.has(e));
for (let i = 0; i < picE.length; i += 9) {
  const part = picE.slice(i, i + 9), f = `dt-${sheets.length + 1}`;
  sheets.push({ f, kind: 'pic', cols: 3, rows: 3, keys: part, files: part.map((e) => PIC[e][0]) });
  fs.writeFileSync(path.join(OUT, f + '.md'), `# Hình câu hỏi đề thi thử: tấm ${f}

Cách gọi Codex: **"Đọc de-bai-de-thi/${f}.md, vẽ tấm ${f}"**.
Lưu **một** ảnh vuông **1024×1024** vào \`D:\\VideWeb02\\TiengAnhA1\\image-de-thi\\${f}.png\`.

## Yêu cầu
- Lưới đều **3 cột × 3 hàng = ${part.length} ô**${part.length < 9 ? ` (${9 - part.length} ô cuối để trắng)` : ''}, đúng thứ tự bảng dưới. Mỗi ô một vật, to, rõ, nền trắng tinh, khe trắng ≥ 40px.
- ${STYLE}
- **Không chữ, không chữ số, không logo**.

| Ô | Hình | Nghĩa | Mô tả (tiếng Anh) |
|---|---|---|---|
${part.map((e, k) => `| ${k + 1} | ${PIC[e][0]} | ${PIC[e][2]} | ${PIC[e][1]} |`).join('\n')}

Không commit, không deploy: chỉ lưu ảnh.
`);
}
fs.writeFileSync(path.join(OUT, 'tam.json'), JSON.stringify({ auto, sheets }, null, 1));
console.log(`Dùng lại hình từ: st ${Object.keys(auto.st).length}, mv ${Object.keys(auto.mv).length}, fl ${Object.keys(auto.fl).length} emoji.`);
console.log(`Tấm: ${sheets.length} (cũ ${old.length}, mới: ${sheets.slice(old.length).map((x) => x.f).join(', ') || 'không'}).`);
