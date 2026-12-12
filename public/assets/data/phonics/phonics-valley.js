/* Phonics Easy · Chặng 2: Thung lũng Âm ngắn (Short Vowel Valley). Nạp sau phonics.js: thay ga g2 cũ (Rừng Vần Ngắn) bằng 8 vùng đất + Music Plaza.
   Cốt truyện: sau cơn bão, đồ vật ở thung lũng bị thất lạc, máy Âm ngắn không chạy; dì Dung (con gái ông ngoại) gọi điện nhờ giúp;
   ông và Kim đi kinh khí cầu Easy Air Balloon tới từng vùng đất, Kim dùng ống nhòm tìm đồ vật, mỗi nhóm từ nhận một Thẻ nhạc (Music Card);
   cuối chặng ở Music Plaza dì Dung và Kim kích hoạt các thẻ nhạc, trao huy hiệu.
   Tranh: ../image-phonics-2/<n>.png (20 khung) và music-plaza.png (6 khung), cắt bằng python tools/phonics-anh.py → img/phonics/v<n>/, vend/.
   VL: [số, vùng đất, nghĩa, emoji, [nhóm từ theo tranh (trang 3–6, 9–12, 15–18)], [tên Thẻ nhạc theo tranh], [[vần, tên, IPA, [từ…]] (Thẻ nhạc để học)], câu trang 2 riêng?] */
