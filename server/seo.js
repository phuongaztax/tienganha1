/* Trang SEO: máy chủ dựng HTML tĩnh từ chính dữ liệu học (public/assets/data/*.js) để Google đọc được nội dung,
   vì web học là một trang (SPA) chạy bằng JavaScript và hash nên công cụ tìm kiếm chỉ thấy trang chủ trống.
   Đường dẫn: /khoa-hoc/<khóa>, /tu-vung (mục lục), /tu-vung/<chủ đề>, /ngu-phap (mục lục), /ngu-phap/<bài>,
   /dong-tu-bat-quy-tac. Mỗi trang có title, description, canonical, Open Graph, JSON-LD và nút "Học miễn phí"
   mở đúng khóa trong web học (/?hoc=<mã trình độ>#…, core.js đọc tham số này). Không dùng thư viện ngoài. */
import { readFileSync, statSync, existsSync } from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

// Tên, đường dẫn và mô tả từng khóa (mã trình độ giống core.js)
const COURSES = [
  ['pre', 'tieng-anh-cho-be-3-5-tuoi', 'Bé Mầm Tí Hon: tiếng Anh cho bé 3–5 tuổi', 'Pre-Starters cho bé 3–5 tuổi: mỗi chủ đề 4 từ có hình, nghe, nhìn, vận động và vè, học cùng bố mẹ.'],
  ['st', 'cambridge-starters', 'Tiếng Anh trẻ em Cambridge Starters', 'Từ vựng Starters có hình vẽ, phát âm, truyện tranh và đề thi thử cho trẻ 6–8 tuổi.'],
  ['mv', 'cambridge-movers', 'Tiếng Anh trẻ em Cambridge Movers', 'Từ vựng Movers có hình, truyện, hội thoại và đề thi thử cho trẻ 8–10 tuổi.'],
  ['fl', 'cambridge-flyers', 'Tiếng Anh trẻ em Cambridge Flyers', 'Từ vựng Flyers có hình, truyện, hội thoại và đề thi thử cho trẻ 10–12 tuổi.'],
  ['a1', 'tieng-anh-a1', 'Tiếng Anh A1 cho người mới bắt đầu', 'Học tiếng Anh từ con số 0: từ vựng A1 theo chủ đề có phiên âm, ví dụ, truyện ngắn, hội thoại và thi thử.'],
  ['a2', 'tieng-anh-a2', 'Tiếng Anh A2 sơ cấp', 'Từ vựng A2 theo chủ đề, thì quá khứ, so sánh, kể chuyện, truyện ngắn và đề thi thử A2 Key.'],
  ['b1', 'tieng-anh-b1', 'Tiếng Anh B1 trung cấp', 'Từ vựng B1 về công việc, xã hội, nêu ý kiến; truyện, hội thoại và đề thi thử B1 Preliminary.'],
  ['b2', 'tieng-anh-b2', 'Tiếng Anh B2 trung cao cấp', 'Từ vựng B2: lập luận, kinh tế, khoa học, thành ngữ; đề thi thử B2 First.'],
  ['c1', 'tieng-anh-c1', 'Tiếng Anh C1 cao cấp', 'Từ vựng C1 học thuật, chính sách, sắc thái nghĩa; đề thi thử C1 Advanced.'],
  ['c2', 'tieng-anh-c2', 'Tiếng Anh C2 thành thạo', 'Từ vựng C2: từ hàn lâm, văn chương, tục ngữ; đề thi thử C2 Proficiency.'],
  ['toeic', 'luyen-thi-toeic', 'Luyện thi TOEIC miễn phí', '800 từ vựng TOEIC theo chủ đề công sở, 4 đề thi thử Nghe – Đọc đủ 7 phần, mục tiêu 600 đến 990 điểm.'],
  ['gt', 'tieng-anh-giao-tiep-hang-ngay', 'Tiếng Anh giao tiếp hằng ngày', 'Mẫu câu cho tình huống thường gặp: chào hỏi, mua sắm, ăn uống, hỏi đường, gọi điện, đi khám, hẹn gặp.'],
  ['kt', 'tieng-anh-ke-toan', 'Tiếng Anh chuyên ngành Kế toán', 'Từ vựng kế toán, thuế: chứng từ, sổ sách, báo cáo tài chính, IFRS, kiểm toán.'],
  ['it', 'tieng-anh-cong-nghe-thong-tin', 'Tiếng Anh chuyên ngành Công nghệ thông tin', 'Tiếng Anh cho người làm IT: phần cứng, phần mềm, lập trình, dữ liệu, báo lỗi.'],
  ['dl', 'tieng-anh-du-lich', 'Tiếng Anh du lịch, khách sạn', 'Đón khách, đặt phòng, đặt tour, giới thiệu điểm đến và món ăn Việt Nam bằng tiếng Anh.'],
];
const SHORT = { pre: 'Bé Mầm', st: 'Starters', mv: 'Movers', fl: 'Flyers', a1: 'A1', a2: 'A2', b1: 'B1', b2: 'B2', c1: 'C1', c2: 'C2', toeic: 'TOEIC', gt: 'Giao tiếp', kt: 'Kế toán', it: 'IT', dl: 'Du lịch' };

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const bold = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const plain = (s) => String(s ?? '').replace(/\*\*/g, '');
const cut = (s, n) => (s = plain(s).replace(/\s+/g, ' ').trim()).length > n ? s.slice(0, n - 1).replace(/[\s,.;:]+\S*$/, '') + '…' : s;

