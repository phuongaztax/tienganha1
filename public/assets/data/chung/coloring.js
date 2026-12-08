/* Tô màu (Chơi → Tô màu). Tranh nét do Codex vẽ theo đề bài trong de-bai-to-mau/ (npm run de-bai-to-mau),
   chuyển lên web bằng npm run to-mau → img/coloring/<id>/line.png (nét đen, nền trong suốt) + thumb.webp; danh sách ảnh đã có ở coloring-img.js.
   Tranh: {id, lv: 'de' | 'vua' | 'kho', title, scene (tiếng Anh: cảnh cần vẽ), words: [từ tiếng Anh có trong bộ từ vựng, phải thấy rõ trong tranh]}.
   Bảng màu: {id, name, ic, colors: [[mã màu, tên tiếng Anh (web đọc khi chọn màu), tên tiếng Việt]]}, mỗi bảng 12 màu. */
window.A1_COLOR_LEVELS = {
  de: ['Dễ', '🐣', 'for young children: very few large shapes, very thick outlines (about 10 px at 1536 px wide), big simple areas, no tiny details'],
  vua: ['Vừa', '🌼', 'for older children: a full scene with medium-sized areas, thick outlines (about 6 px at 1536 px wide), some simple patterns'],
  kho: ['Chi tiết', '🌀', 'for teenagers and adults: rich detail, decorative patterns and many small areas, clean outlines (about 3–4 px at 1536 px wide)']
};

window.A1_COLOR_PAGES = [
  { id: 'meo-con', lv: 'de', title: 'Mèo con', scene: 'a cute kitten sitting next to a ball and a woven basket', words: ['cat', 'ball', 'basket'] },
  { id: 'cun-con', lv: 'de', title: 'Cún con', scene: 'a happy puppy holding a bone in front of its little wooden house', words: ['dog', 'bone', 'house'] },
  { id: 'ca-vang', lv: 'de', title: 'Cá vàng', scene: 'a round fish bowl with two big friendly fish, bubbles and a small plant', words: ['fish', 'bowl'] },
  { id: 'gio-trai-cay', lv: 'de', title: 'Giỏ trái cây', scene: 'a basket of fruit: one big apple, a bunch of bananas and an orange', words: ['apple', 'banana', 'orange', 'basket'] },
  { id: 'o-to', lv: 'de', title: 'Ô tô', scene: 'a small round car driving on a road, one tree and the sun', words: ['car', 'road', 'tree', 'sun'] },
  { id: 'may-bay', lv: 'de', title: 'Máy bay', scene: 'a cartoon plane flying between big fluffy clouds and a smiling sun', words: ['plane', 'cloud', 'sun'] },
  { id: 'sinh-nhat', lv: 'de', title: 'Sinh nhật', scene: 'a birthday cake with candles, three balloons and a present with a bow', words: ['cake', 'candle', 'balloon', 'present'] },
  { id: 'ngoi-nha', lv: 'de', title: 'Ngôi nhà', scene: 'a simple house with a door, two windows, a tree and a flower in front', words: ['house', 'tree', 'flower'] },
  { id: 'chu-voi', lv: 'de', title: 'Chú voi', scene: 'a friendly baby elephant spraying water, standing next to a duck', words: ['elephant', 'duck'] },
  { id: 'kem', lv: 'de', title: 'Kem ngọt', scene: 'two big ice cream cones with round scoops, a cup and a star', words: ['ice cream', 'cup', 'star'] },

  { id: 'khu-vuon', lv: 'vua', title: 'Khu vườn', scene: 'a garden with tall flowers, butterflies, a bee, a bird on a tree branch and a small fence', words: ['garden', 'flower', 'butterfly', 'bee', 'bird', 'tree'] },
  { id: 'trang-trai', lv: 'vua', title: 'Trang trại', scene: 'a farm with a barn, a cow, a pig, a horse and two chickens', words: ['farm', 'cow', 'pig', 'horse', 'chicken'] },
  { id: 'bai-bien', lv: 'vua', title: 'Bãi biển', scene: 'a beach with a big umbrella, sand castle, sea shells, waves on the sea and a boat', words: ['beach', 'umbrella', 'sand', 'shell', 'sea', 'boat'] },
  { id: 'trung-thu', lv: 'vua', title: 'Đêm Trung thu', scene: 'children holding star lanterns under a big full moon, small houses and stars in the sky (Vietnamese Mid-Autumn festival)', words: ['lantern', 'moon', 'star', 'house'] },
  { id: 'pho-hoi-an', lv: 'vua', title: 'Phố Hội An', scene: 'old houses with tiled roofs along a river, round lanterns hanging, a small boat and a bridge', words: ['lantern', 'house', 'river', 'boat', 'bridge'] },
  { id: 'vu-tru', lv: 'vua', title: 'Vũ trụ', scene: 'an astronaut floating next to a rocket, a planet with rings, the moon and many stars', words: ['astronaut', 'rocket', 'planet', 'moon', 'star'] },
  { id: 'lop-hoc', lv: 'vua', title: 'Góc học tập', scene: 'a desk with open books, a school bag, a chair and a round clock on the wall', words: ['desk', 'book', 'bag', 'chair', 'clock'] },
  { id: 'rung-nhiet-doi', lv: 'vua', title: 'Rừng nhiệt đới', scene: 'a jungle with big leaves, a monkey on a branch, a parrot, a frog and a giraffe peeking in', words: ['jungle', 'monkey', 'parrot', 'frog', 'giraffe', 'leaf'] },
  { id: 'dai-duong', lv: 'vua', title: 'Đại dương', scene: 'under the sea: a whale, an octopus, small fish, sea shells and plants', words: ['whale', 'octopus', 'fish', 'shell'] },
  { id: 'lau-dai', lv: 'vua', title: 'Lâu đài', scene: 'a fairy-tale castle on a hill with a princess, a rainbow and flags', words: ['castle', 'princess', 'rainbow'] },

  { id: 'mandala-hoa', lv: 'kho', title: 'Mandala hoa', scene: 'a round symmetrical mandala made of flowers and leaves, many petals and small decorative shapes', words: ['flower', 'leaf'] },
  { id: 'buom-hoa-van', lv: 'kho', title: 'Bướm hoa văn', scene: 'one large butterfly with wings full of decorative patterns, surrounded by small flowers', words: ['butterfly', 'flower'] },
  { id: 'thanh-pho', lv: 'kho', title: 'Thành phố', scene: 'a busy city street with tall buildings full of windows, a bus, cars, bicycles and trees', words: ['building', 'street', 'bus', 'car', 'bicycle', 'tree'] },
  { id: 'dong-que', lv: 'kho', title: 'Đồng quê', scene: 'Vietnamese countryside: rice fields, a farmer with a conical hat, a buffalo, mountains and a river', words: ['rice', 'field', 'farmer', 'buffalo', 'mountain', 'river'] },
  { id: 'khung-long', lv: 'kho', title: 'Khủng long', scene: 'a big dinosaur with patterned skin among volcano rocks, ferns and trees', words: ['dinosaur', 'tree', 'rock'] },
  { id: 'meo-hoa-van', lv: 'kho', title: 'Mèo hoa văn', scene: 'a sitting cat whose body is filled with decorative patterns (flowers, swirls, leaves)', words: ['cat', 'flower', 'leaf'] }
];

