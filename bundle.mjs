// node bundle.mjs: packs skeleton/ into one HTML file that opens anywhere (images embedded).
import { readFileSync as r, writeFileSync, readdirSync } from 'node:fs';
const d = new URL('./skeleton/', import.meta.url), t = f => r(new URL(f, d), 'utf8');
const imgs = Object.fromEntries(readdirSync(new URL('img/', d)).filter(f => /^(front|logo|hero-\w+)\./.test(f)).map(f => [f.replace('.webp', ''), `data:image/webp;base64,${r(new URL('img/' + f, d), 'base64')}`]));
for (const f of readdirSync(new URL('img/p/', d))) imgs['p/' + f.replace('.webp', '')] = `data:image/webp;base64,${r(new URL('img/p/' + f, d), 'base64')}`;
for (const f of readdirSync(new URL('img/c/', d))) imgs['c/' + f.replace('.webp', '')] = `data:image/webp;base64,${r(new URL('img/c/' + f, d), 'base64')}`;
const html = t('index.html')
  .replace('<link rel="stylesheet" href="style.css">', () => `<style>${t('style.css')}</style>`)
  .replace('<script src="data.js"></script>', () => `<script>window.IMG=${JSON.stringify(imgs)};for(const k in IMG)IMG[k]=URL.createObjectURL(new Blob([Uint8Array.from(atob(IMG[k].split(',')[1]),c=>c.charCodeAt(0))],{type:'image/webp'}));</script><script>${t('data.js')}</script>`)
  .replace('<script src="products.js"></script>', () => `<script>${t('products.js')}</script>`)
  .replace('<script src="app.js"></script>', () => `<script>${t('app.js')}</script>`);
writeFileSync(new URL('./london-rock-two-looks.html', import.meta.url), html);
console.log((html.length / 1048576).toFixed(1) + ' MB');
