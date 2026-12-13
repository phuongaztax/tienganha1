"""Cắt bảng hình Bé Mầm Tí Hon lên web: python tools/be-mam-tam.py   (npm run be-mam-tam)

Đầu vào (không lên Git): ../image-be-mam/bm-1.png … bm-12.png, Codex vẽ theo LENH-BE-MAM-TAM.md + de-bai-be-mam/bm-N.md.
Thứ tự ô và lưới đọc từ de-bai-be-mam/tam.json (npm run de-bai-be-mam).
Hình vẽ lại lẻ (sửa ô sai) ở ../image-be-mam/le/<khóa>.png (khóa = từ, hoặc câu lệnh dạng wave-your-hand), ghi đè hình cắt từ tấm.
Kết quả: tấm từ → public/assets/img/pre/<từ>.webp (thay hình cũ); tấm Vận động → img/pre/tpr/<khóa>.webp;
  tấm vè → img/pre/ve/<chủ đề>-<câu>.webp; tấm hình chủ đề → img/pre/chu/<id chủ đề | grow-i>.webp;
  ghi lại data/pre/pre-img.js (PRE_IMG: từ → 1, _tpr: [khóa]). Cần Pillow.
"""
import json, os, re, sys
from PIL import Image

sys.stdout.reconfigure(encoding='utf-8')
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(os.path.dirname(ROOT), 'image-be-mam')
IMG = os.path.join(ROOT, 'public', 'assets', 'img', 'pre')
DATA = os.path.join(ROOT, 'public', 'assets', 'data', 'pre', 'pre-img.js')
cfg = json.load(open(os.path.join(ROOT, 'de-bai-be-mam', 'tam.json'), encoding='utf-8'))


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


KEEP = {'one', 'two', 'three', 'four', 'five'}  # số đếm: ô vuông ít nhất 45% bề ngang ô gốc để 1 quả không bị phóng quá to


def square(im, size=512, keep=False):
    """Bỏ viền trắng, đặt vào ô vuông nền trắng, chừa lề 6% (keep: cạnh tối thiểu 45% bề ngang ô). Ô trắng trơn → None."""
    g = im.convert('L').point(lambda v: 255 if v < 238 else 0)
    b = g.getbbox()
    if not b or (b[2] - b[0]) * (b[3] - b[1]) < im.width * im.height * 0.02: return None
    mn = im.width * 0.45 if keep else 0
    im = im.crop(b)
    s = round(max(*im.size, mn) * 1.12)
    bg = Image.new('RGB', (s, s), 'white'); bg.paste(im, ((s - im.width) // 2, (s - im.height) // 2))
    return bg.resize((size, size), Image.LANCZOS)


data = {}
if os.path.exists(DATA):
    m = re.search(r'=\s*(\{.*\})\s*;', open(DATA, encoding='utf-8').read(), re.S)
    if m: data = json.loads(m.group(1))
tpr = set(data.get('_tpr', []))
SUB = {'tu': '', 'tpr': 'tpr', 've': 've', 'chu': 'chu'}  # thư mục con trong img/pre theo loại tấm
LIST = {k: set(data.get('_' + k, [])) for k in ('ve', 'chu')}
KIND = {k: s['kind'] for s in cfg for k in s['keys']}


def save(kind, key, im):
    sq = square(im, keep=key in KEEP)
    if sq is None: return False
    d = os.path.join(IMG, SUB[kind]) if SUB[kind] else IMG; os.makedirs(d, exist_ok=True)
    sq.save(os.path.join(d, key + '.webp'), 'WEBP', quality=84)
    if kind == 'tu': data[key] = 1
    elif kind == 'tpr': tpr.add(key)
    else: LIST[kind].add(key)
    return True


for sh in cfg:
    src = os.path.join(SRC, sh['f'] + '.png')
    if not os.path.exists(src): print(f"{sh['f']}: chưa có ảnh"); continue
    im = Image.open(src).convert('RGB'); W, H = im.size; px = im.load()
    ys, xs = cut_at(px, W, H, sh['rows'], True), cut_at(px, W, H, sh['cols'], False)
    cells = [im.crop((xs[j], ys[i], xs[j + 1], ys[i + 1])) for i in range(sh['rows']) for j in range(sh['cols'])]
    ok = sum(save(sh['kind'], k, c) for k, c in zip(sh['keys'], cells))
    print(f"{sh['f']}: {ok}/{len(sh['keys'])} hình")
LE = os.path.join(SRC, 'le')
if os.path.isdir(LE):
    for f in sorted(os.listdir(LE)):
        k, ext = os.path.splitext(f)
        if ext.lower() in ('.png', '.jpg', '.jpeg', '.webp') and k in KIND:
            save(KIND[k], k, Image.open(os.path.join(LE, f)).convert('RGB')); print(f'le: {k}')
data['_tpr'] = sorted(tpr)
for k, v in LIST.items(): data['_' + k] = sorted(v)
with open(DATA, 'w', encoding='utf-8') as fp:
    fp.write('/* Từ Bé Mầm đã có hình (tools/be-mam.mjs, tools/be-mam-tam.py, đừng sửa tay); _tpr: câu lệnh Vận động có hình img/pre/tpr/<khóa>.webp; _ve: câu vè img/pre/ve/<chủ đề>-<câu>.webp; _chu: hình chủ đề/cây img/pre/chu/<khóa>.webp */\nwindow.PRE_IMG = ' + json.dumps(data, ensure_ascii=False) + ';\n')
print(f"PRE_IMG: {len([k for k in data if not k.startswith('_')])} từ, {len(tpr)} câu Vận động, {len(LIST['ve'])} câu vè, {len(LIST['chu'])} hình chủ đề/cây có hình.")
