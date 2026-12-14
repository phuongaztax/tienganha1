// Kiểm tra mọi đề thi thử (window.<MÃ>_EXAMS): id trùng, đáp án nằm trong lựa chọn, lựa chọn trùng, chỗ trống ___,
// bài mẫu phần Viết đạt đủ tiêu chí, câu mẫu phần Nói khớp đáp án, nền tranh có trong scene-bg, emoji thiếu hình 3D (cảnh báo).
// Chạy: npm run kiem-tra-de-thi
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..', 'public');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const files = [...html.matchAll(/src="(\/assets\/data\/[^"?]+\.js)/g)].map((m) => m[1]);
const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
for (const f of files) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });

const BG = ctx.A1_SCENE_BG || {}, EI = ctx.A1_EMOJI_IMG || {};
const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
const NUMW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const okText = (val, ans, loose) => {
  const v = norm(val); if (!v) return false; if (ans === '*') return true;
  const vs = [v, ...v.split(' ').map((w) => (/^\d+$/.test(w) && NUMW[+w]) || w)];
  return String(ans).split('|').map(norm).some((a) => vs.includes(a) || (loose && (' ' + v + ' ').includes(' ' + a + ' ')) || (/^\d+$/.test(a) && v === NUMW[+a]));
};
const words = (t) => (String(t || '').match(/[A-Za-z0-9'’-]+/g) || []).length;
const hasKey = (t, keys) => { const v = ' ' + norm(t) + ' '; return String(keys).split('|').some((k) => k === '#' ? /\d/.test(v) : v.includes(' ' + norm(k) + ' ')); };
const SEG = new Intl.Segmenter('en', { granularity: 'grapheme' });
const emojis = (s) => [...SEG.segment(String(s))].map((x) => x.segment).filter((x) => /\p{Extended_Pictographic}/u.test(x));
const eKey = (e) => e.replace(/️/g, '');

let err = 0, warn = 0; const ids = new Set(), miss = new Set();
const E = (where, m) => { err++; console.log('LỖI  ' + where + ': ' + m); };
const scene = (where, s) => { const [bg, ...rest] = String(s).split('|'); if (!BG[bg]) E(where, 'không có nền "' + bg + '"'); rest.forEach((r) => emojis(r).forEach((e) => { if (!EI[eKey(e)] && !EI[e]) miss.add(e); })); };
const pick = (where, opts, k) => {
  if (!Array.isArray(opts) || opts.length < 2) return E(where, 'thiếu lựa chọn');
  if (!(k >= 0 && k < opts.length)) E(where, 'đáp án ngoài lựa chọn');
  if (new Set(opts.map((o) => norm(o) || String(o).trim())).size !== opts.length) E(where, 'lựa chọn trùng: ' + opts.join(' / '));
};
let total = 0; const per = {};
for (const key of Object.keys(ctx).filter((k) => /_EXAMS$/.test(k))) {
  const kid = /^(ST|MV|FL|PRE)_/.test(key);
  per[key] = ctx[key].length;
  for (const ex of ctx[key]) {
    total++;
    if (ids.has(ex.id)) E(ex.id, 'trùng id'); ids.add(ex.id);
    ex.parts.forEach((p, pi) => {
      const W = ex.id + ' phần ' + (pi + 1);
      if (!['L', 'R', 'W', 'S'].includes(p.sk)) E(W, 'sk sai');
      if (!p.items || !p.items.length) E(W, 'không có câu');
      if (p.scene) scene(W, p.scene);
      (p.items || []).forEach((it, ii) => {
        const w = W + ' câu ' + (ii + 1);
        switch (p.kind) {
          case 'listen-pick': pick(w, it[1], it[2]); if (kid) it[1].concat(it[3] || []).forEach((e) => emojis(e).forEach((x) => { if (!EI[eKey(x)] && !EI[x]) miss.add(x); })); break;
          case 'read-pick': pick(w, it[1], it[2]); if ((String(it[0]).match(/___/g) || []).length !== 1) E(w, 'cần đúng một ___'); break;
          case 'photo': scene(w, it[0]); pick(w, it[1], it[2]); break;
          case 'listen-resp': case 'passage': pick(w, it[1], it[2]); break;
          case 'listen-q': case 'read-q': pick(w, it[2], it[3]); if (!it[0] || !it[1]) E(w, 'thiếu đoạn hoặc câu hỏi'); break;
          case 'listen-write': case 'answer': if (!it[1]) E(w, 'thiếu đáp án'); break;
          case 'look-tick': if (typeof it[2] !== 'boolean') E(w, 'đúng/sai phải là true/false'); break;
          case 'yes-no': if (typeof it[1] !== 'boolean') E(w, 'yes/no phải là true/false'); break;
          case 'spell': if (!/^[a-z]+$/.test(it[1])) E(w, 'từ đánh vần chỉ gồm chữ thường: ' + it[1]); break;
          case 'speak': if (!okText(it[3], it[2], true)) E(w, 'câu mẫu không khớp đáp án: ' + it[3]); if (kid) emojis(it[0]).forEach((x) => { if (!EI[eKey(x)] && !EI[x]) miss.add(x); }); break;
          case 'write': {
            const bad = it[3].filter(([, k]) => !hasKey(it[4], k)).map(([l]) => l);
            if (bad.length) E(w, 'bài mẫu thiếu ý: ' + bad.join('; '));
            if (words(it[4]) < it[2]) E(w, 'bài mẫu ' + words(it[4]) + ' từ < ' + it[2]);
            break;
          }
          default: E(w, 'dạng câu lạ: ' + p.kind);
        }
      });
      if (p.kind === 'passage' && !p.text) E(W, 'passage thiếu text');
    });
  }
}
if (miss.size) { warn++; console.log('Cảnh báo: emoji chưa có hình 3D (hiện emoji của máy): ' + [...miss].join(' ')); }
console.log(Object.entries(per).map(([k, n]) => k.replace('_EXAMS', '') + ' ' + n).join(' · '));
console.log(`${total} đề, ${err} lỗi, ${warn} cảnh báo.`);
process.exit(err ? 1 : 0);
