"""Cắt hình từ vựng A1 lên web: python tools/tu-a1.py   (npm run tu-a1)

Đầu vào (không lên Git): ../image-tu-a1/a1-N.png, Codex vẽ theo LENH-TU-A1.md + de-bai-tu-a1/<tấm>.md.
Thứ tự ô, lưới, danh sách dùng lại hình đã có (reuse) và từ trùng trong A1 (same) đọc từ de-bai-tu-a1/tam.json (npm run de-bai-tu-a1).
Hình vẽ lại lẻ ở ../image-tu-a1/le/<từ>.png (tên file giống cột files trong tam.json, bỏ "a1/"), ghi đè hình cắt từ tấm.
Ảnh ghép người dùng tự đưa (nhiều khung, có chữ giải thích) ở ../image-tu-a1/ghep/<tên>.png, vùng cắt khai báo trong GHEP, lưu 480px để đọc được chữ.
Kết quả: public/assets/img/words/a1/<từ>.webp (320px) + data/chung/word-img-a1.js (nối thêm vào WORD_IMG, nạp sau word-img.js).
"""
import json, os, sys
from cat_luoi import cells as grid, square
from PIL import Image

sys.stdout.reconfigure(encoding='utf-8')
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(os.path.dirname(ROOT), 'image-tu-a1')
IMGROOT = os.path.join(ROOT, 'public', 'assets', 'img')
DATA = os.path.join(ROOT, 'public', 'assets', 'data', 'chung', 'word-img-a1.js')
cfg = json.load(open(os.path.join(ROOT, 'de-bai-tu-a1', 'tam.json'), encoding='utf-8'))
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
        p = os.path.join(LE, f.split('/', 1)[1] + ext)
        if os.path.exists(p): save(k, Image.open(p).convert('RGB')); print(f'le: {k}'); break
# ảnh ghép: tên file → [(chủ đề/từ, (trái, trên, phải, dưới))]
def bang(topic, rows, other=None):
    """rows: [((trên, dưới), cột | None = cột hàng trước, (từ…))]; chủ đề mặc định topic, từ nằm ở chủ đề khác ghi trong other."""
    out, xs = [], None
    for (y0, y1), cols, words in rows:
        xs = cols or xs
        out += [((other or {}).get(w, topic) + '/' + w, (x0, y0, x1, y1)) for (x0, x1), w in zip(xs, words)]
    return out


