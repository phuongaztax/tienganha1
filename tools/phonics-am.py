"""Tạo file âm thanh cho khóa Phonics Easy bằng Kokoro (chạy trên máy, miễn phí).

Cần: pip install kokoro-onnx soundfile, cùng 2 file mô hình kokoro-v1.0.int8.onnx và voices-v1.0.bin
(https://github.com/thewh1teagle/kokoro-onnx/releases), đặt trong thư mục KOKORO_DIR.

  KOKORO_DIR=<thư mục mô hình> python tools/phonics-am.py

Kết quả:
  public/assets/audio/phonics/s-<chữ>.mp3  âm của từng chữ cái
  public/assets/audio/phonics/w-<từ>.mp3   từng từ trong bài, kể cả từ vô nghĩa
  public/assets/data/phonics/phonics-audio.js  danh sách file đã có (PH_AUDIO)
File đã có thì bỏ qua; muốn tạo lại thì xóa file đó.
"""
import json, os, re, subprocess, sys
import soundfile as sf
from kokoro_onnx import Kokoro

sys.stdout.reconfigure(encoding="utf-8")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'public', 'assets', 'audio', 'phonics')
DATA = os.path.join(ROOT, 'public', 'assets', 'data', 'phonics')
MD = os.environ.get('KOKORO_DIR', '.')
VOICE = os.environ.get('KOKORO_VOICE', 'af_heart')

js = r"global.window={};require(process.argv[1].replace(/phonics\.js$/,'phonics-lands.js'));require(process.argv[1]);require(process.argv[1].replace(/phonics\.js$/,'phonics-valley.js'));console.log(JSON.stringify({s:window.PH_SOUND,l:window.PH_LESSONS}))"
d = json.loads(subprocess.check_output(['node', '-e', js, os.path.join(DATA, 'phonics.js')], text=True, encoding='utf-8'))
S, LS = d['s'], d['l']

# Âm kéo dài được thì ngân dài, âm bật (b, d, g…) thêm ơ rất ngắn để nghe rõ
LONG = set('fslmnvzr')
def letter_ph(c):
    p = S[c][0]
    if c in 'aeiou': return p
    if c in LONG: return p * 3
    if c == 'x': return 'ks'
    return p + 'ə'

jobs = [('s-' + c, letter_ph(c), True, 0.75) for c in S]
words = set()
for les in LS.values():
    for it in les['items']:
        for w in it['w']: words.add((w[0], None))
        for f in it.get('fake', []):  # từ vô nghĩa: ghép âm từng chữ (c + v + c)
            words.add((f, ''.join(S[ch][0] for ch in f)))
for w, ph in sorted(words, key=lambda x: x[0]):
    jobs.append(('w-' + re.sub(r'[^a-z]', '', w.lower()), ph or w, bool(ph), 0.85))

os.makedirs(OUT, exist_ok=True)
k = Kokoro(os.path.join(MD, 'kokoro.onnx'), os.path.join(MD, 'voices.bin'))
made = 0
for name, text, is_ph, speed in jobs:
    f = os.path.join(OUT, name + '.mp3')
    if os.path.exists(f): continue
    samples, sr = k.create(text, voice=VOICE, speed=speed, lang='en-us', is_phonemes=is_ph)
    sf.write(f, samples, sr, format='MP3')
    made += 1
have = sorted(n[:-4] for n in os.listdir(OUT) if n.endswith('.mp3'))
with open(os.path.join(DATA, 'phonics-audio.js'), 'w', encoding='utf-8') as fp:
    fp.write('/* Tạo bằng tools/phonics-am.py, đừng sửa tay. */\nwindow.PH_AUDIO = ' + json.dumps(have) + ';\n')
print(f'Tạo mới {made} file, tổng {len(have)} file.')