(function () {
  // Từ → [emoji, nghĩa]
  const W = { cat: ['🐱', 'con mèo'], ant: ['🐜', 'con kiến'], yak: ['🐃', 'bò Tây Tạng'], ax: ['🪓', 'cái rìu'], ram: ['🐏', 'cừu đực'], jam: ['🍓', 'mứt'],
    yam: ['🍠', 'khoai lang'], dam: ['🌊', 'con đập'], fan: ['🪭', 'cái quạt'], man: ['👨', 'người đàn ông'], pan: ['🍳', 'cái chảo'], can: ['🥫', 'cái lon'],
    dad: ['👨', 'bố'], pad: ['📝', 'tập giấy'], bag: ['🎒', 'cái túi'], rag: ['🧣', 'giẻ lau'], cap: ['🧢', 'mũ lưỡi trai'], map: ['🗺️', 'bản đồ'],
    nap: ['😴', 'giấc ngủ ngắn'], tap: ['🚰', 'vòi nước'], bat: ['🦇', 'con dơi'], rat: ['🐀', 'con chuột'], hat: ['👒', 'cái mũ'], mat: ['🟪', 'tấm thảm nhỏ'],
    web: ['🕸️', 'mạng nhện'], egg: ['🥚', 'quả trứng'], vet: ['🩺', 'bác sĩ thú y'], ten: ['🔟', 'số mười'], net: ['🥅', 'cái vợt lưới'], wet: ['💦', 'ướt'],
    pet: ['🐶', 'thú cưng'], hen: ['🐔', 'gà mái'], pen: ['🖊️', 'cái bút'], red: ['🔴', 'màu đỏ'], bed: ['🛏️', 'cái giường'], jet: ['✈️', 'máy bay phản lực'],
    ink: ['🖋️', 'mực'], in: ['📦', 'ở trong'], hip: ['🦛', 'cái hông'], lip: ['👄', 'môi'], tip: ['👆', 'đầu ngón tay'], sip: ['🥤', 'nhấp một ngụm'],
    zip: ['🤐', 'khóa kéo'], rip: ['👖', 'chỗ rách'], bib: ['👶', 'cái yếm'], nib: ['🖋️', 'ngòi bút'], kid: ['🧒', 'đứa trẻ'], lid: ['🫙', 'cái nắp'],
    pin: ['📌', 'cái ghim'], fin: ['🦈', 'vây cá'], bin: ['🗑️', 'thùng rác'], win: ['🏆', 'chiến thắng'], fig: ['🟣', 'quả sung'], wig: ['💇', 'tóc giả'],
    big: ['🐘', 'to lớn'], dig: ['⛏️', 'đào'], pit: ['🕳️', 'cái hố'], hit: ['⚾', 'đánh'], six: ['6️⃣', 'số sáu'], mix: ['🥣', 'trộn'],
    ox: ['🐂', 'con bò đực'], pot: ['🍲', 'cái nồi'], dog: ['🐶', 'con chó'], log: ['🪵', 'khúc gỗ'], hot: ['☀️', 'nóng'], cot: ['🛏️', 'giường gấp'],
    pop: ['🎈', 'nổ bụp'], top: ['🪀', 'con quay'], box: ['📦', 'cái hộp'], fox: ['🦊', 'con cáo'], mop: ['🧹', 'cây lau nhà'], rock: ['🪨', 'hòn đá'],
    sun: ['☀️', 'mặt trời'], cup: ['☕', 'cái cốc'], bus: ['🚌', 'xe buýt'], hut: ['🛖', 'túp lều'], bug: ['🐞', 'con bọ'], mug: ['☕', 'cốc có quai'],
    bun: ['🥟', 'bánh bao'], fun: ['🎉', 'vui'], cut: ['✂️', 'cắt'], nut: ['🌰', 'hạt dẻ'], hug: ['🤗', 'cái ôm'], rug: ['🧶', 'tấm thảm'],
    cub: ['🧸', 'gấu con'], tub: ['🛁', 'bồn tắm'], gum: ['🍬', 'kẹo cao su'], hum: ['🎵', 'ngân nga'], run: ['🏃', 'chạy'] };
  // Câu Kim nói khi thấy đồ vật (mặc định "I see a …!")
  const SEE = { sun: ['I see the sun!', 'Cháu thấy mặt trời!'], ten: ['I see ten!', 'Cháu thấy số mười!'], wet: ['It is wet!', 'Ướt quá!'],
    red: ['I see red!', 'Cháu thấy màu đỏ!'], in: ['It is in the box!', 'Nó ở trong hộp!'], hot: ['It is hot!', 'Nóng quá!'], fun: ['What fun!', 'Vui quá!'],
    run: ['He can run!', 'Bạn ấy chạy nhanh quá!'], hum: ['I hear a hum!', 'Cháu nghe tiếng ngân nga!'], sip: ['He takes a sip!', 'Bạn ấy nhấp một ngụm!'],
    ink: ['I see ink!', 'Cháu thấy mực!'], jam: ['I see jam!', 'Cháu thấy mứt!'], gum: ['I see gum!', 'Cháu thấy kẹo cao su!'] };
  const see = (w) => SEE[w] || ['I see ' + (/^[aeiou]/.test(w) ? 'an ' : 'a ') + w + '!', 'Cháu thấy ' + W[w][1] + '!'];
  const IPA = { a: 'æ', e: 'ɛ', i: 'ɪ', o: 'ɒ', u: 'ʌ' };
  const VL = [
    [1, 'Ant Factory', 'Nhà máy kiến', '🐜', [['cat', 'ant', 'yak', 'ax'], ['ram', 'jam', 'yam', 'dam'], ['fan', 'man', 'pan', 'can']], ['a', 'am', 'an'],
      [['a', 'a', '/æ/', ['cat', 'ant', 'yak', 'ax']], ['am', '-am', '/æm/', ['ram', 'jam', 'yam', 'dam']], ['an', '-an', '/æn/', ['fan', 'man', 'pan', 'can']]],
      ["Here's the clue: cat footprints! Let's find the cat!", 'Ông: Manh mối đây rồi: dấu chân mèo! Mình đi tìm con mèo nào!']],
    [2, 'Adventure Farm', 'Nông trại phiêu lưu', '🚜', [['dad', 'pad', 'bag', 'rag'], ['cap', 'map', 'nap', 'tap'], ['bat', 'rat', 'hat', 'mat']], ['ad ag', 'ap', 'at'],
      [['ad', '-ad · -ag', '/æd/ · /æɡ/', ['dad', 'pad', 'bag', 'rag']], ['ap', '-ap', '/æp/', ['cap', 'map', 'nap', 'tap']], ['at', '-at', '/æt/', ['bat', 'rat', 'hat', 'mat']]]],
    [3, 'Spiderweb Forest', 'Khu rừng mạng nhện', '🕸️', [['web', 'egg', 'vet', 'ten'], ['net', 'wet', 'pet', 'hen'], ['pen', 'red', 'bed', 'jet']], ['e', 'et', 'ed'],
      [['e', 'e', '/ɛ/', ['web', 'egg', 'vet', 'ten']], ['et', '-et', '/ɛt/', ['net', 'wet', 'pet', 'jet']], ['en', '-en · -ed', '/ɛn/ · /ɛd/', ['hen', 'pen', 'red', 'bed']]]],
    [4, 'Ice Cream Town', 'Thị trấn kem', '🍦', [['ink', 'in', 'hip', 'lip'], ['tip', 'sip', 'zip', 'rip'], ['bib', 'nib', 'kid', 'lid']], ['i', 'ip', 'ib id'],
      [['i', 'i', '/ɪ/', ['ink', 'in', 'hip', 'zip']], ['ip', '-ip', '/ɪp/', ['lip', 'tip', 'sip', 'rip']], ['ib', '-ib · -id', '/ɪb/ · /ɪd/', ['bib', 'nib', 'kid', 'lid']]]],
    [5, 'Insect Island', 'Đảo côn trùng', '🐞', [['pin', 'fin', 'bin', 'win'], ['fig', 'wig', 'big', 'dig'], ['pit', 'hit', 'six', 'mix']], ['in', 'ig', 'it ix'],
      [['in', '-in', '/ɪn/', ['pin', 'fin', 'bin', 'win']], ['ig', '-ig', '/ɪɡ/', ['fig', 'wig', 'big', 'dig']], ['it', '-it · -ix', '/ɪt/ · /ɪks/', ['pit', 'hit', 'six', 'mix']]]],
    [6, 'Octopus Port', 'Cảng bạch tuộc', '🐙', [['ox', 'pot', 'dog', 'log'], ['hot', 'cot', 'pop', 'top'], ['box', 'fox', 'mop', 'rock']], ['o', 'op', 'og'],
      [['o', 'o', '/ɒ/', ['ox', 'box', 'fox', 'rock']], ['ot', '-ot', '/ɒt/', ['pot', 'hot', 'cot']], ['op', '-op', '/ɒp/', ['pop', 'top', 'mop']], ['og', '-og', '/ɒɡ/', ['dog', 'log']]]],
    [7, 'Unicorn Lake', 'Hồ kỳ lân', '🦄', [['sun', 'cup', 'bus', 'hut'], ['bug', 'mug', 'bun', 'fun'], ['cut', 'nut', 'hug', 'rug']], ['u', 'un', 'ug ut'],
      [['u', 'u', '/ʌ/', ['cup', 'bus']], ['un', '-un', '/ʌn/', ['sun', 'bun', 'fun']], ['ug', '-ug', '/ʌɡ/', ['bug', 'mug', 'hug', 'rug']], ['ut', '-ut', '/ʌt/', ['hut', 'cut', 'nut']]]],
    [8, 'Universe Science Park', 'Công viên khoa học vũ trụ', '🔭', [['nut', 'hut', 'cut'], ['cub', 'tub', 'gum', 'hum'], ['bun', 'run', 'fun']], ['ut', 'ub um', 'un'],
      [['ut', '-ut', '/ʌt/', ['nut', 'hut', 'cut']], ['ub', '-ub · -um', '/ʌb/ · /ʌm/', ['cub', 'tub', 'gum', 'hum']], ['un', '-un', '/ʌn/', ['bun', 'run', 'fun']]]]];

  const list = (ws) => ws.length > 1 ? ws.slice(0, -1).join(', ') + ' and ' + ws[ws.length - 1] : ws[0];
  const listVi = (ws) => ws.map((w) => w + ' (' + W[w][1] + ')').join(', ');
  const NUM = ['', 'one', 'two', 'three', 'four'];
  const out = {};
  VL.forEach(([n, land, landVi, ic, groups, cards, fams, first]) => {
    const img = 'v' + n, sl = [], wp = {};
    const add = (en, vi, x) => sl.push(Object.assign({ en, vi, sc: 'park|🎈|👴 👧' }, x || {}));
    add('Welcome to ' + land + '!', 'Chào mừng tới ' + landVi + '!', { sc: 'sky|🎈 ' + ic + '|👴 👧' });
    groups.forEach((g, gi) => {
      const c = cards[gi], last = gi === groups.length - 1, k = NUM[g.length];
      if (gi === 0) { if (first) add(first[0], first[1]); else add('Could you help me find them? These are the ' + k + ' key words: ' + list(g) + '.', 'Hai ông cháu giúp tìm đồ nhé? Đây là ' + g.length + ' từ khóa: ' + listVi(g) + '.', { ws: g }); }
      else add((gi === 1 ? 'Next, please find ' + k + ' key words: ' : 'Now, please find the last ' + k + ' key words: ') + list(g) + '.',
        (gi === 1 ? 'Tiếp theo, tìm ' : 'Giờ tìm ') + g.length + ' từ khóa ' + (gi === 1 ? '' : 'cuối ') + 'nhé: ' + listVi(g) + '.', { ws: g });
      g.forEach((w) => { const [en, vi] = see(w); wp[w] = sl.length + 1; add(en, 'Kim: ' + vi, { say: [{ w }, en], ws: [w], sc: 'park|' + W[w][0] + '|👧 🔭' }); });
      if (g.length === 3) add('Great! You found ' + list(g) + '!', 'Giỏi lắm! Cháu tìm được ' + list(g) + ' rồi!');
      const cs = c.split(' ');
      add((last ? 'Excellent! Here is your last Music Card: ' : gi ? 'Wonderful! Here is your Music Card: ' : 'Great! Here is your Music Card: ') + cs.join(' and ') + '!',
        (last ? 'Tuyệt vời! Đây là Thẻ nhạc cuối cùng: ' : 'Giỏi lắm! Đây là Thẻ nhạc: ') + cs.join(' và ') + '!', { sc: 'home|🎵|👴 👧', card: c });
    });
    add("Thank you! Goodbye! Let's go to our next destination!", 'Cảm ơn nhé! Tạm biệt! Mình đi tới vùng đất tiếp theo thôi!', { sc: 'sky|🎈|👴 👧' });
    out['pv-' + n] = { st: 'g2', n, img, k: img, land, landVi, ic, t: n + '. ' + land, wp, slides: sl.slice(0, 20),
      items: fams.map(([k2, g, ip, ws]) => ({ k: k2, g, ip, tip: 'Âm ' + k2[0] + ' ngắn ' + '/' + IPA[k2[0]] + '/' + (k2.length > 1 ? ' + ' + k2.slice(1) : '') + '. Đổi chữ đầu là có từ mới.',
        w: ws.map((w) => [w, W[w][0], W[w][1]]) })),
      chant: fams.map(([k2, , ip, ws]) => ws.join(', ') + '! ' + k2 + ', ' + k2 + '!') };
  });
  // Vùng 5 Insect Island: tranh theo bố cục riêng (trang 2 giới thiệu 4 thẻ, big/dig không có trang riêng, trang 18–19 ăn mừng, chụp ảnh)
  (function () {
    const l = out['pv-5'], S = (en, vi, x) => Object.assign({ en, vi, sc: 'park|🐞|👴 👧' }, x || {});
    const K = (w) => { const [en, vi] = see(w); return S(en, 'Kim: ' + vi, { say: [{ w }, en], ws: [w], sc: 'park|' + W[w][0] + '|👧 🔭' }); };
    l.slides = [S('Welcome to Insect Island!', 'Chào mừng tới Đảo côn trùng!'),
      S('Welcome to Insect Island! Can you find these words? in, ig, it, ix.', 'Chào mừng tới Đảo côn trùng! Hai ông cháu tìm giúp các vần này nhé: in, ig, it, ix.', { card: 'in ig it ix' }),
      K('pin'), K('fin'), K('bin'), K('win'),
      S('Great! Here are your Music Cards: in and ig!', 'Giỏi lắm! Đây là Thẻ nhạc in và ig!', { card: 'in ig' }),
      S("Now, let's find these four words: fig, wig, big and dig.", 'Giờ tìm bốn từ này nhé: fig (quả sung), wig (tóc giả), big (to lớn), dig (đào).', { ws: ['fig', 'wig', 'big', 'dig'] }),
      K('fig'), K('wig'), K('pit'), K('hit'),
      S('Great! Here are your Music Cards: it and ix!', 'Giỏi lắm! Đây là Thẻ nhạc it và ix!', { card: 'it ix' }),
      S("Now, let's find the last two words: six and mix.", 'Giờ tìm hai từ cuối: six (số sáu) và mix (trộn).', { ws: ['six', 'mix'] }),
      K('six'), K('mix'),
      S('Excellent! You found all the words! Here is your last Music Card!', 'Tuyệt vời! Cháu tìm được hết rồi! Đây là Thẻ nhạc cuối cùng!', { card: 'ix' }),
      S('You did it! You completed the adventure!', 'Hai ông cháu làm được rồi! Xong chuyến phiêu lưu ở Đảo côn trùng!'),
      S('Smile! Let\'s take a photo together!', 'Cười lên nào! Cùng chụp một tấm ảnh kỷ niệm!'),
      S("Thank you, Insect Island! Let's go to our next destination!", 'Cảm ơn Đảo côn trùng! Mình đi tới vùng đất tiếp theo thôi!')];
    l.wp = {}; l.slides.forEach((x, i) => { if (x.say) l.wp[x.ws[0]] = i + 1; });
  })();
  // Kết thúc chặng: Music Plaza (6 trang, chỉ có truyện)
  out['pv-end'] = { st: 'g2', n: 9, img: 'vend', k: 'vend', land: 'Music Plaza', landVi: 'Quảng trường Âm nhạc', ic: '🎵', t: 'Music Plaza', end: true, wp: {}, items: [], chant: [],
    slides: [
      { en: 'Welcome back, Grandpa and Kim! You did a great job!', vi: 'Đi đủ 8 vùng đất, ông và Kim tới nhà dì Dung. Dì Dung: "Chào mừng bố và Kim trở về! Hai người giỏi quá!"', sc: 'home|👩|👴 👧' },
      { en: "Let's go to the Music Plaza and use our Music Cards!", vi: 'Dì Dung đưa ông và Kim tới Quảng trường Âm nhạc: "Mình dùng các Thẻ nhạc để đánh thức Thung lũng Âm ngắn nhé!"', sc: 'park|🎵|👩 👴 👧' },
      { en: 'Kim puts the Music Cards into the machine one by one.', vi: 'Kim lần lượt đặt từng Thẻ nhạc vào máy Âm ngắn.', sc: 'home|🎵|👧' },
      { en: 'The Short Vowel Valley comes to life with lights and music!', vi: 'Thung lũng Âm ngắn bừng sáng, vang lên tiếng nhạc vui tươi!', sc: 'sky|✨ 🎵|🏞️' },
      { en: 'Two badges and a treasure chest for you, Stage 2 Champions!', vi: 'Dì Dung trao cho hai ông cháu hai huy hiệu và một rương tiền vàng!', sc: 'home|🏅 🏅|💰' },
      { en: 'Thank you, Aunt Dung! Keep learning, Kim! See you in Stage 3!', vi: 'Cả nhà chụp ảnh kỷ niệm rồi chào tạm biệt. Hẹn gặp lại ở Chặng 3!', sc: 'park|📸|👩 👴 👧' }] };

  const LS = window.PH_LESSONS;
  Object.keys(LS).forEach((id) => { if (LS[id].st === 'g2') delete LS[id]; });
  Object.assign(LS, out);
  const g2 = window.PH_STATIONS.find((s) => s.id === 'g2');
  Object.assign(g2, { ic: '🎈', name: 'Thung lũng Âm ngắn', sub: 'Short Vowels: 8 vùng đất, ghép âm đọc từ 3 chữ', chrName: 'Ông, Kim, kinh khí cầu Easy Air Balloon và dì Dung',
    lessons: Object.keys(out), soon: 0,
    talk: [['ke', 'Sau một cơn bão lớn, đồ vật ở Thung lũng Âm ngắn bị thổi bay khắp nơi. Máy Âm ngắn ở Quảng trường Âm nhạc không còn phát ra tiếng.'],
      ['dung', 'Bố ơi! Bão làm thất lạc hết đồ vật ở Thung lũng Âm ngắn rồi. Bố và Kim tới giúp con tìm lại nhé!'],
      ['ong2', 'Được con! Kim ơi, mình lên kinh khí cầu Easy Air Balloon nào. Tìm đủ đồ vật ở mỗi vùng đất sẽ nhận được Thẻ nhạc.'],
      ['kim2', 'Cháu mang ống nhòm rồi ông ạ! Cháu sẽ tìm từng đồ vật và đọc to tên của nó!']],
    end: [['dung', 'Cảm ơn bố và Kim! Nhờ các Thẻ nhạc, Thung lũng Âm ngắn đã sáng đèn và vang tiếng nhạc trở lại.'],
      ['ong2', 'Kim giỏi lắm! Giờ cháu đã ghép âm đọc được rất nhiều từ rồi.'],
      ['kim2', 'Cháu cảm ơn dì Dung! Ông ơi, chặng sau mình đi đâu ạ?']] });
})();
