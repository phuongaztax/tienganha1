"""Cắt hình chủ đề Starters/Movers/Flyers lên web: python tools/chu-de-tam.py   (npm run chu-de-tam)

Đầu vào (không lên Git): ../image-chu-de/cd-1.png … Codex vẽ theo LENH-HINH-CHU-DE.md + de-bai-chu-de/cd-N.md.
Thứ tự ô và lưới đọc từ de-bai-chu-de/tam.json (npm run de-bai-chu-de).
Hình vẽ lại lẻ ở ../image-chu-de/le/<id chủ đề>.png, ghi đè hình cắt từ tấm.
Kết quả: public/assets/img/topics/<id chủ đề>.webp (256px) + data/chung/topic-img.js (TOPIC_IMG: id → 1). Cần Pillow.
Dùng chung cách cắt lưới với tools/be-mam-tam.py.
"""
import json, os, sys
from PIL import Image

sys.stdout.reconfigure(encoding='utf-8')
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(os.path.dirname(ROOT), 'image-chu-de')
IMG = os.path.join(ROOT, 'public', 'assets', 'img', 'topics')
DATA = os.path.join(ROOT, 'public', 'assets', 'data', 'chung', 'topic-img.js')
cfg = json.load(open(os.path.join(ROOT, 'de-bai-chu-de', 'tam.json'), encoding='utf-8'))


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


def square(im, size=256):
    """Bỏ viền trắng, đặt vào ô vuông nền trắng, chừa lề 6%. Ô trắng trơn → None."""
    b = im.convert('L').point(lambda v: 255 if v < 238 else 0).getbbox()
    if not b or (b[2] - b[0]) * (b[3] - b[1]) < im.width * im.height * 0.02: return None
    im = im.crop(b)
    s = round(max(im.size) * 1.12)
    bg = Image.new('RGB', (s, s), 'white'); bg.paste(im, ((s - im.width) // 2, (s - im.height) // 2))
    return bg.resize((size, size), Image.LANCZOS)


have = set()
os.makedirs(IMG, exist_ok=True)


def save(key, im):
    sq = square(im)
    if sq is None: return False
    sq.save(os.path.join(IMG, key + '.webp'), 'WEBP', quality=84); have.add(key)
    return True


for sh in cfg:
    src = os.path.join(SRC, sh['f'] + '.png')
    if not os.path.exists(src): print(f"{sh['f']}: chưa có ảnh"); continue
    im = Image.open(src).convert('RGB'); W, H = im.size; px = im.load()
    ys, xs = cut_at(px, W, H, sh['rows'], True), cut_at(px, W, H, sh['cols'], False)
    cells = [im.crop((xs[j], ys[i], xs[j + 1], ys[i + 1])) for i in range(sh['rows']) for j in range(sh['cols'])]
    print(f"{sh['f']}: {sum(save(k, c) for k, c in zip(sh['keys'], cells))}/{len(sh['keys'])} hình")
KEYS = {k for s in cfg for k in s['keys']}
LE = os.path.join(SRC, 'le')
if os.path.isdir(LE):
    for f in sorted(os.listdir(LE)):
        k, ext = os.path.splitext(f)
        if ext.lower() in ('.png', '.jpg', '.jpeg', '.webp') and k in KEYS:
            save(k, Image.open(os.path.join(LE, f)).convert('RGB')); print(f'le: {k}')
# giữ cả hình đã cắt từ lần trước (ảnh gốc có thể đã bị dọn)
have |= {f[:-5] for f in os.listdir(IMG) if f.endswith('.webp') and f[:-5] in KEYS}
with open(DATA, 'w', encoding='utf-8') as fp:
    fp.write('/* Chủ đề đã có hình img/topics/<id>.webp (tools/chu-de-tam.py, đừng sửa tay); A.ticon dùng hình thay emoji */\nwindow.TOPIC_IMG = '
             + json.dumps({k: 1 for k in sorted(have)}, ensure_ascii=False) + ';\n')
print(f'TOPIC_IMG: {len(have)} chủ đề có hình.')
