"""python covers.py: turns Hero images/Finished/*.png into site images.
img/c/<id>.webp   full cover, for headers, tiles and the menu
img/c/s-<id>.webp small cover, for small tiles
Covers are never cropped: the page shows them whole, at 3:2."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image
W = Path(__file__).resolve().parent; SRC = W.parent / 'Hero images' / 'Finished'; OUT = W / 'skeleton/img/c'; OUT.mkdir(exist_ok=True)
def cover(f):
    im = Image.open(f).convert('RGB')
    for pre, w, q in (('', 1400, 78), ('s-', 720, 78)):
        c = im.copy(); c.thumbnail((w, w), Image.LANCZOS); c.save(OUT / f'{pre}{f.stem}.webp', quality=q, method=6)
with ThreadPoolExecutor() as ex: list(ex.map(cover, [f for f in SRC.glob('*.png') if not f.stem.endswith('-hero')]))
# Fandom home hero: drop fandom-hero.png into Finished to replace the stand-in
h = next(SRC.glob('fandom-hero.*'), SRC / 'convention-outfits.png'); im = Image.open(h).convert('RGB'); im.thumbnail((1920, 1920), Image.LANCZOS); im.save(W / 'skeleton/img/hero-fandom.webp', quality=82, method=6)
for h in SRC.glob('fashion-hero.*'): im = Image.open(h).convert('RGB'); im.thumbnail((1920, 1920), Image.LANCZOS); im.save(W / 'skeleton/img/hero-fashion.webp', quality=82, method=6)
# The Bold look: Hero images/Bold look/*.png. Wide ones become b-<id>, square ones q-<id>.
BOLD = SRC.parent / 'Bold look'
def bold(f):
    im = Image.open(f).convert('RGB'); n = f.stem
    if n.endswith('-hero'): im.thumbnail((1920, 1920), Image.LANCZOS); im.save(W / f"skeleton/img/hero-bold{n.removesuffix('-hero')}.webp", quality=82, method=6); return
    n = 'q-' + n.removeprefix('square-') if n.startswith('square-') else 'b-' + n
    for pre, w in (('', 1300), ('s-', 640)): c = im.copy(); c.thumbnail((w, w), Image.LANCZOS); c.save(OUT / f'{pre}{n}.webp', quality=74, method=6)
with ThreadPoolExecutor() as ex: list(ex.map(bold, BOLD.glob('*.png')))
fs = list(OUT.glob('*.webp')); print(len(fs), 'images', round(sum(f.stat().st_size for f in fs) / 1048576, 1), 'MB')
