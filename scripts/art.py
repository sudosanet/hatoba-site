# Pixel art for the site, drawn with the Hatoba sample game's own tools (CC0): a ground strip and the character sheets.
# Usage: python3 scripts/art.py [path to the hatoba repo, default ../hatoba]
import pathlib, shutil, sys

hatoba = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '../hatoba').resolve()
tools = hatoba / 'Samples/HatobaSample/tools'
sys.path.insert(0, str(tools))
from png import Img  # noqa: E402
from art import grass, flowers, tree, bush, fence, rock, sign  # noqa: E402

out = pathlib.Path(__file__).resolve().parent.parent / 'public/img'
out.mkdir(parents=True, exist_ok=True)

# 1 dot = 1 px; the page scales it up with image-rendering: pixelated. Repeats horizontally.
W = 24
strip = Img(16 * W, 32)
for i in range(W):
    strip.blit(grass(i), i * 16, 16)
    if i % 3 == 1: strip.blit(flowers(i), i * 16, 16)
props = {2: tree(), 6: bush(), 9: fence(), 10: fence(), 13: tree(), 15: rock(), 18: sign(), 21: tree(), 22: bush()}
for i, img in props.items():
    strip.blit(img, i * 16, 32 - img.h if img.h > 16 else 8)
strip.save(out / 'ground.png')

# Pixel confetti for the purple hero: a few 2x2 dots in the App Store palette on a transparent 64x64 tile.
import random
rnd = random.Random(7)
conf = Img(64, 64)
for _ in range(9):
    x, y = rnd.randrange(0, 62), rnd.randrange(0, 62)
    c = rnd.choice(['#ffd45a', '#ff7aa8', '#62d8ec', '#ffffff'])
    conf.rect(x, y, 2, 2, (int(c[1:3], 16), int(c[3:5], 16), int(c[5:7], 16), 255))
conf.save(out / 'confetti.png')

for name in ['Ren', 'Mio', 'Cat', 'Aki']:
    shutil.copy(hatoba / f'Samples/HatobaSample/img/characters/${name}.png', out / f'{name.lower()}.png')
print('ok', out)
