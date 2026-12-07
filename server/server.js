// Điểm khởi động: npm start (hoặc npm run dev để tự khởi động lại khi sửa code).
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { openDb } from './db.js';
import { createApp } from './app.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const env = process.env;

const db = openDb(env.DB_PATH || path.join(root, 'server', 'data', 'app.db'));
const app = createApp({
  db,
  publicDir: path.join(root, 'public'),
  // Cookie chỉ gửi qua HTTPS: bật khi chạy thật (NODE_ENV=production) hoặc đặt COOKIE_SECURE=1.
  cookieSecure: env.COOKIE_SECURE ? env.COOKIE_SECURE === '1' : env.NODE_ENV === 'production',
  // Đặt TRUST_PROXY=1 khi chạy sau Nginx / proxy để lấy đúng IP người dùng.
  trustProxy: env.TRUST_PROXY === '1',
  title: env.APP_TITLE || 'Tiếng Anh mỗi ngày',
});

const port = Number(env.PORT) || 3000;
// HOST: chỉ nghe trên một địa chỉ (vd 127.0.0.1 hoặc cổng mạng Docker của proxy). Bỏ trống = mọi địa chỉ.
const host = env.HOST || undefined;
createServer(app).listen(port, host, () => console.log(`Tiếng Anh A1 đang chạy: http://${host || 'localhost'}:${port}`));
