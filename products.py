# python products.py: turns "Finished product photos/ready" + product-captions.csv into skeleton/products.js and skeleton/img/p/*.webp
# A product only shows on the site once it has a row in C below. First word = the collection it lives in, the rest = other collections.
import csv, json, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image
W = Path(__file__).resolve().parent; S = W / 'skeleton'; F = W.parent / 'Finished product photos'
C = '''
1 band-tees punk-tees punk concert-outfits
2 band-tees metal-tees metal concert-outfits
3 film-tees film-tv godzilla
4 band-tees metal-tees metal classic-rock concert-outfits
5 band-tees classic-rock-tees classic-rock led-zeppelin concert-outfits
6 anime-tees one-piece convention-outfits gifts-for-anime-fans
7 horror-tees film-tees horror halloween
8 anime-tees convention-outfits gifts-for-anime-fans
9 band-tees hip-hop-tees concert-outfits
10 band-tees hip-hop-tees concert-outfits
11 band-tees metal-tees metal concert-outfits
12 band-tees classic-rock-tees classic-rock the-tragically-hip concert-outfits
13 band-tees metal-tees metal concert-outfits
14 band-tees punk-tees punk concert-outfits
15 tie-dye-tees band-tees classic-rock-tees classic-rock concert-outfits
16 tie-dye-tees band-tees classic-rock-tees classic-rock concert-outfits
18 tie-dye-tees band-tees classic-rock-tees classic-rock concert-outfits
19 tie-dye-tees band-tees classic-rock-tees classic-rock led-zeppelin concert-outfits
20 tie-dye-tees band-tees classic-rock-tees classic-rock ac-dc concert-outfits
22 tie-dye-tees band-tees classic-rock-tees classic-rock concert-outfits
23 band-tees classic-rock-tees classic-rock concert-outfits
24 band-tees classic-rock
25 band-tees metal-tees metal classic-rock concert-outfits
26 band-tees classic-rock concert-outfits
27 film-tees horror film-tv halloween
28 film-tees horror film-tv
29 film-tees horror film-tv halloween
30 band-tees punk-tees emo my-chemical-romance concert-outfits
32 band-tees punk-tees emo my-chemical-romance concert-outfits
33 band-tees classic-rock-tees classic-rock concert-outfits
34 band-tees classic-rock-tees classic-rock concert-outfits
35 band-tees classic-rock-tees classic-rock concert-outfits
36 band-tees classic-rock-tees classic-rock concert-outfits
37 band-tees punk-tees punk bad-brains concert-outfits
38 band-tees punk-tees punk skate concert-outfits
39 band-tees classic-rock concert-outfits
40 film-tees film-tv
106 pants in-house-clothing punk
108 pants in-house-clothing punk
109 pants in-house-clothing punk
110 skirts punk goth
111 skirts goth punk
312 anime-plush kawaii-plush kawaii kuromi gifts-for-anime-fans
313 pokemon-plush gaming-plush pokemon gaming gifts-for-gamers gifts-for-anime-fans
314 anime-plush sailor-moon kawaii gifts-for-anime-fans
315 anime-plush sailor-moon kawaii gifts-for-anime-fans
316 kawaii-plush kawaii hello-kitty
318 pokemon-plush gaming-plush pokemon gaming gifts-for-gamers gifts-for-anime-fans
320 anime-plush sailor-moon kawaii gifts-for-anime-fans
321 anime-plush kawaii gifts-for-anime-fans
322 kawaii-plush anime-plush kawaii kuromi
323 kawaii-plush kawaii
324 kawaii-plush kawaii
325 anime-plush gifts-for-anime-fans
326 anime-plush gifts-for-anime-fans
327 anime-plush naruto gifts-for-anime-fans
328 anime-figures sailor-moon gifts-for-anime-fans desk-and-bedroom
329 anime-figures sailor-moon gifts-for-anime-fans desk-and-bedroom
330 gifts friday-the-13th horror film-tv desk-and-bedroom
331 gifts hello-kitty kawaii
332 gifts hello-kitty kawaii
333 gifts kawaii
334 gifts kuromi kawaii
335 gifts gaming gifts-for-gamers desk-and-bedroom
336 gifts gifts-for-anime-fans desk-and-bedroom
395 pants punk goth
396 pants goth
397 pants punk goth
398 pants punk goth
399 pants goth punk
400 pants punk
475 tie-dye-tees band-tees classic-rock-tees classic-rock concert-outfits
'''
tags = {f'LR-{int(a):03}': b for a, *b in (l.split() for l in C.strip().splitlines())}
rows = {r['product_id']: r for r in csv.DictReader(open(F / 'product-captions.csv', encoding='utf-8-sig'))}
files = {}
for f in sorted((F / 'ready').glob('*.jpg')): files.setdefault(f.name[:6], []).append(f)
missing = sorted(set(files) - set(tags)); extra = sorted(set(tags) - set(files))
if missing or extra: sys.exit(f'No collection set for: {missing}. Listed but no photo: {extra}')
out = S / 'img' / 'p'; out.mkdir(parents=True, exist_ok=True); jobs = []; P = []
for i in sorted(files):
    v = sorted(files[i], key=lambda f: '_front' not in f.name); n = [f"{i.lower()}-{f.stem.rsplit('_', 1)[1]}" for f in v]; jobs += zip(v, n)
    P.append({'id': i.lower(), 'name': rows[i]['title'], 'text': rows[i]['caption'], 'in': tags[i], 'img': n})
def conv(j):
    im = Image.open(j[0]).convert('RGB'); im.thumbnail((1000, 1000), Image.LANCZOS); im.save(out / f'{j[1]}.webp', quality=82, method=6)
with ThreadPoolExecutor(4) as ex: list(ex.map(conv, jobs))
(S / 'products.js').write_text('// Made by products.py. Edit the captions CSV or the list in that script, not this file.\nconst PRODUCTS = ' + json.dumps(P, ensure_ascii=False, indent=1) + ';\n', encoding='utf-8')
print(len(P), 'products,', len(jobs), 'photos,', round(sum(f.stat().st_size for f in out.glob('*.webp')) / 1e6, 1), 'MB')
