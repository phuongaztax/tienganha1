"""Cắt bảng hình từ Phonics Easy (Chặng 1) lên web: python tools/phonics-tu.py

Đầu vào (không lên Git): ../image-phonics-1/tu-1.png … tu-5.png (Chặng 1) và ../image-phonics-2/tu2-N.png (Chặng 2 → img/phonics/tu2/, khóa _tu2),
  Codex vẽ theo de-bai-phonics/tu-N.md, tu2-N.md;
  hình vẽ lại lẻ (sửa hình sai) ở ../image-phonics-1/tu-le/<từ>.png, ghi đè hình cắt từ bảng.
  Hình cắt ra bị sai thì thêm từ vào BO (bỏ, web dùng tạm hình cắt từ truyện) cho tới khi có tu-le/<từ>.png.
Thứ tự từ và lưới mỗi tấm đọc từ de-bai-phonics/tu.json (tạo bằng npm run de-bai-phonics).
Kết quả: public/assets/img/phonics/tu/<từ>.webp (vuông 320px, nền trắng) và khóa "_tu" trong phonics-img.js (PH_IMG).
Cần Pillow (pip install pillow).
"""
import json, os, re, sys
from PIL import Image

sys.stdout.reconfigure(encoding='utf-8')
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EXT = os.path.join(os.path.dirname(ROOT), 'image-phonics-1')
OUT = os.path.join(ROOT, 'public', 'assets', 'img', 'phonics', 'tu')
DATA = os.path.join(ROOT, 'public', 'assets', 'data', 'phonics', 'phonics-img.js')
CFG = os.path.join(ROOT, 'de-bai-phonics', 'tu.json')


def light(px, pts):
    return sum(1 for p in pts if min(px[p][:3]) > 230) / len(pts)


def cut_at(px, W, H, n, horiz):
    """Tìm n-1 khe trắng nhất quanh các vị trí chia đều (±12%)."""
    L, M = (H, W) if horiz else (W, H)
    out = [0]
    for k in range(1, n):
        c, r = L * k // n, L * 12 // 100 // n * 2
        def score(t):
            pts = [(x, t) for x in range(0, M, 3)] if horiz else [(t, y) for y in range(0, M, 3)]
            return light(px, pts)
        out.append(max(range(c - r, c + r), key=lambda t: (score(t), -abs(t - c))))
    return out + [L]


def square(im, size=320):
    """Bỏ viền trắng, đặt vào ô vuông nền trắng, chừa lề 6%."""
    g = im.convert('L').point(lambda v: 255 if v < 238 else 0)
    b = g.getbbox()
    if b: im = im.crop(b)
    s = round(max(im.size) * 1.12)
    bg = Image.new('RGB', (s, s), 'white'); bg.paste(im, ((s - im.width) // 2, (s - im.height) // 2))
    return bg.resize((size, size), Image.LANCZOS)


BO = {'teacher', 'uncle'}  # Codex vẽ sai (teacher thành Kim, uncle thành ông ngoại): chờ tu-le/<từ>.png
slug = lambda w: re.sub(r'[^a-z]+', '-', w.lower()).strip('-')
cfg = json.load(open(CFG, encoding='utf-8'))
data = {}
if os.path.exists(DATA):
    m = re.search(r'=\s*(\{.*\})\s*;', open(DATA, encoding='utf-8').read(), re.S)
    if m: data = json.loads(m.group(1))
HAVE = {}  # thư mục hình ('tu' Chặng 1, 'tu2' Chặng 2) → tập từ đã có hình
for sh in cfg:
    d = sh.get('dir', 'tu'); have = HAVE.setdefault(d, set(data.get('_' + d, [])))
    OUT = os.path.join(ROOT, 'public', 'assets', 'img', 'phonics', d); os.makedirs(OUT, exist_ok=True)
    src = os.path.join(os.path.dirname(ROOT), sh.get('src', 'image-phonics-1'), sh['f'] + '.png')
    if not os.path.exists(src): print(f"{sh['f']}: chưa có ảnh"); continue
    im = Image.open(src).convert('RGB'); W, H = im.size; px = im.load()
    ys, xs = cut_at(px, W, H, sh['rows'], True), cut_at(px, W, H, sh['cols'], False)
    cells = [im.crop((xs[j], ys[i], xs[j + 1], ys[i + 1])) for i in range(sh['rows']) for j in range(sh['cols'])]
    for w, cell in zip(sh['words'], cells):
        if d == 'tu' and w in BO and not os.path.exists(os.path.join(EXT, 'tu-le', w + '.png')):
            p = os.path.join(OUT, slug(w) + '.webp'); have.discard(slug(w))
            if os.path.exists(p): os.remove(p)
            continue
        square(cell).save(os.path.join(OUT, slug(w) + '.webp'), 'WEBP', quality=84); have.add(slug(w))
    print(f"{sh['f']}: {min(len(cells), len(sh['words']))} hình")
# Hình vẽ lại lẻ từng từ (sửa hình sai): ../image-phonics-1/tu-le/<từ>.png, ghi đè hình cắt từ bảng
LE = os.path.join(EXT, 'tu-le')
if os.path.isdir(LE):
    OUT = os.path.join(ROOT, 'public', 'assets', 'img', 'phonics', 'tu'); have = HAVE.setdefault('tu', set(data.get('_tu', [])))
    for f in sorted(os.listdir(LE)):
        w, ext = os.path.splitext(f)
        if ext.lower() not in ('.png', '.jpg', '.jpeg', '.webp'): continue
        square(Image.open(os.path.join(LE, f)).convert('RGB')).save(os.path.join(OUT, slug(w) + '.webp'), 'WEBP', quality=84); have.add(slug(w))
        print(f'tu-le: {w}')
for d, have in HAVE.items(): data['_' + d] = sorted(have)
with open(DATA, 'w', encoding='utf-8') as fp:
    fp.write('/* Tạo bằng tools/phonics-anh.py, đừng sửa tay. Chữ cái → {n: số trang truyện, vat: [món hàng có hình]}; _tu: từ có hình riêng (tools/phonics-tu.py) */\nwindow.PH_IMG = ' + json.dumps(data, ensure_ascii=False) + ';\n')