window.A1_COLOR_PALETTES = [
  { id: 'co-ban', name: 'Cơ bản', ic: '🖍️', colors: [
    ['#E53935', 'red', 'đỏ'], ['#FB8C00', 'orange', 'cam'], ['#FDD835', 'yellow', 'vàng'], ['#43A047', 'green', 'xanh lá'],
    ['#1E88E5', 'blue', 'xanh dương'], ['#3949AB', 'dark blue', 'xanh đậm'], ['#8E24AA', 'purple', 'tím'], ['#EC407A', 'pink', 'hồng'],
    ['#795548', 'brown', 'nâu'], ['#9E9E9E', 'grey', 'xám'], ['#212121', 'black', 'đen'], ['#FFFFFF', 'white', 'trắng']] },
  { id: 'pastel', name: 'Pastel', ic: '🧁', colors: [
    ['#F8BBD0', 'light pink', 'hồng nhạt'], ['#FFCCBC', 'peach', 'hồng đào'], ['#FFE0B2', 'apricot', 'mơ nhạt'], ['#FFF59D', 'lemon', 'vàng chanh'],
    ['#C5E1A5', 'light green', 'xanh lá nhạt'], ['#B2DFDB', 'mint', 'xanh bạc hà'], ['#B3E5FC', 'sky blue', 'xanh da trời'], ['#C5CAE9', 'periwinkle', 'xanh tím nhạt'],
    ['#D1C4E9', 'lavender', 'tím oải hương'], ['#F3E5F5', 'lilac', 'tím phớt'], ['#FFF8E1', 'cream', 'kem'], ['#E0E0E0', 'light grey', 'xám nhạt']] },
  { id: 'thien-nhien', name: 'Thiên nhiên', ic: '🌿', colors: [
    ['#2E7D32', 'forest green', 'xanh rừng'], ['#7CB342', 'grass green', 'xanh cỏ'], ['#C0CA33', 'lime', 'xanh nõn chuối'], ['#827717', 'olive', 'xanh ô liu'],
    ['#4FC3F7', 'sky blue', 'xanh trời'], ['#FFD54F', 'sunflower', 'vàng hướng dương'], ['#D84315', 'poppy red', 'đỏ hoa anh túc'], ['#A1887F', 'sand', 'màu cát'],
    ['#6D4C41', 'wood', 'màu gỗ'], ['#4E342E', 'earth', 'nâu đất'], ['#78909C', 'stone', 'xám đá'], ['#ECEFF1', 'cloud', 'trắng mây']] },
  { id: 'bien', name: 'Biển xanh', ic: '🌊', colors: [
    ['#0D47A1', 'navy', 'xanh hải quân'], ['#1976D2', 'ocean blue', 'xanh đại dương'], ['#00ACC1', 'turquoise', 'xanh ngọc'], ['#00897B', 'teal', 'xanh mòng két'],
    ['#4DD0E1', 'aqua', 'xanh nước'], ['#80CBC4', 'sea green', 'xanh rong biển'], ['#FF7043', 'coral', 'san hô'], ['#FFAB91', 'salmon', 'hồng cá hồi'],
    ['#F0E0C0', 'sand', 'cát biển'], ['#FCE4EC', 'pearl', 'ngọc trai'], ['#4A148C', 'deep purple', 'tím than'], ['#E0F7FA', 'foam', 'trắng bọt sóng']] },
  { id: 'hoang-hon', name: 'Hoàng hôn', ic: '🌅', colors: [
    ['#B71C1C', 'crimson', 'đỏ thẫm'], ['#F4511E', 'scarlet', 'đỏ tươi'], ['#FF7043', 'tangerine', 'cam quýt'], ['#FFA000', 'amber', 'hổ phách'],
    ['#FFCA28', 'gold', 'vàng kim'], ['#F06292', 'rose', 'hồng hoa hồng'], ['#D81B60', 'magenta', 'hồng sen'], ['#880E4F', 'plum', 'đỏ mận'],
    ['#7E57C2', 'violet', 'tím violet'], ['#5C6BC0', 'dusk blue', 'xanh chạng vạng'], ['#283593', 'night blue', 'xanh đêm'], ['#FFE0B2', 'peach', 'đào nhạt']] },
  { id: 'tet', name: 'Tết', ic: '🧧', colors: [
    ['#C62828', 'lucky red', 'đỏ may mắn'], ['#E53935', 'lantern red', 'đỏ đèn lồng'], ['#FFC107', 'gold', 'vàng kim'], ['#FDD835', 'apricot yellow', 'vàng hoa mai'],
    ['#F48FB1', 'peach blossom', 'hồng hoa đào'], ['#FB8C00', 'kumquat orange', 'cam quả quất'], ['#558B2F', 'bamboo green', 'xanh tre'], ['#33691E', 'leaf green', 'xanh lá dong'],
    ['#8D6E63', 'tea brown', 'nâu trà'], ['#6A1B9A', 'royal purple', 'tím hoàng gia'], ['#FFF3E0', 'rice white', 'trắng gạo'], ['#3E2723', 'ink black', 'đen mực']] },
  { id: 'da-toc', name: 'Da và tóc', ic: '🧑', colors: [
    ['#FDE7D6', 'fair skin', 'da trắng'], ['#F5D0B0', 'light skin', 'da sáng'], ['#E8B98A', 'beige skin', 'da trung bình'], ['#D29E6E', 'tan skin', 'da ngăm nhẹ'],
    ['#B07A4E', 'brown skin', 'da nâu'], ['#7B4F2E', 'dark skin', 'da nâu đậm'], ['#4A2C1A', 'deep skin', 'da sẫm'], ['#F7D774', 'blonde', 'tóc vàng'],
    ['#C2652A', 'ginger', 'tóc đỏ cam'], ['#8B5A2B', 'light brown', 'nâu sáng'], ['#3B2416', 'dark brown', 'nâu sẫm'], ['#1A1A1A', 'black hair', 'tóc đen']] },
  { id: 'keo', name: 'Kẹo ngọt', ic: '🍭', colors: [
    ['#FF4081', 'hot pink', 'hồng rực'], ['#FF6E40', 'bright orange', 'cam rực'], ['#FFEA00', 'bright yellow', 'vàng rực'], ['#76FF03', 'neon green', 'xanh nõn'],
    ['#1DE9B6', 'bright mint', 'bạc hà rực'], ['#00E5FF', 'bright cyan', 'xanh lơ'], ['#2979FF', 'bright blue', 'xanh rực'], ['#651FFF', 'electric purple', 'tím điện'],
    ['#D500F9', 'bright violet', 'tím rực'], ['#FF8A80', 'strawberry', 'hồng dâu'], ['#B388FF', 'grape', 'tím nho'], ['#FFFF8D', 'banana', 'vàng chuối']] }
];
