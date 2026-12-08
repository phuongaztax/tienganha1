/* Màn hình Quản trị (Bảng vàng → Quản trị, #quan-tri): chỉ hiện với tài khoản quản trị (CFG.isAdmin, ADMIN_EMAILS trong .env).
   Số liệu từ máy chủ: GET /api/admin/stats (người dùng, người học hoạt động, đăng ký và lượt truy cập ẩn danh 30 ngày, giải đấu tuần),
   GET /api/admin/users (danh sách, tìm kiếm), POST /api/admin/user (khóa, mở khóa, xóa tài khoản vi phạm). */
(function (A) {
  'use strict';
  const { esc } = A;
  const AD = { stats: null, users: [], total: 0, q: '', table: false, err: '', busy: false };
  const num = (n) => Number(n || 0).toLocaleString('vi-VN');
  const dmy = (ms) => { if (!ms) return '—'; const d = new Date(ms + 7 * 3600 * 1000); return `${String(d.getUTCDate()).padStart(2, '0')}/${String(d.getUTCMonth() + 1).padStart(2, '0')}/${d.getUTCFullYear()}`; };
  const dm = (day) => day.slice(8, 10) + '/' + day.slice(5, 7);
  const ago = (ms) => { if (!ms) return 'chưa học'; const h = (Date.now() - ms) / 3600000; return h < 1 ? 'vừa xong' : h < 24 ? Math.floor(h) + ' giờ trước' : Math.floor(h / 24) + ' ngày trước'; };
  const LEAGUE = ['🥉 Đồng', '🥈 Bạc', '🥇 Vàng', '💎 Kim cương'];

  // Ô số liệu: số lớn + chú thích
  const tile = (label, big, sub) => `<div class="ad-tile"><span class="ad-l">${label}</span><b>${big}</b>${sub ? `<span class="ad-s">${sub}</span>` : ''}</div>`;

  // Biểu đồ cột một chuỗi theo ngày; rê chuột/chạm vào cột để xem số
  function bars(title, days, val, tip) {
    const max = Math.max(1, ...days.map(val));
    const cols = days.map((d, i) => { const v = val(d);
      return `<div class="ad-col" tabindex="0" aria-label="${esc(tip(d))}"><i style="height:${v ? Math.max(2, v / max * 100) : 0}%"></i><span class="ad-tip" role="tooltip">${esc(tip(d))}</span></div>`; }).join('');
    return `<figure class="ad-chart"><figcaption><b>${title}</b><span class="ad-s">cao nhất ${num(max)}</span></figcaption>
      <div class="ad-plot"><div class="ad-grid" aria-hidden="true"><span>${num(max)}</span></div><div class="ad-bars">${cols}</div></div>
      <div class="ad-x" aria-hidden="true"><span>${dm(days[0].day)}</span><span>${dm(days[Math.floor(days.length / 2)].day)}</span><span>Hôm nay</span></div></figure>`;
  }

  function statsHtml(st) {
    const today = st.days[st.days.length - 1], v7 = st.days.slice(-7);
    const sum = (arr, k) => arr.reduce((s, d) => s + d[k], 0);
    const tiles = `<div class="ad-tiles">
      ${tile('Tài khoản đã đăng ký', num(st.users.total), `+${num(st.users.d1)} hôm nay · +${num(st.users.d7)} trong 7 ngày · +${num(st.users.d30)} trong 30 ngày`)}
      ${tile('Người học đang hoạt động', num(st.active.d7), `trong 7 ngày · ${num(st.active.d1)} trong 24 giờ · ${num(st.active.d30)} trong 30 ngày`)}
      ${tile('Máy truy cập hôm nay', num(today.devices), `${num(today.views)} lượt mở trang · ${num(today.fresh)} máy mới`)}
      ${tile('Máy truy cập 7 ngày', num(sum(v7, 'devices')), `cộng theo ngày · ${num(sum(v7, 'fresh'))} máy mới · ${num(sum(v7, 'views'))} lượt mở trang`)}
    </div>`;
    const charts = `<div class="ad-charts">
      ${bars('Đăng ký mới mỗi ngày (30 ngày)', st.days, (d) => d.signups, (d) => `${dm(d.day)}: ${num(d.signups)} tài khoản mới`)}
      ${bars('Máy truy cập mỗi ngày (30 ngày)', st.days, (d) => d.devices, (d) => `${dm(d.day)}: ${num(d.devices)} máy, ${num(d.fresh)} máy mới, ${num(d.views)} lượt mở trang`)}
    </div>`;
    const table = AD.table ? `<div class="ad-tw"><table class="ad-t"><thead><tr><th>Ngày</th><th>Đăng ký mới</th><th>Máy truy cập</th><th>Máy mới</th><th>Lượt mở trang</th></tr></thead>
      <tbody>${st.days.slice().reverse().map((d) => `<tr><td>${dm(d.day)}</td><td>${num(d.signups)}</td><td>${num(d.devices)}</td><td>${num(d.fresh)}</td><td>${num(d.views)}</td></tr>`).join('')}</tbody></table></div>` : '';
    return `${tiles}${charts}
      <div class="row" style="justify-content:space-between;align-items:center"><p class="note" style="margin:0">Giải đấu tuần này: ${st.leagues.map((n, i) => `${LEAGUE[i]} <b>${num(n)}</b>`).join(' · ')} · Đã từng học (XP &gt; 0): <b>${num(st.users.learned)}</b>${st.users.locked ? ` · Đang khóa: <b>${num(st.users.locked)}</b>` : ''}</p>
        <button class="btn sm" data-ad="table">${AD.table ? 'Ẩn bảng số liệu' : '📋 Xem dạng bảng'}</button></div>${table}
      <p class="note">Lượt truy cập được đếm ẩn danh (không cookie, không lưu IP), tính từ khi bật tính năng; "máy" = một trình duyệt trên một thiết bị, xóa dữ liệu trình duyệt sẽ tính là máy mới. Người học hoạt động = tài khoản có lưu tiến độ trong khoảng thời gian đó.</p>`;
  }

  function usersHtml() {
    const rows = AD.users.map((u) => `<tr class="${u.status !== 'active' ? 'locked' : ''}">
      <td><b>${esc(u.name)}</b>${u.admin ? ' <span class="pill">Quản trị</span>' : ''}${u.status !== 'active' ? ' <span class="pill">Đang khóa</span>' : ''}<br><span class="ad-s">${esc(u.email)}</span></td>
      <td>${dmy(u.created_at)}</td><td>${ago(u.active_at)}</td><td>${num(u.xp)}</td><td>${num(u.streak)}</td>
      <td class="ad-act">${u.admin ? '' : `${u.status === 'active' ? `<button class="btn sm" data-lock="${u.id}">Khóa</button>` : `<button class="btn sm" data-unlock="${u.id}">Mở khóa</button>`}
        <button class="btn sm ghost" data-del="${u.id}" data-name="${esc(u.name)}" style="color:var(--bad)">Xóa</button>`}</td></tr>`).join('');
    return `<h3 class="shop-h">Danh sách tài khoản · ${num(AD.total)}</h3>
      <form class="row ad-search" data-ad="search"><input type="search" placeholder="Tìm theo email hoặc tên hiển thị" value="${esc(AD.q)}" maxlength="100" aria-label="Tìm tài khoản"><button class="btn sm">Tìm</button></form>
      <div class="ad-tw"><table class="ad-t ad-u"><thead><tr><th>Người dùng</th><th>Đăng ký</th><th>Học gần nhất</th><th>XP</th><th>Chuỗi ngày</th><th></th></tr></thead>
      <tbody>${rows || '<tr><td colspan="6" class="muted">Không có tài khoản nào.</td></tr>'}</tbody></table></div>
      ${AD.users.length < AD.total ? `<div class="row" style="justify-content:center;margin-top:10px"><button class="btn" data-ad="more">Xem thêm (${num(AD.total - AD.users.length)})</button></div>` : ''}
      <p class="note">Khóa: đăng xuất ngay và không đăng nhập được nữa (vd tên hiển thị vi phạm, gian lận). Xóa: xóa vĩnh viễn tài khoản và tiến độ. Danh sách chứa dữ liệu cá nhân (email): chỉ dùng để quản lý, không chia sẻ ra ngoài.</p>`;
  }

  async function load(rr, more) {
    AD.busy = true; AD.err = '';
    try {
      const [st, us] = await Promise.all([more ? Promise.resolve({ ...AD.stats }) : A.api('admin/stats'),
        A.api('admin/users', { query: { q: AD.q, offset: more ? AD.users.length : 0 } })]);
      AD.stats = st; AD.total = us.total; AD.users = more ? AD.users.concat(us.users) : us.users;
    } catch (x) { AD.err = x.message; }
    AD.busy = false; rr();
  }

  A.R['quan-tri'] = (main) => {
    const rr = () => { if (A.currentView() !== 'quan-tri') return; const y = window.scrollY; A.R['quan-tri'](main); window.scrollTo(0, y); };
    if (!(A.CFG && A.CFG.isAdmin)) { main.innerHTML = '<div class="view"><p class="muted">Trang này chỉ dành cho quản trị viên.</p></div>'; return; }
    if (!AD.stats && !AD.busy && !AD.err) load(rr);
    main.innerHTML = `<div class="view ad">
      <div class="sec-h"><div><div class="eyebrow">Quản trị</div><h2>Thống kê người dùng</h2></div><button class="btn sm" data-ad="reload">↻ Tải lại</button></div>
      ${AD.err ? `<div class="warn">${esc(AD.err)}</div>` : ''}
      ${AD.stats ? `<section class="card">${statsHtml(AD.stats)}</section><section class="card">${usersHtml()}</section>` : AD.err ? '' : '<p class="muted">Đang tải số liệu…</p>'}</div>`;
    const on = (q, f) => main.querySelectorAll(q).forEach((b) => (b.onclick = (e) => f(b, e)));
    on('[data-ad="reload"]', () => { AD.stats = null; AD.err = ''; load(rr); rr(); });
    on('[data-ad="table"]', () => { AD.table = !AD.table; rr(); });
    on('[data-ad="more"]', () => load(rr, true));
    const f = main.querySelector('[data-ad="search"]');
    if (f) f.onsubmit = (e) => { e.preventDefault(); AD.q = f.querySelector('input').value.trim(); load(rr); };
    const act = async (id, action, okMsg) => { try { await A.api('admin/user', { method: 'POST', body: { id: +id, action } }); A.toast(okMsg); load(rr); } catch (x) { A.toast(x.message); } };
    on('[data-lock]', (b) => act(b.dataset.lock, 'lock', 'Đã khóa tài khoản'));
    on('[data-unlock]', (b) => act(b.dataset.unlock, 'unlock', 'Đã mở khóa tài khoản'));
    on('[data-del]', (b) => { if (confirm(`Xóa vĩnh viễn tài khoản "${b.dataset.name}" và toàn bộ tiến độ? Không khôi phục được.`)) act(b.dataset.del, 'delete', 'Đã xóa tài khoản'); });
  };
})(window.TA1APP);
