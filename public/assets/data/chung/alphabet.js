/* Bảng chữ cái và bảng phiên âm IPA (Học → Chữ cái & phiên âm, views-abc.js), dùng chung mọi trình độ.
   Phiên âm theo giọng Anh (như từ điển Oxford/Cambridge và bộ từ vựng của web); (r) = chỉ đọc trong giọng Mỹ.
   A1_ABC: [chữ, tên chữ (IPA), đọc gần giống (tiếng Việt), từ ví dụ, phiên âm từ ví dụ, nghĩa, emoji]
   A1_IPA: nhóm → [ký hiệu, mẹo phát âm cho người Việt, [[từ, phiên âm, nghĩa]…], khó với người Việt?] */
window.A1_ABC = [
  ['A', '/eɪ/', 'ây', 'apple', '/ˈæpl/', 'quả táo', '🍎'],
  ['B', '/biː/', 'bi', 'ball', '/bɔːl/', 'quả bóng', '⚽'],
  ['C', '/siː/', 'xi', 'cat', '/kæt/', 'con mèo', '🐱'],
  ['D', '/diː/', 'đi', 'dog', '/dɒɡ/', 'con chó', '🐶'],
  ['E', '/iː/', 'i', 'egg', '/eɡ/', 'quả trứng', '🥚'],
  ['F', '/ef/', 'ép-f', 'fish', '/fɪʃ/', 'con cá', '🐟'],
  ['G', '/dʒiː/', 'dzi', 'girl', '/ɡɜːl/', 'bé gái', '👧'],
  ['H', '/eɪtʃ/', 'ết-ch', 'hat', '/hæt/', 'cái mũ', '🎩'],
  ['I', '/aɪ/', 'ai', 'ice cream', '/ˌaɪs ˈkriːm/', 'kem', '🍦'],
  ['J', '/dʒeɪ/', 'dzây', 'juice', '/dʒuːs/', 'nước ép', '🧃'],
  ['K', '/keɪ/', 'kây', 'kite', '/kaɪt/', 'con diều', '🪁'],
  ['L', '/el/', 'eo-l', 'lion', '/ˈlaɪən/', 'sư tử', '🦁'],
  ['M', '/em/', 'em', 'moon', '/muːn/', 'mặt trăng', '🌙'],
  ['N', '/en/', 'en', 'nose', '/nəʊz/', 'cái mũi', '👃'],
  ['O', '/əʊ/', 'âu', 'orange', '/ˈɒrɪndʒ/', 'quả cam', '🍊'],
  ['P', '/piː/', 'pi', 'pen', '/pen/', 'cái bút', '🖊️'],
  ['Q', '/kjuː/', 'kiu', 'queen', '/kwiːn/', 'nữ hoàng', '👸'],
  ['R', '/ɑː(r)/', 'a (Mỹ: a-r)', 'rabbit', '/ˈræbɪt/', 'con thỏ', '🐰'],
  ['S', '/es/', 'ét-x', 'sun', '/sʌn/', 'mặt trời', '☀️'],
  ['T', '/tiː/', 'ti', 'tree', '/triː/', 'cái cây', '🌳'],
  ['U', '/juː/', 'iu', 'umbrella', '/ʌmˈbrelə/', 'cái ô', '☂️'],
  ['V', '/viː/', 'vi', 'van', '/væn/', 'xe tải nhỏ', '🚐'],
  ['W', '/ˈdʌbljuː/', 'đắp-bồ-liu', 'water', '/ˈwɔːtə(r)/', 'nước', '💧'],
  ['X', '/eks/', 'ếch-x', 'fox', '/fɒks/', 'con cáo', '🦊'],
  ['Y', '/waɪ/', 'oai', 'yo-yo', '/ˈjəʊ jəʊ/', 'con quay yo-yo', '🪀'],
  ['Z', '/zed/', 'dzét (Mỹ: dzi)', 'zebra', '/ˈzebrə/', 'ngựa vằn', '🦓']
];
// Các chữ có tên đọc giống nhau, hay nghe nhầm khi đánh vần
window.A1_ABC_CONFUSE = [['A', 'H', 'J', 'K'], ['B', 'D', 'E', 'G', 'P', 'T', 'V', 'Z'], ['E', 'I'], ['G', 'J'], ['M', 'N'], ['F', 'S', 'X'], ['I', 'Y', 'R'], ['Q', 'U', 'W']];

