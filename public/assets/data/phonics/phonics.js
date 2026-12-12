/* Khóa Phonics Easy (đặc tả 06): "Bé Mầm và chuyến tàu đi tìm Âm Thanh". Nội dung tự viết, chỉ tham khảo phương pháp phonics chung.
   PH_STATIONS: 5 ga; ga chưa có bài thì soon:1. Mỗi ga: intro 4 khung [emoji, lời], clue (manh mối về chú chim), msg (chữ của mật thư),
     hook (đoạn kết bỏ ngỏ sau khi mở cổng), lessons (id bài).
   PH_LESSONS[id] = {st, t, say?, items:[{k, g, ip, tip, w:[[từ, emoji, nghĩa]…], fake?:[từ vô nghĩa]}], story?, chant, slides?}
     Ga 1 (pl-<chữ>) dựng từ PH_LANDS (phonics-lands.js): truyện 10 trang + bảng đọc + trò chơi; Ga 2 (ph-<nguyên âm>): k là họ vần (-at…).
   PH_SOUND[chữ] = [IPA, từ gợi ý khi chưa có file âm thanh]. File âm: img/../audio/phonics/<chữ>.mp3 (tools/phonics-am.py). */
window.PH_SOUND = {
  a: ['æ', 'ant'], b: ['b', 'bus'], c: ['k', 'cat'], d: ['d', 'dog'], e: ['ɛ', 'egg'], f: ['f', 'fish'], g: ['ɡ', 'goat'], h: ['h', 'hat'],
  i: ['ɪ', 'ink'], j: ['ʤ', 'jam'], k: ['k', 'kite'], l: ['l', 'lion'], m: ['m', 'moon'], n: ['n', 'nose'], o: ['ɑ', 'octopus'], p: ['p', 'pig'],
  q: ['kw', 'queen'], r: ['ɹ', 'rabbit'], s: ['s', 'sun'], t: ['t', 'tiger'], u: ['ʌ', 'umbrella'], v: ['v', 'van'], w: ['w', 'web'],
  x: ['ks', 'box'], y: ['j', 'yak'], z: ['z', 'zebra']
};

// Mẹo khẩu hình từng âm (hiện ở bảng đọc)
window.PH_TIP = {"a": "Há miệng rộng, kéo khóe môi sang hai bên, đọc ngắn: \"a\" lai \"e\".","b": "Mím hai môi rồi bật ra thật nhẹ, không thêm \"ờ\" dài phía sau.","c": "Cuống lưỡi chạm vòm họng rồi bật hơi: \"k\" nhẹ, như chữ \"c\" tiếng Việt nhưng có hơi.","d": "Đầu lưỡi chạm lợi trên rồi bật ra, giống \"đ\" nhưng nhẹ hơn.","e": "Miệng mở vừa, đọc ngắn như \"e\" tiếng Việt.","f": "Răng trên chạm nhẹ môi dưới, thổi hơi ra: \"fff\".","g": "Cuống lưỡi chạm vòm họng, bật ra có rung cổ, như \"g\" trong \"gà\".","h": "Chỉ thở hơi ra nhẹ, như \"h\" tiếng Việt.","i": "Miệng mở hẹp, đọc thật ngắn, giữa \"i\" và \"ê\".","j": "Môi hơi chu ra, đọc như \"dj\" ngắn.","k": "Giống âm của chữ c: bật hơi \"k\".","l": "Đầu lưỡi chạm lợi trên, giữ \"lll\".","m": "Mím môi, ngân trong mũi \"mmm\".","n": "Đầu lưỡi chạm lợi trên, ngân \"nnn\".","o": "Há miệng tròn, đọc ngắn như \"o\" lai \"a\".","p": "Mím môi rồi bật hơi mạnh, đặt tay trước miệng sẽ thấy hơi gió.","q": "Qu đọc \"kw\": bật \"k\" rồi chu môi thành \"w\".","r": "Cong lưỡi lên nhưng không chạm vòm miệng, môi hơi tròn: \"rrr\".","s": "Răng khép hờ, đẩy hơi qua kẽ răng: \"sss\" như tiếng rắn.","t": "Đầu lưỡi chạm lợi trên rồi bật hơi: \"t\" có gió.","u": "Miệng mở vừa, đọc ngắn như \"ă\" tiếng Việt.","v": "Răng trên chạm môi dưới như f, nhưng rung cổ: \"vvv\".","w": "Chu tròn môi rồi mở ra: \"w\" như \"qu\" nhẹ.","x": "Đọc \"ks\", thường ở cuối từ.","y": "Lưỡi nâng cao, đọc \"d\" lai \"i\" rất nhẹ, như \"y\" trong \"yêu\".","z": "Như s nhưng rung cổ: \"zzz\" như tiếng ong."};

