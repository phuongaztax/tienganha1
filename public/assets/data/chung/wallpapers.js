/* Hình nền học từ vựng (Đổi quà → Hình nền). Ảnh do Codex vẽ theo đề bài trong de-bai-hinh-nen/ (npm run de-bai-nen),
   chuyển lên web bằng npm run hinh-nen → img/wallpapers/<id>/phone.webp + desktop.webp, danh sách ảnh đã có ở wallpaper-img.js.
   Web tự ghép chữ (từ, phiên âm, nghĩa) lên ảnh, nên ảnh KHÔNG có chữ.
   Phong cách: id → [tên, biểu tượng, câu mô tả phong cách tiếng Anh cho người vẽ].
   Hình nền: {id, style, title, scene (tiếng Anh: cảnh cần vẽ), words: [từ tiếng Anh có trong bộ từ vựng, mỗi từ phải thấy rõ trong tranh]} */
window.A1_WALLPAPER_STYLES = {
  'thien-nhien': ['Thiên nhiên', '🏞️', 'breathtaking realistic nature photography look, golden-hour light, rich but natural colours, soft depth of field'],
  'anime': ['Phong cảnh anime', '🌸', 'hand-painted anime-style background art, soft watercolour skies, warm nostalgic light, detailed but calm (original style, not copying any studio)'],
  'cute': ['Dễ thương', '🧸', 'kawaii pastel 3D illustration, soft clay-like shapes, rounded objects, gentle shadows, cream and pastel colours'],
  'toi-gian': ['Tối giản', '🍃', 'minimalist aesthetic, large empty space, soft gradient background, one or two simple subjects, muted calm colours'],
  'goc-hoc-tap': ['Góc học tập', '📚', 'cozy lo-fi illustration, warm lamp light, soft grain, relaxing study atmosphere, slightly desaturated colours'],
  'dem-sao': ['Đêm và vũ trụ', '🌌', 'dark night-sky illustration, deep navy and purple tones, glowing stars and soft light, dreamy and calm, good for dark mode']
};
window.A1_WALLPAPERS = [
  { id: 'ruong-bac-thang', style: 'thien-nhien', title: 'Ruộng bậc thang', scene: 'golden rice terraces on a mountain slope in northern Vietnam, low clouds, a farmer with a conical hat and a water buffalo on a terrace path', words: ['rice', 'field', 'mountain', 'cloud', 'buffalo', 'farmer'] },
  { id: 'vinh-ha-long', style: 'thien-nhien', title: 'Vịnh Hạ Long', scene: 'limestone islands rising from a calm emerald sea, a traditional wooden boat with brown sails, birds flying in a clear sky, big rocks near the water', words: ['sea', 'island', 'boat', 'sky', 'bird', 'rock'] },
  { id: 'rung-thong-da-lat', style: 'thien-nhien', title: 'Rừng thông Đà Lạt', scene: 'pine forest beside a quiet lake in the morning fog, wild flowers on the shore, the sun shining softly through the trees', words: ['forest', 'tree', 'fog', 'lake', 'flower', 'sun'] },
  { id: 'bai-bien-mien-trung', style: 'thien-nhien', title: 'Biển miền Trung', scene: 'a peaceful beach in central Vietnam, white sand with sea shells, one colourful beach umbrella, turquoise sea', words: ['beach', 'sand', 'shell', 'umbrella', 'sea'] },

  { id: 'pho-co-hoi-an', style: 'anime', title: 'Phố cổ Hội An', scene: 'old yellow houses along a river at dusk, colourful silk lanterns glowing, a small wooden bridge, a full moon over the street', words: ['lantern', 'street', 'river', 'bridge', 'moon', 'house'] },
  { id: 'san-ga-mua-he', style: 'anime', title: 'Sân ga mùa hè', scene: 'a small countryside train station in summer, a train arriving, a bicycle parked by the fence, huge bright sky with tall clouds', words: ['train', 'station', 'bicycle', 'sky'] },
  { id: 'mai-nha-chieu-he', style: 'anime', title: 'Mái nhà chiều hè', scene: 'a cat sleeping on a tiled roof on a summer afternoon, wide blue sky with fluffy clouds', words: ['roof', 'cat', 'sky', 'cloud'] },
  { id: 'doi-hoa', style: 'anime', title: 'Đồi hoa', scene: 'a green hill covered with flowers bending in the wind, butterflies flying, soft sunlight', words: ['flower', 'butterfly', 'hill', 'wind'] },

  { id: 'bua-sang', style: 'cute', title: 'Bữa sáng', scene: 'a cute breakfast table: bread, a fried egg, a glass of milk, a banana and a cup, all with tiny happy faces', words: ['bread', 'egg', 'milk', 'banana', 'cup'] },
  { id: 'thu-cung', style: 'cute', title: 'Thú cưng', scene: 'a cat, a dog, a rabbit, a fish in a round bowl and a little bird sitting together on a soft cushion', words: ['cat', 'dog', 'rabbit', 'fish', 'bird'] },
  { id: 'mua-he-mat-lanh', style: 'cute', title: 'Mùa hè mát lạnh', scene: 'summer fun: a glass of orange juice with ice cubes, a smiling sun, a tiny beach with a bucket', words: ['ice', 'juice', 'sun', 'beach'] },
  { id: 'do-dung-hoc-tap', style: 'cute', title: 'Đồ dùng học tập', scene: 'school things: an open book, a pencil, a school bag, a ruler and a round clock, neatly arranged', words: ['book', 'pencil', 'bag', 'ruler', 'clock'] },

  { id: 'la-sau-mua', style: 'toi-gian', title: 'Lá sau mưa', scene: 'one green leaf with rain drops, a few drops of water falling, soft sage-green gradient', words: ['leaf', 'rain', 'water'] },
  { id: 'trang-khuya', style: 'toi-gian', title: 'Trăng khuya', scene: 'a thin crescent moon and a few small stars on a smooth dark-blue to purple night gradient', words: ['moon', 'star', 'night'] },
  { id: 'ly-ca-phe', style: 'toi-gian', title: 'Ly cà phê', scene: 'a single cup of coffee seen from the side on a beige background, soft shadow', words: ['coffee', 'cup'] },
  { id: 'khinh-khi-cau', style: 'toi-gian', title: 'Khinh khí cầu', scene: 'one small hot-air balloon floating in a pastel peach sky with a few soft clouds', words: ['balloon', 'sky', 'cloud'] },

  { id: 'ban-hoc-dem-mua', style: 'goc-hoc-tap', title: 'Bàn học đêm mưa', scene: 'a desk by the window on a rainy night, a warm desk lamp, an open book, a cup of hot tea, rain drops on the window glass', words: ['desk', 'lamp', 'book', 'rain', 'window', 'tea'] },
  { id: 'quan-ca-phe-ha-noi', style: 'goc-hoc-tap', title: 'Cà phê phố Hà Nội', scene: 'a small sidewalk coffee shop in Hanoi old quarter, a low table and plastic chairs, coffee cups, motorbikes passing on the street', words: ['coffee', 'table', 'chair', 'street', 'motorbike'] },
  { id: 'thu-vien', style: 'goc-hoc-tap', title: 'Thư viện', scene: 'a quiet library corner, tall wooden shelves full of books, a big round clock on the wall, warm afternoon light', words: ['library', 'book', 'shelf', 'clock'] },
  { id: 'phong-buoi-sang', style: 'goc-hoc-tap', title: 'Phòng buổi sáng', scene: 'a bright bedroom in the morning, a bed with soft blankets, a green plant, a guitar leaning on the wall, sunlight from the window', words: ['bed', 'plant', 'window', 'guitar'] },

  { id: 'ngan-ha-tren-nui', style: 'dem-sao', title: 'Ngân hà trên núi', scene: 'the milky way over dark mountains, a glowing tent at a camping site, countless stars in the night sky', words: ['star', 'mountain', 'night', 'tent', 'camping'] },
  { id: 'dem-trung-thu', style: 'dem-sao', title: 'Đêm Trung thu', scene: 'Mid-Autumn night in Vietnam, a big full moon, a child holding a star-shaped lantern, a moon cake on a small plate', words: ['moon', 'lantern', 'cake', 'child'] },
  { id: 'thanh-pho-dem', style: 'dem-sao', title: 'Thành phố về đêm', scene: 'a modern city at night with lit buildings, a long bridge with lights reflected in the river', words: ['city', 'bridge', 'river', 'building'] },
  { id: 'vu-tru', style: 'dem-sao', title: 'Vũ trụ', scene: 'outer space: the earth glowing below, a cute astronaut floating, a rocket flying, a ringed planet in the distance', words: ['planet', 'rocket', 'earth', 'astronaut'] }
];
