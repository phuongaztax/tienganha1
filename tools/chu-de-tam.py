"""Cắt hình chủ đề Starters/Movers/Flyers lên web: python tools/chu-de-tam.py   (npm run chu-de-tam)

Đầu vào (không lên Git): ../image-chu-de/cd-1.png … Codex vẽ theo LENH-HINH-CHU-DE.md + de-bai-chu-de/cd-N.md.
Thứ tự ô và lưới đọc từ de-bai-chu-de/tam.json (npm run de-bai-chu-de).
Hình vẽ lại lẻ ở ../image-chu-de/le/<id chủ đề>.png, ghi đè hình cắt từ tấm.
Kết quả: public/assets/img/topics/<id chủ đề>.webp (256px) + data/chung/topic-img.js (TOPIC_IMG: id → 1). Cần Pillow.
Cách cắt lưới ở tools/cat_luoi.py.
"""
import json, os, sys
from PIL import Image
from cat_luoi import cells as grid, square

sys.stdout.reconfigure(encoding='utf-8')
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(os.path.dirname(ROOT), 'image-chu-de')
IMG = os.path.join(ROOT, 'public', 'assets', 'img', 'topics')
DATA = os.path.join(ROOT, 'public', 'assets', 'data', 'chung', 'topic-img.js')
cfg = json.load(open(os.path.join(ROOT, 'de-bai-chu-de', 'tam.json'), encoding='utf-8'))


have = set()
os.makedirs(IMG, exist_ok=True)


def save(key, im):
    sq = square(im, 256)
    if sq is None: return False
    sq.save(os.path.join(IMG, key + '.webp'), 'WEBP', quality=84); have.add(key)
    return True


for sh in cfg:
    src = os.path.join(SRC, sh['f'] + '.png')
    if not os.path.exists(src): print(f"{sh['f']}: chưa có ảnh"); continue
    print(f"{sh['f']}: {sum(save(k, c) for k, c in zip(sh['keys'], grid(src, sh['cols'], sh['rows'])))}/{len(sh['keys'])} hình")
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
