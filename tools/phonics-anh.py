"""Chuyển tranh Phonics Easy (Alphabet World) lên web: python tools/phonics-anh.py [chữ]

Đầu vào (không lên Git), cho mỗi chữ cái <c>:
  ../image-phonics-1/<c>.png           tấm truyện 10 khung (1024×1536, lưới 2 cột × 5 hàng), tự cắt thành 10 trang
  Thêm --tau để dùng cả ảnh Codex: phonics/tau/<c>.png, phonics/tau/<c>/01.png … 10.png, vat-<từ>.png
  phonics/ban-do.png                   bản đồ Alphabet Land 1536×1024 (màn chọn bài)
Kết quả: public/assets/img/phonics/<c>/NN.webp, vat-<từ>.webp và public/assets/data/phonics/phonics-img.js (PH_IMG).
Cần Pillow (pip install pillow).
"""
import json, os, re, sys
from PIL import Image

sys.stdout.reconfigure(encoding='utf-8')
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'phonics', 'tau')
OUT = os.path.join(ROOT, 'public', 'assets', 'img', 'phonics')
DATA = os.path.join(ROOT, 'public', 'assets', 'data', 'phonics', 'phonics-img.js')
EXT = os.path.join(os.path.dirname(ROOT), 'image-phonics-1')  # thư mục tranh ghép người dùng đưa (ngoài repo)


def light(px, pts):
    """Tỉ lệ điểm sáng (gần trắng) trong danh sách điểm."""
    return sum(1 for p in pts if min(px[p][:3]) > 215) / len(pts)


def cut_at(px, W, H, n, horiz):
    """Tìm n-1 khe sáng nhất quanh các vị trí chia đều (±7%) theo một trục."""
    L, M = (H, W) if horiz else (W, H)
    out = [0]
    for k in range(1, n):
        c, r = L * k // n, L * 7 // 100
        def score(t):
            pts = [(x, t) for x in range(0, M, 4)] if horiz else [(t, y) for y in range(0, M, 4)]
            return light(px, pts)
        out.append(max(range(c - r, c + r), key=score))
    return out + [L]


def trim(im):
    """Bỏ viền trắng quanh một khung."""
    g = im.convert('L').point(lambda v: 255 if v < 225 else 0)
    b = g.getbbox()
    return im.crop(b) if b else im


def split(im, cols=2, rows=5):
    """Cắt tấm ghép theo lưới cols × rows (mặc định 2 × 5 = 10 trang), đọc trái → phải, trên → dưới."""
    im = im.convert('RGB'); W, H = im.size; px = im.load()
    ys, xs = cut_at(px, W, H, rows, True), cut_at(px, W, H, cols, False)
    return [trim(im.crop((xs[j], ys[i], xs[j + 1], ys[i + 1]))) for i in range(rows) for j in range(cols)]


def save(im, path, maxw):
    im = im.convert('RGB')
    if im.width > maxw: im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
    im.save(path, 'WEBP', quality=82)


args = [a for a in sys.argv[1:] if not a.startswith('--')]
TAU = '--tau' in sys.argv  # dùng thêm ảnh Codex trong phonics/tau/
only = args[0] if args else None
data = {}
if os.path.exists(DATA):
    m = re.search(r'=\s*(\{.*\})\s*;', open(DATA, encoding='utf-8').read(), re.S)
    if m: data = json.loads(m.group(1))
for c in 'abcdefghijklmnopqrstuvwxyz':
    if only and c != only: continue
    d, sheet = os.path.join(SRC, c), os.path.join(EXT, c + '.png')
    if not os.path.exists(sheet) and TAU: sheet = os.path.join(SRC, c + '.png')
    if not TAU: d = os.path.join(SRC, '_')  # bỏ qua phonics/tau
    pages = []
    if os.path.isdir(d) and not os.path.exists(os.path.join(EXT, c + '.png')):
        pages = [Image.open(os.path.join(d, f)) for f in sorted(os.listdir(d)) if re.fullmatch(r'\d\d\.(png|jpe?g|webp)', f)]
    if not pages and os.path.exists(sheet):
        pages = split(Image.open(sheet))
    vat = sorted(f for f in os.listdir(d) if f.startswith('vat-')) if os.path.isdir(d) else []
    if not pages and not vat: continue
    od = os.path.join(OUT, c); os.makedirs(od, exist_ok=True)
    for i, p in enumerate(pages, 1): save(p, os.path.join(od, f'{i:02d}.webp'), 1100)
    for f in vat: save(Image.open(os.path.join(d, f)), os.path.join(od, os.path.splitext(f)[0] + '.webp'), 512)
    data[c] = {'n': len(pages), 'vat': [os.path.splitext(f)[0][4:] for f in vat]}
    print(f'{c.upper()}: {len(pages)} trang, {len(vat)} hình món hàng')
    if pages and len(pages) != 10: print(f'  ⚠ cần 10 trang, cắt được {len(pages)}: kiểm tra lại ảnh')
# Chặng 2 Thung lũng Âm ngắn: ../image-phonics-2/<n>.png (1536×1024, 20 khung: nửa trái 1–10, nửa phải 11–20, mỗi nửa 2 cột × 5 hàng)
# → img/phonics/v<n>/01–20.webp; music-plaza.png (3 cột × 2 hàng) → img/phonics/vend/01–06.webp
EXT2 = os.path.join(os.path.dirname(ROOT), 'image-phonics-2')
if not only and os.path.isdir(EXT2):
    for n in range(1, 9):
        f = os.path.join(EXT2, f'{n}.png')
        if not os.path.exists(f): continue
        cells = split(Image.open(f), cols=4, rows=5)  # hàng ngang: trái-1, trái-2, phải-1, phải-2
        pages = [None] * 20
        for r in range(5):
            pages[2 * r], pages[2 * r + 1], pages[10 + 2 * r], pages[11 + 2 * r] = cells[4 * r:4 * r + 4]
        od = os.path.join(OUT, f'v{n}'); os.makedirs(od, exist_ok=True)
        for i, p in enumerate(pages, 1): save(p, os.path.join(od, f'{i:02d}.webp'), 900)
        data[f'v{n}'] = {'n': 20, 'vat': []}; print(f'Chặng 2 · vùng {n}: 20 trang')
    f = os.path.join(EXT2, 'music-plaza.png')
    if os.path.exists(f):
        od = os.path.join(OUT, 'vend'); os.makedirs(od, exist_ok=True)
        for i, p in enumerate(split(Image.open(f), cols=3, rows=2), 1): save(p, os.path.join(od, f'{i:02d}.webp'), 900)
        data['vend'] = {'n': 6, 'vat': []}; print('Chặng 2 · Music Plaza: 6 trang')
# Bản đồ Alphabet Land (ảnh 1536×1024, vị trí từng vùng đất khai báo ở MAP trong views-phonics.js)
for mp in (os.path.join(ROOT, 'phonics', 'ban-do.png'), os.path.join(SRC, 'ban-do.png')):
    if os.path.exists(mp) and not only:
        os.makedirs(OUT, exist_ok=True); save(Image.open(mp), os.path.join(OUT, 'ban-do.webp'), 1600); data['_map'] = 1
        print('Bản đồ: đã chuyển'); break
with open(DATA, 'w', encoding='utf-8') as fp:
    fp.write('/* Tạo bằng tools/phonics-anh.py, đừng sửa tay. Chữ cái → {n: số trang truyện, vat: [món hàng có hình]} */\nwindow.PH_IMG = ' + json.dumps(data, ensure_ascii=False) + ';\n')
