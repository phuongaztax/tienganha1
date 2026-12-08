// Điểm khởi động: npm start (hoặc npm run dev để tự khởi động lại khi sửa code).
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { openDb } from './db.js';
import { createApp } from './app.js';
import { mailerFromEnv } from './mail.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const env = process.env;

const port = Number(env.PORT) || 3000;
const db = openDb(env.DB_PATH || path.join(root, 'server', 'data', 'app.db'));
const app = createApp({
  db,
  publicDir: path.join(root, 'public'),
  // Cookie chỉ gửi qua HTTPS: bật khi chạy thật (NODE_ENV=production) hoặc đặt COOKIE_SECURE=1.
  cookieSecure: env.COOKIE_SECURE ? env.COOKIE_SECURE === '1' : env.NODE_ENV === 'production',
  // Đặt TRUST_PROXY=1 khi chạy sau Nginx / proxy để lấy đúng IP người dùng.
  trustProxy: env.TRUST_PROXY === '1',
  title: env.APP_TITLE || 'Tiếng Anh mỗi ngày',
  // Gửi email lấy lại mật khẩu: cần SMTP_HOST… (xem .env.example); APP_URL = địa chỉ web thật để tạo link trong thư.
  mailer: mailerFromEnv(env),
  appUrl: env.APP_URL || `http://localhost:${port}`,
  // Email tài khoản quản trị, cách nhau bằng dấu phẩy (mở trang Bảng vàng → Quản trị)
  adminEmails: (env.ADMIN_EMAILS || '').split(','),
});

// HOST: chỉ nghe trên một địa chỉ (vd 127.0.0.1 hoặc cổng mạng Docker của proxy). Bỏ trống = mọi địa chỉ.
const host = env.HOST || undefined;
createServer(app).listen(port, host, () => console.log(`Tiếng Anh A1 đang chạy: http://${host || 'localhost'}:${port}`));
