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
for (const f of ['chung/word-img.js', 'starters/vocab-st.js', 'starters/exam-st.js', 'movers/vocab-mv.js', 'movers/exam-mv.js', 'flyers/vocab-fl.js', 'flyers/exam-fl.js'])
  vm.runInContext(fs.readFileSync(path.join(DATA, f), 'utf8'), ctx, { filename: f });
const W = ctx.window, WI = W.WORD_IMG;
const n = (e) => String(e).replace(/\uFE0F/g, '').trim();
const words = (R) => W[R].flatMap((t) => t[3].trim().split('\n').map((l) => { const p = l.split('|'); return { key: t[0] + '/' + p[0], en: p[0], img: p[5] || '' }; }));
const LV = { st: ['ST_RAW', 'MV_RAW', 'FL_RAW'], mv: ['MV_RAW', 'ST_RAW', 'FL_RAW'], fl: ['FL_RAW', 'ST_RAW', 'MV_RAW'] };

// Sửa tay: emoji → từ tiếng Anh có hình (tìm trong trình độ đó trước), null = giữ hình 3D
const OVR = {
  st: { '🍎': 'apple', '🪑': 'chair', '👦': 'boy' },
  mv: { '🧤': 'gloves', '🤸': null, '🧑‍🏫': null, '💨': 'wind', '🎟': 'ticket' },
  fl: { '🌷': null, '🌈': 'rainbow', '🏷': null, '🎨': 'colour', '🍁': 'autumn' },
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
  'fl-de-2/7': 'A city street: a firefighter in uniform holds a hose next to a red fire engine; an office building has fire and smoke coming from a window.',
};

const auto = {}, need = {}, scenes = [];
for (const lv of ['st', 'mv', 'fl']) {
  const M = {}, all = LV[lv].flatMap(words);
  for (const w of all) { const e = n(w.img); if (e && e[0] !== '#' && WI[w.key] && !M[e]) M[e] = WI[w.key]; }
  for (const [e, en] of Object.entries(OVR[lv])) { const w = en && all.find((x) => x.en === en && WI[x.key]); M[n(e)] = w ? WI[w.key] : null; }
  auto[lv] = {};
  for (const ex of W[lv.toUpperCase() + '_EXAMS']) ex.parts.forEach((p, pi) => {
    if (p.scene) scenes.push([`${ex.id}/${pi}`, p]);
    for (const it of p.items) {
      const pics = p.kind === 'listen-pick' ? [...it[1], it[3]].filter(Boolean) : ['look-tick', 'spell', 'speak'].includes(p.kind) ? [it[0]] : [];
      for (const x of pics) { const e = n(x); if (M[e]) auto[lv][e] = M[e]; else if (PIC[e]) (need[e] = need[e] || []).push(lv); }
    }
  });
}
const miss = scenes.filter(([k]) => !SCENE[k]).map(([k]) => k);
if (miss.length) { console.error('Thiếu mô tả tranh:', miss.join(', ')); process.exit(1); }

const sheets = [];
fs.mkdirSync(OUT, { recursive: true });
const STYLE = 'Phong cách màu nước sách thiếu nhi như bộ hình từ vựng (`D:\\VideWeb02\\TiengAnhA1\\image-tu-tre-em\\mv-1.png`) và `LENH-TU-TRE-EM.md`; nhân vật Nam, Mai, bố mẹ theo `LENH-TU-TRE-EM.md`.';
// Tranh: mỗi trình độ một tấm ngang 1536×1024, 2 × 2 ô
for (const lv of ['st', 'mv', 'fl']) {
  const ks = scenes.filter(([k]) => k.startsWith(lv)), f = `dt-${sheets.length + 1}`;
  sheets.push({ f, kind: 'scene', cols: 2, rows: 2, keys: ks.map(([k]) => k), files: ks.map(([k]) => k.replace('/', '-')) });
  const rows = ks.map(([k, p], i) => `| ${i + 1} | ${k} | ${SCENE[k]} | ${p.items.map((it) => it[0] + (p.kind === 'yes-no' ? (it[1] ? ' → tranh phải làm câu này ĐÚNG' : ' → tranh phải làm câu này SAI') : '')).join('<br>')} |`).join('\n');
  fs.writeFileSync(path.join(OUT, f + '.md'), `# Tranh đề thi thử ${lv === 'st' ? 'Starters' : lv === 'mv' ? 'Movers' : 'Flyers'}: tấm ${f}

Cách gọi Codex: **"Đọc de-bai-de-thi/${f}.md, vẽ tấm ${f}"**.
Lưu **một** ảnh ngang **1536×1024** vào \`D:\\VideWeb02\\TiengAnhA1\\image-de-thi\\${f}.png\`.

## Yêu cầu
- Lưới **2 cột × 2 hàng = 4 tranh**, đọc trái → phải, trên → dưới, đúng thứ tự bảng dưới. Mỗi tranh là một cảnh trọn vẹn (khung ngang 3:2), khe trắng ≥ 40px giữa các tranh, không viền.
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
const picE = Object.keys(need);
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
console.log(`Codex vẽ: ${scenes.length} tranh (dt-1..3) + ${picE.length} hình lẻ (${sheets.slice(3).map((s) => s.f).join(', ')}).`);