window.PH_STATIONS = [
  { id: 'g1', ic: '🚂', name: 'Alphabet World', sub: '26 vùng đất, mỗi chữ cái một chuyến giao hàng', chr: '🚁', chrName: 'Ông lái tàu, Kim và drone giao hàng', msg: 'You',
    intro: [['🚂', 'Ông ngoại của Kim là người lái tàu Easy Express. Ông đã lái tàu đi khắp nơi, nhưng có một vùng đất ông chưa từng tới.'],
      ['🗺️', 'Một ngày nọ, Kim đưa ông tấm bản đồ Alphabet World. Trên bản đồ có 26 vùng đất bí ẩn, mỗi vùng mang tên một chữ cái, từ Apple Garden tới Zoo Park.'],
      ['📦', 'Hai ông cháu quyết định lên đường khám phá. Ở mỗi vùng đất, tàu chở 4 hộp hàng có dấu hỏi. Tên món hàng đều bắt đầu bằng chữ cái của vùng đó, và Kim điều khiển drone giao từng hộp.'],
      ['❓', 'Giao xong 4 hộp, một toa chữ cái trên tàu sáng lên. Khi đủ 26 toa cùng sáng, bí ẩn của Alphabet World sẽ được giải mã.'],
      ['🔍', 'Hãy theo dõi cuộc hành trình của hai ông cháu để cùng giải mã bí ẩn nhé! Chọn vùng đất bạn thích để bắt đầu, không cần theo thứ tự.']],
    // Lời khép lại chặng (hiện khi qua thử thách mật thư): [người nói 'ong' | 'kim', câu]; hình ở img/phonics/ong.webp, kim.webp
    talk: [['ong', 'Giỏi lắm, Kim! Cả 26 toa chữ cái đều sáng rồi. Nhìn kìa, mặt sau tấm bản đồ vừa hiện ra một vùng đất mới!'],
      ['kim', 'Ông ơi, mình đi tiếp thôi! Ở vùng đất mới, cháu sẽ ghép các chữ cái lại để đọc thành từ!']],
    lessons: 'abcdefghijklmnopqrstuvwxyz'.split('').map((c) => 'pl-' + c) },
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
  const S = window.PH_SOUND, T = window.PH_TIP, out = {};
  // ===== Ga 1: Alphabet World, mỗi chữ cái một bài (id pl-<chữ>), dựng từ PH_LANDS (phonics-lands.js)
  // Lời 10 trang khớp tranh mẫu (image-phonics-1): 1 cổng vùng đất · 2 ông nhắc xem danh sách · 3 bảng Delivery List · 4 bốn hộp, gọi drone
  // · 5–8 drone giao từng hộp · 9 toa chữ cái sáng lên · 10 đi giao chuyến sau.
  const NOA = new Set(['honey', 'jam', 'juice', 'milk', 'yogurt', 'ink', 'underwear', 'goggles', 'jeans', 'money', 'rice']);
  const art = (w) => NOA.has(w) ? '' : /^[aeiou]/.test(w) && !/^u[nk]i|^uku/.test(w) ? 'an ' : 'a ';
  const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  (window.PH_LANDS || []).forEach(([k, land, landVi, ic, ws, note]) => {
    const U = k.toUpperCase(), ip = '/' + S[k][0] + '/', w4 = ws.map((w) => w[0]);
    out['pl-' + k] = { st: 'g1', k, t: U + k + ' · ' + land, land, landVi, ic, note,
      items: [{ k, g: U + k, ip, tip: T[k] || '', w: ws.map(([w, e, vi]) => [w, e, vi]) }],
      del: ws.map(([w, e, vi, who, whoVi, whoE]) => ({ w, e, vi, who, whoVi, whoE })),
      slides: [
        { en: 'Choo choo! Welcome to ' + land + '!', vi: 'Tu tu! Chào mừng tới ' + landVi + '!', sc: 'park|🚂 ' + ic + '|👴 👧' },
        { en: "Let's check the delivery list for " + land + ', Kim!', vi: 'Kim ơi, cùng xem danh sách giao hàng của ' + landVi + ' nào!', sc: 'home|👴 👧|📋' },
        { en: 'The delivery list: ' + w4.join(', ') + '.', vi: 'Danh sách giao hàng: ' + ws.map((w) => w[0] + ' (' + w[2] + ')').join(', ') + '.',
          say: ['The delivery list:', ...w4.flatMap((w, i) => [String(i + 1), { w }])], sc: 'home|' + ws.map((w) => w[1]).join(' ') + '|📋', ws: w4 },
        { en: "Here are the four boxes! Let's call the delivery drone!", vi: 'Đây là bốn hộp hàng! Gọi drone giao hàng thôi!', sc: 'home|📦 📦 📦 📦|👧 🚁' },
        ...ws.map(([w, e, vi, who, whoVi, whoE, own]) => {
          const en = own ? own[0] : cap(art(w) + w) + ' for ' + who + '!', v = own ? own[1] : cap(vi) + ' cho ' + whoVi + '!';
          return { en, vi: v, say: [{ s: k }, { s: k }, { w }, en], sc: 'park|' + e + ' ' + whoE + '|🚁', ws: [w] }; }),
        { en: 'Hooray! ' + U + ' is shining! ' + U + ' says ' + ip + '.', vi: 'Hoan hô! Toa chữ ' + U + ' sáng lên rồi! Chữ ' + U + ' đọc là ' + ip + '.',
          say: ['Hooray! ' + U + ' is shining!', U + ' says', { s: k }], sc: 'sky|✨|🚂', big: U + k },
        { en: "Great job! Let's go to the next delivery!", vi: 'Giỏi lắm! Đi giao chuyến hàng tiếp theo nào!', sc: 'sky|🚂|👴 👧' }],
      chant: ws.map((w) => k + ', ' + k + ', ' + w[0] + '!') };
  });
  return Object.assign(out, {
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
});
})();
