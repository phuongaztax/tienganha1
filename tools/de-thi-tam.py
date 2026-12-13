"""Cắt hình đề thi thử Starters/Movers/Flyers lên web: python tools/de-thi-tam.py   (npm run de-thi-tam)

Đầu vào (không lên Git): ../image-de-thi/dt-N.png, Codex vẽ theo de-bai-de-thi/dt-N.md (npm run de-bai-de-thi).
Tấm tranh (kind scene, 2 × 2) → img/exam/<đề>-<phần>.webp (ngang 3:2, 720px); tấm hình lẻ (3 × 3) → img/exam/<tên>.webp (320px).
Vẽ lại lẻ: ../image-de-thi/le/<tên file>.png ghi đè ô cắt từ tấm.
Ghi data/chung/exam-img.js: EXAM_IMG = {pic: {lv: {emoji: đường dẫn trong img/}}, scene: {"<đề>/<phần>": đường dẫn}};
pic gồm cả hình từ vựng dùng lại (tam.json → auto).
"""
import json, os, sys
from cat_luoi import cells as grid, square
from PIL import Image

sys.stdout.reconfigure(encoding='utf-8')
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(os.path.dirname(ROOT), 'image-de-thi')
IMG = os.path.join(ROOT, 'public', 'assets', 'img')
DATA = os.path.join(ROOT, 'public', 'assets', 'data', 'chung', 'exam-img.js')
cfg = json.load(open(os.path.join(ROOT, 'de-bai-de-thi', 'tam.json'), encoding='utf-8'))
os.makedirs(os.path.join(IMG, 'exam'), exist_ok=True)


def scene(im):
    """Bỏ viền trắng, cắt giữa về khung 3:2, 720×480."""
    b = im.convert('L').point(lambda v: 255 if v < 238 else 0).getbbox()
    if not b: return None
    im = im.crop(b); w, h = im.size
    if w / h > 1.5: nw = round(h * 1.5); im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else: nh = round(w / 1.5); im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
    return im.resize((720, 480), Image.LANCZOS)


def save(kind, f, im):
    out = scene(im) if kind == 'scene' else square(im, 320)
    if out is None: return False
    out.save(os.path.join(IMG, 'exam', f + '.webp'), 'WEBP', quality=84); return True


def have(f): return os.path.exists(os.path.join(IMG, 'exam', f + '.webp'))


for sh in cfg['sheets']:
    src = os.path.join(SRC, sh['f'] + '.png')
    if os.path.exists(src):
        ok = sum(save(sh['kind'], f, c) for f, c in zip(sh['files'], grid(src, sh['cols'], sh['rows'])))
        print(f"{sh['f']}: {ok}/{len(sh['files'])} hình")
    for f in sh['files']:
        p = os.path.join(SRC, 'le', f + '.png')
        if os.path.exists(p): save(sh['kind'], f, Image.open(p).convert('RGB')); print('le:', f)
data = {'pic': {lv: dict(m) for lv, m in cfg['auto'].items()}, 'scene': {}}
for sh in cfg['sheets']:
    for k, f in zip(sh['keys'], sh['files']):
        if not have(f): continue
        if sh['kind'] == 'scene': data['scene'][k] = f'exam/{f}.webp'
        else:
            for lv in data['pic']: data['pic'][lv][k] = f'exam/{f}.webp'
with open(DATA, 'w', encoding='utf-8') as fp:
    fp.write('/* Hình đề thi thử trẻ em (tools/de-thi-tam.py, đừng sửa tay): pic[trình độ][emoji bỏ FE0F] và scene["<đề>/<phần>"] → đường dẫn trong /assets/img/ */\nwindow.EXAM_IMG = '
             + json.dumps(data, ensure_ascii=False) + ';\n')
print(f"EXAM_IMG: {len(data['scene'])} tranh, hình câu hỏi st {len(data['pic']['st'])}, mv {len(data['pic']['mv'])}, fl {len(data['pic']['fl'])}.")
