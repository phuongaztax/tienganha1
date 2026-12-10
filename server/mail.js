// Gửi email qua SMTP, chỉ dùng module có sẵn (node:net, node:tls). Dùng cho thư lấy lại mật khẩu.
// Cấu hình (biến môi trường, xem .env.example):
//   SMTP_HOST, SMTP_PORT (465 = TLS ngay từ đầu; 587 = STARTTLS), SMTP_USER, SMTP_PASS, MAIL_FROM (vd "Học Tiếng Anh Easy <x@gmail.com>")
// Gmail: SMTP_HOST=smtp.gmail.com, SMTP_PORT=465, SMTP_PASS = mật khẩu ứng dụng 16 ký tự (cần bật xác minh 2 bước).
import net from 'node:net';
import tls from 'node:tls';
import { randomBytes } from 'node:crypto';

const b64 = (s) => Buffer.from(s, 'utf8').toString('base64');
// Tiêu đề có dấu: =?UTF-8?B?…?=
const encWord = (s) => (/^[\x20-\x7e]*$/.test(s) ? s : `=?UTF-8?B?${b64(s)}?=`);
const noCrlf = (s) => { if (/[\r\n]/.test(s)) throw new Error('Ký tự xuống dòng trong tiêu đề thư'); return s; };
const wrap76 = (s) => s.replace(/.{1,76}/g, '$&\r\n');

// "Tên <a@b>" → { name, addr }
function parseFrom(from) {
  const m = String(from).match(/^\s*(.*?)\s*<([^<>\s]+@[^<>\s]+)>\s*$/);
  return m ? { name: m[1].replace(/^"|"$/g, ''), addr: m[2] } : { name: '', addr: String(from).trim() };
}

// Dựng thư MIME: text + HTML, UTF-8, base64
export function buildMessage({ from, to, subject, text, html }) {
  const f = parseFrom(noCrlf(from));
  const host = f.addr.split('@')[1] || 'localhost';
  const bd = 'b_' + randomBytes(12).toString('hex');
  const head = [
    `From: ${f.name ? `${encWord(f.name)} <${f.addr}>` : f.addr}`,
    `To: ${noCrlf(to)}`,
    `Subject: ${encWord(noCrlf(subject))}`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: <${randomBytes(16).toString('hex')}@${host}>`,
    'MIME-Version: 1.0',
  ];
  const part = (type, body) => [`--${bd}`, `Content-Type: ${type}; charset=UTF-8`, 'Content-Transfer-Encoding: base64', '', wrap76(b64(body))].join('\r\n');
  const body = html
    ? [`Content-Type: multipart/alternative; boundary="${bd}"`, '', part('text/plain', text), part('text/html', html), `--${bd}--`, ''].join('\r\n')
    : ['Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: base64', '', wrap76(b64(text))].join('\r\n');
  return head.join('\r\n') + '\r\n' + body;
}

// Đọc trả lời SMTP (có thể nhiều dòng "250-…" rồi "250 …")
function reader(sock) {
  let buf = '', waiting = null, err = null;
  const lines = [];
  const pump = () => {
    if (!waiting) return;
    if (err) { const w = waiting; waiting = null; w.reject(err); return; }
    const i = lines.findIndex((l) => /^\d{3} /.test(l) || /^\d{3}$/.test(l));
    if (i < 0) return;
    const got = lines.splice(0, i + 1), w = waiting; waiting = null;
    w.resolve({ code: +got[i].slice(0, 3), text: got.join('\n') });
  };
  const onData = (d) => { buf += d.toString('utf8'); let k; while ((k = buf.indexOf('\r\n')) >= 0) { lines.push(buf.slice(0, k)); buf = buf.slice(k + 2); } pump(); };
  const onErr = (e) => { err = e; pump(); };
  sock.on('data', onData); sock.on('error', onErr); sock.on('close', () => onErr(new Error('SMTP đóng kết nối')));
  return {
    next: () => new Promise((resolve, reject) => { waiting = { resolve, reject }; pump(); }),
    detach: () => { sock.off('data', onData); sock.off('error', onErr); },
  };
}

export async function sendMail(cfg, { to, subject, text, html }) {
  const port = Number(cfg.port) || 465;
  const secure = cfg.secure ?? port === 465; // 465: TLS ngay; khác: thử STARTTLS
  const timeout = cfg.timeoutMs || 20000;
  const from = cfg.from || cfg.user;
  const fromAddr = parseFrom(from).addr;
  if (!/^[^\s<>@]+@[^\s<>@]+$/.test(to) || !/^[^\s<>@]+@[^\s<>@]+$/.test(fromAddr)) throw new Error('Địa chỉ email không hợp lệ');
  const connect = () => new Promise((resolve, reject) => {
    const s = secure ? tls.connect({ host: cfg.host, port, servername: cfg.host }) : net.connect({ host: cfg.host, port });
    s.once(secure ? 'secureConnect' : 'connect', () => resolve(s)); s.once('error', reject);
  });
  let sock = await connect();
  sock.setTimeout(timeout, () => sock.destroy(new Error('SMTP quá thời gian chờ')));
  let rd = reader(sock);
  const cmd = async (line, ok) => {
    if (line != null) sock.write(line + '\r\n');
    const r = await rd.next();
    if (!ok.includes(r.code)) throw new Error(`SMTP ${line ? line.split(' ')[0] : 'chào'}: ${r.text}`);
    return r;
  };
  try {
    await cmd(null, [220]);
    let ehlo = await cmd('EHLO tienganh.local', [250]);
    if (!secure && /STARTTLS/i.test(ehlo.text) && cfg.starttls !== false) {
      await cmd('STARTTLS', [220]);
      rd.detach();
      sock = await new Promise((resolve, reject) => { const t = tls.connect({ socket: sock, servername: cfg.host }); t.once('secureConnect', () => resolve(t)); t.once('error', reject); });
      sock.setTimeout(timeout, () => sock.destroy(new Error('SMTP quá thời gian chờ')));
      rd = reader(sock);
      ehlo = await cmd('EHLO tienganh.local', [250]);
    }
    if (cfg.user) await cmd('AUTH PLAIN ' + b64(`\0${cfg.user}\0${cfg.pass || ''}`), [235]);
    await cmd(`MAIL FROM:<${fromAddr}>`, [250]);
    await cmd(`RCPT TO:<${to}>`, [250, 251]);
    await cmd('DATA', [354]);
    const msg = buildMessage({ from, to, subject, text, html }).replace(/\r\n\./g, '\r\n..'); // dot-stuffing
    await cmd(msg + '\r\n.', [250]);
    sock.write('QUIT\r\n');
  } finally {
    setTimeout(() => sock.destroy(), 500);
  }
}

// Đọc cấu hình từ biến môi trường; thiếu SMTP_HOST thì trả null (chức năng gửi mail tắt)
export function mailerFromEnv(env) {
  if (!env.SMTP_HOST) return null;
  const cfg = { host: env.SMTP_HOST, port: Number(env.SMTP_PORT) || 465, user: env.SMTP_USER || '', pass: env.SMTP_PASS || '', from: env.MAIL_FROM || env.SMTP_USER };
  return (m) => sendMail(cfg, m);
}