// Đọc mọi file dữ liệu mà index.html nạp, chạy trong vm (dữ liệu chỉ gán window.X = …)
function loadData(publicDir) {
  const html = readFileSync(path.join(publicDir, 'index.html'), 'utf8');
  const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
  let mtime = 0;
  for (const [, src] of html.matchAll(/<script src="(\/assets\/data\/[^"]+)"/g)) {
    const file = path.join(publicDir, src);
    try { vm.runInContext(readFileSync(file, 'utf8'), ctx, { filename: src, timeout: 2000 }); mtime = Math.max(mtime, statSync(file).mtimeMs); }
    catch (e) { console.error('seo: không đọc được', src, e.message); }
  }
  return { ctx, mtime };
}

export function createSeo({ publicDir, appUrl, siteName }) {
  let D = null;
  const cache = new Map();

  function build() {
    const { ctx, mtime } = loadData(publicDir);
    const topics = new Map(), byLv = {};
    for (const [lv, slug, name, desc] of COURSES) {
      const raw = ctx[lv.toUpperCase() + '_RAW'] || [];
      byLv[lv] = raw.map(([id, tname, icon, txt]) => {
        const words = String(txt).trim().split('\n').map((l) => {
          const [en, ipa, vi, ex, exvi] = l.split('|');
          return { en, ipa, vi, ex, exvi, key: id + '/' + en };
        }).filter((w) => w.en);
        const t = { id, name: tname, icon, lv, words };
        if (!topics.has(id)) topics.set(id, t);
        return t;
      }).filter((t) => t.words.length);
    }
    const courses = COURSES.filter(([lv]) => byLv[lv].length).map(([lv, slug, name, desc]) => ({ lv, slug, name, desc }));
    const secs = [...(ctx.GRAMMAR_UNITS || []), { vi: 'Nền tảng', t: 'Basics', units: ctx.A1_GRAMMAR || [] }, { vi: 'Mở rộng', t: 'More grammar', units: ctx.A2_GRAMMAR || [] }]
      .filter((s) => s.units && s.units.length);
    const gram = new Map();
    secs.forEach((s) => s.units.forEach((u) => gram.set(u.id, Object.assign({ sec: s, lv: (ctx.GRAMMAR_LV || {})[u.id] || 'b1' }, u))));
    const irr = String(ctx.A1_IRR || '').trim().split('\n').map((l) => {
      const star = l.startsWith('*'), [v1, v2, v3, vi] = l.replace(/^\*/, '').split('|');
      return { star, v1, v2, v3, vi };
    }).filter((v) => v.v1 && v.v3);
    D = { topics, byLv, courses, secs, gram, irr, tips: ctx.A1_IRR_TIPS || [], wordImg: ctx.WORD_IMG || {}, topicImg: ctx.TOPIC_IMG || {},
      lastmod: new Date(mtime || Date.now()).toISOString().slice(0, 10) };
    D.course = Object.fromEntries(courses.map((c) => [c.slug, c]));
    D.courseOf = Object.fromEntries(courses.map((c) => [c.lv, c]));
  }
  const data = () => (D || build(), D);

  /* ---------- khung trang ---------- */
  const OG_DEFAULT = '/assets/img/pre/chu/grow-5.webp';
  function page({ path: p, title, desc, h1, body, crumbs = [], ld = [], image, cta }) {
    const url = appUrl + p;
    const img = appUrl + (image || OG_DEFAULT);
    const bc = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Trang chủ', '/'], ...crumbs, [h1, p]].map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: plain(n), item: appUrl + u })) };
    const json = [bc, ...ld].map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('\n');
    const c = data().courses;
    return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="/favicon.ico?v=2" sizes="any"><link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png?v=2">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(url)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(siteName)}">
<meta property="og:locale" content="vi_VN">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(img)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#3D5AFE">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;700&display=swap">
<style>
*{box-sizing:border-box}body{margin:0;background:#EEF1FA;color:#18223D;font:16px/1.6 'Be Vietnam Pro',system-ui,sans-serif}
a{color:#2E47D9}header,main,footer{max-width:960px;margin:0 auto;padding:0 16px}
header{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;padding-top:14px;padding-bottom:14px}
header .logo{display:flex;align-items:center;gap:8px;font-weight:700;font-size:19px;color:#18223D;text-decoration:none;margin-right:auto}header .logo img{width:40px;height:40px}
header nav a{margin-right:12px;text-decoration:none;font-weight:600}
.btn{display:inline-block;background:#3D5AFE;color:#fff!important;text-decoration:none;font-weight:700;padding:10px 18px;border-radius:12px}
main{background:#fff;border-radius:18px;padding:20px 22px 26px;box-shadow:0 2px 10px #18223D14}
h1{font-size:27px;line-height:1.3;margin:6px 0 10px}h2{font-size:21px;margin:26px 0 10px}
.crumb{font-size:14px;color:#5A6585}.crumb a{color:#5A6585}
.lead{font-size:17px;color:#3A4566}.cta{margin:16px 0;padding:14px 16px;background:#EEF2FF;border-radius:14px}
table{border-collapse:collapse;width:100%;font-size:15px}th,td{border-bottom:1px solid #E2E6F2;padding:8px 6px;text-align:left;vertical-align:top}
th{background:#F5F7FD}.ipa{color:#5A6585;white-space:nowrap}.ex{color:#3A4566;font-size:14px}.ex i{color:#5A6585}
td img{width:56px;height:56px;border-radius:10px;object-fit:cover}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;padding:0;list-style:none}
.grid li a{display:block;padding:10px 12px;border:1px solid #E2E6F2;border-radius:12px;text-decoration:none;color:#18223D}
.grid li a:hover{border-color:#3D5AFE}.grid small{display:block;color:#5A6585}
.pager{display:flex;justify-content:space-between;gap:12px;margin-top:22px;flex-wrap:wrap}
details{margin:6px 0}summary{cursor:pointer}
footer{font-size:14px;color:#5A6585;padding-top:18px;padding-bottom:30px}footer a{color:#5A6585;margin-right:10px;line-height:2}
main{overflow-wrap:anywhere}
@media(max-width:600px){table{table-layout:fixed;font-size:14px}th,td{padding:7px 4px}.ipa{white-space:normal}header nav{order:3;width:100%}main{border-radius:0;padding:16px 14px}header,footer{padding-left:14px;padding-right:14px}.hide-m{display:none}h1{font-size:23px}}
</style>
${json}
</head>
<body>
<header><a class="logo" href="/"><img src="/assets/img/logo-96.webp?v=2" alt="" width="40" height="40">${esc(siteName)}</a>
<nav><a href="/tu-vung">Từ vựng</a> <a href="/ngu-phap">Ngữ pháp</a> <a href="/dong-tu-bat-quy-tac">Động từ BQT</a></nav>
<a class="btn" href="${esc(cta || '/')}">Học miễn phí</a></header>
<main>
<div class="crumb"><a href="/">Trang chủ</a>${crumbs.map(([n, u]) => ` › <a href="${esc(u)}">${esc(plain(n))}</a>`).join('')}</div>
<h1>${bold(h1)}</h1>
${body}
<div class="cta">🎯 <b>Học miễn phí, không quảng cáo:</b> luyện nghe, phát âm, trò chơi, ôn tập ngắt quãng, lưu tiến độ và xếp hạng. <a class="btn" href="${esc(cta || '/')}">Bắt đầu học ngay</a></div>
</main>
<footer><div><b>Khóa học miễn phí:</b> ${c.map((x) => `<a href="/khoa-hoc/${x.slug}">${esc(SHORT[x.lv])}</a>`).join(' ')}</div>
<div><a href="/tu-vung">Từ vựng theo chủ đề</a> <a href="/ngu-phap">Ngữ pháp</a> <a href="/dong-tu-bat-quy-tac">Động từ bất quy tắc</a> <a href="/#huong-dan">Hướng dẫn</a> <a href="/#dieu-khoan">Điều khoản</a> <a href="/#bao-mat">Bảo vệ dữ liệu</a></div>
<div>© ${esc(siteName)}: chương trình học tiếng Anh miễn phí cho người Việt.</div></footer>
</body>
</html>`;
  }

  const ORG = () => ({ '@type': 'Organization', name: siteName, url: appUrl + '/' });
  const imgOf = (key) => data().wordImg[key] ? '/assets/img/' + data().wordImg[key] : '';
  const topicImg = (id) => data().topicImg[id] ? `/assets/img/topics/${id}.webp` : '';

  function wordTable(t) {
    const hasImg = t.words.some((w) => imgOf(w.key));
    return `<table><thead><tr>${hasImg ? '<th class="hide-m">Hình</th>' : ''}<th>Từ</th><th>Nghĩa</th><th>Ví dụ</th></tr></thead><tbody>
${t.words.map((w) => `<tr>${hasImg ? `<td class="hide-m">${imgOf(w.key) ? `<img src="${esc(imgOf(w.key))}" alt="${esc(w.en)}: ${esc(w.vi)}" loading="lazy" width="56" height="56">` : ''}</td>` : ''}<td><b>${esc(w.en)}</b><br><span class="ipa">${esc(w.ipa)}</span></td><td>${esc(w.vi)}</td><td class="ex">${esc(w.ex)}<br><i>${esc(w.exvi)}</i></td></tr>`).join('\n')}
</tbody></table>`;
  }

  /* ---------- từng loại trang ---------- */
  function pCourse(c) {
    const ts = data().byLv[c.lv], n = ts.reduce((s, t) => s + t.words.length, 0);
    const body = `<p class="lead">${esc(c.desc)}</p>
<p>Khóa có <b>${ts.length} chủ đề</b>, <b>${n.toLocaleString('vi-VN')} từ và mẫu câu</b>, mỗi từ có phiên âm, nghĩa tiếng Việt, câu ví dụ và đọc mẫu. Học theo lộ trình mỗi ngày khoảng 15 phút, hoàn toàn miễn phí.</p>
<h2>Các chủ đề từ vựng</h2>
<ul class="grid">${ts.map((t) => `<li><a href="/tu-vung/${t.id}">${esc(t.icon)} ${esc(t.name)}<small>${t.words.length} từ · ${esc(t.words.slice(0, 3).map((w) => w.en).join(', '))}…</small></a></li>`).join('')}</ul>`;
    return page({ path: '/khoa-hoc/' + c.slug, title: `${c.name}: học miễn phí | ${siteName}`, desc: cut(`${c.desc} ${ts.length} chủ đề, ${n} từ có phiên âm và ví dụ. Miễn phí.`, 158),
      h1: c.name, body, crumbs: [['Từ vựng', '/tu-vung']], cta: `/?hoc=${c.lv}#lo-trinh`, image: topicImg(ts[0].id) || undefined,
      ld: [{ '@context': 'https://schema.org', '@type': 'Course', name: c.name, description: c.desc, inLanguage: 'vi', isAccessibleForFree: true, provider: ORG(),
        offers: { '@type': 'Offer', price: 0, priceCurrency: 'VND', category: 'Free' }, hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online', courseWorkload: 'PT15M' } }] });
  }

  function pTopic(t) {
    const c = data().courseOf[t.lv], ts = data().byLv[t.lv], i = ts.findIndex((x) => x.id === t.id);
    const prev = ts[i - 1], next = ts[i + 1], lvName = SHORT[t.lv];
    const sample = t.words.slice(0, 6).map((w) => w.en).join(', ');
    const body = `<p class="lead">${t.words.length} từ vựng tiếng Anh chủ đề <b>${esc(t.name)}</b> (${esc(lvName)}) có phiên âm IPA, nghĩa tiếng Việt và câu ví dụ kèm bản dịch.</p>
${wordTable(t)}
<h2>Cách học nhanh nhớ lâu</h2>
<ul><li>Đọc to từng từ theo phiên âm, rồi đọc cả câu ví dụ.</li><li>Che cột nghĩa, tự nhớ lại nghĩa từng từ; ngày mai và 3 ngày sau ôn lại.</li>
<li>Trên web học, bấm loa để nghe đọc mẫu, luyện nghe chọn từ, trò chơi ghép từ; hệ thống tự nhắc ôn đúng lúc sắp quên.</li></ul>
<div class="pager">${prev ? `<a href="/tu-vung/${prev.id}">← ${esc(prev.name)}</a>` : '<span></span>'}${next ? `<a href="/tu-vung/${next.id}">${esc(next.name)} →</a>` : ''}</div>`;
    return page({ path: '/tu-vung/' + t.id, title: `Từ vựng tiếng Anh chủ đề ${plain(t.name)} (${lvName}): phiên âm, ví dụ`,
      desc: cut(`Học ${t.words.length} từ vựng tiếng Anh chủ đề ${plain(t.name)} trình độ ${lvName} có phiên âm, nghĩa, câu ví dụ: ${sample}…`, 158),
      h1: `Từ vựng tiếng Anh chủ đề ${t.name}`, body, crumbs: [['Từ vựng', '/tu-vung'], [c.name, '/khoa-hoc/' + c.slug]],
      cta: `/?hoc=${t.lv}#tu-vung`, image: topicImg(t.id) || imgOf(t.words[0].key) || undefined,
      ld: [{ '@context': 'https://schema.org', '@type': 'LearningResource', name: `Từ vựng tiếng Anh chủ đề ${plain(t.name)}`, inLanguage: ['vi', 'en'], isAccessibleForFree: true,
        learningResourceType: 'Vocabulary list', educationalLevel: lvName, teaches: t.words.slice(0, 20).map((w) => w.en), provider: ORG() }] });
  }

  function pTopics() {
    const body = `<p class="lead">Hơn ${[...data().topics.values()].reduce((s, t) => s + t.words.length, 0).toLocaleString('vi-VN')} từ vựng tiếng Anh chia theo khóa và chủ đề, từ bé 3 tuổi tới C2, TOEIC và chuyên ngành. Mỗi từ có phiên âm, nghĩa và câu ví dụ.</p>
${data().courses.map((c) => `<h2><a href="/khoa-hoc/${c.slug}">${esc(c.name)}</a></h2>
<ul class="grid">${data().byLv[c.lv].map((t) => `<li><a href="/tu-vung/${t.id}">${esc(t.icon)} ${esc(t.name)}<small>${t.words.length} từ</small></a></li>`).join('')}</ul>`).join('\n')}`;
    return page({ path: '/tu-vung', title: `Từ vựng tiếng Anh theo chủ đề có phiên âm, ví dụ: miễn phí | ${siteName}`,
      desc: 'Từ vựng tiếng Anh theo chủ đề cho trẻ em, người lớn A1–C2, TOEIC, giao tiếp và chuyên ngành: phiên âm, nghĩa tiếng Việt, câu ví dụ. Học miễn phí.',
      h1: 'Từ vựng tiếng Anh theo chủ đề', body, cta: '/#khoa-hoc' });
  }

  function pGram(u) {
    const list = [...data().gram.values()], i = list.findIndex((x) => x.id === u.id), prev = list[i - 1], next = list[i + 1];
    const tb = u.table && u.table.length ? `<h2>Bảng tóm tắt</h2><table><thead><tr>${u.table[0].map((h) => `<th>${bold(h)}</th>`).join('')}</tr></thead><tbody>${u.table.slice(1).map((r) => `<tr>${r.map((x) => `<td>${bold(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '';
    const q = (u.q || []).map(([s, opts, k, why], j) => `<li>${bold(s)} <i>(${opts.map(esc).join(' / ')})</i><details><summary>Xem đáp án</summary><b>${esc(opts[k])}</b>. ${bold(why || '')}</details></li>`).join('');
    const body = `<p class="lead">${bold(u.sum)} · Trình độ ${esc(String(u.lv).toUpperCase())}</p>
<h2>Cách dùng</h2><ul>${(u.rules || []).map((r) => `<li>${bold(r)}</li>`).join('')}</ul>${tb}
${u.ex && u.ex.length ? `<h2>Ví dụ</h2><ul>${u.ex.map(([en, vi]) => `<li><b>${bold(en)}</b><br><i>${bold(vi)}</i></li>`).join('')}</ul>` : ''}
${q ? `<h2>Bài tập</h2><ol>${q}</ol>` : ''}
<div class="pager">${prev ? `<a href="/ngu-phap/${prev.id}">← ${esc(plain(prev.title))}</a>` : '<span></span>'}${next ? `<a href="/ngu-phap/${next.id}">${esc(plain(next.title))} →</a>` : ''}</div>`;
    return page({ path: '/ngu-phap/' + u.id, title: `${plain(u.title)}: ngữ pháp tiếng Anh dễ hiểu, ví dụ, bài tập`,
      desc: cut(`${plain(u.title)}: ${plain(u.sum)}. Giải thích bằng tiếng Việt, ví dụ có dịch và bài tập có đáp án. Miễn phí.`, 158),
      h1: u.title, body, crumbs: [['Ngữ pháp', '/ngu-phap']], cta: '/#ngu-phap',
      ld: [{ '@context': 'https://schema.org', '@type': 'LearningResource', name: plain(u.title), description: plain(u.sum), inLanguage: ['vi', 'en'], isAccessibleForFree: true,
        learningResourceType: 'Grammar lesson', educationalLevel: String(u.lv).toUpperCase(), provider: ORG() }] });
  }

  function pGrams() {
    let n = 0;
    const body = `<p class="lead">${data().gram.size} bài ngữ pháp tiếng Anh từ A1 đến B2, giải thích bằng tiếng Việt, có bảng tóm tắt, ví dụ và bài tập có đáp án.</p>
${data().secs.map((s) => `<h2>${esc(s.vi)} <small>(${esc(s.t)})</small></h2><ol start="${n + 1}">${s.units.map((u) => (n++, `<li><a href="/ngu-phap/${u.id}">${bold(u.title)}</a> · <small>${esc(plain(u.sum))}</small></li>`)).join('')}</ol>`).join('\n')}`;
    return page({ path: '/ngu-phap', title: `Ngữ pháp tiếng Anh từ cơ bản đến nâng cao: ${data().gram.size} bài miễn phí`,
      desc: 'Ngữ pháp tiếng Anh đầy đủ: các thì, câu bị động, câu điều kiện, mạo từ, giới từ, mệnh đề quan hệ, cụm động từ… Giải thích tiếng Việt, ví dụ, bài tập có đáp án.',
      h1: 'Ngữ pháp tiếng Anh', body, cta: '/#ngu-phap' });
  }

  function pIrr() {
    const { irr, tips } = data();
    const body = `<p class="lead">Bảng đầy đủ <b>${irr.length} động từ bất quy tắc</b> tiếng Anh với V1 (nguyên thể), V2 (quá khứ đơn), V3 (quá khứ phân từ) và nghĩa tiếng Việt. Dấu ⭐ là ${irr.filter((v) => v.star).length} động từ thường gặp nên học trước.</p>
${tips.length ? `<h2>Mẹo nhớ nhanh</h2><ul>${tips.map((t) => `<li><b>${esc(t.t)}</b>${t.note ? ': ' + bold(t.note) : ''}${t.ex ? ` <i>(${esc([].concat(t.ex).join(', '))})</i>` : ''}</li>`).join('')}</ul>` : ''}
<h2>Bảng động từ bất quy tắc</h2>
<table><thead><tr><th>V1</th><th>V2</th><th>V3</th><th>Nghĩa</th></tr></thead><tbody>
${irr.map((v) => `<tr><td><b>${v.star ? '⭐ ' : ''}${esc(v.v1)}</b></td><td>${esc(v.v2)}</td><td>${esc(v.v3)}</td><td>${esc(v.vi)}</td></tr>`).join('\n')}
</tbody></table>`;
    return page({ path: '/dong-tu-bat-quy-tac', title: `Bảng ${irr.length} động từ bất quy tắc tiếng Anh đầy đủ + mẹo nhớ nhanh`,
      desc: `Bảng ${irr.length} động từ bất quy tắc tiếng Anh (V1, V2, V3, nghĩa tiếng Việt), đánh dấu động từ thường gặp, mẹo nhớ theo nhóm và luyện tập miễn phí.`,
      h1: `Bảng ${irr.length} động từ bất quy tắc tiếng Anh`, body, cta: '/#dong-tu-bat-quy-tac',
      ld: [{ '@context': 'https://schema.org', '@type': 'LearningResource', name: 'Bảng động từ bất quy tắc tiếng Anh', inLanguage: ['vi', 'en'], isAccessibleForFree: true, provider: ORG() }] });
  }

  /* ---------- định tuyến ---------- */
  function render(p) {
    const d = data();
    if (p === '/tu-vung') return pTopics();
    if (p === '/ngu-phap') return pGrams();
    if (p === '/dong-tu-bat-quy-tac') return d.irr.length ? pIrr() : null;
    let m;
    if ((m = p.match(/^\/khoa-hoc\/([a-z0-9-]+)$/)) && d.course[m[1]]) return pCourse(d.course[m[1]]);
    if ((m = p.match(/^\/tu-vung\/([a-z0-9-]+)$/)) && d.topics.has(m[1])) return pTopic(d.topics.get(m[1]));
    if ((m = p.match(/^\/ngu-phap\/([a-z0-9-]+)$/)) && d.gram.has(m[1])) return pGram(d.gram.get(m[1]));
    return null;
  }

  return {
    // trả HTML của trang SEO hoặc null nếu đường dẫn không phải trang SEO
    page(p) {
      if (!/^\/(tu-vung|ngu-phap|dong-tu-bat-quy-tac|khoa-hoc\/)/.test(p)) return null;
      if (!cache.has(p)) { const h = render(p); if (h === null) return null; cache.set(p, h); }
      return cache.get(p);
    },
    urls() {
      const d = data();
      return ['/', '/tu-vung', '/ngu-phap', ...(d.irr.length ? ['/dong-tu-bat-quy-tac'] : []), ...d.courses.map((c) => '/khoa-hoc/' + c.slug),
        ...d.courses.flatMap((c) => d.byLv[c.lv].map((t) => '/tu-vung/' + t.id)), ...[...d.gram.keys()].map((id) => '/ngu-phap/' + id)];
    },
    sitemap() {
      const lm = data().lastmod;
      return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${this.urls().map((u) => `<url><loc>${esc(appUrl + u)}</loc><lastmod>${lm}</lastmod></url>`).join('\n')}\n</urlset>\n`;
    },
    // khối liên kết tĩnh chèn vào trang chủ để Google lần ra các trang SEO
    links() {
      const d = data();
      return `<nav class="seo-links" aria-label="Thư viện học miễn phí"><b>Thư viện miễn phí:</b> <a href="/tu-vung">Từ vựng theo chủ đề</a> · <a href="/ngu-phap">Ngữ pháp</a> · <a href="/dong-tu-bat-quy-tac">Động từ bất quy tắc</a> · ${d.courses.map((c) => `<a href="/khoa-hoc/${c.slug}">${esc(SHORT[c.lv])}</a>`).join(' · ')}</nav>`;
    },
  };
}