C4 = ((4, 384), (388, 766), (770, 1150), (1154, 1533))
GHEP = {
    'mao-tu': [('dai-tu/this', (0, 0, 382, 512)), ('dai-tu/that', (392, 0, 779, 512)), ('dai-tu/these', (789, 0, 1163, 512)),
               ('dai-tu/those', (1172, 0, 1536, 512)), ('dai-tu/a', (0, 528, 492, 1014)), ('dai-tu/an', (503, 528, 965, 1014)),
               ('dai-tu/the', (975, 528, 1536, 1014))],
    # 12 đại từ: lưới 4 cột × 3 hàng dưới dải tiêu đề
    'dai-tu': [('dai-tu/' + w, (x0, y0, x1, y1)) for (y0, y1), row in zip(((104, 412), (420, 697), (703, 1018)), (('I', 'you', 'he', 'she'), ('it', 'we', 'they', 'me'), ('him', 'her', 'us', 'them')))
               for (x0, x1), w in zip(((4, 383), (389, 766), (771, 1149), (1154, 1533)), row)],
    # 9 từ để hỏi: lưới 3 × 3 dưới dải tiêu đề
    'tu-de-hoi': [('gioi-tu/' + w, (x0, y0, x1, y1)) for (y0, y1), row in zip(((104, 402), (408, 694), (700, 1020)), (('what', 'who', 'where'), ('when', 'why', 'how'), ('which', 'how many', 'how old')))
                  for (x0, x1), w in zip(((4, 504), (509, 1008), (1013, 1533)), row)],
    # 22 trạng từ (possible, extra thuộc Tính từ mở rộng): 3 hàng × 6 + hàng cuối 4, cột mỗi hàng lệch nhau
    'trang-tu': [(w if '/' in w else 'trang-tu/' + w, (x0, y0, x1, y1)) for (y0, y1), xs, row in (
        ((88, 342), ((4, 281), (285, 521), (525, 779), (783, 1028), (1032, 1285), (1289, 1533)), ('also', 'too', 'very', 'really', 'quite', 'just')),
        ((344, 584), ((4, 254), (258, 512), (516, 773), (777, 1041), (1045, 1289), (1293, 1533)), ('only', 'still', 'even', 'again', 'soon', 'later')),
        ((586, 828), ((4, 283), (287, 531), (535, 777), (781, 1043), (1047, 1303), (1307, 1533)), ('then', 'together', 'maybe', 'probably', 'quickly', 'hard')),
        ((830, 1020), ((70, 435), (439, 765), (769, 1121), (1125, 1483)), ('so', 'not', 'tinh-tu-2/possible', 'tinh-tu-2/extra')))
        for (x0, x1), w in zip(xs, row)],
    # 17 lượng từ: hàng 6 – 5 – 6
    'luong-tu': [('dai-tu/' + w, (x0, y0, x1, y1)) for (y0, y1), xs, row in (
        ((98, 402), ((4, 281), (285, 531), (535, 778), (782, 1031), (1035, 1286), (1290, 1533)), ('some', 'any', 'every', 'each', 'all', 'both')),
        ((408, 712), ((4, 302), (306, 598), (602, 898), (902, 1196), (1200, 1533)), ('other', 'another', 'many', 'much', 'a lot of')),
        ((718, 1018), ((4, 264), (268, 508), (512, 770), (774, 1026), (1030, 1280), (1284, 1533)), ('few', 'little', 'more', 'most', 'enough', 'else')))
        for (x0, x1), w in zip(xs, row)],
    # 8 từ sở hữu: lưới 4 × 2
    'so-huu': [('dai-tu/' + w, (x0, y0, x1, y1)) for (y0, y1), row in zip(((106, 542), (552, 1020)), (('my', 'your', 'his', 'its'), ('our', 'their', 'own', 'yourself')))
               for (x0, x1), w in zip(((4, 384), (388, 766), (770, 1148), (1152, 1533)), row)],
    'gioi-tu': bang('trang-tu', [
        ((88, 322), ((4, 310), (316, 614), (620, 918), (924, 1224), (1230, 1533)), ('into', 'out', 'up', 'down', 'over')),
        ((328, 556), None, ('through', 'across', 'around', 'away', 'above')),
        ((562, 786), None, ('below', 'outside', 'inside', 'opposite', 'upstairs')),
        ((792, 1020), None, ('downstairs', 'at', 'from', 'to', 'off'))], {'at': 'gioi-tu', 'from': 'gioi-tu', 'to': 'gioi-tu', 'off': 'a1-ox-01'}),
    'tu-noi': bang('trang-tu', [
        ((98, 406), ((4, 262), (266, 518), (522, 768), (772, 1026), (1030, 1282), (1286, 1533)), ('and', 'but', 'or', 'because', 'if', 'than')),
        ((412, 700), None, ('however', 'as', 'before', 'after', 'during', 'until')),
        ((706, 1020), None, ('about', 'for', 'by', 'of', 'with', 'without'))],
        {w: 'gioi-tu' for w in ('and', 'but', 'or', 'because', 'with')} | {'as': 'dai-tu'}),
    'thang': bang('thang-nam', [((104, 404), C4, ('January', 'February', 'March', 'April')), ((408, 694), C4, ('May', 'June', 'July', 'August')),
                                ((700, 1020), C4, ('September', 'October', 'November', 'December'))]),
    'thu-tan-suat': bang('trang-tu', [
        ((90, 418), ((4, 222), (226, 442), (446, 662), (666, 880), (884, 1098), (1102, 1316), (1320, 1533)), ('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday')),
        ((518, 766), C4, ('always', 'usually', 'often', 'sometimes')), ((772, 1020), C4, ('never', 'ever', 'once', 'twice'))],
        {d: 'thoi-gian' for d in ('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday')}),
    'so-dem': bang('so-dem', [
        ((90, 340), ((4, 178), (184, 352), (356, 524), (528, 696), (700, 864), (868, 1034), (1038, 1200), (1204, 1368), (1372, 1533)),
         ('eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen')),
        ((350, 636), ((4, 200), (206, 386), (392, 572), (578, 762), (768, 952), (958, 1142), (1148, 1334), (1340, 1533)),
         ('twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety')),
        ((648, 1018), ((4, 328), (334, 632), (638, 994), (1000, 1533)), ('hundred', 'thousand', 'million', 'number'))],
        {w: 'thang-nam' for w in ('thirteen', 'fourteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'sixty', 'seventy', 'eighty', 'ninety', 'million')})
        + [('van-phong/number', (1000, 648, 1533, 1018))],
    'so-thu-tu': bang('thang-nam', [((108, 546), ((4, 388), (394, 770), (776, 1150), (1156, 1533)), ('first', 'second', 'third', 'fourth')),
                                    ((556, 1018), None, ('fifth', 'last', 'next', 'quarter'))], {'first': 'so-dem', 'second': 'so-dem'}),
    'bat-dinh': bang('dai-tu', [((100, 402), ((4, 392), (398, 774), (780, 1158), (1164, 1533)), ('everyone', 'everybody', 'everything', 'someone')),
                                ((410, 708), None, ('somebody', 'something', 'anyone', 'anything')),
                                ((714, 1018), None, ('nobody', 'nothing', 'no one', 'thing'))], {'no one': 'a1-ox-01'}),
    'dong-tu': bang('dong-tu-1', [
        ((92, 392), ((4, 262), (266, 516), (520, 770), (774, 1022), (1026, 1278), (1282, 1533)), ('be', 'have', 'do', 'know', 'think', 'understand')),
        ((400, 690), None, ('need', 'get', 'use', 'can', 'try', 'let')),
        ((698, 1018), ((4, 308), (312, 614), (618, 922), (926, 1228), (1232, 1533)), ('mean', 'meaning', 'have to', 'main', 'final'))],
        {'get': 'dong-tu-2', 'use': 'dong-tu-2', 'can': 'dong-tu-2', 'try': 'dong-tu-2', 'let': 'dong-tu-3', 'mean': 'giao-tiep-y-kien',
         'meaning': 'giao-tiep-y-kien', 'have to': 'a1-ox-01', 'main': 'tinh-tu-2', 'final': 'tinh-tu-2'}),
    'ngon-ngu': bang('quoc-gia', [((96, 540), ((4, 388), (392, 770), (774, 1152), (1156, 1533)), ('English', 'Vietnamese', 'American', 'Chinese')),
                                  ((548, 1018), ((4, 520), (524, 1012), (1016, 1533)), ('Japanese', 'Korean', 'French'))], {'Vietnamese': 'truong-hoc'})
        + [('truong-hoc/English', (4, 96, 388, 540))],
    'giao-tiep': bang('trang-tu', [((96, 556), ((4, 516), (520, 1016), (1020, 1533)), ('OK', 'Mr', 'Mrs')), ((562, 1018), None, ('yeah', 'oh', 'hey'))],
                      {'OK': 'chao-hoi', 'Mr': 'chao-hoi', 'Mrs': 'chao-hoi'}),
}
ghep = {}
for name, boxes in GHEP.items():
    p = os.path.join(SRC, 'ghep', name + '.png')
    if not os.path.exists(p): continue
    im = Image.open(p).convert('RGB')
    for k, box in boxes:
        f = 'a1/' + k.split('/', 1)[1].replace(' ', '-').lower()
        out = os.path.join(IMGROOT, 'words', f + '.webp')
        square(im.crop(box), 480).save(out, 'WEBP', quality=86)
        ghep[k] = f'words/{f}.webp'
    print(f'ghep/{name}: {len(boxes)} hình')
data = {k: v for k, v in cfg['reuse'].items() if os.path.exists(os.path.join(IMGROOT, v))}
drawn = {k: f'words/{f}.webp' for k, f in FILE.items() if os.path.exists(os.path.join(IMGROOT, 'words', f + '.webp'))}
data.update(drawn)
data.update(ghep)
data.update({k: data[s] for k, s in cfg['same'].items() if s in data})
with open(DATA, 'w', encoding='utf-8') as fp:
    fp.write('/* Từ vựng A1 có hình vẽ (tools/tu-a1.py, đừng sửa tay): "<chủ đề>/<từ>" → đường dẫn trong /assets/img/. Nạp sau word-img.js. */\n'
             'window.WORD_IMG = Object.assign(window.WORD_IMG || {}, ' + json.dumps(dict(sorted(data.items())), ensure_ascii=False) + ');\n')
print(f"A1: {len(data)} từ có hình ({len([k for k in data if k in cfg['reuse']])} dùng lại, {len(drawn)}/{len(FILE)} hình vẽ mới, {len(ghep)} từ ảnh ghép).")
