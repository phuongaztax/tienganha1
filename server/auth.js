// Băm mật khẩu, mã phiên đăng nhập, giới hạn số lần thử.
import { scrypt as scryptCb, randomBytes, timingSafeEqual, createHash } from 'node:crypto';
import { promisify } from 'node:util';

const scrypt = promisify(scryptCb);
const N = 16384, R = 8, P = 1, KEYLEN = 64;

export async function hashPassword(password) {
  const salt = randomBytes(16);
  const key = await scrypt(password, salt, KEYLEN, { N, r: R, p: P });
  return ['scrypt', N, R, P, salt.toString('base64'), key.toString('base64')].join('$');
}

export async function verifyPassword(password, stored) {
  const parts = String(stored).split('$');
  if (parts.length !== 6 || parts[0] !== 'scrypt') return false;
  const [, n, r, p, salt, hash] = parts;
  const expected = Buffer.from(hash, 'base64');
  const key = await scrypt(password, Buffer.from(salt, 'base64'), expected.length, { N: +n, r: +r, p: +p });
  return timingSafeEqual(key, expected);
}

// Dùng khi email không tồn tại, để thời gian phản hồi giống khi sai mật khẩu.
export const DUMMY_HASH = await hashPassword(randomBytes(12).toString('hex'));

export const newToken = () => randomBytes(32).toString('base64url');
export const hashToken = (token) => createHash('sha256').update(token).digest('hex');

// Đếm số lần thử theo khóa (IP, email…) trong một khoảng thời gian. Lưu trong bộ nhớ.
export function createLimiter({ max, windowMs }) {
  const hits = new Map();
  return {
    blocked(key) {
      const e = hits.get(key);
      if (!e) return false;
      if (Date.now() > e.reset) { hits.delete(key); return false; }
      return e.count >= max;
    },
    hit(key) {
      const now = Date.now();
      let e = hits.get(key);
      if (!e || now > e.reset) { e = { count: 0, reset: now + windowMs }; hits.set(key, e); }
      e.count++;
      if (hits.size > 10000) for (const [k, v] of hits) if (now > v.reset) hits.delete(k);
    },
    clear(key) { hits.delete(key); },
  };
}
