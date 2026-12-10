/* Khóa Phonics Easy (đặc tả 06): "Bé Mầm và chuyến tàu đi tìm Âm Thanh". Nội dung tự viết, chỉ tham khảo phương pháp phonics chung.
   PH_STATIONS: 5 ga; ga chưa có bài thì soon:1. Mỗi ga: intro 4 khung [emoji, lời], clue (manh mối về chú chim), msg (chữ của mật thư),
     hook (đoạn kết bỏ ngỏ sau khi mở cổng), lessons (id bài).
   PH_LESSONS[id] = {st, t, say (câu thoại mở bài), items:[{k, g, ip, tip, w:[[từ, emoji, nghĩa]…], fake?:[từ vô nghĩa]}], story:[[en, vi]…], chant:[…]}
     Ga 1: k là chữ cái (âm đầu); Ga 2: k là họ vần (-at…), âm ghép từ âm từng chữ.
   PH_SOUND[chữ] = [IPA, từ gợi ý khi chưa có file âm thanh]. File âm: img/../audio/phonics/<chữ>.mp3 (tools/phonics-am.py). */
window.PH_SOUND = {
  a: ['æ', 'ant'], b: ['b', 'bus'], c: ['k', 'cat'], d: ['d', 'dog'], e: ['ɛ', 'egg'], f: ['f', 'fish'], g: ['ɡ', 'goat'], h: ['h', 'hat'],
  i: ['ɪ', 'ink'], j: ['ʤ', 'jam'], k: ['k', 'kite'], l: ['l', 'lion'], m: ['m', 'moon'], n: ['n', 'nose'], o: ['ɑ', 'octopus'], p: ['p', 'pig'],
  q: ['kw', 'queen'], r: ['ɹ', 'rabbit'], s: ['s', 'sun'], t: ['t', 'tiger'], u: ['ʌ', 'umbrella'], v: ['v', 'van'], w: ['w', 'web'],
  x: ['ks', 'box'], y: ['j', 'yak'], z: ['z', 'zebra']
};

window.PH_STATIONS = [
  { id: 'g1', ic: '🏘️', name: 'Làng Chữ Cái', sub: 'Âm của 26 chữ cái', chr: '🐍', chrName: 'Bác bưu tá Mr. S', msg: 'You',
    intro: [['🏘️', 'Sáng nay, mọi con chữ trong làng của Kim bỗng câm lặng. Biển chợ, sách truyện, thư của ông vẫn còn chữ, nhưng không ai đọc thành tiếng được.'],
      ['🐦', 'Đêm qua, một chú chim nhỏ lông xám bay ngang làng, mang theo chiếc túi đựng "hạt âm". Túi thủng, hạt âm rơi khắp dọc đường ray.'],
      ['🌱', 'Bé Mầm là hạt đậu xanh biết nảy mầm, nên chỉ Bé Mầm mới làm được hạt âm mọc lại. Ông ngoại cho chạy lại chuyến tàu cũ Easy Express.'],
      ['🚂', 'Bạn là Trưởng toa! Mỗi âm bạn học là một hạt âm được trồng lại. Ga đầu tiên: Làng Chữ Cái, nơi bác bưu tá Mr. S đang chờ.']],
    clue: ['🪶', 'Dưới cột thư có một chiếc lông chim màu xám tro.'],
    hook: 'Cổng làng mở ra. Có tiếng vỗ cánh rất khẽ… Trên đường ray hiện những dấu chân chim nhỏ, đi thẳng về phía khu rừng.',
    lessons: ['ph-abc', 'ph-def', 'ph-ghi', 'ph-jkl', 'ph-mno', 'ph-pqr', 'ph-stu', 'ph-vwx', 'ph-yz'] },
  { id: 'g2', ic: '🌳', name: 'Rừng Vần Ngắn', sub: 'Âm ngắn a e i o u, ghép từ 3 chữ', chr: '👾', chrName: 'Quái vật Zat, Gop, Mib', msg: 'can',
    intro: [['🌳', 'Tàu dừng ở Rừng Vần Ngắn. Ở đây mỗi họ vần là một gia đình: nhà -at, nhà -en, nhà -ig, nhà -og, nhà -ug.'],
      ['👾', 'Ba quái vật tinh nghịch Zat, Gop và Mib chặn đường: "Muốn qua thì đọc đúng tên tụi tớ!" Tên của chúng chẳng có nghĩa gì cả.'],
      ['🌱', 'Bé Mầm thì thầm: "Đừng sợ! Ghép từng âm lại là đọc được mọi từ, kể cả từ không có nghĩa."'],
      ['🎵', 'Trong một tổ chim bỏ hoang, Kim thấy một chiếc hộp nhạc bị vỡ…']],
    clue: ['🎵', 'Trong hộp nhạc vỡ có tờ giấy viết dở: "I want to…"'],
    hook: 'Tờ giấy trong hộp nhạc chỉ viết được nửa câu "I want to…". Chú chim muốn gì? Phía xa, Biển Âm Dài lấp lánh dưới nắng.',
    lessons: ['ph-a', 'ph-e', 'ph-i', 'ph-o', 'ph-u'] },
  { id: 'g3', ic: '🌊', name: 'Biển Âm Dài', sub: 'Chữ e câm, cặp nguyên âm', chr: '🧚', chrName: 'Cô Tiên Chữ E Câm', msg: 'read', soon: 1 },
  { id: 'g4', ic: '⛰️', name: 'Núi Phụ Âm Ghép', sub: 'bl, st, sh, ch, th…', chr: '🪨', chrName: 'Anh em Đá Lăn Sh và Ch', msg: 'this', soon: 1 },
  { id: 'g5', ic: '🌃', name: 'Thành Phố Đêm', sub: 'ar, or, ir, ur, oo, ou…', chr: '🎩', chrName: 'Ông Trùm R', msg: 'now', soon: 1 }
];