window.A1_IPA = [
  { id: 'nguyen-am-don', name: 'Nguyên âm đơn', sub: '12 âm. Dấu ː = kéo dài hơi.', items: [
    ['iː', '"i" kéo dài, môi bành ra như đang cười.', [['see', '/siː/', 'nhìn'], ['green', '/ɡriːn/', 'xanh lá']]],
    ['ɪ', '"i" ngắn, thả lỏng miệng, hơi giống "ư-i". Đọc sai thành /iː/ là đổi nghĩa (ship / sheep).', [['sit', '/sɪt/', 'ngồi'], ['fish', '/fɪʃ/', 'con cá']], 1],
    ['ʊ', '"u" ngắn, môi hơi tròn, không chu ra.', [['book', '/bʊk/', 'quyển sách'], ['good', '/ɡʊd/', 'tốt']]],
    ['uː', '"u" kéo dài, môi tròn và chu ra.', [['food', '/fuːd/', 'đồ ăn'], ['blue', '/bluː/', 'xanh dương']]],
    ['e', 'Gần "e" của tiếng Việt, ngắn.', [['bed', '/bed/', 'cái giường'], ['red', '/red/', 'màu đỏ']]],
    ['ə', '"ơ" rất nhẹ và ngắn. Âm hay gặp nhất, nằm ở âm tiết không có trọng âm.', [['about', '/əˈbaʊt/', 'về'], ['teacher', '/ˈtiːtʃə(r)/', 'giáo viên']], 1],
    ['ɜː', '"ơ" kéo dài, lưỡi ở giữa miệng (giọng Mỹ cong lưỡi thành "ơr").', [['bird', '/bɜːd/', 'con chim'], ['work', '/wɜːk/', 'làm việc']], 1],
    ['ɔː', '"o" kéo dài, môi tròn.', [['door', '/dɔː(r)/', 'cửa ra vào'], ['ball', '/bɔːl/', 'quả bóng']]],
    ['æ', 'Giữa "a" và "e": mở miệng rộng như nói "a" nhưng đọc "e", hơi bẹt.', [['cat', '/kæt/', 'con mèo'], ['apple', '/ˈæpl/', 'quả táo']], 1],
    ['ʌ', '"ă" hoặc "â" ngắn, dứt khoát.', [['cup', '/kʌp/', 'cái cốc'], ['sun', '/sʌn/', 'mặt trời']]],
    ['ɑː', '"a" kéo dài, miệng mở rộng.', [['car', '/kɑː(r)/', 'ô tô'], ['father', '/ˈfɑːðə(r)/', 'bố']]],
    ['ɒ', '"o" ngắn, miệng mở (giọng Mỹ thường đọc thành "a").', [['hot', '/hɒt/', 'nóng'], ['dog', '/dɒɡ/', 'con chó']]]
  ] },
  { id: 'nguyen-am-doi', name: 'Nguyên âm đôi', sub: '8 âm. Trượt từ âm đầu sang âm sau.', items: [
    ['ɪə', '"i-ơ" (gần "ia").', [['ear', '/ɪə(r)/', 'cái tai'], ['here', '/hɪə(r)/', 'ở đây']]],
    ['eɪ', '"ây".', [['day', '/deɪ/', 'ngày'], ['name', '/neɪm/', 'tên']]],
    ['ʊə', '"u-ơ" (gần "ua").', [['tour', '/tʊə(r)/', 'chuyến du lịch'], ['pure', '/pjʊə(r)/', 'tinh khiết']]],
    ['ɔɪ', '"oi".', [['boy', '/bɔɪ/', 'bé trai'], ['toy', '/tɔɪ/', 'đồ chơi']]],
    ['əʊ', '"âu" (giọng Mỹ /oʊ/ gần "ôu"). Đừng đọc thành "ô" đơn.', [['go', '/ɡəʊ/', 'đi'], ['home', '/həʊm/', 'nhà']], 1],
    ['eə', '"e-ơ".', [['hair', '/heə(r)/', 'tóc'], ['chair', '/tʃeə(r)/', 'cái ghế']]],
    ['aɪ', '"ai".', [['my', '/maɪ/', 'của tôi'], ['time', '/taɪm/', 'thời gian']]],
    ['aʊ', '"ao".', [['now', '/naʊ/', 'bây giờ'], ['house', '/haʊs/', 'ngôi nhà']]]
  ] },
  { id: 'phu-am', name: 'Phụ âm', sub: '24 âm. Cặp vô thanh / hữu thanh: đặt tay lên cổ, âm hữu thanh làm cổ rung.', items: [
    ['p', '"p" bật hơi mạnh ở đầu từ (để tay trước miệng thấy có gió). Ở cuối từ phải ngậm môi lại.', [['pen', '/pen/', 'cái bút'], ['cup', '/kʌp/', 'cái cốc']]],
    ['b', '"b", cổ rung.', [['bag', '/bæɡ/', 'cái túi'], ['job', '/dʒɒb/', 'công việc']]],
    ['t', 'Đầu lưỡi chạm lợi trên, bật hơi (gần "th" của tiếng Việt). Ở cuối từ phải chặn hơi rõ, không nuốt.', [['tea', '/tiː/', 'trà'], ['cat', '/kæt/', 'con mèo']], 1],
    ['d', 'Đầu lưỡi chạm lợi trên, cổ rung (gần "đ").', [['dog', '/dɒɡ/', 'con chó'], ['bed', '/bed/', 'cái giường']]],
    ['tʃ', '"ch" bật hơi, môi hơi chu ra.', [['chair', '/tʃeə(r)/', 'cái ghế'], ['watch', '/wɒtʃ/', 'đồng hồ đeo tay']], 1],
    ['dʒ', 'Như /tʃ/ nhưng cổ rung (gần "gi" đọc mạnh).', [['job', '/dʒɒb/', 'công việc'], ['orange', '/ˈɒrɪndʒ/', 'quả cam']], 1],
    ['k', '"c/k" bật hơi. Ở cuối từ cuống lưỡi chạm ngạc mềm, không nuốt.', [['key', '/kiː/', 'chìa khóa'], ['book', '/bʊk/', 'quyển sách']]],
    ['ɡ', '"g" (gờ), cổ rung.', [['girl', '/ɡɜːl/', 'bé gái'], ['bag', '/bæɡ/', 'cái túi']]],
    ['f', '"ph": răng trên chạm môi dưới, thổi hơi.', [['fish', '/fɪʃ/', 'con cá'], ['coffee', '/ˈkɒfi/', 'cà phê']]],
    ['v', '"v": răng trên chạm môi dưới, cổ rung.', [['van', '/væn/', 'xe tải nhỏ'], ['five', '/faɪv/', 'số năm']]],
    ['θ', 'Đặt đầu lưỡi giữa hai hàm răng rồi thổi hơi, cổ không rung. Không đọc thành "th" hay "t".', [['think', '/θɪŋk/', 'nghĩ'], ['mouth', '/maʊθ/', 'cái miệng']], 1],
    ['ð', 'Như /θ/ nhưng cổ rung. Không đọc thành "đ" hay "d".', [['this', '/ðɪs/', 'cái này'], ['mother', '/ˈmʌðə(r)/', 'mẹ']], 1],
    ['s', '"x" (xì). Nhớ đọc ở cuối từ.', [['sun', '/sʌn/', 'mặt trời'], ['bus', '/bʌs/', 'xe buýt']]],
    ['z', 'Như /s/ nhưng cổ rung, giống tiếng ong "zzz". Không đọc thành "d".', [['zoo', '/zuː/', 'vườn thú'], ['nose', '/nəʊz/', 'cái mũi']], 1],
    ['ʃ', '"s" uốn lưỡi, môi chu ra (như khi nói "suỵt").', [['she', '/ʃiː/', 'cô ấy'], ['fish', '/fɪʃ/', 'con cá']], 1],
    ['ʒ', 'Như /ʃ/ nhưng cổ rung.', [['vision', '/ˈvɪʒn/', 'thị lực'], ['usually', '/ˈjuːʒuəli/', 'thường thường']], 1],
    ['m', '"m".', [['man', '/mæn/', 'người đàn ông'], ['home', '/həʊm/', 'nhà']]],
    ['n', '"n".', [['nose', '/nəʊz/', 'cái mũi'], ['sun', '/sʌn/', 'mặt trời']]],
    ['ŋ', '"ng". Ở cuối từ không bật thêm "g".', [['sing', '/sɪŋ/', 'hát'], ['long', '/lɒŋ/', 'dài']]],
    ['h', '"h".', [['hat', '/hæt/', 'cái mũ'], ['hello', '/həˈləʊ/', 'xin chào']]],
    ['l', '"l". Ở cuối từ đầu lưỡi vẫn chạm lợi trên (ball, school).', [['leg', '/leɡ/', 'cái chân'], ['ball', '/bɔːl/', 'quả bóng']], 1],
    ['r', 'Cong đầu lưỡi về sau, không chạm vòm miệng, không rung lưỡi như "r" tiếng Việt.', [['red', '/red/', 'màu đỏ'], ['sorry', '/ˈsɒri/', 'xin lỗi']], 1],
    ['w', 'Môi tròn rồi mở nhanh (gần "qu", "oa").', [['wet', '/wet/', 'ướt'], ['water', '/ˈwɔːtə(r)/', 'nước']]],
    ['j', '"i" đứng đầu (gần "d" giọng miền Nam).', [['yes', '/jes/', 'vâng, có'], ['yellow', '/ˈjeləʊ/', 'màu vàng']]]
  ] }
];

