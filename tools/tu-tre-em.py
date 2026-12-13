"""Cắt hình từ vựng Starters/Movers/Flyers lên web: python tools/tu-tre-em.py   (npm run tu-tre-em)

Đầu vào (không lên Git): ../image-tu-tre-em/<st|mv|fl>-N.png, Codex vẽ theo LENH-TU-TRE-EM.md + de-bai-tu-tre-em/<tấm>.md.
Thứ tự ô, lưới và danh sách dùng lại hình Bé Mầm đọc từ de-bai-tu-tre-em/tam.json (npm run de-bai-tu-tre-em).
Hình vẽ lại lẻ ở ../image-tu-tre-em/le/<chủ đề>/<từ>.png, ghi đè hình cắt từ tấm.
Kết quả: public/assets/img/words/<chủ đề>/<từ>.webp (320px) + data/chung/word-img.js
  (WORD_IMG: "<chủ đề>/<từ>" → đường dẫn trong img/, gồm cả hình Bé Mầm dùng lại). A.pic dùng hình thay emoji.
"""
import json, os, sys
from cat_luoi import cells as grid, square
from PIL import Image

sys.stdout.reconfigure(encoding='utf-8')
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(os.path.dirname(ROOT), 'image-tu-tre-em')
IMGROOT = os.path.join(ROOT, 'public', 'assets', 'img')
DATA = os.path.join(ROOT, 'public', 'assets', 'data', 'chung', 'word-img.js')
cfg = json.load(open(os.path.join(ROOT, 'de-bai-tu-tre-em', 'tam.json'), encoding='utf-8'))
FILE = {k: f for s in cfg['sheets'] for k, f in zip(s['keys'], s['files'])}


def save(key, im):
    sq = square(im, 320)
    if sq is None: return False
    out = os.path.join(IMGROOT, 'words', FILE[key] + '.webp'); os.makedirs(os.path.dirname(out), exist_ok=True)
    sq.save(out, 'WEBP', quality=84)
    return True


for sh in cfg['sheets']:
    src = os.path.join(SRC, sh['f'] + '.png')
    if not os.path.exists(src): continue
    print(f"{sh['f']}: {sum(save(k, c) for k, c in zip(sh['keys'], grid(src, sh['cols'], sh['rows'])))}/{len(sh['keys'])} hình")
LE = os.path.join(SRC, 'le')
for k, f in FILE.items():
    for ext in ('.png', '.jpg', '.jpeg', '.webp'):
        p = os.path.join(LE, f + ext)
        if os.path.exists(p): save(k, Image.open(p).convert('RGB')); print(f'le: {k}'); break
# Danh sách: hình Bé Mầm dùng lại (nếu file còn) + mọi hình đã cắt (kể cả lần trước)
data = {k: v for k, v in cfg['reuse'].items() if os.path.exists(os.path.join(IMGROOT, v))}
data.update({k: f'words/{f}.webp' for k, f in FILE.items() if os.path.exists(os.path.join(IMGROOT, 'words', f + '.webp'))})
with open(DATA, 'w', encoding='utf-8') as fp:
    fp.write('/* Từ vựng trẻ em có hình vẽ (tools/tu-tre-em.py, đừng sửa tay): "<chủ đề>/<từ>" → đường dẫn trong /assets/img/ */\nwindow.WORD_IMG = '
             + json.dumps(dict(sorted(data.items())), ensure_ascii=False) + ';\n')
drawn = len(data) - len([k for k in data if k in cfg['reuse']])
print(f"WORD_IMG: {len(data)} từ có hình ({len([k for k in data if k in cfg['reuse']])} dùng lại Bé Mầm, {drawn}/{len(FILE)} hình vẽ mới).")
