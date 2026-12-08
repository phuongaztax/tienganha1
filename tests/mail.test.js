// Kiểm thử bộ gửi mail SMTP (server/mail.js) với một máy chủ SMTP giả chạy trên máy
import { test } from 'node:test';
import assert from 'node:assert/strict';
import net from 'node:net';
import { sendMail, buildMessage } from '../server/mail.js';

function fakeSmtp() {
  const log = { cmds: [], data: '' };
  const srv = net.createServer((s) => {
    let buf = '', inData = false;
    s.write('220 gia.local ESMTP\r\n');
    s.on('data', (d) => {
      buf += d.toString('utf8');
      let k;
      while ((k = buf.indexOf('\r\n')) >= 0) {
        const line = buf.slice(0, k); buf = buf.slice(k + 2);
        if (inData) { if (line === '.') { inData = false; s.write('250 OK queued\r\n'); } else log.data += line + '\r\n'; continue; }
        log.cmds.push(line);
        if (/^EHLO/.test(line)) s.write('250-gia.local\r\n250 AUTH PLAIN\r\n');
        else if (/^AUTH PLAIN/.test(line)) s.write(Buffer.from(line.slice(11), 'base64').toString() === '\0u@gia.local\0mk' ? '235 OK\r\n' : '535 sai\r\n');
        else if (/^(MAIL|RCPT)/.test(line)) s.write('250 OK\r\n');
        else if (line === 'DATA') { inData = true; s.write('354 go\r\n'); }
        else if (line === 'QUIT') { s.end('221 bye\r\n'); }
      }
    });
  });
  return { srv, log };
}

test('gửi thư qua SMTP: đăng nhập, người gửi, người nhận, nội dung UTF-8', async () => {
  const { srv, log } = fakeSmtp(); await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const cfg = { host: '127.0.0.1', port: srv.address().port, secure: false, user: 'u@gia.local', pass: 'mk', from: 'Tiếng Anh Mỗi Ngày <u@gia.local>' };
  await sendMail(cfg, { to: 'ban@example.com', subject: 'Đặt lại mật khẩu', text: 'Xin chào\n.dòng bắt đầu bằng dấu chấm', html: '<b>Chào</b>' });
  assert.ok(log.cmds.includes('MAIL FROM:<u@gia.local>'));
  assert.ok(log.cmds.includes('RCPT TO:<ban@example.com>'));
  assert.match(log.data, /Subject: =\?UTF-8\?B\?/);
  const txt = log.data.split('Content-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n')[1].split('\r\n--')[0];
  assert.equal(Buffer.from(txt.replace(/\r\n/g, ''), 'base64').toString(), 'Xin chào\n.dòng bắt đầu bằng dấu chấm');
  await assert.rejects(sendMail({ ...cfg, pass: 'sai' }, { to: 'ban@example.com', subject: 'x', text: 'x' }), /SMTP AUTH/);
  srv.close();
});

test('chặn chèn tiêu đề thư', () => {
  assert.throws(() => buildMessage({ from: 'a@b.vn', to: 'x@y.vn\r\nBcc: z@z.vn', subject: 's', text: 't' }));
  assert.throws(() => buildMessage({ from: 'a@b.vn', to: 'x@y.vn', subject: 's\r\nBcc: z@z.vn', text: 't' }));
});