// Ký hiệu và quy tắc cần nhớ khi đọc phiên âm
window.A1_IPA_RULES = [
  ['ˈ', 'Trọng âm chính: âm tiết ngay sau dấu này đọc mạnh, cao và dài hơn.', 'teacher /ˈtiːtʃə(r)/ · about /əˈbaʊt/'],
  ['ˌ', 'Trọng âm phụ: nhấn nhẹ hơn trọng âm chính.', 'ice cream /ˌaɪs ˈkriːm/'],
  ['ː', 'Kéo dài nguyên âm đứng trước.', 'sheep /ʃiːp/ ≠ ship /ʃɪp/'],
  ['(r)', 'Chỉ đọc âm r trong giọng Mỹ (hoặc khi từ sau bắt đầu bằng nguyên âm).', 'car /kɑː(r)/'],
  ['/ /', 'Phiên âm luôn đặt giữa hai dấu gạch chéo. Đọc theo ký hiệu, không đọc theo chữ viết.', 'one /wʌn/ · two /tuː/']
];
window.A1_ENDINGS = [
  { t: 'Đuôi -s / -es (số nhiều, ngôi thứ ba)', note: 'Nhìn âm cuối trong phiên âm, không nhìn chữ viết: "watches" có chữ cuối là h nhưng âm cuối là /tʃ/ nên đọc /ɪz/.', rows: [
    ['/s/', 'sau âm vô thanh /p/ /t/ /k/ /f/ /θ/', [['cats', '/kæts/'], ['books', '/bʊks/'], ['cups', '/kʌps/']]],
    ['/ɪz/', 'sau /s/ /z/ /ʃ/ /ʒ/ /tʃ/ /dʒ/', [['buses', '/ˈbʌsɪz/'], ['watches', '/ˈwɒtʃɪz/'], ['oranges', '/ˈɒrɪndʒɪz/']]],
    ['/z/', 'sau các âm còn lại (hữu thanh, nguyên âm)', [['dogs', '/dɒɡz/'], ['bags', '/bæɡz/'], ['plays', '/pleɪz/']]]
  ] },
  { t: 'Đuôi -ed (quá khứ)', note: 'Chỉ khi từ kết thúc bằng /t/ hoặc /d/ thì -ed mới thêm một âm tiết /ɪd/; còn lại không đọc thành "ét": "worked" đọc /wɜːkt/, chỉ một âm tiết.', rows: [
    ['/ɪd/', 'sau /t/ /d/', [['wanted', '/ˈwɒntɪd/'], ['needed', '/ˈniːdɪd/'], ['visited', '/ˈvɪzɪtɪd/']]],
    ['/t/', 'sau âm vô thanh /p/ /k/ /f/ /s/ /ʃ/ /tʃ/ /θ/', [['worked', '/wɜːkt/'], ['washed', '/wɒʃt/'], ['stopped', '/stɒpt/']]],
    ['/d/', 'sau các âm còn lại', [['played', '/pleɪd/'], ['called', '/kɔːld/'], ['lived', '/lɪvd/']]]
  ] }
];
