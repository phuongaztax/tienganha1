/* Bé Mầm Fashion (Chơi → Đổi quà → Thời trang Bé Mầm): phối đồ cho linh vật, đăng ảnh nhận lượt thích, người theo dõi.
   - Đồ mua bằng điểm đổi quà (A.coins); món hiếm cần đủ người theo dõi mới mở.
   - Mỗi ngày một chủ đề: phối đúng đồ, đúng phông nền thì được nhiều lượt thích hơn. Mỗi ngày đăng tối đa 3 ảnh.
   - Sau mỗi lần đăng có một tin nhắn của fan bằng tiếng Anh: chọn câu trả lời phù hợp để tăng uy tín (luyện tiếng Anh).
   Trạng thái: A.S.shop.od = {own:[], wear:{slot:k}, bg, pet, fol, likes, rep, posts:[{w, bg, pet, likes, d, c:[[en,vi]…]}], day:{d,n}, msg}
   Bọc A.mascot: đồ đang mặc (trừ thú cưng, phông nền) hiện ở mọi chỗ có Bé Mầm. views-shop.js gọi A.dress.html / A.dress.bind. */
(function (A) {
  'use strict';
  const { esc, shuffle, dkey } = A;
  const emo = (t) => (A.emo ? A.emo(t) : esc(t));
  const BGS = window.A1_SCENE_BG || {};

  // [mã, nhóm, emoji, tên, giá, số người theo dõi cần có]
  const ITEMS = [
    ['cap', 'head', '🧢', 'Mũ lưỡi trai', 40], ['sunhat', 'head', '👒', 'Mũ rộng vành', 50], ['flowerh', 'head', '🌼', 'Hoa cài đầu', 45],
    ['headph', 'head', '🎧', 'Tai nghe', 70], ['helmet', 'head', '🪖', 'Mũ bảo hiểm', 60], ['tophat', 'head', '🎩', 'Mũ ảo thuật', 80],
    ['grad', 'head', '🎓', 'Mũ tốt nghiệp', 150], ['crown', 'head', '👑', 'Vương miện', 300, 300],
    ['glass', 'face', '👓', 'Kính cận', 40], ['sung', 'face', '🕶️', 'Kính râm', 60], ['goggle', 'face', '🥽', 'Kính bơi', 70], ['mask', 'face', '🤿', 'Kính lặn', 90, 100],
    ['bow', 'neck', '🎀', 'Nơ hồng', 30], ['scarf', 'neck', '🧣', 'Khăn quàng', 45], ['tie', 'neck', '👔', 'Cà vạt', 50], ['beads', 'neck', '📿', 'Vòng cổ', 60],
    ['medal', 'neck', '🏅', 'Huy chương', 120, 200],
    ['balloon', 'hand', '🎈', 'Bóng bay', 25], ['flower', 'hand', '🌷', 'Bông hoa', 30], ['icecream', 'hand', '🍦', 'Kem ốc quế', 30], ['ball', 'hand', '⚽', 'Quả bóng', 35],
    ['umbrella', 'hand', '☂️', 'Ô che mưa', 45], ['book', 'hand', '📚', 'Chồng sách', 50], ['camera', 'hand', '📷', 'Máy ảnh', 80], ['guitar', 'hand', '🎸', 'Đàn ghi-ta', 90],
    ['wand', 'hand', '🪄', 'Đũa phép', 150, 500], ['trophy', 'hand', '🏆', 'Cúp vàng', 200, 1000],
    ['flip', 'feet', '🩴', 'Dép tông', 30], ['sneaker', 'feet', '👟', 'Giày thể thao', 40], ['boot', 'feet', '👢', 'Ủng', 55], ['roller', 'feet', '🛼', 'Giày trượt', 90, 150],
    ['cat', 'pet', '🐱', 'Mèo con', 80], ['dog', 'pet', '🐶', 'Cún con', 80], ['bunny', 'pet', '🐰', 'Thỏ trắng', 90], ['turtle', 'pet', '🐢', 'Rùa nhỏ', 100],
    ['parrot', 'pet', '🦜', 'Vẹt', 120, 100], ['unicorn', 'pet', '🦄', 'Kỳ lân', 250, 800], ['dragon', 'pet', '🐉', 'Rồng con', 400, 2000],
    ['park', 'bg', '🌳', 'Công viên', 0], ['home', 'bg', '🏠', 'Nhà', 0], ['school', 'bg', '🏫', 'Trường học', 0], ['cafe', 'bg', '☕', 'Quán cà phê', 30],
    ['city', 'bg', '🏙️', 'Thành phố', 30], ['water', 'bg', '🏖️', 'Bãi biển', 40], ['rain', 'bg', '🌧️', 'Trời mưa', 40], ['travel', 'bg', '✈️', 'Sân bay', 50],
    ['party', 'bg', '🎉', 'Bữa tiệc', 50], ['zoo', 'bg', '🦁', 'Sở thú', 60], ['night', 'bg', '🌙', 'Đêm sao', 60], ['stage', 'bg', '🎤', 'Sân khấu', 80, 200]
  ].filter((x) => x[1] !== 'bg' || BGS[x[0]]).map(([k, s, e, n, cost, fol]) => ({ k, s, e, n, cost, fol: fol || 0 }));
  const IT = Object.fromEntries(ITEMS.map((x) => [x.k, x]));
  const CATS = [['head', '🧢', 'Mũ'], ['face', '🕶️', 'Kính'], ['neck', '🎀', 'Cổ'], ['hand', '🎈', 'Cầm tay'], ['feet', '👟', 'Giày'], ['pet', '🐱', 'Thú cưng'], ['bg', '🏞️', 'Phông nền']];
  const WEAR = ['head', 'face', 'neck', 'hand', 'feet']; // hiện trên Bé Mầm ở mọi nơi

  // Chủ đề mỗi ngày: món hợp chủ đề và phông nền hợp chủ đề
  const THEMES = [
    { en: 'Beach day', vi: 'Đi biển', it: ['sunhat', 'sung', 'flip', 'icecream', 'goggle', 'mask', 'turtle'], bg: ['water'] },
    { en: 'Graduation day', vi: 'Lễ tốt nghiệp', it: ['grad', 'book', 'tie', 'medal', 'glass', 'flower', 'camera'], bg: ['school'] },
    { en: 'Party time', vi: 'Tiệc tùng', it: ['balloon', 'bow', 'crown', 'guitar', 'sung', 'headph', 'unicorn'], bg: ['party', 'night'] },
    { en: 'Rock star', vi: 'Ngôi sao nhạc rock', it: ['guitar', 'sung', 'headph', 'beads', 'boot', 'trophy'], bg: ['stage', 'night'] },
    { en: 'Rainy day', vi: 'Ngày mưa', it: ['umbrella', 'boot', 'scarf', 'helmet', 'book', 'cat'], bg: ['rain', 'home'] },
    { en: 'Sports day', vi: 'Ngày hội thể thao', it: ['cap', 'ball', 'sneaker', 'medal', 'helmet', 'roller', 'trophy', 'dog'], bg: ['park', 'school'] },
    { en: 'City walk', vi: 'Dạo phố', it: ['cap', 'tophat', 'camera', 'sneaker', 'sung', 'scarf', 'dog'], bg: ['city', 'cafe'] },
    { en: 'Pet lover', vi: 'Yêu thú cưng', it: ['cat', 'dog', 'bunny', 'turtle', 'parrot', 'flowerh', 'flower'], bg: ['park', 'zoo', 'home'] },
    { en: 'Travel time', vi: 'Đi du lịch', it: ['camera', 'sunhat', 'sung', 'sneaker', 'parrot', 'beads'], bg: ['travel', 'water', 'city'] },
    { en: 'Magic show', vi: 'Ảo thuật', it: ['tophat', 'wand', 'bow', 'bunny', 'tie', 'dragon'], bg: ['stage', 'night', 'party'] }
  ];
  const dayNo = () => Math.floor(new Date(dkey() + 'T00:00:00').getTime() / 864e5);
  const theme = () => THEMES[dayNo() % THEMES.length];

  // Bình luận của fan (tiếng Anh + nghĩa)
  const COMMENTS = [
    ['So cute!', 'Dễ thương quá!'], ['I love your style!', 'Mình thích phong cách của bạn!'], ['You look great today.', 'Hôm nay trông bạn tuyệt lắm.'],
    ['Nice colours!', 'Màu sắc đẹp quá!'], ['Where did you buy that?', 'Bạn mua món đó ở đâu vậy?'], ['This is my favourite photo.', 'Đây là bức ảnh mình thích nhất.'],
    ['Wow, so cool!', 'Ồ, ngầu quá!'], ['Can I wear this too?', 'Mình mặc thế này được không?'], ['Beautiful background!', 'Phông nền đẹp quá!'],
    ['You are so stylish.', 'Bạn sành điệu thật.'], ['Please post more photos!', 'Đăng thêm ảnh nữa nhé!'], ['Perfect for today!', 'Hợp với hôm nay quá!']
  ];
  // Tin nhắn của fan: [tin nhắn, nghĩa, [câu trả lời đúng, sai, sai], giải thích]
  const MSGS = [
    ['Your hat is amazing! Where did you get it?', 'Mũ của bạn tuyệt quá! Bạn mua ở đâu vậy?', ['I bought it at a small shop. Thank you!', 'I am fine, thank you.', 'It is seven o\'clock.'], 'Hỏi "Where" (ở đâu) thì trả lời nơi chốn.'],
    ['Hi! How are you today?', 'Chào! Hôm nay bạn thế nào?', ['I\'m great, thanks! And you?', 'I\'m ten years old.', 'Yes, I do.'], '"How are you" hỏi thăm sức khỏe, tâm trạng.'],
    ['Can I take a photo with you?', 'Mình chụp ảnh cùng bạn được không?', ['Sure! Let\'s smile!', 'No, it is a cat.', 'I like blue.'], 'Lời đề nghị "Can I…?" trả lời Sure/Of course hoặc từ chối lịch sự.'],
    ['What is your favourite colour?', 'Màu yêu thích của bạn là gì?', ['My favourite colour is green.', 'I have two pets.', 'It is on the table.'], 'Hỏi "What… favourite colour" thì trả lời một màu.'],
    ['Thank you for the nice photos!', 'Cảm ơn bạn vì những bức ảnh đẹp!', ['You\'re welcome! I\'m glad you like them.', 'Thank you very much.', 'Good night.'], 'Đáp lời cảm ơn: You\'re welcome.'],
    ['When do you post new photos?', 'Khi nào bạn đăng ảnh mới?', ['I post new photos every day.', 'I post them on the wall.', 'Because I am happy.'], 'Hỏi "When" (khi nào) thì trả lời thời gian.'],
    ['Do you like music?', 'Bạn có thích âm nhạc không?', ['Yes, I do. I love pop music.', 'Yes, I am.', 'No, it isn\'t.'], 'Câu hỏi với "Do you…?" trả lời Yes, I do / No, I don\'t.'],
    ['Your photos make me happy!', 'Ảnh của bạn làm mình vui!', ['That\'s so kind of you. Thank you!', 'Sorry, I\'m late.', 'Me too, I\'m sad.'], 'Khi được khen, đáp lại bằng lời cảm ơn.'],
    ['Who chose your clothes?', 'Ai chọn quần áo cho bạn vậy?', ['I chose them myself.', 'They are very cheap.', 'At the weekend.'], 'Hỏi "Who" (ai) thì trả lời một người.'],
    ['Why do you like this outfit?', 'Sao bạn thích bộ đồ này?', ['Because it is comfortable and fun.', 'Yes, I like it.', 'In the park.'], 'Hỏi "Why" (tại sao) thì trả lời bằng "Because…".'],
    ['Would you like to visit my city?', 'Bạn có muốn đến thăm thành phố của mình không?', ['I\'d love to! Thank you.', 'I like to swimming.', 'Yes, I would like it is.'], '"Would you like to…?" đáp I\'d love to.'],
    ['How often do you go shopping?', 'Bạn có hay đi mua sắm không?', ['Once a month.', 'For two hours.', 'By bus.'], '"How often" hỏi mức độ thường xuyên.']
  ];

  const OD = () => {
    const s = (A.S.shop = A.S.shop || {}); const o = (s.od = s.od || { own: [], wear: {} });
    o.own = o.own || []; o.wear = o.wear || {}; o.posts = o.posts || []; o.fol = o.fol || 0; o.likes = o.likes || 0; o.rep = o.rep || 0;
    o.day = o.day && o.day.d === dkey() ? o.day : { d: dkey(), n: 0 };
    return o;
  };
  const owns = (o, x) => x.cost === 0 && !x.fol ? true : o.own.includes(x.k);
  const worn = (o, x) => x.s === 'bg' ? (o.bg || 'park') === x.k : x.s === 'pet' ? o.pet === x.k : o.wear[x.s] === x.k;

  // Vẽ Bé Mầm mặc đồ theo bộ đồ cho trước
  const baseMascot = A.mascot;
  const dressed = (wear, mood, size) => {
    const svg = baseMascot(mood, size), ks = WEAR.filter((s) => wear && wear[s] && IT[wear[s]]);
    if (!ks.length) return svg;
    return `<span class="mwrap" style="--ms:${size}px">${svg}${ks.map((s) => s === 'feet'
      ? `<span class="macc a-feet l" aria-hidden="true">${emo(IT[wear[s]].e)}</span><span class="macc a-feet r" aria-hidden="true">${emo(IT[wear[s]].e)}</span>`
      : `<span class="macc a-${s}" aria-hidden="true">${emo(IT[wear[s]].e)}</span>`).join('')}</span>`;
  };
  if (baseMascot) A.mascot = (mood = 'hi', size = 96) => dressed(A.S.shop && A.S.shop.od && A.S.shop.od.wear, mood, size);
  A.renderBrand = () => { const b = document.querySelector('#ta1-app .brand'); const m = b && b.querySelector('.mwrap, .mascot'); if (m) m.outerHTML = A.mascot('hi', 38); };

  const stage = (w, bg, pet, size, cls = '') => `<div class="dz-stage ${cls}">${BGS[bg || 'park'] ? `<div class="dz-bg">${BGS[bg || 'park']}</div>` : ''}
    <div class="dz-me">${dressed(w, 'yay', size)}</div>${pet && IT[pet] ? `<span class="dz-pet" aria-hidden="true">${emo(IT[pet].e)}</span>` : ''}</div>`;

  const D = { cat: 'head', res: null };
  const POSTS_DAY = 3;

  function html() {
    const o = OD(), th = theme(), left = POSTS_DAY - o.day.n;
    const items = ITEMS.filter((x) => x.s === D.cat).map((x) => {
      const own = owns(o, x), on = worn(o, x), lock = !own && o.fol < x.fol;
      const hit = th.it.includes(x.k) || (x.s === 'bg' && th.bg.includes(x.k));
      return `<button class="dz-it${on ? ' on' : ''}${lock ? ' lock' : ''}" data-dz="${x.k}" ${lock ? 'aria-disabled="true"' : ''}>
        ${hit ? '<span class="dz-hot" title="Hợp chủ đề hôm nay">🔥</span>' : ''}<span class="dz-ic">${emo(x.e)}</span><b>${esc(x.n)}</b>
        <span class="dz-tag">${lock ? `🔒 ${x.fol} người theo dõi` : on ? 'Đang dùng ✓' : own ? 'Bấm để dùng' : `💰 ${x.cost} điểm`}</span></button>`; }).join('');
    const msg = o.msg != null && MSGS[o.msg] ? MSGS[o.msg] : null;
    const msgHtml = msg ? (() => { const opts = shuffle([0, 1, 2]);
      return `<section class="dz-msg"><div class="dz-from">${emo('💌')}<div><b>Tin nhắn mới từ fan</b><p class="dz-en">${esc(msg[0])}</p><p class="note">${esc(msg[1])}</p></div></div>
        <p class="note" style="margin:6px 0">Chọn câu trả lời phù hợp nhất:</p>
        <div class="dz-replies">${opts.map((i) => `<button class="opt aopt" data-rep="${i}">${esc(msg[2][i])}</button>`).join('')}</div></section>`; })() : '';
    const res = D.res ? `<div class="dz-res">${emo('📸')}<div><b>Đã đăng! +${D.res.likes} ❤️ · +${D.res.fol} người theo dõi · +${D.res.pts} điểm</b>
      <span class="note">${D.res.why}</span></div></div>` : '';
    const feed = o.posts.slice(0, 6).map((p) => `<figure class="dz-post">${stage(p.w, p.bg, p.pet, 64, 'mini')}<figcaption><b>❤️ ${p.likes}</b>
      ${(p.c || []).map(([en, vi]) => `<span class="dz-cm" title="${esc(vi)}">💬 ${esc(en)}</span>`).join('')}</figcaption></figure>`).join('');
    return `<div class="dz">
      <div class="dz-stats"><span class="hpill">👥 <b>${o.fol.toLocaleString('vi-VN')}</b> người theo dõi</span><span class="hpill">❤️ <b>${o.likes.toLocaleString('vi-VN')}</b></span>
        <span class="hpill">⭐ Uy tín <b>${o.rep}</b></span><span class="hpill ${left ? 'ok' : 'bad'}">📸 Còn <b>${left}/${POSTS_DAY}</b> lượt đăng hôm nay</span></div>
      <div class="dz-theme">${emo('🗓️')}<div><span class="eyebrow">Chủ đề hôm nay</span><b>${esc(th.en)}</b> <span class="muted">(${esc(th.vi)})</span>
        <span class="note">Món có 🔥 hợp chủ đề: dùng càng nhiều, đúng phông nền thì càng nhiều lượt thích.</span></div></div>
      ${res}${msgHtml}
      <div class="dz-main">
        <div class="dz-left">${stage(o.wear, o.bg, o.pet, 190)}
          <div class="row dz-acts"><button class="btn primary" data-x="dz-post"${left ? '' : ' disabled'}>📸 Đăng ảnh</button><button class="btn" data-x="dz-rand">🎲 Ngẫu nhiên</button><button class="btn ghost" data-x="dz-off">Cởi hết</button></div></div>
        <div class="dz-right"><div class="dz-cats">${CATS.map(([k, ic, n]) => `<button data-cat="${k}" aria-pressed="${D.cat === k}"><span aria-hidden="true">${emo(ic)}</span>${n}</button>`).join('')}</div>
          <div class="dz-grid">${items}</div></div>
      </div>
      <h3 class="shop-h">Trang của Bé Mầm · ${o.posts.length} bài</h3>
      ${feed ? `<div class="dz-feed">${feed}</div>` : '<p class="muted">Chưa có bài nào. Phối đồ rồi bấm <b>Đăng ảnh</b> nhé!</p>'}</div>`;
  }

  function post(o) {
    const th = theme(), w = o.wear, items = [...WEAR.map((s) => w[s]), o.pet].filter(Boolean);
    const hits = items.filter((k) => th.it.includes(k)).length, bgHit = th.bg.includes(o.bg || 'park');
    const sig = [...items].sort().join(',') + '|' + (o.bg || 'park'), fresh = !o.posts.some((p) => p.sig === sig);
    let likes = 8 + items.length * 6 + hits * 15 + (bgHit ? 20 : 0) + Math.floor(Math.random() * 11) + Math.min(40, Math.floor(o.fol / 25));
    if (!fresh) likes = Math.round(likes * 0.5);
    const fol = Math.max(1, Math.round(likes / 4)), pts = 5 + (hits >= 2 && bgHit ? 10 : 0);
    o.likes += likes; o.fol += fol; o.day.n++;
    o.posts.unshift({ w: { ...w }, bg: o.bg || 'park', pet: o.pet || null, likes, d: dkey(), sig, c: shuffle(COMMENTS).slice(0, 2) });
    o.posts = o.posts.slice(0, 12);
    o.msg = Math.floor(Math.random() * MSGS.length);
    A.S.shop.bonus = (A.S.shop.bonus || 0) + pts;
    const why = [hits ? `${hits} món hợp chủ đề` : 'chưa có món hợp chủ đề', bgHit ? 'đúng phông nền' : 'phông nền chưa hợp chủ đề', fresh ? 'bộ đồ mới' : 'bộ đồ đã đăng rồi nên ít lượt thích hơn'].join(' · ');
    D.res = { likes, fol, pts, why };
    A.save(); A.sfx && A.sfx('win'); A.confetti && A.confetti(50);
  }

  function bind(main, rr, spend) {
    const o = OD(), $$ = (q) => main.querySelectorAll(q), on = (q, f) => $$(q).forEach((b) => (b.onclick = () => f(b)));
    on('[data-cat]', (b) => { D.cat = b.dataset.cat; rr(); });
    on('[data-dz]', (b) => {
      const x = IT[b.dataset.dz];
      if (!owns(o, x)) {
        if (o.fol < x.fol) { A.toast(`Cần ${x.fol} người theo dõi để mở ${x.n}. Đăng thêm ảnh nhé!`); return; }
        if (!spend(x.cost)) return; o.own.push(x.k); A.toast('Đã mua ' + x.n + '!');
      } else if (worn(o, x)) { if (x.s === 'bg') return; if (x.s === 'pet') o.pet = null; else delete o.wear[x.s]; A.save(); A.renderBrand(); rr(); return; }
      if (x.s === 'bg') o.bg = x.k; else if (x.s === 'pet') o.pet = x.k; else o.wear[x.s] = x.k;
      A.save(); A.renderBrand(); rr();
    });
    on('[data-x="dz-rand"]', () => {
      const mine = ITEMS.filter((x) => owns(o, x)); o.wear = {}; o.pet = null;
      WEAR.concat(['pet', 'bg']).forEach((s) => { const c = mine.filter((x) => x.s === s); if (!c.length || (s !== 'bg' && Math.random() < 0.25)) return;
        const x = c[Math.floor(Math.random() * c.length)]; if (s === 'bg') o.bg = x.k; else if (s === 'pet') o.pet = x.k; else o.wear[s] = x.k; });
      A.save(); A.renderBrand(); rr();
    });
    on('[data-x="dz-off"]', () => { o.wear = {}; o.pet = null; A.save(); A.renderBrand(); rr(); });
    on('[data-x="dz-post"]', () => { if (o.day.n >= POSTS_DAY) { A.toast('Hôm nay đã đăng đủ 3 ảnh. Mai quay lại nhé!'); return; } post(o); rr(); });
    on('[data-rep]', (b) => {
      const m = MSGS[o.msg], ok = b.dataset.rep === '0';
      A.answer && A.answer(ok);
      $$('[data-rep]').forEach((x) => { x.disabled = true; if (x.dataset.rep === '0') x.classList.add('right'); });
      if (ok) { o.rep++; o.fol += 10; A.sfx && A.sfx('ok'); A.toast('Trả lời hay! +10 người theo dõi, +1 uy tín'); }
      else { b.classList.add('wrong'); A.toast('Chưa hợp lắm. ' + m[3]); }
      o.msg = null; D.res = null; A.save(); setTimeout(rr, ok ? 900 : 2600);
    });
  }

  A.dress = { html, bind };
})(window.TA1APP);
