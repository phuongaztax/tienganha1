"""Cắt hình từ vựng A2 lên web: python tools/tu-a2.py   (npm run tu-a2)

Đầu vào (không lên Git): ../image-tu-a2/a2-N.png, Codex vẽ theo LENH-TU-A2.md + de-bai-tu-a2/<tấm>.md. Chạy lại được nhiều lần: tấm nào có ảnh thì cắt.
Thứ tự ô, lưới, danh sách dùng lại hình đã có (reuse) và từ trùng trong A2 (same) đọc từ de-bai-tu-a2/tam.json (npm run de-bai-tu-a2).
Hình vẽ lại lẻ ở ../image-tu-a2/le/<từ>.png (tên file giống cột files trong tam.json, bỏ "a2/"), ghi đè hình cắt từ tấm.
Kết quả: public/assets/img/words/a2/<từ>.webp (320px) + data/chung/word-img-a2.js (nối thêm vào WORD_IMG, nạp sau word-img-a1.js).
"""
import json, os, sys
from cat_luoi import cells as grid, square
from PIL import Image

sys.stdout.reconfigure(encoding='utf-8')
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(os.path.dirname(ROOT), 'image-tu-a2')
IMGROOT = os.path.join(ROOT, 'public', 'assets', 'img')
DATA = os.path.join(ROOT, 'public', 'assets', 'data', 'chung', 'word-img-a2.js')
cfg = json.load(open(os.path.join(ROOT, 'de-bai-tu-a2', 'tam.json'), encoding='utf-8'))
FILE = {k: f for s in cfg['sheets'] for k, f in zip(s['keys'], s['files'])}


def save(key, im):
    sq = square(im, 320)
    if sq is None: return False
    out = os.path.join(IMGROOT, 'words', FILE[key] + '.webp'); os.makedirs(os.path.dirname(out), exist_ok=True)
    sq.save(out, 'WEBP', quality=84)
    return True


done = 0
for sh in cfg['sheets']:
    src = os.path.join(SRC, sh['f'] + '.png')
    if not os.path.exists(src): continue
    n = sum(save(k, c) for k, c in zip(sh['keys'], grid(src, sh['cols'], sh['rows']))); done += 1
    print(f"{sh['f']}: {n}/{len(sh['keys'])} hình" + ('' if n == len(sh['keys']) else '  ← THIẾU, xem lại tấm này'))
LE = os.path.join(SRC, 'le')
for k, f in FILE.items():
    for ext in ('.png', '.jpg', '.jpeg', '.webp'):
        p = os.path.join(LE, f.split('/', 1)[1] + ext)
        if os.path.exists(p): save(k, Image.open(p).convert('RGB')); print(f'le: {k}'); break
data = {k: v for k, v in cfg['reuse'].items() if os.path.exists(os.path.join(IMGROOT, v))}
drawn = {k: f'words/{f}.webp' for k, f in FILE.items() if os.path.exists(os.path.join(IMGROOT, 'words', f + '.webp'))}
data.update(drawn)
data.update({k: data[s] for k, s in cfg['same'].items() if s in data})
with open(DATA, 'w', encoding='utf-8') as fp:
    fp.write('/* Từ vựng A2 có hình vẽ (tools/tu-a2.py, đừng sửa tay): "<chủ đề>/<từ>" → đường dẫn trong /assets/img/. Nạp sau word-img-a1.js. */\n'
             'window.WORD_IMG = Object.assign(window.WORD_IMG || {}, ' + json.dumps(dict(sorted(data.items())), ensure_ascii=False) + ');\n')
print(f"A2: {len(data)} từ có hình ({len([k for k in data if k in cfg['reuse']])} dùng lại, {len(drawn)}/{len(FILE)} hình vẽ mới, {done}/{len(cfg['sheets'])} tấm).")
