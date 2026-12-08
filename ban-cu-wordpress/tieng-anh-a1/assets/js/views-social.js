/* Màn hình: Truyện ngắn, Giao tiếp, Gia sư AI, Xếp hạng + khởi động app */
(function (A) {
  'use strict';
  const { esc, playBtn } = A;
  const CFG = A.CFG;

  /* ---------- Tra nghĩa khi bấm vào từ ---------- */
  function lookup(raw) {
    const w = raw.toLowerCase().replace(/[^a-z']/g, '');
    const tries = [w, w.replace(/'s$/, ''), w.replace(/ies$/, 'y'), w.replace(/es$/, ''), w.replace(/s$/, ''), w.replace(/ed$/, ''), w.replace(/ed$/, 'e'), w.replace(/ing$/, ''), w.replace(/ing$/, 'e')];
    for (const t of tries) if (A.BY_EN[t]) return A.BY_EN[t][0];
    const irregular = { is: 'be', am: 'be', are: 'be', was: 'be', has: 'have', does: 'do', goes: 'go', children: 'children', men: 'man', women: 'woman', feet: 'feet', teeth: 'teeth' };
    if (irregular[w] && A.BY_EN[irregular[w]]) return A.BY_EN[irregular[w]][0];
    return null;
  }
  let glossEl = null;
  function showGloss(target, word) {
    hideGloss();
    const w = lookup(word);
    glossEl = document.createElement('div'); glossEl.className = 'gloss';
    glossEl.innerHTML = w ? `${A.pic(w, 'md')} <b>${esc(w.en)}</b> <span style="opacity:.75">${esc(w.ipa)}</span><br>${esc(w.vi)}` : `<b>${esc(word)}</b><br>Từ này chưa có trong bộ A1.`;
    document.getElementById('ta1-app').appendChild(glossEl);
    const r = target.getBoundingClientRect();
    glossEl.style.left = Math.max(8, Math.min(window.innerWidth - 270, r.left)) + 'px';
    glossEl.style.top = (r.bottom + 6) + 'px';
    A.speak(w ? w.en : word);
    setTimeout(() => document.addEventListener('click', hideGloss, { once: true }), 0);
  }
  function hideGloss() { if (glossEl) { glossEl.remove(); glossEl = null; } }
  const wrapWords = (s) => esc(s).replace(/([A-Za-z][A-Za-z']*)/g, '<span class="w" data-w="$1">$1</span>');

  /* ---------- Truyện ngắn ---------- */
  const ST = { cur: null, vi: false, ans: {}, checked: false, tok: 0 };
  A.R['truyen'] = (main) => {
    hideGloss();
    if (A.pref.story) { ST.cur = A.pref.story; ST.ans = {}; ST.checked = false; A.pref.story = null; }
    const rr = () => A.R['truyen'](main);
    if (!ST.cur) {
      main.innerHTML = `<div class="view"><div class="sec-h"><div><div class="eyebrow">Truyện ngắn A1</div><h2>Đọc, nghe và hiểu</h2></div></div>
      <p class="muted">Mỗi truyện có giọng đọc AI. Bấm vào bất kỳ từ nào để xem nghĩa. Trả lời đúng câu hỏi cuối truyện được <b>+15 XP</b>.</p>
      <div class="list">${A.STORIES.map((s) => `<button class="lcard" data-st="${s.id}"><b>${esc(s.title)}</b><span class="muted" style="font-size:.88rem">${esc(s.vi)} · ${s.s.length} câu</span>${A.S.fin['story:' + s.id] ? '<span class="done">Đã đọc</span>' : ''}</button>`).join('')}</div></div>`;
      main.querySelectorAll('[data-st]').forEach((b) => (b.onclick = () => { ST.cur = b.dataset.st; ST.ans = {}; ST.checked = false; rr(); })); return;
    }
    const s = A.STORIES.find((x) => x.id === ST.cur);
    const right = s.q.filter((q, i) => ST.ans[i] === q[2]).length;
    main.innerHTML = `<div class="view">
      <div class="sec-h"><div><button class="back" data-x="back">← Tất cả truyện</button><h2>${esc(s.title)}</h2><span class="muted">${esc(s.vi)}</span></div>
        <div class="row"><button class="chip" data-x="vi" aria-pressed="${ST.vi}">Hiện tiếng Việt</button><button class="btn primary" data-x="all">Nghe cả truyện</button></div></div>
      <section class="card story">${s.s.map(([en, vi], i) => `<div class="sline" data-line="${i}">${playBtn(en)}<p><span>${wrapWords(en)}</span>${ST.vi ? `<br><span class="vi">${esc(vi)}</span>` : ''}</p></div>`).join('')}</section>
      <section class="card" style="display:grid;gap:14px"><div class="eyebrow">Câu hỏi đọc hiểu</div>
        ${s.q.map(([q, opts, a], i) => `<div><b>${i + 1}. ${esc(q)}</b> ${playBtn(q)}<div class="chips" style="margin-top:6px">${opts.map((o, j) => `<button class="chip" data-q="${i}" data-a="${j}" aria-pressed="${ST.ans[i] === j}" ${ST.checked ? 'disabled' : ''} style="${ST.checked && j === a ? 'border-color:var(--good);background:var(--good-soft);color:var(--good)' : ST.checked && ST.ans[i] === j ? 'border-color:var(--bad);background:var(--bad-soft);color:var(--bad)' : ''}">${esc(o)}</button>`).join('')}</div></div>`).join('')}
        <div class="row">${ST.checked ? `<b>${right}/${s.q.length} câu đúng.</b> ${right === s.q.length ? '' : '<button class="btn" data-x="retry">Làm lại</button>'}` : '<button class="btn primary" data-x="check">Nộp bài</button>'}</div>
      </section></div>`;
    main.querySelector('[data-x="back"]').onclick = () => { ST.cur = null; ST.tok++; A.stopSpeak(); rr(); };
    main.querySelector('[data-x="vi"]').onclick = () => { ST.vi = !ST.vi; rr(); };
    main.querySelectorAll('[data-w]').forEach((el) => (el.onclick = (e) => { e.stopPropagation(); showGloss(el, el.dataset.w); }));
    main.querySelector('[data-x="all"]').onclick = async () => { const t = ++ST.tok;
      for (let i = 0; i < s.s.length; i++) { if (t !== ST.tok || A.currentView() !== 'truyen') return;
        main.querySelectorAll('.sline').forEach((x) => x.classList.remove('active')); const el = main.querySelector(`[data-line="${i}"]`); if (el) { el.classList.add('active'); el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
        await A.speak(s.s[i][0]); await new Promise((r) => setTimeout(r, 300)); }
      main.querySelectorAll('.sline').forEach((x) => x.classList.remove('active')); };
    main.querySelectorAll('[data-q]').forEach((b) => (b.onclick = () => { ST.ans[+b.dataset.q] = +b.dataset.a; rr(); }));
    const ck = main.querySelector('[data-x="check"]');
    if (ck) ck.onclick = () => { if (Object.keys(ST.ans).length < s.q.length) { A.toast('Trả lời hết các câu nhé'); return; }
      ST.checked = true; const r = s.q.filter((q, i) => ST.ans[i] === q[2]).length;
      if (r >= s.q.length - 1 && A.finish('story:' + s.id)) A.addXp(15, 'đọc truyện'); rr(); };
    const rt = main.querySelector('[data-x="retry"]'); if (rt) rt.onclick = () => { ST.ans = {}; ST.checked = false; rr(); };
  };

  /* ---------- Giao tiếp ---------- */
  const DL = { cur: null, vi: true, role: false, step: -1, tok: 0 };
  A.R['giao-tiep'] = (main) => {
    if (A.pref.dlg) { DL.cur = A.pref.dlg; DL.step = -1; DL.role = false; A.pref.dlg = null; }
    const rr = () => A.R['giao-tiep'](main);
    if (!DL.cur) {
      main.innerHTML = `<div class="view"><div class="sec-h"><div><div class="eyebrow">Mẫu câu giao tiếp</div><h2>Chọn một tình huống</h2></div></div>
      <p class="muted">Nghe hội thoại với hai giọng AI, rồi nhập vai: AI đọc lượt người kia, bạn đọc to lượt của mình.</p>
      <div class="list">${A.DIALOGUES.map((d) => `<button class="lcard" data-dl="${d.id}"><b>${esc(d.title)}</b><span class="muted" style="font-size:.88rem">${esc(d.en)} · ${d.lines.length} câu</span>${A.S.fin['dlg:' + d.id] ? '<span class="done">Đã luyện</span>' : ''}</button>`).join('')}</div></div>`;
      main.querySelectorAll('[data-dl]').forEach((b) => (b.onclick = () => { DL.cur = b.dataset.dl; DL.step = -1; DL.role = false; rr(); })); return;
    }
    const d = A.DIALOGUES.find((x) => x.id === DL.cur);
    const lines = d.lines.map((l, i) => { const hide = DL.role && l[0] === 'B' && i > DL.step;
      return `<div class="ln ${l[0]}${i === DL.step ? ' active' : ''}${hide ? ' hidden-text' : ''}" data-ln="${i}">${playBtn(l[1], { alt: l[0] === 'B' })}<div class="bub"><div class="who">${esc(l[0] === 'A' ? d.a : d.b)}${DL.role && l[0] === 'B' ? ' (bạn)' : ''}</div><div class="en">${esc(l[1])}</div>${DL.vi ? `<div class="vi">${esc(l[2])}</div>` : ''}</div></div>`; }).join('');
    const sl = d.lines[DL.step];
    main.innerHTML = `<div class="view">
    <div class="sec-h"><div><button class="back" data-x="back">← Tất cả tình huống</button><h2>${esc(d.title)}</h2><span class="muted">${esc(d.en)}</span></div>
      <div class="row"><button class="chip" data-x="vi" aria-pressed="${DL.vi}">Hiện tiếng Việt</button><button class="chip" data-x="role" aria-pressed="${DL.role}">Nhập vai ${esc(d.b)}</button></div></div>
    <section class="card">
      ${DL.role ? `<div class="turn" style="margin-bottom:14px">${DL.step < 0 ? `Bạn đóng vai <span class="mark">${esc(d.b)}</span>. Bấm "Bắt đầu", AI đọc lượt ${esc(d.a)}; đến lượt bạn thì đọc to câu được tô sáng.` : DL.step >= d.lines.length - 1 ? 'Hoàn thành!' : sl && sl[0] === 'B' ? 'Đến lượt bạn: đọc to câu được tô sáng, rồi bấm "Tiếp".' : 'AI đang đọc…'}</div>` : ''}
      <div class="lines">${lines}</div>
      <div class="row" style="margin-top:16px;justify-content:flex-end">
        ${DL.role ? `<button class="btn primary" data-x="step">${DL.step < 0 ? 'Bắt đầu' : DL.step >= d.lines.length - 1 ? 'Làm lại' : 'Tiếp'}</button>` : '<button class="btn primary" data-x="all">Nghe cả bài</button>'}
        <button class="btn good" data-x="done">Tôi đã luyện xong</button>
      </div>
    </section></div>`;
    const $ = (s) => main.querySelector(s);
    $('[data-x="back"]').onclick = () => { DL.cur = null; DL.tok++; A.stopSpeak(); rr(); };
    $('[data-x="vi"]').onclick = () => { DL.vi = !DL.vi; rr(); };
    $('[data-x="role"]').onclick = () => { DL.role = !DL.role; DL.step = -1; DL.tok++; A.stopSpeak(); rr(); };
    $('[data-x="done"]').onclick = () => { A.finish('dlg:' + d.id); if (A.onceToday('dlg:' + d.id)) A.addXp(15, 'hội thoại'); else A.toast('Hôm nay bạn đã nhận XP cho bài này'); };
    if ($('[data-x="all"]')) $('[data-x="all"]').onclick = async () => { const t = ++DL.tok;
      for (let i = 0; i < d.lines.length; i++) { if (t !== DL.tok || DL.cur !== d.id || A.currentView() !== 'giao-tiep') return;
        main.querySelectorAll('.ln').forEach((x) => x.classList.remove('active')); const el = $(`[data-ln="${i}"]`); if (el) { el.classList.add('active'); el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
        await A.speak(d.lines[i][1], { alt: d.lines[i][0] === 'B' }); await new Promise((r) => setTimeout(r, 350)); }
      main.querySelectorAll('.ln').forEach((x) => x.classList.remove('active')); };
    if ($('[data-x="step"]')) $('[data-x="step"]').onclick = async () => {
      const t = ++DL.tok;
      if (DL.step >= d.lines.length - 1) DL.step = -1;
      DL.step++;
      while (DL.step < d.lines.length && d.lines[DL.step][0] === 'A') { rr(); await A.speak(d.lines[DL.step][1]); if (t !== DL.tok) return; if (DL.step >= d.lines.length - 1) break; DL.step++; }
      rr(); const el = main.querySelector(`[data-ln="${DL.step}"]`); if (el) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
  };

  /* ---------- Gia sư AI ---------- */
  const SCEN = [
    ['tu-do', 'Trò chuyện tự do', 'Free chat about daily life'],
    ['gioi-thieu', 'Giới thiệu bản thân', 'Introduce yourself: name, age, job, family, hometown'],
    ['ca-phe', 'Gọi đồ ở quán cà phê', 'Role-play: the AI is a waiter at a café, the learner orders'],
    ['cong-viec', 'Nói về công việc', 'Talk about the learner\'s job and daily work routine'],
    ['mua-sam', 'Đi mua sắm', 'Role-play: the AI is a shop assistant, the learner buys clothes'],
    ['hoi-duong', 'Hỏi đường', 'Role-play: the learner is a tourist asking for directions'],
    ['so-thich', 'Sở thích & cuối tuần', 'Talk about hobbies, sports and weekend plans']
  ];
  const T = { scen: 'tu-do', chats: {}, busy: false, err: '', remaining: null };
  const splitReply = (txt) => { const i = txt.indexOf('\n---'); return i < 0 ? [txt.trim(), ''] : [txt.slice(0, i).trim(), txt.slice(i + 4).replace(/^-+/, '').trim()]; };
  A.R['gia-su'] = (main) => {
    const rr = () => A.R['gia-su'](main);
    const head = `<div class="sec-h"><div><div class="eyebrow">Gia sư AI</div><h2>Nói chuyện tiếng Anh, được sửa lỗi bằng tiếng Việt</h2></div></div>`;
    const viaClaude = !A.REMOTE && A.ext && A.ext.tutor;
    if (!A.REMOTE && A.ext && !A.ext.ready) { main.innerHTML = `<div class="view">${head}<div class="empty">Đang kết nối gia sư AI…</div></div>`; return; }
    if (!A.REMOTE && !viaClaude) { main.innerHTML = `<div class="view">${head}<div class="empty">Gia sư AI chạy khi app được cài trên website WordPress (plugin Tiếng Anh A1) và quản trị viên đã nhập khóa API.</div></div>`; return; }
    if (!viaClaude && !CFG.loggedIn) { main.innerHTML = `<div class="view">${head}<div class="empty">Đăng nhập để chat với gia sư AI.<div class="row" style="justify-content:center;margin-top:12px"><a class="btn primary" href="${esc(CFG.loginUrl)}">Đăng nhập</a>${CFG.registerUrl ? `<a class="btn" href="${esc(CFG.registerUrl)}">Đăng ký</a>` : ''}</div></div></div>`; return; }
    if (!viaClaude && !CFG.tutor) { main.innerHTML = `<div class="view">${head}<div class="empty">Quản trị viên chưa bật gia sư AI. Vào WordPress → Cài đặt → Tiếng Anh A1 để nhập khóa API.</div></div>`; return; }
    const msgs = T.chats[T.scen] = T.chats[T.scen] || [];
    main.innerHTML = `<div class="view">${head}
      <div class="chips">${SCEN.map(([id, n]) => `<button class="chip" data-sc="${id}" aria-pressed="${id === T.scen}">${esc(n)}</button>`).join('')}</div>
      <section class="card">
        <div class="chat" data-x="chat">${msgs.length ? msgs.map((m, i) => { if (m.role === 'user') return `<div class="msg me">${esc(m.content)}</div>`; const [en, vi] = splitReply(m.content);
            return `<div class="msg ai"><div class="row" style="flex-wrap:nowrap;align-items:flex-start">${playBtn(en)}<span>${esc(en)}</span></div>${vi ? `<span class="fix">${esc(vi)}</span>` : ''}</div>`; }).join('')
          : `<div class="empty">Bấm "Bắt đầu" để gia sư mở lời, hoặc gõ câu đầu tiên của bạn. Viết sai cũng không sao, gia sư sẽ sửa và giải thích.</div>`}
          ${T.busy ? '<div class="msg ai muted">Gia sư đang trả lời…</div>' : ''}</div>
        ${T.err ? `<div class="warn" style="margin-top:10px">${esc(T.err)}</div>` : ''}
        <div class="composer"><textarea id="ta1-msg" placeholder="Gõ tiếng Anh, ví dụ: Hello, my name is Lan." maxlength="400" ${T.busy ? 'disabled' : ''}></textarea><button class="btn primary" data-x="send" ${T.busy ? 'disabled' : ''}>${msgs.length ? 'Gửi' : 'Bắt đầu'}</button></div>
        <div class="row" style="justify-content:space-between;margin-top:8px"><span class="note">${T.remaining != null ? `Hôm nay còn ${T.remaining} lượt chat.` : 'Mỗi tin nhắn +3 XP (tối đa 10 tin/ngày).'}</span>${msgs.length ? '<button class="btn ghost" data-x="clear" style="font-size:.85rem;padding:4px 8px">Cuộc trò chuyện mới</button>' : ''}</div>
      </section></div>`;
    const chat = main.querySelector('[data-x="chat"]'); chat.scrollTop = chat.scrollHeight;
    main.querySelectorAll('[data-sc]').forEach((b) => (b.onclick = () => { T.scen = b.dataset.sc; T.err = ''; rr(); }));
    const ta = main.querySelector('#ta1-msg');
    const send = async () => {
      const text = ta.value.trim(); if (!text && msgs.length) return;
      if (text) msgs.push({ role: 'user', content: text });
      T.busy = true; T.err = ''; rr();
      try {
        const sc = SCEN.find((s) => s[0] === T.scen);
        const r = viaClaude ? { reply: await A.ext.tutor(sc[2], msgs.slice(-12)) } : await A.api('tutor', { method: 'POST', body: { scenario: sc[2], messages: msgs.slice(-12) } });
        msgs.push({ role: 'assistant', content: r.reply });
        if (r.remaining != null) T.remaining = r.remaining;
        if (text) { const k = 'tutor:' + A.dkey(); A.S.flags[k] = (A.S.flags[k] || 0) + 1; if (A.S.flags[k] <= 10) A.addXp(3, 'gia sư'); A.bump('tutor'); }
        T.busy = false; rr(); A.speak(splitReply(r.reply)[0]);
      } catch (e) { if (text) msgs.pop(); T.busy = false; T.err = e.status === 429 ? 'Bạn đã dùng hết lượt chat hôm nay. Quay lại vào ngày mai nhé.' : 'Gia sư chưa trả lời được: ' + e.message; rr(); }
    };
    main.querySelector('[data-x="send"]').onclick = send;
    ta.onkeydown = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } };
    if (!T.busy) ta.focus();
    const cl = main.querySelector('[data-x="clear"]'); if (cl) cl.onclick = () => { T.chats[T.scen] = []; rr(); };
  };

  /* ---------- Xếp hạng ---------- */
  const LB = { mode: 'week', rows: null, me: null, err: '', loading: false, at: 0, key: '' };
  A.R['xep-hang'] = (main) => {
    const rr = () => A.R['xep-hang'](main);
    const key = LB.mode + A.weekId();
    const lbSrc = A.REMOTE ? () => A.api('leaderboard', { query: { period: LB.mode, week: A.weekId() } }) : (A.ext && A.ext.leaderboard ? () => A.ext.leaderboard(LB.mode) : null);
    if (lbSrc && !LB.loading && (LB.key !== key || Date.now() - LB.at > 30000)) {
      LB.loading = true; LB.key = key;
      lbSrc()
        .then((r) => { LB.rows = r.rows || []; LB.me = r.me || null; LB.err = ''; })
        .catch((e) => { LB.err = 'Không tải được bảng xếp hạng: ' + e.message; })
        .finally(() => { LB.loading = false; LB.at = Date.now(); if (A.currentView() === 'xep-hang') rr(); });
    }
    let list;
    if (!lbSrc && A.ext && !A.ext.ready) list = '<div class="empty">Đang kết nối…</div>';
    else if (!lbSrc) list = `<div class="empty">Bảng xếp hạng chung cần đăng nhập. Điểm của bạn: ${A.S.xp} XP.</div>`;
    else if (LB.rows == null) list = '<div class="empty">Đang tải bảng xếp hạng…</div>';
    else if (!LB.rows.length) list = `<div class="empty">Chưa ai có điểm ${LB.mode === 'week' ? 'trong tuần này' : ''}. Học một bài để là người đầu tiên lên bảng!</div>`;
    else list = `<div class="lb">${LB.rows.map((r, i) => `<div class="lb-row${r.me ? ' me' : ''}${i === 0 ? ' top1' : ''}"><span class="rk">${i + 1}</span>${r.avatar ? `<img alt="" src="${esc(r.avatar)}">` : '<span></span>'}<div style="min-width:0"><div class="nm">${esc(r.name || 'Học viên')}</div><div class="sub">${r.streak || 0} ngày liên tiếp${r.me ? ' · bạn' : ''}</div></div><span class="xp">${(+r.score || 0).toLocaleString('vi-VN')} XP</span></div>`).join('')}</div>`;
    main.innerHTML = `<div class="view">${A.guestBanner()}<div class="sec-h"><div><div class="eyebrow">Bảng xếp hạng</div><h2>Ai chăm học nhất?</h2></div>
      <div class="seg" style="width:220px"><button data-lm="week" aria-pressed="${LB.mode === 'week'}">Tuần này</button><button data-lm="all" aria-pressed="${LB.mode === 'all'}">Tổng</button></div></div>
      <section class="card">${list}${LB.err ? `<p class="note" style="margin-top:10px">${esc(LB.err)}</p>` : ''}</section>
      <p class="note">Điểm của bạn: <b>${A.S.xp.toLocaleString('vi-VN')} XP</b> tổng, <b>${A.weekXp()} XP</b> tuần này${LB.me && LB.me.rank ? `, đứng thứ <b>${LB.me.rank}</b>` : ''}. ${CFG.loggedIn ? 'Tên hiển thị lấy từ hồ sơ tài khoản của bạn.' : ''}</p></div>`;
    main.querySelectorAll('[data-lm]').forEach((b) => (b.onclick = () => { LB.mode = b.dataset.lm; LB.rows = null; rr(); }));
  };

  /* ---------- Khởi động ---------- */
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', A.mount); else A.mount();
})(window.TA1APP);
