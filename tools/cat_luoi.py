"""Cắt ảnh nhiều ô theo lưới (dùng chung cho tools/chu-de-tam.py, tools/tu-tre-em.py). Cần Pillow."""
from PIL import Image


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


def cells(path, cols, rows):
    """Mở tấm ảnh, trả danh sách ô (trái → phải, trên → dưới)."""
    im = Image.open(path).convert('RGB'); W, H = im.size; px = im.load()
    ys, xs = cut_at(px, W, H, rows, True), cut_at(px, W, H, cols, False)
    return [im.crop((xs[j], ys[i], xs[j + 1], ys[i + 1])) for i in range(rows) for j in range(cols)]


def square(im, size):
    """Bỏ viền trắng, đặt vào ô vuông nền trắng, chừa lề 6%. Ô trắng trơn → None."""
    b = im.convert('L').point(lambda v: 255 if v < 238 else 0).getbbox()
    if not b or (b[2] - b[0]) * (b[3] - b[1]) < im.width * im.height * 0.02: return None
    im = im.crop(b)
    s = round(max(im.size) * 1.12)
    bg = Image.new('RGB', (s, s), 'white'); bg.paste(im, ((s - im.width) // 2, (s - im.height) // 2))
    return bg.resize((size, size), Image.LANCZOS)
