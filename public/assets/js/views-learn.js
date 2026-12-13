/* Màn hình: Hôm nay, Lộ trình, Từ vựng, Ôn tập */
(function (A) {
  'use strict';
  const { esc, dkey, addDays, weekDays, shuffle, playBtn } = A;
  A.pref = { topic: null };
  A.onTopicLink = (tid) => { A.pref.topic = tid; };
  A.bump = (k) => { A.S.flags[k] = (A.S.flags[k] || 0) + 1; A.save(); };
  const cnt = (k) => A.S.flags[k] || 0;

  /* ---------- Lộ trình (theo trình độ đang học) ---------- */
  // Thứ tự học: từ cơ bản nhất (chào hỏi, đại từ, số) tới mở rộng; xen 3 ngày ôn tập và 1 ngày tổng kết.
  const ORDER_A1 = ['chao-hoi', 'dai-tu', 'so-dem', 'mau-sac', 'gia-dinh', 'quoc-gia', 'thoi-gian', 'thang-nam', 'co-the', 'quan-ao', '#1',
    'do-an', 'do-uong', 'nha-cua', 'dong-tu-1', 'thoi-tiet', 'thanh-pho', 'giao-thong', 'nghe-nghiep', 'truong-hoc', 'van-phong', '#2',
    'mua-sam', 'so-thich', 'dong-tu-2', 'dong-vat', 'thien-nhien', 'cam-xuc', 'suc-khoe', 'tinh-tu', 'gioi-tu', 'trang-tu', '#3',
    'giai-tri', 'hoc-tap-2', 'cuoc-song', 'dong-tu-3', 'tinh-tu-2', 'giao-tiep-y-kien', 'do-an-2', '#4'];
  // A2: kể chuyện quá khứ sớm (động từ bất quy tắc), rồi đi lại, sức khỏe, công việc
  const ORDER_A2 = ['a2-ngoai-hinh', 'a2-tinh-cach', 'a2-qua-khu-1', 'a2-nha-o', 'a2-nau-an', 'a2-nha-hang', '#1',
    'a2-mua-sam', 'a2-tien-bac', 'a2-chi-duong', 'a2-thanh-pho', 'a2-giao-thong', 'a2-du-lich', 'a2-qua-khu-2', '#2',
    'a2-suc-khoe', 'a2-the-thao', 'a2-cam-xuc', 'a2-so-sanh', 'a2-quan-he', 'a2-moi-truong', '#3',
    'a2-cong-viec', 'a2-hoc-tap', 'a2-cong-nghe', 'a2-truyen-thong', 'a2-cum-dong-tu', 'a2-tu-noi', '#4'];
  // B1: con người, cảm xúc và ý kiến trước; rồi học tập – công việc; xã hội; cuối cùng sức khỏe, nghệ thuật và từ nối
  const ORDER_B1 = ['b1-tinh-cach', 'b1-cam-xuc', 'b1-quan-he', 'b1-giao-tiep', 'b1-loi-song', 'b1-y-kien', '#1',
    'b1-giao-duc', 'b1-nghe-nghiep', 'b1-noi-lam-viec', 'b1-kinh-doanh', 'b1-cong-nghe', 'b1-khoa-hoc', '#2',
    'b1-moi-truong', 'b1-thien-tai', 'b1-nha-cua', 'b1-du-lich', 'b1-van-hoa', 'b1-tin-tuc', 'b1-phap-luat', '#3',
    'b1-suc-khoe', 'b1-am-thuc', 'b1-nghe-thuat', 'b1-the-thao', 'b1-cum-dong-tu', 'b1-tu-noi', '#4'];
  // B2: tư duy, lập luận, thành ngữ trước; rồi công việc – kinh tế; xã hội – toàn cầu; cuối cùng y học, tâm lý, nghệ thuật, khoa học
  const ORDER_B2 = ['b2-tinh-cach', 'b2-cam-xuc', 'b2-quan-he', 'b2-tu-duy', 'b2-thanh-ngu', 'b2-thuyet-phuc', '#1',
    'b2-su-nghiep', 'b2-quan-ly', 'b2-tai-chinh', 'b2-tiep-thi', 'b2-hoc-thuat', 'b2-cong-nghe', '#2',
    'b2-chinh-tri', 'b2-xa-hoi', 'b2-khi-hau', 'b2-do-thi', 'b2-truyen-thong', 'b2-cong-ly', '#3',
    'b2-y-hoc', 'b2-tam-ly', 'b2-nghe-thuat', 'b2-khoa-hoc', 'b2-cum-dong-tu', 'b2-tu-noi', '#4'];
  // Trẻ em Starters: 16 chủ đề, 4 chặng
  const ORDER_ST = ['st-mau-sac', 'st-so-dem', 'st-gia-dinh', 'st-co-the', '#1', 'st-dong-vat', 'st-quan-ao', 'st-do-an', 'st-tinh-tu', '#2',
    'st-nha-cua', 'st-truong-hoc', 'st-vi-tri', 'st-do-choi', '#3', 'st-hanh-dong', 'st-the-thao', 'st-thien-nhien', 'st-phuong-tien', '#4'];
  // Movers: 16 chủ đề, 4 chặng · Flyers: 14 chủ đề, 4 chặng
  const ORDER_MV = ['mv-gia-dinh', 'mv-suc-khoe', 'mv-tinh-tu', 'mv-do-an', '#1', 'mv-nha-cua', 'mv-quan-ao', 'mv-dong-tu', 'mv-thoi-gian', '#2',
    'mv-noi-chon', 'mv-duong-di', 'mv-nghe-nghiep', 'mv-so-dem', '#3', 'mv-thoi-tiet', 'mv-thien-nhien', 'mv-dong-vat', 'mv-the-thao', '#4'];
  const ORDER_FL = ['fl-nghe-nghiep', 'fl-thang-mua', 'fl-tinh-tu', '#1', 'fl-do-an', 'fl-quan-ao', 'fl-do-vat', 'fl-dong-tu', '#2',
    'fl-noi-chon', 'fl-lien-lac', 'fl-thoi-gian', '#3', 'fl-dong-vat', 'fl-thien-nhien', 'fl-vu-tru', 'fl-the-thao', '#4'];
  // TOEIC 990: 4 chặng nền tảng (mức 600: công sở, giao dịch, đi lại – dịch vụ, chủ đề hay gặp) rồi 4 chặng nâng cao (750–990)
  const ORDER_TOEIC = ['tc-van-phong', 'tc-tuyen-dung', 'tc-hop-hanh', 'tc-thu-tu', 'tc-cong-nghe', '#1',
    'tc-mua-hang', 'tc-tai-chinh', 'tc-tiep-thi', 'tc-hop-dong', 'tc-san-xuat', '#2',
    'tc-van-chuyen', 'tc-cong-tac', 'tc-khach-san', 'tc-nha-hang', 'tc-dich-vu', '#3',
    'tc-suc-khoe', 'tc-nha-o', 'tc-su-kien', 'tc-bao-tri', 'tc-cum-tu', '#4',
    'tc-chien-luoc', 'tc-lanh-dao', 'tc-du-an', 'tc-nhan-su-2', 'tc-thu-tin', '#5',
    'tc-dam-phan', 'tc-tiep-thi-2', 'tc-khach-hang-2', 'tc-hoi-nghi', 'tc-bao-cao', '#6',
    'tc-dau-tu', 'tc-tai-chinh-2', 'tc-kinh-te', 'tc-chuoi-cung-ung', 'tc-chat-luong', '#7',
    'tc-phap-ly', 'tc-so-hoa', 'tc-bat-dong-san', 'tc-ben-vung', 'tc-tu-noi', '#8'];
  // C1: tư duy học thuật trước; rồi con người – xã hội; chính sách – kinh tế – pháp luật; cuối cùng khoa học, nghệ thuật, cụm từ
  const ORDER_C1 = ['c1-phan-bien', 'c1-hoc-thuat', 'c1-tranh-luan', 'c1-tu-noi', 'c1-thanh-ngu', '#1',
    'c1-sac-thai-cam-xuc', 'c1-tam-ly', 'c1-xa-hoi', 'c1-van-hoa', 'c1-su-nghiep', '#2',
    'c1-chinh-sach', 'c1-kinh-te-hoc', 'c1-phap-luat', 'c1-bao-chi', 'c1-cong-nghe', '#3',
    'c1-y-te', 'c1-moi-truong', 'c1-khoa-hoc', 'c1-nghe-thuat', 'c1-cum-dong-tu', '#4'];
  // C2: tư tưởng – ngôn ngữ trước; rồi con người; quyền lực – kinh tế – luật; cuối cùng khoa học, lịch sử, văn hóa sâu
  const ORDER_C2 = ['c2-triet-hoc', 'c2-ngon-ngu', 'c2-loi-noi', 'c2-han-lam', 'c2-tu-noi', '#1',
    'c2-tinh-cach', 'c2-cam-xuc', 'c2-nhan-thuc', 'c2-dong-tu', 'c2-thanh-ngu', '#2',
    'c2-ngoai-giao', 'c2-kinh-te-vi-mo', 'c2-luat', 'c2-lich-su', 'c2-tuc-ngu', '#3',
    'c2-y-sinh', 'c2-vu-tru', 'c2-sinh-thai', 'c2-van-chuong', 'c2-phe-binh', '#4'];
  // Kế toán: một trình độ, đi từ cơ bản (chặng 1–4, đầu vào A2) → tiêu chuẩn (5–8, B1) → nâng cao (9–11, B2).
  // Chủ đề chưa có dữ liệu tự bỏ qua; chặng chưa có chủ đề nào thì không hiện ngày ôn (xem dưới).
  const ORDER_KT = ['kt-nghe-ke-toan', 'kt-con-so', 'kt-tai-san', 'kt-no-von', '#1',
    'kt-doanh-thu', 'kt-chi-phi', 'kt-chung-tu', 'kt-no-co', '#2',
    'kt-mua-hang', 'kt-ban-hang', 'kt-ngan-hang', 'kt-ton-kho', '#3',
    'kt-tien-luong', 'kt-phan-mem', 'kt-email', '#4',
    'kt-bang-can-doi', 'kt-ket-qua-kinh-doanh', 'kt-luu-chuyen-tien', 'kt-thuyet-minh', '#5',
    'kt-khau-hao', 'kt-du-phong', 'kt-khoa-so', 'kt-hoa-don-dien-tu', '#6',
    'kt-thue-gtgt', 'kt-thue-tndn', 'kt-thue-tncn', 'kt-thue-nha-thau', '#7',
    'kt-gia-thanh', 'kt-kiem-soat-noi-bo', 'kt-hop-bao-cao', '#8',
    'kt-ifrs', 'kt-ghi-nhan-doanh-thu', 'kt-thue-tai-san', 'kt-hop-nhat', '#9',
    'kt-kiem-toan', 'kt-thanh-tra-thue', 'kt-gia-chuyen-nhuong', 'kt-hop-dong', '#10',
    'kt-phan-tich', 'kt-ke-hoach', 'kt-sap-nhap', 'kt-thuyet-trinh', '#11'];
  // Công nghệ thông tin, Du lịch: cùng khuôn Kế toán (cơ bản → tiêu chuẩn → nâng cao); chủ đề chưa có dữ liệu tự bỏ qua
  const ORDER_IT = ['it-nghe-it', 'it-phan-cung', 'it-phan-mem', 'it-internet', '#1',
    'it-lap-trinh', 'it-du-lieu', 'it-web', 'it-loi', '#2'];
  const ORDER_DL = ['dl-nghe-du-lich', 'dl-khach-san', 'dl-dat-tour', 'dl-di-lai', '#1',
    'dl-bien-dao', 'dl-di-san', 'dl-nui-rung', 'dl-am-thuc', '#2'];
  const ORDER_GT = ['gt-chao-hoi', 'gt-mua-sam', 'gt-an-uong', 'gt-hoi-duong', '#1',
    'gt-dien-thoai', 'gt-suc-khoe', 'gt-hen-gap', 'gt-su-co', '#2'];
  const ORDERS = { a1: ORDER_A1, a2: ORDER_A2, b1: ORDER_B1, b2: ORDER_B2, c1: ORDER_C1, c2: ORDER_C2, st: ORDER_ST, mv: ORDER_MV, fl: ORDER_FL, toeic: ORDER_TOEIC, kt: ORDER_KT, it: ORDER_IT, dl: ORDER_DL, gt: ORDER_GT };
  const ORDER = (ORDERS[A.LV] || A.TOPICS.map((t) => t.id).concat('#4')).filter((x, i, o) => {
    // bỏ chủ đề chưa có dữ liệu, và ngày ôn của chặng không còn chủ đề nào (lộ trình viết sẵn cho các chặng sau)
    if (x[0] !== '#') return !!A.TMAP[x];
    for (let k = i - 1; k >= 0 && o[k][0] !== '#'; k--) if (A.TMAP[o[k]]) return true;
    return false;
  });
  // Gói bổ sung Oxford 3000/5000 (vocab-<lv>-ox.js, id "<lv>-ox-NN"): nối thành các chặng mới SAU chặng cũ
  // (ngày đã xong không đổi), mỗi chặng 5 gói, xen kẽ động từ / danh từ / tính từ… cho đa dạng.
  const OX_STAGE0 = Math.max(0, ...ORDER.filter((x) => x[0] === '#').map((x) => +x.slice(1)));
  (() => {
    const ox = A.TOPICS.filter((t) => t.id.startsWith(A.LV + '-ox-')).sort((a, b) => (a.id < b.id ? -1 : 1));
    if (!ox.length) return;
    const groups = []; const gi = {};
    ox.forEach((t) => { const k = t.name.replace(/\s\d+$/, ''); if (!(k in gi)) { gi[k] = groups.length; groups.push([]); } groups[gi[k]].push(t.id); });
    const mixed = []; for (let i = 0; mixed.length < ox.length; i++) groups.forEach((g) => { if (g[i]) mixed.push(g[i]); });
    const chunks = []; for (let i = 0; i < mixed.length; i += 5) chunks.push(mixed.slice(i, i + 5));
    if (chunks.length > 1 && chunks[chunks.length - 1].length < 3) chunks[chunks.length - 2].push(...chunks.pop());
    chunks.forEach((c, i) => ORDER.push(...c, '#' + (OX_STAGE0 + i + 1)));
  })();
  A.TOPICS.forEach((t) => { if (!ORDER.includes(t.id)) ORDER.splice(ORDER.length - 1, 0, t.id); });
  const usedStories = new Set();
  const usedDlg = new Set();
  const PATH = [];
  const LASTR = Math.max(...ORDER.filter((x) => x[0] === '#').map((x) => +x.slice(1))); // chặng cuối = ngày tổng kết
  let dlgI = 0;
  ORDER.forEach((id) => {
    if (id[0] === '#') { const n = +id.slice(1); PATH.push({ day: PATH.length + 1, review: n, final: n === LASTR, title: n === LASTR ? 'Tổng kết ' + A.LVN : 'Ôn tập tổng hợp ' + n }); return; }
    const t = A.TMAP[id]; if (!t || t.lv !== A.LV) return;
    // chủ đề dài chia thành nhiều bài (A.PARTS, core.js); truyện/hội thoại gắn vào phần cuối
    const parts = A.PARTS[id] || [];
    parts.slice(0, -1).forEach((pid) => PATH.push({ day: PATH.length + 1, topic: pid, title: A.TMAP[pid].name }));
    let extra;
    // Truyện "bonus" là truyện đọc thêm, không gắn vào lộ trình (để ngày đã xong của người học cũ không bị đổi nhiệm vụ)
    const st = A.STORIES.find((s) => !s.bonus && s.topics.includes(t.id) && !usedStories.has(s.id));
    if (st) { usedStories.add(st.id); extra = { type: 'story', id: st.id, title: st.title }; }
    else {
      // hội thoại có topics thì gắn đúng chủ đề (mỗi bài một lần); không thì lấy lần lượt các hội thoại không gắn chủ đề
      const dt = A.DIALOGUES.find((d) => d.topics && d.topics.includes(t.id) && !usedDlg.has(d.id));
      const pool = dt ? null : A.DIALOGUES.filter((d) => !d.topics);
      const d = dt || (pool.length ? pool[dlgI++ % pool.length] : null);
      if (dt) usedDlg.add(dt.id);
      if (d) extra = { type: 'dlg', id: d.id, title: d.title };
    }
    const last = parts.length ? A.TMAP[parts[parts.length - 1]] : t;
    PATH.push({ day: PATH.length + 1, topic: last.id, title: last.name, extra });
  });
  A.PATH = PATH;

  function tasksOf(p) {
    if (p.review) {
      const n = p.review;
      return [
        { label: `Nghe hiểu tổng hợp (lần ${n})`, desc: 'Một lượt Nghe hiểu chủ đề "Tất cả", đúng từ 7/10', ok: cnt(A.LK('quizAll')) >= n, go: 'nghe', topic: 'all' },
        { label: `Trò chơi tổng hợp (lần ${n})`, desc: 'Chơi một trò bất kỳ với chủ đề "Tất cả"', ok: cnt(A.LK('gameAll')) >= n, go: 'tro-choi', topic: 'all' },
        { label: `Chép chính tả (lần ${n})`, desc: 'Hoàn thành một lượt chép chính tả', ok: cnt(A.LK('dict')) >= n, go: 'chinh-ta' },
        { label: 'Ôn hết từ đến hạn', desc: 'Không còn từ nào chờ ôn trong hộp Leitner', ok: Object.keys(A.S.learned).length > 0 && A.dueWords().length === 0, go: 'on-tap' }
      ];
    }
    const t = A.TMAP[p.topic], n = A.topicLearned(p.topic);
    // bài là một phần của chủ đề: đã làm Nghe/Trò chơi cả chủ đề (người học cũ) cũng tính là xong
    const fl = (k) => !!(A.S.flags[k + ':' + p.topic] || (t.base && A.S.flags[k + ':' + t.base]));
    return [
      { label: `Học thuộc ${t.words.length} từ "${t.name}"`, desc: `Đã thuộc ${n}/${t.words.length}`, ok: n === t.words.length, go: 'tu-vung', topic: p.topic },
      { label: t.base ? 'Nghe hiểu các từ đã học' : 'Nghe hiểu chủ đề này', desc: 'Đúng từ 70% số câu', ok: fl('quiz'), go: 'nghe', topic: p.topic },
      { label: 'Chơi một trò chơi từ vựng', desc: 'Ghép cặp, xếp chữ hoặc điền từ', ok: fl('game'), go: 'tro-choi', topic: p.topic },
      !p.extra ? null : p.extra.type === 'story'
        ? { label: `Đọc truyện "${p.extra.title}"`, desc: 'Đọc và trả lời câu hỏi', ok: !!A.S.fin['story:' + p.extra.id], go: 'truyen', story: p.extra.id }
        : { label: `Luyện hội thoại "${p.extra.title}"`, desc: 'Nghe hoặc nhập vai rồi bấm "Tôi đã luyện xong"', ok: !!A.S.fin['dlg:' + p.extra.id], go: 'giao-tiep', dlg: p.extra.id }
    ].filter(Boolean);
  }
  const dayDone = (p) => tasksOf(p).every((t) => t.ok);
  A.currentDay = () => { const i = PATH.findIndex((p) => !dayDone(p)); return i === -1 ? PATH.length + 1 : i + 1; };
  let openDay = null;

  /* ---------- Dẫn đường từng bước: Hôm nay → Bước 1, 2, 3… → quay lại bước tiếp theo ---------- */
  const TIC = { 'tu-vung': '📘', nghe: '🎧', 'tro-choi': '🎮', truyen: '📖', 'giao-tiep': '💬', 'chinh-ta': '✍️', 'on-tap': '🔁' };
  // A.guide = {day, i, go}: đang làm bước i của ngày day (mở từ Hôm nay hoặc Lộ trình)
  A.startTask = (day, i) => {
    const t = tasksOf(PATH[day - 1])[i]; if (!t) return;
    if (t.topic) A.pref.topic = t.topic; if (t.story) A.pref.story = t.story; if (t.dlg) A.pref.dlg = t.dlg;
    A.guide = { day, i, go: t.go }; A.go(t.go);
  };
  A.renderGuide = (v) => {
    let bar = document.querySelector('#ta1-app .guidebar');
    const m = A.main && A.main(); if (!m) return;
    if (!bar) { bar = document.createElement('div'); bar.className = 'guidebar inner'; m.parentNode.insertBefore(bar, m); }
    const g = A.guide; v = v || A.currentView();
    if (g && v !== g.go) A.guide = null;
    if (!A.guide || !PATH[g.day - 1]) { bar.hidden = true; bar.innerHTML = ''; return; }
    const ts = tasksOf(PATH[g.day - 1]), t = ts[g.i], nx = ts.findIndex((x, k) => !x.ok && k !== g.i);
    bar.hidden = false;
    bar.innerHTML = `<span class="gb-step">Bước ${g.i + 1}/${ts.length}</span><span class="gb-t">${t.ok ? '✅ Xong bước này! ' : ''}<b>${esc(t.label)}</b><small>${esc(t.desc)}</small></span>
      ${t.ok && nx >= 0 ? `<button class="btn primary sm" data-gb="next">Bước ${nx + 1} →</button>` : ''}<button class="btn sm${t.ok && nx < 0 ? ' primary' : ''}" data-gb="home">${t.ok && nx < 0 ? '🎉 Xong bài hôm nay' : '← Bài hôm nay'}</button>`;
    bar.querySelectorAll('[data-gb]').forEach((b) => (b.onclick = () => { if (b.dataset.gb === 'next') A.startTask(g.day, nx); else { A.guide = null; A.go('hom-nay'); } }));
  };
  { const s0 = A.save; A.save = (...a) => { const r = s0(...a); if (A.guide) A.renderGuide(); return r; }; }

  A.R['lo-trinh'] = (main) => {
    const cur = A.currentDay();
    if (openDay) {
      const p = PATH[openDay - 1], ts = tasksOf(p);
      const nOk = ts.filter((t) => t.ok).length;
      main.innerHTML = `<div class="view">
        <div><button class="back" data-x="back">← Toàn bộ lộ trình</button></div>
        <section class="card dayhead" style="${p.topic ? A.tstyle(p.topic) : ''}"><div class="ltile" aria-hidden="true">${p.topic ? A.ticon(p.topic) : '🏆'}</div>
          <div style="flex:1"><div class="eyebrow">Ngày ${p.day} / ${PATH.length}</div><h2>${esc(p.title)}</h2><div class="prog" style="margin-top:8px"><i style="width:${nOk / ts.length * 100}%"></i></div><span class="note">${nOk}/${ts.length} việc đã xong</span></div></section>
        <div style="display:grid;gap:10px">${ts.map((t, i) => `<div class="task${t.ok ? ' ok' : ''}"><span class="tic" aria-hidden="true">${TIC[t.go] || '⭐'}</span><div class="tx"><b>${esc(t.label)}</b><span>${esc(t.desc)}</span></div>${t.ok ? '<span class="ck" aria-label="Đã xong">✓</span>' : ''}<button class="btn${t.ok ? '' : ' primary'}" data-task="${i}">${t.ok ? 'Làm lại' : 'Làm ngay'}</button></div>`).join('')}</div>
        ${dayDone(p) ? `<div class="banner good"><span aria-hidden="true">🎉</span><span>Xong ngày ${p.day}! ${p.day < PATH.length ? 'Ngày tiếp theo đã mở.' : 'Bạn đã hoàn thành lộ trình ' + A.LVN + '.'}</span>${p.day < PATH.length ? `<button class="btn sm" data-x="nextday">Sang ngày ${p.day + 1}</button>` : ''}</div>` : ''}
      </div>`;
      const nd = main.querySelector('[data-x="nextday"]');
      if (nd) nd.onclick = () => { if (p.day + 1 > A.currentDay()) { A.toast('Hoàn thành ngày ' + A.currentDay() + ' trước nhé'); return; } openDay = p.day + 1; A.route(); };
      main.querySelector('[data-x="back"]').onclick = () => { openDay = null; A.route(); };
      main.querySelectorAll('[data-task]').forEach((b) => (b.onclick = () => A.startTask(p.day, +b.dataset.task)));
      return;
    }
    const doneN = PATH.filter(dayDone).length;
    main.innerHTML = `<div class="view">
      <div class="sec-h"><div><div class="eyebrow">Lộ trình ${PATH.length} ngày</div><h2>${PATH_TITLE[A.LV] || 'Lộ trình ' + A.LVN}</h2></div><span class="pill">🏁 ${doneN}/${PATH.length} ngày</span></div>
      <div class="prog big"><i style="width:${doneN / PATH.length * 100}%"></i></div>
      <p class="muted">Mỗi bài 4 việc nhỏ, khoảng 15 phút${A.MAXW[A.LV] ? `, tối đa ${A.MAXW[A.LV]} từ mới` : ''}. Xong bài này thì bài sau mở ra: biết rồi hoặc còn sức thì cứ học tiếp nhiều bài trong ngày. Cuối mỗi chặng có một trạm ôn tập 🏆.</p>
      ${stages().map((s, i) => stageHtml(s, i, cur)).join('')}
    </div>`;
    main.querySelectorAll('[data-day]').forEach((b) => (b.onclick = () => { const d = +b.dataset.day; if (d > cur) { A.toast('Hoàn thành ngày ' + cur + ' để mở khóa'); return; } openDay = d; A.route(); }));
    const c = main.querySelector('.node.cur'); if (c) setTimeout(() => { const r = c.getBoundingClientRect(); if (r.top > innerHeight - 80) c.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 50);
  };
  // Chia lộ trình thành các chặng, mỗi chặng kết thúc bằng một ngày ôn tập
  const PATH_TITLE = { a1: 'Hành trình từ con số 0 đến A1', a2: 'Từ A1 vững vàng lên A2', b1: 'Từ A2 tiến lên B1', b2: 'Từ B1 vươn tới B2', c1: 'Từ B2 chinh phục C1', c2: 'Từ C1 chạm đỉnh C2', st: 'Bé vui học tiếng Anh: Starters',
    mv: 'Bé tự tin cùng Movers', fl: 'Bay cao cùng Flyers', toeic: 'Chinh phục TOEIC 990', kt: 'Tiếng Anh Kế toán: từ chứng từ đến báo cáo',
    it: 'Tiếng Anh IT: từ bàn phím đến dòng code', dl: 'Tiếng Anh Du lịch: đưa khách khám phá Việt Nam',
    gt: 'Giao tiếp hằng ngày: tự tin xử lý mọi tình huống' };
  const SCOL = [['#FF7A1A', '#FFF0E3'], ['#16A36F', '#E1F6EC'], ['#4D6BFE', '#EAEEFF'], ['#9156E8', '#F2EAFE']];
  const SNAMES = { a1: ['Làm quen', 'Cuộc sống hằng ngày', 'Thế giới quanh ta', 'Tự tin giao tiếp'],
    a2: ['Kể về bản thân', 'Đi đây đi đó', 'Sống khỏe, sống vui', 'Công việc & thế giới số'],
    b1: ['Con người & cảm xúc', 'Học tập & sự nghiệp', 'Xã hội & thế giới', 'Sống trọn vẹn'],
    b2: ['Tư duy & lập luận', 'Công việc & kinh tế', 'Xã hội toàn cầu', 'Khoa học & đời sống'],
    c1: ['Tư duy học thuật', 'Con người & xã hội', 'Chính sách & pháp luật', 'Khoa học & nghệ thuật'],
    c2: ['Tư tưởng & ngôn từ', 'Nội tâm & tính cách', 'Quyền lực & lịch sử', 'Tri thức tinh hoa'],
    st: ['Bé làm quen', 'Thế giới quanh bé', 'Ở nhà và ở trường', 'Đi chơi thôi!'],
    mv: ['Bé và mọi người', 'Một ngày của bé', 'Khám phá thành phố', 'Ra ngoài trời'],
    fl: ['Ước mơ của em', 'Đồ dùng quanh em', 'Kết nối thế giới', 'Phiêu lưu khám phá'],
    kt: ['Cơ bản · Nghề & con số', 'Cơ bản · Sổ sách & chứng từ', 'Cơ bản · Mua bán & tiền', 'Cơ bản · Làm việc mỗi ngày',
      'Tiêu chuẩn · Báo cáo tài chính', 'Tiêu chuẩn · Khóa sổ cuối kỳ', 'Tiêu chuẩn · Thuế', 'Tiêu chuẩn · Quản trị & báo cáo',
      'Nâng cao · Chuẩn mực quốc tế', 'Nâng cao · Kiểm toán & thanh tra', 'Nâng cao · Phân tích & chiến lược'],
    it: ['Cơ bản · Máy tính & mạng', 'Cơ bản · Lập trình & sửa lỗi'],
    dl: ['Cơ bản · Đón khách & đi lại', 'Cơ bản · Điểm đến Việt Nam'],
    gt: ['Cuộc sống hằng ngày', 'Xử lý tình huống'],
    toeic: ['Nơi công sở', 'Giao dịch & kinh doanh', 'Đi lại & dịch vụ', 'Nền tảng 600', 'Quản lý & điều hành', 'Đàm phán & thị trường', 'Tài chính & vận hành', 'Chạm mốc 990'] };
  const SN = (SNAMES[A.LV] || ['Chặng 1', 'Chặng 2', 'Chặng 3', 'Chặng 4']).slice();
  while (SN.length < LASTR) SN.push('Từ cốt lõi Oxford ' + (SN.length - OX_STAGE0 + 1)); // chặng Oxford bổ sung
  const STAGES = SN.map((n, i) => [n, ...SCOL[i % SCOL.length]]);
  function stages() {
    const out = []; let cur = [];
    PATH.forEach((p) => { cur.push(p); if (p.review) { out.push(cur); cur = []; } });
    if (cur.length) out.push(cur);
    return out;
  }
  const STEP = 108;
  function stageHtml(days, si, cur) {
    const [name, c1, c2] = STAGES[si % STAGES.length];
    const xs = days.map((_, i) => 50 + Math.sin(i * 1.15 + si) * 27), ys = days.map((_, i) => i * STEP + 44);
    const H = days.length * STEP + 8;
    const curve = (n) => { let d = `M ${xs[0]} ${ys[0]}`; for (let i = 1; i < n; i++) d += ` C ${xs[i - 1]} ${ys[i - 1] + STEP / 2}, ${xs[i]} ${ys[i] - STEP / 2}, ${xs[i]} ${ys[i]}`; return d; };
    const reached = days.filter((p) => p.day <= cur).length;
    const done = days.filter(dayDone).length;
    const nodes = days.map((p, i) => {
      const st = dayDone(p) ? 'done' : p.day === cur ? 'cur' : 'lock';
      const ic = p.review ? (p.final ? '👑' : '🏆') : A.ticon(p.topic);
      return `<button class="node ${st}${p.review ? ' rv' : ''}" style="left:${xs[i]}%;top:${ys[i]}px;${p.topic ? A.tstyle(p.topic) : `--tc:${c1};--tcs:${c2}`}" data-day="${p.day}"
        aria-label="Ngày ${p.day}: ${esc(p.title)}${st === 'lock' ? ' (chưa mở)' : st === 'done' ? ' (đã xong)' : ''}">
        <span class="disc" aria-hidden="true">${ic}${st === 'done' ? '<i class="star">⭐</i>' : ''}${st === 'lock' ? '<i class="lk">🔒</i>' : ''}</span>
        ${st === 'cur' ? '<span class="go">Bắt đầu</span>' : ''}
        <span class="lab ${xs[i] > 50 ? 'l' : 'r'}"><small>Ngày ${p.day}</small>${esc(p.title)}</span></button>`;
    }).join('');
    return `<section class="stage" style="--sc:${c1};--scs:${c2}">
      <div class="stage-h"><span class="sn">Chặng ${si + 1}</span><b>${name}</b><span class="note">${done}/${days.length} ngày</span></div>
      <div class="trail" style="height:${H}px">
        <svg class="tline" viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true"><path d="${curve(days.length)}" class="t0"/>${reached > 1 ? `<path d="${curve(reached)}" class="t1"/>` : ''}</svg>
        ${nodes}</div></section>`;
  }
  A.openPathDay = (d) => { openDay = d; };

  /* ---------- Hôm nay ---------- */
  let tipI = null;
  const ACTIONS = [
    ['tro-choi', '🎮', 'Trò chơi', 'Vừa chơi vừa nhớ từ', '#9156E8', '#F2EAFE'],
    ['nghe', '🎧', 'Nghe hiểu', '10 câu, +10 XP mỗi câu', '#0096B7', '#DFF5FA'],
    ['truyen', '📖', 'Truyện ngắn', 'Đọc, nghe, trả lời', '#E0499A', '#FDE9F3'],
    ['phat-am', '🗣️', 'Phát âm', 'Âm khó với người Việt', '#16A36F', '#E1F6EC'],
    ['chinh-ta', '✍️', 'Chính tả', 'Nghe rồi gõ lại', '#4D6BFE', '#EAEEFF']
  ];
  A.R['hom-nay'] = (main) => {
    const S = A.S, t = dkey(), today = S.day[t] || 0, goal = S.goal || 50, pct = Math.min(1, today / goal), C = 2 * Math.PI * 46;
    const due = A.dueWords().length, learned = Object.keys(S.learned).length;
    const wd = weekDays(), names = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
    const cd = A.currentDay(), p = PATH[cd - 1];
    const lv = A.levelOf(S.xp), rk = A.rankOf(lv.L), st = A.curStreak();
    const name = A.CFG.userName || 'bạn', h = new Date().getHours();
    const hello = h < 11 ? 'Chào buổi sáng' : h < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
    const say = today >= goal ? `Xong mục tiêu hôm nay rồi, ${name}! Học thêm chút nữa thì càng nhớ lâu.`
      : today ? `Đang tốt lắm! Còn ${goal - today} XP nữa là xong mục tiêu hôm nay.`
      : st ? `${hello}, ${name}! Học một chút để giữ chuỗi 🔥 ${st} ngày nhé.` : `${hello}, ${name}! Hôm nay mình học 10 phút thôi nhé.`;
    const ts = p ? tasksOf(p) : [], nOk = ts.filter((x) => x.ok).length;
    if (tipI == null) tipI = new Date().getDate() % A.TIPS.length;
    const tip = A.TIPS[tipI];
    main.innerHTML = `<div class="view">
    ${A.guestBanner()}
    <div class="home-grid">
      <section class="card hero" style="${p && p.topic ? A.tstyle(p.topic) : ''}">
        <div class="greet">${A.mascot(today >= goal ? 'yay' : 'hi', 78)}<div class="bubble">${esc(say)}</div></div>
        ${p ? `<div class="lesson"><div class="ltile" aria-hidden="true">${p.topic ? A.ticon(p.topic) : '🏆'}</div>
            <div class="linfo"><div class="eyebrow">Bài hôm nay · Ngày ${cd}/${PATH.length} · ${A.LVN}</div><h2>${esc(p.title)}</h2>
              <span class="note">Làm lần lượt từng bước bên dưới. Xong một bước, bấm nút trên thanh xanh để sang bước tiếp theo.</span></div></div>
          <ol class="hsteps">${ts.map((x, i) => { const cur = i === ts.findIndex((y) => !y.ok);
            return `<li class="${x.ok ? 'ok' : cur ? 'cur' : ''}"><span class="hs-n" aria-hidden="true">${x.ok ? '✓' : i + 1}</span><span class="hs-ic" aria-hidden="true">${TIC[x.go] || '⭐'}</span>
              <span class="hs-t"><b>${esc(x.label)}</b><small>${esc(x.desc)}</small></span>
              <button class="btn sm${cur ? ' primary' : ''}" data-hs="${i}">${x.ok ? 'Làm lại' : cur ? (nOk ? 'Làm tiếp →' : 'Bắt đầu →') : 'Làm'}</button></li>`; }).join('')}</ol>`
        : `<div class="lesson"><div class="ltile" aria-hidden="true">👑</div><div class="linfo"><h2>Bạn đã xong lộ trình ${A.LVN}!</h2><p class="muted">${A.NEXT ? `Sẵn sàng lên ${A.LEVELS[A.NEXT]}: ${esc(A.LVDESC[A.NEXT].toLowerCase())}, thêm ${A.BYLV[A.NEXT].reduce((s, t) => s + t.words.length, 0)} từ mới.` : 'Tiếp tục ôn tập và chơi trò chơi mỗi ngày để giữ từ vựng.'}</p></div></div>
          ${A.NEXT ? `<button class="btn primary big cta" data-x="to-next">Học tiếp ${A.LEVELS[A.NEXT]} <span aria-hidden="true">→</span></button>` : ''}`}
      </section>
      <section class="card side">
        <div class="goal">
          <svg class="ring" viewBox="0 0 110 110" role="img" aria-label="${today} trên ${goal} XP"><circle class="bg" cx="55" cy="55" r="46"/><circle class="fg${pct >= 1 ? ' full' : ''}" cx="55" cy="55" r="46" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pct)}" transform="rotate(-90 55 55)"/><text x="55" y="53" text-anchor="middle" font-size="24">${today}</text><text x="55" y="72" text-anchor="middle" font-size="11" style="fill:var(--muted)">/ ${goal} XP</text></svg>
          <div><div class="eyebrow">Mục tiêu ngày</div><b class="gnum">${today >= goal ? 'Hoàn thành! 🎉' : `Còn ${goal - today} XP`}</b><div class="note">Đổi mục tiêu trong Cài đặt</div></div>
        </div>
        <div class="stats">
          <div class="stat fire${st ? '' : ' cold'}"><b><span aria-hidden="true">🔥</span> ${st}</b><span>ngày liên tiếp</span></div>
          <button class="stat" data-go="thanh-tich"><b><span aria-hidden="true">${rk[2]}</span> ${lv.L}</b><span>cấp · ${esc(rk[1])}</span></button>
          <button class="stat" data-go="tu-vung"><b><span aria-hidden="true">📘</span> ${learned}</b><span>/ ${A.ALLW.length} từ</span></button>
        </div>
        <div class="week">${wd.map((k, i) => `<div class="wd${S.day[k] ? ' on' : ''}${k === t ? ' today' : ''}"><i title="${S.day[k] || 0} XP">${S.day[k] ? '🔥' : ''}</i>${names[i]}</div>`).join('')}</div>
      </section>
    </div>
    ${A.syncNote ? `<div class="warn">${esc(A.syncNote)}</div>` : ''}
    ${A.questCard()}
    <div class="actions">
      ${due ? `<button class="action" data-go="on-tap" style="--tc:#D99A00;--tcs:#FFF6D9"><span class="ai" aria-hidden="true">🔁</span><b>Ôn ${due} từ</b><small>Đến hạn hôm nay</small></button>` : ''}
      ${ACTIONS.map(([go, ic, n, d, c1, c2]) => `<button class="action" data-go="${go}" style="--tc:${c1};--tcs:${c2}"><span class="ai" aria-hidden="true">${ic}</span><b>${n}</b><small>${d}</small></button>`).join('')}
    </div>
    <section class="card tipday">${A.mascot('think', 64)}<div style="flex:1;min-width:200px"><div class="eyebrow">Mẹo của Bé Mầm</div><h3>${esc(tip[0])} ${A.ref('M' + (tipI + 1), tip[0])}</h3><p>${esc(tip[1])}</p></div><button class="btn sm ghost" data-x="tip">Mẹo khác</button></section>
    ${A.synth ? '' : '<div class="warn">Trình duyệt này không hỗ trợ giọng đọc. Hãy dùng Chrome, Edge hoặc Safari bản mới.</div>'}
    </div>`;
    main.querySelectorAll('[data-hs]').forEach((b) => (b.onclick = () => A.startTask(cd, +b.dataset.hs)));
    const up = main.querySelector('[data-x="to-next"]'); if (up) up.onclick = () => A.setLevel(A.NEXT);
    main.querySelector('[data-x="tip"]').onclick = () => { tipI = (tipI + 1) % A.TIPS.length; A.R['hom-nay'](main); };
  };

  /* ---------- Từ vựng ---------- */
  const FC = { topic: null, i: 0, flip: false, q: '' };
  A.R['tu-vung'] = (main) => {
    if (A.pref.topic && A.pref.topic !== 'all') { FC.topic = A.pref.topic; FC.i = 0; FC.flip = false; } A.pref.topic = null;
    if (!FC.topic) return topicGrid(main);
    const tp = A.TMAP[FC.topic], w = tp.words[FC.i] || tp.words[0], n = A.topicLearned(tp.id);
    main.innerHTML = `<div class="view">
    <div class="sec-h"><div><button class="back" data-x="back">← Tất cả chủ đề</button><h2>${tp.icon} ${esc(tp.name)} ${A.ref(tp.no, tp.name)}</h2></div><span class="muted">${n}/${tp.words.length} từ đã thuộc</span></div>
    <div class="fc-wrap" style="${A.tstyle(tp.id)}">
      <section class="card flash">
        <div>
          <div class="row" style="justify-content:space-between"><span class="muted" style="font-size:.85rem">Thẻ ${FC.i + 1} / ${tp.words.length} ${A.ref(w.no, w.en)}</span>${A.S.learned[w.key] ? '<span class="muted" style="font-size:.85rem">Đã thuộc</span>' : ''}</div>
          <div style="margin-top:6px">${A.pic(w, 'xl')}</div>
          <div class="word" style="margin-top:6px">${esc(w.en)}</div>
          <div class="row" style="margin-top:4px"><span class="ipa">${esc(w.ipa)}</span>${playBtn(w.en)}${playBtn(w.en, { slow: 1 })}</div>
        </div>
        ${FC.flip ? `<div class="backside"><div class="vi"><span class="mark">${esc(w.vi)}</span></div>
          <div class="ex">${playBtn(w.ex)}<p><span class="t">${esc(w.ex)}</span><br><span class="muted">${esc(w.exvi)}</span></p></div></div>`
          : '<button class="btn" data-x="flip" style="justify-content:center">Cố nhớ nghĩa, rồi lật thẻ</button>'}
        <div class="row" style="justify-content:space-between">
          <button class="btn ghost" data-x="prev" ${FC.i === 0 ? 'disabled' : ''}>Trước</button>
          <div class="row">${A.S.learned[w.key] ? '' : '<button class="btn good" data-x="know">Đã thuộc</button>'}<button class="btn primary" data-x="next">${FC.i === tp.words.length - 1 ? 'Xong chủ đề' : 'Tiếp'}</button></div>
        </div>
      </section>
      <section class="card"><div class="row" style="justify-content:space-between;margin-bottom:8px"><span class="eyebrow">Danh sách từ</span>${n < tp.words.length ? '<button class="btn ghost" data-x="all" style="padding:4px 8px;font-size:.82rem">Đánh dấu thuộc hết</button>' : ''}</div>
        <div class="wlist">${tp.words.map((x, i) => `<div class="row" style="flex-wrap:nowrap;gap:4px"><button class="wi${i === FC.i ? ' cur' : ''}" data-wi="${i}"><span class="dot${A.S.learned[x.key] ? ' on' : ''}"></span>${A.pic(x, 'sm')}<span class="en">${esc(x.en)}</span><span class="vv">${esc(x.vi)}</span></button>${playBtn(x.en)}</div>`).join('')}</div>
      </section>
    </div>
    <div class="row"><button class="btn" data-go="tro-choi" data-topic="${tp.id}">Chơi trò chơi với chủ đề này</button><button class="btn" data-go="nghe" data-topic="${tp.id}">Kiểm tra nghe</button></div>
    </div>`;
    const $ = (s) => main.querySelector(s), rerender = () => A.R['tu-vung'](main);
    $('[data-x="back"]').onclick = () => { FC.topic = null; rerender(); };
    main.querySelectorAll('[data-wi]').forEach((b) => (b.onclick = () => { FC.i = +b.dataset.wi; FC.flip = false; rerender(); A.speak(tp.words[FC.i].en); }));
    if ($('[data-x="flip"]')) $('[data-x="flip"]').onclick = () => { FC.flip = true; rerender(); A.speak(w.ex); };
    $('[data-x="prev"]').onclick = () => { FC.i--; FC.flip = false; rerender(); A.speak(tp.words[FC.i].en); };
    $('[data-x="next"]').onclick = () => {
      if (FC.i < tp.words.length - 1) { FC.i++; FC.flip = false; rerender(); A.speak(tp.words[FC.i].en); }
      else { A.toast(tp.base ? 'Xong phần này! Kiểm tra nghe nhé' : 'Xong chủ đề! Kiểm tra nghe nhé'); A.pref.topic = tp.id; A.go('nghe'); }
    };
    if ($('[data-x="know"]')) $('[data-x="know"]').onclick = () => { if (A.learn(w.key)) { A.sfx('ok'); A.addXp(5, 'từ mới'); } A.renderTabs('tu-vung'); $('[data-x="next"]').click(); };
    if ($('[data-x="all"]')) $('[data-x="all"]').onclick = () => { let k = 0; tp.words.forEach((x) => { if (A.learn(x.key)) k++; }); if (k) A.addXp(k * 2, k + ' từ'); A.renderTabs('tu-vung'); rerender(); };
  };
  function topicGrid(main) {
    const q = FC.q.trim().toLowerCase();
    const res = q ? A.ALLW.filter((w) => w.en.toLowerCase().includes(q) || w.vi.toLowerCase().includes(q)).slice(0, 30) : [];
    main.innerHTML = `<div class="view">
      <div class="sec-h"><div><div class="eyebrow">Từ vựng ${A.LVN}</div><h2>${A.TOPICS.length} chủ đề · ${A.ALLW.length} từ</h2></div><span class="muted">${Object.keys(A.S.learned).length} từ đã thuộc</span></div>
      ${A.REFP ? `<p class="muted" style="margin:0 0 10px;font-size:.88rem">Thấy nội dung sai? Mỗi từ, câu truyện, câu hội thoại đều có mã như <span class="ref" style="cursor:default">${A.REFP} 7.3</span>: bấm vào mã để chép, rồi gửi kèm chỗ cần sửa qua <a href="mailto:${A.CONTACT_MAIL || ''}">${A.CONTACT_MAIL || 'email Ban quản trị'}</a>.</p>` : ''}
      <div class="card search"><label class="eyebrow" for="ta1-q">Tra từ nhanh</label><input id="ta1-q" type="text" placeholder="Gõ tiếng Anh hoặc tiếng Việt, ví dụ: coffee, bệnh viện" value="${esc(FC.q)}" style="margin-top:6px">
        ${q ? `<div class="results">${res.length ? res.map((w) => `<div class="row" style="flex-wrap:nowrap;gap:4px"><button class="wi" data-open="${esc(w.key)}"><span class="dot${A.S.learned[w.key] ? ' on' : ''}"></span>${A.pic(w, 'sm')}<span class="en">${esc(w.en)}</span><span class="ipa" style="font-size:.85rem">${esc(w.ipa)}</span><span class="vv">${esc(w.vi)} · ${esc(A.TMAP[w.topic].name)}</span></button>${playBtn(w.en)}</div>`).join('') : '<p class="muted">Không tìm thấy từ này trong bộ A1.</p>'}</div>` : ''}
      </div>
      <div class="topics">${A.TOPICS.map((t) => { const n = A.topicLearned(t.id), full = n === t.words.length;
        return `<button class="topic${full ? ' full' : ''}" data-tp="${t.id}" style="${A.tstyle(t.id)}"><span class="ic" aria-hidden="true">${A.ticon(t.id)}</span><b>${esc(t.name)}</b><span>${full ? '⭐ Đã thuộc hết' : `${n}/${t.words.length} từ`}</span><span class="prog"><i style="width:${n / t.words.length * 100}%"></i></span></button>`; }).join('')}</div>
    </div>`;
    const inp = main.querySelector('#ta1-q');
    inp.oninput = () => { FC.q = inp.value; const pos = inp.selectionStart; topicGrid(main); const n = main.querySelector('#ta1-q'); n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} };
    main.querySelectorAll('[data-tp]').forEach((b) => (b.onclick = () => { FC.topic = b.dataset.tp; FC.i = 0; FC.flip = false; A.R['tu-vung'](main); }));
    main.querySelectorAll('[data-open]').forEach((b) => (b.onclick = () => { const w = A.WMAP[b.dataset.open]; FC.topic = w.topic; FC.i = A.TMAP[w.topic].words.indexOf(w); FC.flip = true; FC.q = ''; A.R['tu-vung'](main); A.speak(w.en); }));
  }

  /* ---------- Ôn tập Leitner ---------- */
  const RV = { queue: null, show: false, n: 0 };
  A.R['on-tap'] = (main) => {
    const counts = [1, 2, 3, 4, 5].map((b) => Object.values(A.S.learned).filter((v) => v.b === b).length);
    const due = A.dueWords();
    let body;
    if (RV.queue && RV.queue.length) {
      const w = A.WMAP[RV.queue[0]];
      body = `<div class="rv"><span class="muted">Còn ${RV.queue.length} từ</span>${A.pic(w, 'lg')}<div class="word">${esc(w.en)}</div><div class="row">${playBtn(w.en)}<span class="ipa">${esc(w.ipa)}</span></div>
        ${RV.show ? `<div style="font-size:1.2rem;font-weight:600"><span class="mark">${esc(w.vi)}</span></div><p class="muted">${esc(w.ex)}<br>${esc(w.exvi)}</p>
        <div class="row"><button class="btn" data-x="forgot" style="color:var(--bad)">Quên rồi</button><button class="btn good" data-x="remember">Nhớ</button></div>`
        : '<p class="muted">Cố nhớ nghĩa trước khi lật.</p><button class="btn primary" data-x="reveal">Xem nghĩa</button>'}</div>`;
    } else if (RV.queue) body = `<div class="rv"><h3 style="font-size:1.3rem">Xong lượt ôn hôm nay!</h3><p class="muted">Bạn đã ôn ${RV.n} từ. Hẹn gặp lại vào lịch ôn tiếp theo.</p><button class="btn primary" data-go="tu-vung">Học thêm từ mới</button></div>`;
    else if (due.length) body = `<div class="rv"><h3 style="font-size:1.3rem">Có <span class="mark">${due.length} từ</span> đến hạn ôn</h3><p class="muted">Mỗi từ nhớ đúng +5 XP.</p><button class="btn primary" data-x="start">Bắt đầu ôn</button></div>`;
    else body = `<div class="empty">${Object.keys(A.S.learned).length ? 'Chưa có từ nào đến hạn. Quay lại vào ngày mai nhé.' : 'Chưa có từ để ôn. Ở mục Từ vựng, bấm "Đã thuộc" để thêm từ vào hộp ôn tập.'}</div>`;
    main.innerHTML = `<div class="view">
      <div class="sec-h"><div><div class="eyebrow">Ôn tập ngắt quãng</div><h2>Hộp ghi nhớ Leitner</h2></div></div>
      <section class="card"><div class="boxes">${counts.map((c, i) => `<div class="box"><span>Hộp ${i + 1}</span><b>${c}</b><span>ôn sau ${A.INTERVALS[i + 1]} ngày</span></div>`).join('')}</div>
      <p class="note" style="margin-top:10px">Nhớ đúng thì từ lên hộp cao hơn và lâu hơn mới phải ôn. Quên thì quay về Hộp 1.</p></section>
      <section class="card">${body}</section></div>`;
    const $ = (s) => main.querySelector(s), rr = () => A.R['on-tap'](main);
    const next = () => { RV.show = false; RV.n++; A.renderTabs('on-tap'); rr(); if (RV.queue.length) A.speak(A.WMAP[RV.queue[0]].en); };
    if ($('[data-x="start"]')) $('[data-x="start"]').onclick = () => { RV.queue = shuffle(due); RV.show = false; RV.n = 0; rr(); A.speak(A.WMAP[RV.queue[0]].en); };
    if ($('[data-x="reveal"]')) $('[data-x="reveal"]').onclick = () => { RV.show = true; rr(); };
    if ($('[data-x="remember"]')) $('[data-x="remember"]').onclick = () => { const k = RV.queue.shift(), v = A.S.learned[k]; v.b = Math.min(5, v.b + 1); v.due = addDays(dkey(), A.INTERVALS[v.b]); A.answer(true); A.track('review'); A.addXp(5); next(); };
    if ($('[data-x="forgot"]')) $('[data-x="forgot"]').onclick = () => { const k = RV.queue.shift(), v = A.S.learned[k]; v.b = 1; v.due = addDays(dkey(), 1); RV.queue.push(k); A.answer(false); A.save(); RV.n--; next(); };
  };
})(window.TA1APP);
