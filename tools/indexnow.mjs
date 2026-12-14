/* Báo cho các công cụ tìm kiếm hỗ trợ IndexNow (Bing, Yandex, Naver, Seznam…) danh sách trang trong sitemap: npm run indexnow
   Khóa IndexNow là công khai theo thiết kế: file public/<khóa>.txt chứa chính khóa để công cụ tìm kiếm kiểm tra quyền sở hữu tên miền.
   Chạy sau khi deploy có trang mới/sửa nhiều. Tùy chọn: APP_URL (mặc định https://hoctienganheasy.com). */
const KEY = 'ff4a3584fe4fa5c13caa6da6ae013ab2';
const SITE = (process.env.APP_URL || 'https://hoctienganheasy.com').replace(/\/$/, '');
const xml = await (await fetch(SITE + '/sitemap.xml')).text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urls.length) { console.error('Không đọc được sitemap.'); process.exit(1); }
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: SITE + '/' + KEY + '.txt', urlList: urls.slice(0, 10000) })
});
console.log('Đã gửi', urls.length, 'trang. IndexNow trả về', res.status, res.status === 200 || res.status === 202 ? '(đã nhận)' : await res.text());
