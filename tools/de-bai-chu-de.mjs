// Xuất đề bài vẽ hình chủ đề (biểu tượng chủ đề) Starters, Movers, Flyers: npm run de-bai-chu-de
// Kết quả: de-bai-chu-de/cd-N.md + tam.json (thứ tự ô cho tools/chu-de-tam.py). Đừng sửa tay các file đó, sửa ở đây.
// Mỗi tấm 3 × 4 = 12 ô, ảnh gốc Codex vẽ lưu ở ../image-chu-de/cd-N.png (ngoài repo).
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'de-bai-chu-de');
const w = {}; w.window = w; vm.createContext(w);
for (const f of ['starters/vocab-st.js', 'movers/vocab-mv.js', 'flyers/vocab-fl.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, 'public/assets/data', f), 'utf8'), w);

// Mỗi chủ đề một khung cảnh nhỏ gói cả chủ đề. Người trong hình là nhân vật chung của web (LENH-BE-MAM-TAM.md):
// Starters dùng Nam (anh Kim, 7 tuổi, áo cam), Movers dùng Mai (chị Kim, 9 tuổi, tóc tết hai bên, váy tím nhạt), Flyers dùng Mai và bạn bè.
const D = {
  'st-mau-sac': 'Nam holding a big paintbrush beside a rainbow of paint pots: red, blue, yellow, green, purple',
  'st-so-dem': 'a colourful abacus with wooden beads in rows (no digits)',
  'st-dong-vat': 'a friendly group: a dog, a cat, a rabbit and a parrot sitting together',
  'st-co-the': 'Nam doing a star jump, arms and legs wide, happy face',
  'st-quan-ao': 'a T-shirt, shorts, a cap and sneakers neatly laid out together',
  'st-gia-dinh': 'Nam hugging Mum and Dad, Kim and Mai beside them, all smiling',
  'st-do-an': 'a lunch tray with a burger, an apple, a carrot and a glass of orange juice',
  'st-nha-cua': 'a cosy two-storey house with a red roof, a door, windows and a small garden',
  'st-truong-hoc': 'a school desk with a book, pencils, a ruler and a schoolbag, a small blackboard behind (no writing)',
  'st-do-choi': 'a toy box with a robot, a teddy bear, a ball and a toy car',
  'st-the-thao': 'Nam kicking a football on green grass, a goal behind',
  'st-hanh-dong': 'Nam running, jumping and climbing shown as three small Nams in a row',
  'st-tinh-tu': 'a big happy elephant next to a small mouse, and a long snake next to a short worm',
  'st-thien-nhien': 'a park scene: a tree, flowers, a pond with a duck, sun and clouds',
  'st-phuong-tien': 'a bus, a bike, a car and a train together in a small round scene',
  'st-vi-tri': 'a cat sitting in a box, a ball under the box and a bird on top of the box, a big question-mark-shaped balloon (no letters)',
  'mv-gia-dinh': 'a big family photo frame with grandparents, uncle, aunt and cousins smiling',
  'mv-suc-khoe': 'Mai with a thermometer in her mouth and a hot water bottle, a doctor\'s bag beside her',
  'mv-thoi-tiet': 'four small weather panels in one round badge: sun, rain, snow and wind',
  'mv-noi-chon': 'a small city street with a library, a cafe, a supermarket and a bus stop',
  'mv-duong-di': 'a children\'s map with a dotted path, arrows turning left and right, and a little red flag',
  'mv-dong-vat': 'jungle animals together: a lion, a giraffe, a monkey and a parrot',
  'mv-do-an': 'a breakfast table with pancakes, a sandwich, a bowl of soup and a glass of milk',
  'mv-nghe-nghiep': 'a doctor, a firefighter, a farmer and a cook standing side by side, smiling',
  'mv-nha-cua': 'inside a cosy living room: a sofa, a lamp, a bookshelf and a rug with a cat',
  'mv-quan-ao': 'a jacket, a scarf, glasses, a watch and boots arranged together',
  'mv-the-thao': 'Mai riding a skateboard, a tennis racket and a ball nearby',
  'mv-tinh-tu': 'Mai showing four feelings as four small faces: happy, tired, surprised, scared (gentle)',
  'mv-thien-nhien': 'a mountain lake with a waterfall, a forest and a small island',
  'mv-thoi-gian': 'a big round wall clock and a calendar page with coloured squares (no digits, no letters)',
  'mv-dong-tu': 'Mai sweeping the floor, a watering can and a dish brush beside her',
  'mv-so-dem': 'a race finish line with three children on a podium: first, second and third place (medals, no digits)',
  'fl-nghe-nghiep': 'an astronaut helmet, a chef hat, a builder helmet and a pilot cap together',
  'fl-dong-vat': 'a butterfly, a dolphin, a penguin and a tortoise together in a round scene',
  'fl-thang-mua': 'one tree shown in four seasons as four quarters: spring flowers, summer green, autumn orange, winter snow',
  'fl-vu-tru': 'a rocket flying past a ringed planet, the moon and stars',
  'fl-thien-nhien': 'a volcano, a rainbow and a lightning cloud over the sea',
  'fl-noi-chon': 'a castle on a hill, a museum with columns and an airport tower in the distance',
  'fl-do-an': 'Mai in an apron stirring a pot, a jar of honey, eggs and flour beside her',
  'fl-quan-ao': 'a crown, a necklace, a bow tie and a pair of sunglasses on a cushion',
  'fl-tinh-tu': 'a shiny gold star, a soft feather, a heavy stone and a sparkling diamond together',
  'fl-the-thao': 'a gold trophy with a medal, a basketball and a racing flag',
  'fl-thoi-gian': 'an hourglass with sand flowing next to a small alarm clock',
  'fl-dong-tu': 'a glowing light bulb with small icons around it: a book, a pencil and a paper plane',
  'fl-lien-lac': 'a laptop, a smartphone and a pair of headphones with small chat bubbles (no letters)',
  'fl-do-vat': 'a suitcase with things made of different materials: a wooden box, a glass bottle, a metal key and a wool hat',
};
const LV = { st: 'Starters', mv: 'Movers', fl: 'Flyers' };
const cells = [...w.ST_RAW, ...w.MV_RAW, ...w.FL_RAW].map((t) => ({ key: t[0], lv: LV[t[0].slice(0, 2)], vi: t[1], d: D[t[0]] }));
const miss = cells.filter((c) => !c.d).map((c) => c.key);
if (miss.length) { console.log('Thiếu mô tả: ' + miss.join(', ')); process.exit(1); }

fs.mkdirSync(OUT, { recursive: true });
const sheets = [];
for (let i = 0; i < cells.length; i += 12) sheets.push({ f: `cd-${sheets.length + 1}`, cols: 3, rows: 4, cells: cells.slice(i, i + 12) });
for (const s of sheets) {
  const tot = s.cols * s.rows, lvs = [...new Set(s.cells.map((c) => c.lv))].join(' + ');
  fs.writeFileSync(path.join(OUT, s.f + '.md'), `# Hình chủ đề ${s.f}: ${lvs}

Cách gọi Codex: **"Đọc LENH-HINH-CHU-DE.md và de-bai-chu-de/${s.f}.md, vẽ tấm ${s.f}"**.
Lưu **một** ảnh dọc **1024×1536** vào \`D:\\VideWeb02\\TiengAnhA1\\image-chu-de\\${s.f}.png\`.

## Yêu cầu
- Lưới đều **${s.cols} cột × ${s.rows} hàng = ${tot} ô**, đọc trái → phải, trên → dưới, **đúng thứ tự bảng dưới**${s.cells.length < tot ? ` (${s.cells.length} ô có hình, ${tot - s.cells.length} ô cuối để trắng trơn)` : ''}.
- Phong cách và nhân vật: theo \`LENH-HINH-CHU-DE.md\` (cùng phong cách màu nước các tấm Bé Mầm \`D:\\VideWeb02\\TiengAnhA1\\image-be-mam\\bm-29.png\`).
- Mỗi ô một khung cảnh nhỏ gói cả chủ đề, đặt giữa ô, chiếm khoảng 80% ô; **nền trắng tinh**, khe trắng rộng (≥ 40px) giữa các ô; không hình nào chạm nhau, không khung viền.
- **Không chữ, không chữ số, không logo** trong ô.
- Hình hiện nhỏ cỡ 50–80px trên web: ít chi tiết, vật chính to, màu rõ; 12 ô khác hẳn nhau.

## Thứ tự ${s.cells.length} ô

| Ô | Khóa | Chủ đề | Vẽ gì (tiếng Anh) |
|---|---|---|---|
${s.cells.map((c, k) => `| ${k + 1} | ${c.key} | ${c.lv} · ${c.vi} | ${c.d} |`).join('\n')}
`);
}
fs.writeFileSync(path.join(OUT, 'tam.json'), JSON.stringify(sheets.map((s) => ({ f: s.f, cols: s.cols, rows: s.rows, keys: s.cells.map((c) => c.key) })), null, 1));
console.log(`Đã xuất ${sheets.length} đề bài vào de-bai-chu-de/ (${cells.length} chủ đề).`);
