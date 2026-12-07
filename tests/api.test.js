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

before(async () => {
  const app = createApp({ db: openDb(':memory:'), publicDir: path.join(root, 'public'), registerPerHour: 1000 });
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

  let r = await c('POST', '/api/auth/register', { name: 'Lan', email: 'Lan@Example.com', password: 'matkhau123' });
  assert.equal(r.status, 201);
  assert.equal(r.json.user.email, 'lan@example.com');
  assert.equal((await c('GET', '/api/auth/me')).json.user.name, 'Lan');

  r = await client()('POST', '/api/auth/register', { name: 'X', email: 'lan@example.com', password: 'matkhau123' });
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
  assert.equal((await c('POST', '/api/auth/register', { name: 'A', email: 'khong-hop-le', password: 'matkhau123' })).status, 400);
  assert.equal((await c('POST', '/api/auth/register', { name: 'A', email: 'a@b.vn', password: 'ngan' })).status, 400);
  assert.equal((await c('POST', '/api/auth/register', { name: '   ', email: 'a@b.vn', password: 'matkhau123' })).status, 400);
});

test('lưu và tải tiến độ, chặn điểm tăng bất thường', async () => {
  const c = client();
  assert.equal((await c('GET', '/api/progress')).status, 401, 'chưa đăng nhập');
  await c('POST', '/api/auth/register', { name: 'Minh', email: 'minh@example.com', password: 'matkhau123' });
  assert.equal((await c('GET', '/api/progress')).json.state, null);

  assert.equal((await save(c, 120, 40)).json.xp, 120);
  assert.equal((await c('GET', '/api/progress')).json.state.xp, 120);

  const r = await save(c, 999999, 999999);
  assert.equal(r.json.xp, 5120, 'XP chỉ tăng tối đa 5.000 mỗi lần lưu');
  assert.equal((await c('GET', '/api/progress')).json.state.xp, 5120);
});

test('bảng xếp hạng tuần và tổng, hạng của tôi', async () => {
  const a = client(), b = client(), d = client();
  await a('POST', '/api/auth/register', { name: 'An', email: 'an@example.com', password: 'matkhau123' });
  await b('POST', '/api/auth/register', { name: 'Bình', email: 'binh@example.com', password: 'matkhau123' });
  await d('POST', '/api/auth/register', { name: 'Dũng', email: 'dung@example.com', password: 'matkhau123' });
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
    await c('POST', '/api/auth/register', { name: 'Giải ' + i, email: `giai${i}@example.com`, password: 'matkhau123' });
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
  await c('POST', '/api/auth/register', { name: 'Hoa', email: 'hoa@example.com', password: 'matkhau123' });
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

  await c('POST', '/api/auth/register', { name: '</script><b>', email: 'xss@example.com', password: 'matkhau123' });
  r = await c('GET', '/');
  assert.match(r.text, /"loggedIn":true/);
  assert.ok(!r.text.includes('</script><b>'), 'tên người dùng được thoát ký tự');

  assert.equal((await fetch(base + '/assets/js/core.js')).status, 200);
  assert.equal((await fetch(base + '/../server/app.js')).status, 404);
  assert.equal((await fetch(base + '/%2e%2e/server/app.js')).status, 404);
  assert.equal((await fetch(base + '/khong-co.js')).status, 404);
});