window.PH_LESSONS = (function () {
  const L = (k, tip, w) => ({ k, g: k.toUpperCase() + k, ip: '/' + window.PH_SOUND[k][0] + '/', tip, w });
  return {
  // ===== Ga 1: Làng Chữ Cái (âm đầu của chữ cái)
  'ph-abc': { st: 'g1', t: 'Aa · Bb · Cc', say: 'Bác Mr. S đưa cho Kim ba lá thư đầu tiên: A, B và C!', items: [
    L('a', 'Há miệng rộng, kéo khóe môi sang hai bên, đọc ngắn: "a" lai "e".', [['ant', '🐜', 'con kiến'], ['apple', '🍎', 'quả táo'], ['axe', '🪓', 'cái rìu'], ['alligator', '🐊', 'cá sấu']]),
    L('b', 'Mím hai môi rồi bật ra thật nhẹ, không thêm "ờ" dài phía sau.', [['bus', '🚌', 'xe buýt'], ['bear', '🐻', 'con gấu'], ['banana', '🍌', 'quả chuối'], ['ball', '🏀', 'quả bóng']]),
    L('c', 'Cuống lưỡi chạm vòm họng rồi bật hơi: "k" nhẹ, như chữ "c" tiếng Việt nhưng có hơi.', [['cat', '🐱', 'con mèo'], ['cup', '☕', 'cái cốc'], ['car', '🚗', 'xe ô tô'], ['cake', '🎂', 'bánh ngọt']])],
    story: [['A cat.', 'Một con mèo.'], ['A cake.', 'Một cái bánh.'], ['A cat and a cake!', 'Một con mèo và một cái bánh!']],
    chant: ['a, a, ant!', 'b, b, bus!', 'c, c, cat!'] },
  'ph-def': { st: 'g1', t: 'Dd · Ee · Ff', say: 'Nhà chữ D, E, F đóng cửa im ỉm. Mình trồng hạt âm cho chúng nhé!', items: [
    L('d', 'Đầu lưỡi chạm lợi trên rồi bật ra, giống "đ" nhưng nhẹ hơn.', [['dog', '🐶', 'con chó'], ['duck', '🦆', 'con vịt'], ['drum', '🥁', 'cái trống'], ['door', '🚪', 'cái cửa']]),
    L('e', 'Miệng mở vừa, đọc ngắn như "e" tiếng Việt.', [['egg', '🥚', 'quả trứng'], ['elephant', '🐘', 'con voi'], ['envelope', '✉️', 'phong bì'], ['elf', '🧝', 'chú yêu tinh']]),
    L('f', 'Răng trên chạm nhẹ môi dưới, thổi hơi ra: "fff".', [['fish', '🐟', 'con cá'], ['fox', '🦊', 'con cáo'], ['frog', '🐸', 'con ếch'], ['fan', '🪭', 'cái quạt']])],
    story: [['A dog.', 'Một con chó.'], ['A duck.', 'Một con vịt.'], ['A dog and a duck and a fish!', 'Một con chó, một con vịt và một con cá!']],
    chant: ['d, d, dog!', 'e, e, egg!', 'f, f, fish!'] },
  'ph-ghi': { st: 'g1', t: 'Gg · Hh · Ii', say: 'Hạt âm G vừa nảy mầm, bên cạnh còn hạt H và hạt I.', items: [
    L('g', 'Cuống lưỡi chạm vòm họng, bật ra có rung cổ, như "g" trong "gà".', [['goat', '🐐', 'con dê'], ['girl', '👧', 'bé gái'], ['gift', '🎁', 'món quà'], ['guitar', '🎸', 'đàn ghi-ta']]),
    L('h', 'Chỉ thở hơi ra nhẹ, như "h" tiếng Việt.', [['hat', '🎩', 'cái mũ'], ['horse', '🐴', 'con ngựa'], ['house', '🏠', 'ngôi nhà'], ['hand', '✋', 'bàn tay']]),
    L('i', 'Miệng mở hẹp, đọc thật ngắn, giữa "i" và "ê".', [['insect', '🐛', 'côn trùng'], ['ink', '🖋️', 'mực'], ['inch', '📏', 'đơn vị inch'], ['igloo', '🛖', 'nhà tuyết']])],
    story: [['A girl.', 'Một bạn gái.'], ['A hat.', 'Một cái mũ.'], ['A girl and a hat and a gift!', 'Một bạn gái, một cái mũ và một món quà!']],
    chant: ['g, g, goat!', 'h, h, hat!', 'i, i, ink!'] },
  'ph-jkl': { st: 'g1', t: 'Jj · Kk · Ll', say: 'Mr. S kêu "sss" vui vẻ: "Cháu giỏi quá! Tiếp theo là J, K, L."', items: [
    L('j', 'Môi hơi chu ra, đọc như "dj" ngắn.', [['jam', '🍯', 'mứt'], ['juice', '🧃', 'nước ép'], ['jeans', '👖', 'quần bò'], ['jellyfish', '🪼', 'con sứa']]),
    L('k', 'Giống âm của chữ c: bật hơi "k".', [['kite', '🪁', 'con diều'], ['key', '🔑', 'chìa khóa'], ['king', '🤴', 'nhà vua'], ['kangaroo', '🦘', 'chuột túi']]),
    L('l', 'Đầu lưỡi chạm lợi trên, giữ "lll".', [['lion', '🦁', 'sư tử'], ['leaf', '🍃', 'chiếc lá'], ['lemon', '🍋', 'quả chanh'], ['lamp', '🪔', 'cái đèn']])],
    story: [['A king.', 'Một nhà vua.'], ['A kite.', 'Một con diều.'], ['A king and a kite and a lion!', 'Một nhà vua, một con diều và một sư tử!']],
    chant: ['j, j, jam!', 'k, k, kite!', 'l, l, lion!'] },
  'ph-mno': { st: 'g1', t: 'Mm · Nn · Oo', say: 'Hạt âm M kêu "mmm" như khi ăn món ngon đó!', items: [
    L('m', 'Mím môi, ngân trong mũi "mmm".', [['moon', '🌙', 'mặt trăng'], ['monkey', '🐵', 'con khỉ'], ['milk', '🥛', 'sữa'], ['mouse', '🐭', 'con chuột']]),
    L('n', 'Đầu lưỡi chạm lợi trên, ngân "nnn".', [['nose', '👃', 'cái mũi'], ['nest', '🪺', 'cái tổ'], ['net', '🥅', 'cái lưới'], ['nut', '🥜', 'hạt lạc']]),
    L('o', 'Há miệng tròn, đọc ngắn như "o" lai "a".', [['octopus', '🐙', 'bạch tuộc'], ['ox', '🐂', 'con bò đực'], ['otter', '🦦', 'rái cá'], ['olive', '🫒', 'quả ô-liu']])],
    story: [['A monkey.', 'Một con khỉ.'], ['A moon.', 'Mặt trăng.'], ['A monkey and a moon and a nest!', 'Một con khỉ, mặt trăng và một cái tổ!']],
    chant: ['m, m, moon!', 'n, n, nose!', 'o, o, octopus!'] },
  'ph-pqr': { st: 'g1', t: 'Pp · Qq · Rr', say: 'Chú ý nhé: chữ Q luôn đi cùng chữ u, đọc là "kw"!', items: [
    L('p', 'Mím môi rồi bật hơi mạnh, đặt tay trước miệng sẽ thấy hơi gió.', [['pig', '🐷', 'con lợn'], ['pen', '🖊️', 'cái bút'], ['pizza', '🍕', 'bánh pi-za'], ['panda', '🐼', 'gấu trúc']]),
    L('q', 'Qu đọc "kw": bật "k" rồi chu môi thành "w".', [['queen', '👸', 'nữ hoàng'], ['quiet', '🤫', 'yên lặng'], ['question', '❓', 'câu hỏi'], ['quilt', '🛏️', 'chăn bông']]),
    L('r', 'Cong lưỡi lên nhưng không chạm vòm miệng, môi hơi tròn: "rrr".', [['rabbit', '🐰', 'con thỏ'], ['rainbow', '🌈', 'cầu vồng'], ['rose', '🌹', 'hoa hồng'], ['robot', '🤖', 'người máy']])],
    story: [['A pig.', 'Một con lợn.'], ['A queen.', 'Một nữ hoàng.'], ['A pig and a queen and a robot!', 'Một con lợn, một nữ hoàng và một người máy!']],
    chant: ['p, p, pig!', 'q, q, queen!', 'r, r, rabbit!'] },
  'ph-stu': { st: 'g1', t: 'Ss · Tt · Uu', say: 'Mr. S reo lên: "Sss! Đến chữ của bác rồi!"', items: [
    L('s', 'Răng khép hờ, đẩy hơi qua kẽ răng: "sss" như tiếng rắn.', [['sun', '☀️', 'mặt trời'], ['sock', '🧦', 'chiếc tất'], ['snake', '🐍', 'con rắn'], ['sandwich', '🥪', 'bánh mì kẹp']]),
    L('t', 'Đầu lưỡi chạm lợi trên rồi bật hơi: "t" có gió.', [['tiger', '🐯', 'con hổ'], ['tent', '⛺', 'cái lều'], ['tomato', '🍅', 'cà chua'], ['turtle', '🐢', 'con rùa']]),
    L('u', 'Miệng mở vừa, đọc ngắn như "ă" tiếng Việt.', [['umbrella', '☂️', 'cái ô'], ['up', '⬆️', 'lên trên'], ['uncle', '🧔', 'chú, bác'], ['underwear', '🩲', 'quần lót']])],
    story: [['A sun.', 'Mặt trời.'], ['A tent.', 'Một cái lều.'], ['A snake in a tent!', 'Một con rắn trong lều!']],
    chant: ['s, s, sun!', 't, t, tiger!', 'u, u, up!'] },
  'ph-vwx': { st: 'g1', t: 'Vv · Ww · Xx', say: 'Chữ X hay đứng cuối từ, đọc "ks" như trong box!', items: [
    L('v', 'Răng trên chạm môi dưới như f, nhưng rung cổ: "vvv".', [['van', '🚐', 'xe tải nhỏ'], ['violin', '🎻', 'đàn vi-ô-lông'], ['volcano', '🌋', 'núi lửa'], ['vest', '🦺', 'áo gi-lê']]),
    L('w', 'Chu tròn môi rồi mở ra: "w" như "qu" nhẹ.', [['web', '🕸️', 'mạng nhện'], ['watch', '⌚', 'đồng hồ đeo tay'], ['whale', '🐳', 'cá voi'], ['worm', '🪱', 'con giun']]),
    L('x', 'Đọc "ks", thường ở cuối từ.', [['box', '📦', 'cái hộp'], ['six', '6️⃣', 'số sáu'], ['fox', '🦊', 'con cáo'], ['taxi', '🚕', 'xe tắc-xi']])],
    story: [['A fox.', 'Một con cáo.'], ['A box.', 'Một cái hộp.'], ['A fox in a box!', 'Một con cáo trong hộp!']],
    chant: ['v, v, van!', 'w, w, web!', 'x, x, box!'] },
  'ph-yz': { st: 'g1', t: 'Yy · Zz', say: 'Hai hạt âm cuối cùng của làng! Trồng xong là cổng làng sẽ hiện ra.', items: [
    L('y', 'Lưỡi nâng cao, đọc "d" lai "i" rất nhẹ, như "y" trong "yêu".', [['yo-yo', '🪀', 'cái yo-yo'], ['yak', '🐃', 'bò tây tạng'], ['yellow', '💛', 'màu vàng'], ['yawn', '🥱', 'ngáp']]),
    L('z', 'Như s nhưng rung cổ: "zzz" như tiếng ong.', [['zebra', '🦓', 'ngựa vằn'], ['zero', '0️⃣', 'số không'], ['zipper', '🤐', 'khóa kéo'], ['zoo', '🦒', 'sở thú']])],
    story: [['A yak.', 'Một con bò tây tạng.'], ['A zebra.', 'Một con ngựa vằn.'], ['A yak and a zebra at the zoo!', 'Một con bò tây tạng và một con ngựa vằn ở sở thú!']],
    chant: ['y, y, yak!', 'z, z, zebra!', 'z, z, zoo!'] },

  // ===== Ga 2: Rừng Vần Ngắn (ghép phụ âm + vần)
  'ph-a': { st: 'g2', t: 'Âm a ngắn: -at · -an · -ap', say: 'Nhà -at, nhà -an và nhà -ap đang đợi bạn gõ cửa!', items: [
    { k: 'at', g: '-at', ip: '/æt/', tip: 'a ngắn + t. Đổi chữ đầu là có từ mới: c-at, b-at, h-at.', w: [['cat', '🐱', 'con mèo'], ['bat', '🦇', 'con dơi'], ['hat', '🎩', 'cái mũ'], ['rat', '🐀', 'con chuột']], fake: ['zat', 'jat'] },
    { k: 'an', g: '-an', ip: '/æn/', tip: 'a ngắn + n.', w: [['fan', '🪭', 'cái quạt'], ['van', '🚐', 'xe tải nhỏ'], ['can', '🥫', 'cái lon'], ['pan', '🍳', 'cái chảo']], fake: ['lan', 'zan'] },
    { k: 'ap', g: '-ap', ip: '/æp/', tip: 'a ngắn + p.', w: [['cap', '🧢', 'mũ lưỡi trai'], ['map', '🗺️', 'bản đồ'], ['nap', '😴', 'giấc ngủ ngắn'], ['tap', '🚰', 'vòi nước']], fake: ['vap', 'dap'] }],
    story: [['A fat cat.', 'Một con mèo béo.'], ['The cat has a hat.', 'Con mèo có một cái mũ.'], ['The cat has a nap in a van.', 'Con mèo ngủ trưa trong xe.'], ['Zat ran. Kim can see it!', 'Zat chạy mất. Kim thấy rồi!']],
    chant: ['cat, bat, hat, rat!', 'fan, van, can, pan!', 'cap, map, nap, tap!'] },
  'ph-e': { st: 'g2', t: 'Âm e ngắn: -en · -et · -ed', say: 'Quái vật Gop đố: "Ten hen in a pen?" Bạn đọc được không?', items: [
    { k: 'en', g: '-en', ip: '/ɛn/', tip: 'e ngắn + n.', w: [['hen', '🐔', 'con gà mái'], ['pen', '🖊️', 'cái bút'], ['ten', '🔟', 'số mười'], ['men', '👬', 'những người đàn ông']], fake: ['ven', 'jen'] },
    { k: 'et', g: '-et', ip: '/ɛt/', tip: 'e ngắn + t.', w: [['net', '🥅', 'cái lưới'], ['jet', '✈️', 'máy bay phản lực'], ['wet', '💦', 'ướt'], ['vet', '🩺', 'bác sĩ thú y']], fake: ['zet', 'fet'] },
    { k: 'ed', g: '-ed', ip: '/ɛd/', tip: 'e ngắn + d.', w: [['bed', '🛏️', 'cái giường'], ['red', '🔴', 'màu đỏ'], ['fed', '🍼', 'đã cho ăn'], ['wed', '💒', 'kết hôn']], fake: ['ged', 'ned'] }],
    story: [['Ten red hens.', 'Mười con gà mái đỏ.'], ['A hen is in bed.', 'Một con gà nằm trên giường.'], ['A hen is wet.', 'Một con gà bị ướt.'], ['Get the net, Gop!', 'Lấy cái lưới đi, Gop!']],
    chant: ['hen, pen, ten, men!', 'net, jet, wet, vet!', 'bed, red, fed, wed!'] },
  'ph-i': { st: 'g2', t: 'Âm i ngắn: -ig · -in · -it', say: 'Mib nhỏ nhất nhưng nghịch nhất. Mib đang đào hố đó!', items: [
    { k: 'ig', g: '-ig', ip: '/ɪɡ/', tip: 'i ngắn + g.', w: [['pig', '🐷', 'con lợn'], ['dig', '⛏️', 'đào'], ['wig', '👩‍🦱', 'bộ tóc giả'], ['big', '🐘', 'to lớn']], fake: ['mig', 'zig'] },
    { k: 'in', g: '-in', ip: '/ɪn/', tip: 'i ngắn + n.', w: [['pin', '📌', 'cái ghim'], ['bin', '🗑️', 'thùng rác'], ['fin', '🦈', 'vây cá'], ['win', '🏆', 'chiến thắng']], fake: ['jin', 'vin'] },
    { k: 'it', g: '-it', ip: '/ɪt/', tip: 'i ngắn + t.', w: [['sit', '🪑', 'ngồi'], ['hit', '🏏', 'đánh'], ['kit', '🧰', 'bộ đồ nghề'], ['fit', '💪', 'khỏe mạnh']], fake: ['vit', 'jit'] }],
    story: [['A big pig.', 'Một con lợn to.'], ['The pig can dig.', 'Con lợn biết đào.'], ['Mib sits in a bin.', 'Mib ngồi trong thùng rác.'], ['The big pig wins!', 'Con lợn to thắng rồi!']],
    chant: ['pig, dig, wig, big!', 'pin, bin, fin, win!', 'sit, hit, kit, fit!'] },
  'ph-o': { st: 'g2', t: 'Âm o ngắn: -og · -op · -ot', say: 'Gop nhảy lên khúc gỗ: "Hop, hop, hop!"', items: [
    { k: 'og', g: '-og', ip: '/ɑɡ/', tip: 'o ngắn + g.', w: [['dog', '🐶', 'con chó'], ['log', '🪵', 'khúc gỗ'], ['jog', '🏃', 'chạy bộ'], ['fog', '🌫️', 'sương mù']], fake: ['zog', 'mog'] },
    { k: 'op', g: '-op', ip: '/ɑp/', tip: 'o ngắn + p.', w: [['mop', '🧹', 'cây lau nhà'], ['hop', '🐇', 'nhảy lò cò'], ['top', '🔝', 'đỉnh, trên cùng'], ['pop', '🎈', 'nổ bụp']], fake: ['gop', 'vop'] },
    { k: 'ot', g: '-ot', ip: '/ɑt/', tip: 'o ngắn + t.', w: [['pot', '🍲', 'cái nồi'], ['hot', '🔥', 'nóng'], ['dot', '⚫', 'dấu chấm'], ['not', '❌', 'không']], fake: ['zot', 'vot'] }],
    story: [['A dog on a log.', 'Một con chó trên khúc gỗ.'], ['Hop, dog, hop!', 'Nhảy đi, chó ơi!'], ['The pot is hot.', 'Cái nồi đang nóng.'], ['Gop can not hop on top!', 'Gop không nhảy lên đỉnh được!']],
    chant: ['dog, log, jog, fog!', 'mop, hop, top, pop!', 'pot, hot, dot, not!'] },
  'ph-u': { st: 'g2', t: 'Âm u ngắn: -ug · -un · -ub', say: 'Bài cuối của khu rừng! Sau đó là cổng rừng và một bí mật.', items: [
    { k: 'ug', g: '-ug', ip: '/ʌɡ/', tip: 'u ngắn + g.', w: [['bug', '🐛', 'con bọ'], ['mug', '☕', 'cốc có quai'], ['hug', '🤗', 'ôm'], ['rug', '🧶', 'tấm thảm']], fake: ['zug', 'vug'] },
    { k: 'un', g: '-un', ip: '/ʌn/', tip: 'u ngắn + n.', w: [['sun', '☀️', 'mặt trời'], ['run', '🏃', 'chạy'], ['bun', '🍞', 'bánh bao, bánh mì tròn'], ['fun', '🎉', 'vui']], fake: ['zun', 'lun'] },
    { k: 'ub', g: '-ub', ip: '/ʌb/', tip: 'u ngắn + b.', w: [['tub', '🛁', 'bồn tắm'], ['cub', '🐻', 'gấu con'], ['rub', '🧽', 'chà, xoa'], ['sub', '🥪', 'bánh mì dài']], fake: ['mub', 'jub'] }],
    story: [['A bug in the sun.', 'Một con bọ dưới nắng.'], ['A cub in a tub.', 'Một chú gấu con trong bồn tắm.'], ['Run, bug, run!', 'Chạy đi, bọ ơi, chạy đi!'], ['Hug, hug! It is fun!', 'Ôm nào! Vui quá!']],
    chant: ['bug, mug, hug, rug!', 'sun, run, bun, fun!', 'tub, cub, rub, sub!'] }
};
})();
