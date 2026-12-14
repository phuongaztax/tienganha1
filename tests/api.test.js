// Kiểm thử API: npm test
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { openDb } from '../server/db.js';
import { createApp, vnWeekId } from '../server/app.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let server, base;
const mails = []; // thư "gửi" trong lúc kiểm thử

before(async () => {
  const app = createApp({ db: openDb(':memory:'), publicDir: path.join(root, 'public'), registerPerHour: 1000,
    mailer: async (m) => { mails.push(m); }, appUrl: 'https://vd.example/', adminEmails: ['QuanTri@Example.com'] });
  server = createServer(app);
  await new Promise((r) => server.listen(0, r));
  base = `http://localhost:${server.address().port}`;
});
after(() => server.close());

// Trình duyệt giả lập: tự giữ cookie phiên.
function client() {
  let cookie = '';
  return async (method, url, body) => {
    const r = await fetch(base + url, {
      method,
      headers: { 'Content-Type': 'application/json', ...(cookie ? { Cookie: cookie } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
    const set = r.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0].endsWith('=') ? '' : set.split(';')[0];
    const text = await r.text();
    let json = null; try { json = JSON.parse(text); } catch {}
    return { status: r.status, json, text };
  };
}

const week = vnWeekId();
const save = (c, xp, weekXp) => c('POST', '/api/progress', { state: { v: 2, xp }, xp, week, weekXp, streak: 3, lastDay: '2026-12-07' });

test('đăng ký, đăng nhập, đăng xuất', async () => {
  const c = client();
  assert.equal((await c('GET', '/api/auth/me')).json.user, null);

  let r = await c('POST', '/api/auth/register', { name: 'Lan', email: 'Lan@Example.com', password: 'matkhau123', agree: true });
  assert.equal(r.status, 201);
  assert.equal(r.json.user.email, 'lan@example.com');
  assert.equal((await c('GET', '/api/auth/me')).json.user.name, 'Lan');

  r = await client()('POST', '/api/auth/register', { name: 'X', email: 'lan@example.com', password: 'matkhau123', agree: true });
  assert.equal(r.status, 409, 'email trùng');

  await c('POST', '/api/auth/logout');
  assert.equal((await c('GET', '/api/auth/me')).json.user, null);

  r = await c('POST', '/api/auth/login', { email: 'lan@example.com', password: 'sai-mat-khau' });
  assert.equal(r.status, 401);
  r = await c('POST', '/api/auth/login', { email: 'LAN@example.com', password: 'matkhau123' });
  assert.equal(r.status, 200);
  assert.equal(r.json.user.name, 'Lan');
});

test('kiểm tra dữ liệu đăng ký', async () => {
  const c = client();
  assert.equal((await c('POST', '/api/auth/register', { name: 'A', email: 'khong-hop-le', password: 'matkhau123', agree: true })).status, 400);
  assert.equal((await c('POST', '/api/auth/register', { name: 'A', email: 'a@b.vn', password: 'ngan', agree: true })).status, 400);
  assert.equal((await c('POST', '/api/auth/register', { name: '   ', email: 'a@b.vn', password: 'matkhau123', agree: true })).status, 400);
  const r = await c('POST', '/api/auth/register', { name: 'A', email: 'a@b.vn', password: 'matkhau123' });
  assert.equal(r.status, 400, 'phải đồng ý điều khoản');
  assert.equal(r.json.code, 'need_terms');
});

test('xóa tài khoản: cần đúng mật khẩu, xóa hết dữ liệu', async () => {
  const c = client();
  await c('POST', '/api/auth/register', { name: 'Xoá', email: 'xoa@example.com', password: 'matkhau123', agree: true });
  await save(c, 50, 50);
  assert.equal((await c('POST', '/api/account/delete', { password: 'sai-mat-khau' })).status, 400);
  assert.equal((await c('POST', '/api/account/delete', { password: 'matkhau123' })).status, 200);
  assert.equal((await c('GET', '/api/auth/me')).json.user, null, 'đã đăng xuất');
  assert.equal((await c('POST', '/api/auth/login', { email: 'xoa@example.com', password: 'matkhau123' })).status, 401, 'tài khoản không còn');
  assert.equal((await c('POST', '/api/auth/register', { name: 'Xoá', email: 'xoa@example.com', password: 'matkhau123', agree: true })).status, 201, 'đăng ký lại được');
  assert.equal((await c('GET', '/api/progress')).json.state, null, 'tiến độ cũ đã xóa');
});

test('lưu và tải tiến độ, chặn điểm tăng bất thường', async () => {
  const c = client();
  assert.equal((await c('GET', '/api/progress')).status, 401, 'chưa đăng nhập');
  await c('POST', '/api/auth/register', { name: 'Minh', email: 'minh@example.com', password: 'matkhau123', agree: true });
  assert.equal((await c('GET', '/api/progress')).json.state, null);

  assert.equal((await save(c, 120, 40)).json.xp, 120);
  assert.equal((await c('GET', '/api/progress')).json.state.xp, 120);

  const r = await save(c, 999999, 999999);
  assert.equal(r.json.xp, 5120, 'XP chỉ tăng tối đa 5.000 mỗi lần lưu');
  assert.equal((await c('GET', '/api/progress')).json.state.xp, 5120);

  // tiến độ lớn (người học nhiều khóa, đã lưu gọn L) vẫn lưu được; quá 1 MB thì từ chối
  const L = { 'chu-de': 'x'.repeat(600_000) };
  const big = await c('POST', '/api/progress', { state: { v: 2, xp: 5120, L }, xp: 5120, week, weekXp: 0, streak: 3, lastDay: '2026-12-07' });
  assert.equal(big.status, 200, 'tiến độ 600 KB được lưu');
  assert.equal((await c('GET', '/api/progress')).json.state.L['chu-de'].length, 600_000);
  const huge = await c('POST', '/api/progress', { state: { v: 2, xp: 5120, L: { a: 'x'.repeat(1_050_000) } }, xp: 5120, week, weekXp: 0, streak: 3, lastDay: '2026-12-07' });
  assert.equal(huge.status, 413, 'quá 1 MB bị từ chối');
});

test('bảng xếp hạng tuần và tổng, hạng của tôi', async () => {
  const a = client(), b = client(), d = client();
  await a('POST', '/api/auth/register', { name: 'An', email: 'an@example.com', password: 'matkhau123', agree: true });
  await b('POST', '/api/auth/register', { name: 'Bình', email: 'binh@example.com', password: 'matkhau123', agree: true });
  await d('POST', '/api/auth/register', { name: 'Dũng', email: 'dung@example.com', password: 'matkhau123', agree: true });
  await save(a, 3000, 300);
  await save(b, 4000, 100);
  await save(d, 3000, 300); // bằng điểm An nhưng đạt sau → xếp dưới

  const all = (await a('GET', '/api/leaderboard?period=all')).json;
  const names = all.rows.map((r) => r.name);
  assert.ok(names.indexOf('Bình') < names.indexOf('An'));
  assert.ok(names.indexOf('An') < names.indexOf('Dũng'));
  assert.equal(all.rows.find((r) => r.name === 'An').me, true);
  assert.equal(all.me.rank, names.indexOf('An') + 1);

  const wk = (await d('GET', `/api/leaderboard?period=week&week=${week}`)).json;
  const wn = wk.rows.map((r) => r.name);
  assert.ok(wn.indexOf('An') < wn.indexOf('Dũng') && wn.indexOf('Dũng') < wn.indexOf('Bình'), 'tuần: xếp theo điểm tuần');
  assert.equal(wk.me.rank, wn.indexOf('Dũng') + 1);
  assert.equal((await d('GET', '/api/leaderboard?period=week&week=2020-01-06')).json.rows.length, 0, 'tuần khác thì trống');

  const guest = (await client()('GET', '/api/leaderboard?period=all')).json;
  assert.equal(guest.me, null);
  assert.ok(guest.rows.every((r) => !r.me && !('email' in r)), 'không lộ email');
});

test('giải đấu tuần: lên giải, xuống giải, bảng theo giải', async () => {
  const W1 = '2026-11-02', W2 = '2026-11-09', W4 = '2026-11-23';
  const users = [];
  for (let i = 0; i < 6; i++) {
    const c = client();
    await c('POST', '/api/auth/register', { name: 'Giải ' + i, email: `giai${i}@example.com`, password: 'matkhau123', agree: true });
    users.push(c);
  }
  // Tuần 1: tất cả ở giải Đồng (0); người 0 nhiều điểm nhất, người 5 không học
  for (let i = 0; i < 6; i++) {
    const xp = i === 5 ? 0 : 600 - i * 100;
    const r = await users[i]('POST', '/api/progress', { state: { xp }, xp, week: W1, weekXp: xp });
    assert.equal(r.json.league, 0);
  }
  let lb = (await users[0]('GET', `/api/leaderboard?period=league&week=${W1}`)).json;
  assert.equal(lb.league, 0);
  assert.equal(lb.total, 5, 'người 0 điểm không tính');
  assert.equal(lb.me.rank, 1);
  assert.equal(lb.promote, 1);

  // Tuần 2: người 0 (top 1 trong 5) lên Bạc, những người khác ở lại Đồng
  const r0 = await users[0]('POST', '/api/progress', { state: { xp: 700 }, xp: 700, week: W2, weekXp: 100 });
  assert.equal(r0.json.league, 1);
  const r1 = await users[1]('POST', '/api/progress', { state: { xp: 600 }, xp: 600, week: W2, weekXp: 100 });
  assert.equal(r1.json.league, 0);
  lb = (await users[0]('GET', `/api/leaderboard?period=league&week=${W2}`)).json;
  assert.equal(lb.league, 1);
  assert.deepEqual(lb.rows.map((r) => r.name), ['Giải 0'], 'bảng chỉ gồm người cùng giải');

  // Bỏ học tuần 3, quay lại tuần 4: xuống một giải
  const r4 = await users[0]('POST', '/api/progress', { state: { xp: 750 }, xp: 750, week: W4, weekXp: 50 });
  assert.equal(r4.json.league, 0);

  assert.equal((await client()('GET', '/api/leaderboard?period=league')).status, 401, 'khách không xem giải đấu');
});

test('đổi tên hiển thị và mật khẩu', async () => {
  const c = client();
  await c('POST', '/api/auth/register', { name: 'Hoa', email: 'hoa@example.com', password: 'matkhau123', agree: true });
  assert.equal((await c('POST', '/api/account/profile', { name: '  Hoa   Nguyễn ' })).json.user.name, 'Hoa Nguyễn');
  assert.equal((await c('POST', '/api/account/password', { current: 'sai', next: 'matkhaumoi1' })).status, 400);
  assert.equal((await c('POST', '/api/account/password', { current: 'matkhau123', next: 'matkhaumoi1' })).status, 200);
  assert.equal((await client()('POST', '/api/auth/login', { email: 'hoa@example.com', password: 'matkhaumoi1' })).status, 200);
});

test('chặn yêu cầu từ trang khác và yêu cầu không phải JSON', async () => {
  let r = await fetch(base + '/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: 'https://evil.example' }, body: '{}' });
  assert.equal(r.status, 403);
  r = await fetch(base + '/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'email=a' });
  assert.equal(r.status, 415);
});

test('trang chủ chèn cấu hình, file tĩnh, chặn đọc ngoài public', async () => {
  const c = client();
  let r = await c('GET', '/');
  assert.equal(r.status, 200);
  assert.match(r.text, /window\.TA1 = \{"rest":"\/api\/"/);
  assert.match(r.text, /"loggedIn":false/);

  await c('POST', '/api/auth/register', { name: '</script><b>', email: 'xss@example.com', password: 'matkhau123', agree: true });
  r = await c('GET', '/');
  assert.match(r.text, /"loggedIn":true/);
  assert.match(r.text, /"termsOk":true/, 'đăng ký mới đã đồng ý điều khoản');
  assert.equal((await c('POST', '/api/account/terms', { agree: true })).status, 200);
  assert.ok(!r.text.includes('</script><b>'), 'tên người dùng được thoát ký tự');

  assert.equal((await fetch(base + '/assets/js/core.js')).status, 200);
  assert.equal((await fetch(base + '/../server/app.js')).status, 404);
  assert.equal((await fetch(base + '/%2e%2e/server/app.js')).status, 404);
  assert.equal((await fetch(base + '/khong-co.js')).status, 404);
});

test('quên mật khẩu: gửi link qua email, đặt mật khẩu mới', async () => {
  const c = client(), other = client();
  await c('POST', '/api/auth/register', { name: 'Quên', email: 'quen@example.com', password: 'matkhau123', agree: true });
  await other('POST', '/api/auth/login', { email: 'quen@example.com', password: 'matkhau123' });
  const g = client();
  mails.length = 0;
  // email chưa đăng ký: trả lời giống hệt, không gửi thư
  let r = await g('POST', '/api/auth/forgot', { email: 'khong-co@example.com' });
  assert.equal(r.status, 200);
  r = await g('POST', '/api/auth/forgot', { email: 'Quen@Example.com' });
  assert.equal(r.status, 200);
  await new Promise((ok) => setTimeout(ok, 20));
  assert.equal(mails.length, 1, 'chỉ gửi cho email đã đăng ký');
  assert.equal(mails[0].to, 'quen@example.com');
  const m = mails[0].text.match(/https:\/\/vd\.example\/#dat-lai-mat-khau=([\w-]+)/);
  assert.ok(m, 'thư có link dùng APP_URL');
  assert.equal((await g('POST', '/api/auth/reset', { token: m[1], password: 'ngan' })).status, 400, 'mật khẩu quá ngắn');
  assert.equal((await g('POST', '/api/auth/reset', { token: 'sai', password: 'matkhaumoi1' })).status, 400, 'mã sai');
  r = await g('POST', '/api/auth/reset', { token: m[1], password: 'matkhaumoi1' });
  assert.equal(r.status, 200);
  assert.equal((await g('GET', '/api/auth/me')).json.user.email, 'quen@example.com', 'đăng nhập luôn');
  assert.equal((await other('GET', '/api/auth/me')).json.user, null, 'thiết bị khác bị đăng xuất');
  assert.equal((await g('POST', '/api/auth/reset', { token: m[1], password: 'matkhaumoi2' })).status, 400, 'link chỉ dùng một lần');
  assert.equal((await client()('POST', '/api/auth/login', { email: 'quen@example.com', password: 'matkhau123' })).status, 401);
  assert.equal((await client()('POST', '/api/auth/login', { email: 'quen@example.com', password: 'matkhaumoi1' })).status, 200);
});

test('quên mật khẩu khi chưa cấu hình gửi mail', async () => {
  const app = createApp({ db: openDb(':memory:'), publicDir: path.join(root, 'public') });
  const srv = createServer(app); await new Promise((r) => srv.listen(0, r));
  const r = await fetch(`http://localhost:${srv.address().port}/api/auth/forgot`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"email":"a@b.vn"}' });
  assert.equal(r.status, 503);
  srv.close();
});

test('trang quản trị: chỉ tài khoản quản trị, thống kê, khóa/xóa tài khoản, đếm truy cập', async () => {
  const ad = client(), u = client(), g = client();
  await ad('POST', '/api/auth/register', { name: 'Quản trị', email: 'quantri@example.com', password: 'matkhau123', agree: true });
  const reg = await u('POST', '/api/auth/register', { name: 'Học viên', email: 'hocvien@example.com', password: 'matkhau123', agree: true });
  await save(u, 40, 40);
  assert.equal((await g('GET', '/api/admin/stats')).status, 401, 'khách');
  assert.equal((await u('GET', '/api/admin/stats')).status, 403, 'người thường');
  assert.match((await ad('GET', '/')).text, /"isAdmin":true/);
  assert.match((await u('GET', '/')).text, /"isAdmin":false/);
  // lượt truy cập ẩn danh
  await g('POST', '/api/visit', { first: true, fresh: true });
  await g('POST', '/api/visit', {});
  let r = await ad('GET', '/api/admin/stats');
  assert.equal(r.status, 200);
  const st = r.json, today = st.days[st.days.length - 1];
  assert.equal(st.days.length, 30);
  assert.ok(st.users.total >= 2 && st.users.d1 >= 2, 'đếm người đăng ký hôm nay');
  assert.ok(st.active.d1 >= 1, 'người học trong 24 giờ');
  assert.ok(today.signups >= 2);
  assert.ok(today.views >= 2 && today.devices >= 1 && today.fresh >= 1);
  // danh sách, tìm kiếm
  r = await ad('GET', '/api/admin/users?q=hocvien');
  assert.equal(r.json.total, 1);
  assert.equal(r.json.users[0].xp, 40);
  assert.equal((await ad('GET', '/api/admin/users?q=%25')).json.total, 0, 'ký tự % được coi là chữ thường');
  const id = reg.json.user.id;
  // khóa: đăng xuất ngay, không đăng nhập được
  assert.equal((await ad('POST', '/api/admin/user', { id, action: 'lock' })).status, 200);
  assert.equal((await u('GET', '/api/auth/me')).json.user, null);
  assert.equal((await client()('POST', '/api/auth/login', { email: 'hocvien@example.com', password: 'matkhau123' })).status, 403);
  await ad('POST', '/api/admin/user', { id, action: 'unlock' });
  assert.equal((await client()('POST', '/api/auth/login', { email: 'hocvien@example.com', password: 'matkhau123' })).status, 200);
  // không thao tác trên tài khoản quản trị; người thường không gọi được
  assert.equal((await ad('POST', '/api/admin/user', { id: (await ad('GET', '/api/auth/me')).json.user.id, action: 'delete' })).status, 400);
  assert.equal((await u('POST', '/api/admin/user', { id, action: 'delete' })).status, 401, 'đã bị đăng xuất khi khóa');
  assert.equal((await ad('POST', '/api/admin/user', { id, action: 'delete' })).status, 200);
  assert.equal((await ad('GET', '/api/admin/users?q=hocvien')).json.total, 0);
});

test('trang SEO: chủ đề, ngữ pháp, sitemap, 404, chuyển 301 khi có "/" cuối', async () => {
  const r = await fetch(base + '/tu-vung/chao-hoi');
  assert.equal(r.status, 200);
  const h = await r.text();
  assert.match(h, /<link rel="canonical" href="https:\/\/vd\.example\/tu-vung\/chao-hoi">/);
  assert.match(h, /application\/ld\+json/);
  assert.match(h, /hello/);
  assert.equal((await fetch(base + '/ngu-phap/u01')).status, 200);
  assert.equal((await fetch(base + '/tu-vung/khong-co-chu-de')).status, 404);
  const r3 = await fetch(base + '/ngu-phap/', { redirect: 'manual' });
  assert.equal(r3.status, 301);
  assert.equal(r3.headers.get('location'), '/ngu-phap');
  const sm = await (await fetch(base + '/sitemap.xml')).text();
  assert.ok((sm.match(/<url>/g) || []).length > 500);
  assert.match(sm, /https:\/\/vd\.example\/khoa-hoc\/tieng-anh-a1/);
  const home = await (await fetch(base + '/')).text();
  assert.match(home, /class="seo-links"/);
  assert.match(home, /og:url" content="https:\/\/vd\.example\/"/);
});
