// London Rock skeleton: renders every page type from data.js. Addresses here (#/c/...) are placeholders, not the final URLs.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
const root = document.documentElement;
let region = store.get('lr.region') || 'ca';
let mode = store.get('lr.mode') === 'fandom' ? 'fandom' : 'fashion';

// The same page, worded for each market.
const REGION = {
  ca: { Jewelry: 'Jewelry', jewelry: 'jewelry', Pants: 'Pants', Beanies: 'Toques', 30: 'C$30', cur: 'C$', ship: 'Ships across Canada and to the UK' },
  uk: { Jewelry: 'Jewellery', jewelry: 'jewellery', Pants: 'Trousers', Beanies: 'Beanies', 30: '£20', cur: '£', ship: 'Ships to the UK from Canada' },
};
const L = s => s.replace(/\{(\w+)\}/g, (_, k) => REGION[region][k] ?? k);
const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5l3.1 7.2 7.9.7-6 5.1 1.8 7.7L12 18.1l-6.8 4.1L7 14.5 1 9.4l7.9-.7z"/></svg>';
const SIGN = `London${STAR}Rock`;
const note = t => `<p class="note">${t}</p>`;
const img = (n, alt = '', x = 'loading="lazy"') => `<img src="${(window.IMG && IMG[n]) || `img/${n}.webp`}" alt="${alt}" ${x}>`;
// Branded covers, always whole.
const cover = (id, alt = '', small = false) => `<span class="pic${id.startsWith('q-') ? ' sq' : ''}">${img(`c/${small ? 's-' : ''}${id}`, alt, `width="${id.startsWith('q-') ? 1024 : 1536}" height="1024" loading="lazy"`)}</span>`;
// ?look=dark or ?look=bold opens one version directly; otherwise the chooser comes first.
const asked = new URLSearchParams(location.search).get('look');
let look = ['dark', 'bold'].includes(asked) ? asked : store.get('lr.look') || '';
const bold = () => look === 'bold';
const darkOf = i => COVERS.includes(i.id) ? i.id : HEAD[i.id] || (i.dept && (HEAD[i.dept.id] || i.dept.id)) || (i.kind ? 'pins-panel' : i.id);
function coverOf(i) {
  if (!i.dept && !i.kind && !i.kids) i = find(i.id) || i; // bare entries do not say which tab they are on
  const f = worldOf(i) === 'fandom';
  if (bold()) for (const x of [i.id, ...(f && HEAD[i.id] && !BOLD.includes(i.id) && !BHEAD[i.id] ? [] : [i.dept && i.dept.id]), ...(f ? [] : [i.kind === 'brand' ? 'footwear' : 'band'])]) {
    if (BSQ.includes(x)) return 'q-' + x;
    if (BOLD.includes(x)) return 'b-' + x;
    if (BHEAD[x]) return 'b-' + BHEAD[x];
  }
  return darkOf(i);
}
// The product that stands for a narrow collection. No product photo yet means no picture.
const thumb = i => { const p = PRODUCTS.find(x => x.id === 'lr-' + LEAD[i.id]); return p ? pimg(p.img[0], '') : ''; };
const ptile = i => `<a href="#/c/${i.id}">${thumb(i)}<b>${L(i.name)}</b></a>`;
const ctile = (i, small = true) => `<a class="ct" href="#/c/${i.id}">${cover(coverOf(i), '', small)}<b>${L(i.name)}</b></a>`;
const LABEL = `<div class="label" role="img" aria-label="London Rock Originals woven label, since 1991"><span class="sign">${SIGN}</span><span>Originals</span><span>London, Ontario. Since 1991</span></div>`;
const ALL = [...FASHION, ...FANDOM], depts = () => mode === 'fandom' ? FANDOM : FASHION;
const worldOf = i => i.world || (FANDOM.includes(i.dept) || FANDOM.some(d => d.id === i.id) ? 'fandom' : 'fashion');
const items = () => [...ALL.flatMap(d => [{ ...d, hub: true, ok: true }, ...d.kids.map(k => ({ ...k, dept: d }))]),
  ...STYLES.map(s => ({ ...s, kind: 'style' })), ...WORLDS.map(s => ({ ...s, kind: 'world', world: 'fandom' })),
  ...OCC_FASHION.map(s => ({ ...s, kind: 'occasion' })), ...OCC_FANDOM.map(s => ({ ...s, kind: 'occasion', world: 'fandom' })),
  ...BANDS.map(b => ({ id: slug(b), name: b, ok: true, kind: 'band' })), ...BRANDS.map(b => ({ id: slug(b), name: b, ok: true, kind: 'brand' })), ...FANDOMS.map(b => ({ id: slug(b), name: b, ok: true, kind: 'fandom', world: 'fandom' }))];
const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const find = id => items().find(i => i.id === id);
const a = (i, cls = '') => `<a href="#/${i.page || (HELP.includes(i) || COMPANY.includes(i) ? 'i' : 'c')}/${i.id}"${cls && ` class="${cls}"`}>${L(i.name)}</a>`;
const lis = l => l.map(i => `<li>${a(i)}</li>`).join('');

// Real products, from products.js. A collection shows its own; a department shows everything beneath it.
const pimg = (n, alt, lazy = true) => `<span class="ph">${img('p/' + n, alt.replace(/"/g, '&quot;'), `width="1000" height="1000"${lazy ? ' loading="lazy"' : ''}`)}</span>`;
const inC = i => PRODUCTS.filter(p => p.in.some(t => t === i.id || (i.kids && i.kids.some(k => k.id === t))));
const cards = l => `<div class="grid">${l.map(p => `<a class="tile" href="#/p/${p.id}">${pimg(p.img[0], '')}<b>${L(p.name.replace('Pants', '{Pants}')).replace('T-Shirt', '<span class="nb">T-Shirt</span>')}</b><small>Price to set</small></a>`).join('')}</div>`;
const pick = ids => ids.map(n => PRODUCTS.find(p => p.id === 'lr-' + n)).filter(Boolean);
const NEW = { fashion: ['012', '108', '018', '110', '037', '395', '020', '034'], fandom: ['322', '006', '329', '334', '313', '007', '320', '335'] };
const faq = l => `<div class="faq">${l.map(([q, x]) => `<details><summary>${q}</summary><p>${x}</p></details>`).join('')}</div>`;
const wall = d => `<div class="wall">${d.map(x => `<a href="#/c/${x.id}">${cover(coverOf(x))}<span class="cap"><b>${L(x.name)}</b><small>${x.kids.length} collections</small></span></a>`).join('')}</div>`;
// Band and fandom names set like a gig poster: three on top, a second line, then everyone else.
const TOP = { fashion: ['Led Zeppelin', 'The Tragically Hip', 'Rush', 'Bad Brains', 'Iron Maiden', 'Johnny Cash', 'Wu-Tang Clan', 'My Chemical Romance'], fandom: ['Pokémon', 'Dragon Ball', 'Sailor Moon', 'One Piece', 'Naruto', 'Hello Kitty', 'Marvel', 'Harry Potter'] };
function bill() {
  const f = mode === 'fandom', all = f ? FANDOMS : BANDS, top = TOP[mode];
  const line = (l, c) => `<ul class="${c}">${l.map(b => `<li><a href="#/c/${slug(b)}">${b}</a></li>`).join('')}</ul>`;
  return `<div class="bill"><h2>Find your ${f ? 'fandom' : 'band'}</h2>${line(top.slice(0, 3), 'b1')}${line(top.slice(3), 'b2')}${line(all.filter(b => !top.includes(b)), 'b3')}<p>202 Dundas Street, London, Ontario. Since 1991.</p></div>`;
}

function visit() {
  return `<section class="sec in" id="visit">${note('<b>Local proof.</b> Real address, phone and hours from the current website, with name and phone together everywhere. This helps the shop rank locally and supports in-store pickup in Google listings.')}
  <div class="visit">${img('front', 'The London Rock shopfront at 202 Dundas Street, London, Ontario')}<div><h2>On Dundas Street since 1991</h2>
  <p class="lede">London Rock has kept alternative, punk and rock alive in downtown London, Ontario since 1991. Come and try it on.</p>
  <dl class="facts"><div><dt>Address</dt><dd>202 Dundas St, London, Ontario N6A 1G7</dd></div><div><dt>Phone</dt><dd><a href="tel:+15194322608">(519) 432-2608</a></dd></div><div><dt>Mon to Sat</dt><dd>11 am to 7 pm</dd></div><div><dt>Sunday</dt><dd>12 pm to 5 pm</dd></div></dl>
  <div class="cta"><a class="btn line" href="#/i/visit">Plan a visit</a></div></div></div></section>`;
}
const rewards = () => `<section class="rewards"><div class="in"><div>${note('<b>Rewards.</b> One balance across the shop, conventions and the website. Earning rates stay off the page until the margins are checked.')}
  <h2>One card for the shop, the stand and the site</h2><p>Save London Rock Rewards to Apple Wallet or Google Wallet. Earn in store, at conventions and online, then spend it in any of them.</p>
  <div class="cta"><a class="btn white" href="#/i/rewards">Get the card</a></div></div>
  <div class="pass" aria-hidden="true"><div class="row"><span class="sign">${SIGN}</span><span>Rewards</span></div><div><span class="bal">${REGION[region].cur}0.00</span><div class="row"><span>Balance</span><span>Member name</span></div></div></div></div></section>`;

const pages = {
  home() {
    const f = mode === 'fandom';
    const mast = `<div class="mast" aria-hidden="true"><span class="sign">${SIGN}</span></div>`;
    const hero = `<section class="fascia">${mast}<div class="in"><h1>${f ? 'Plush, pins and anime merch for every obsession' : `Alternative clothing, band tees and body ${L('{jewelry}')}`}</h1><div>${note(f ? '<b>Fandom tab.</b> Same sign and same page order as Fashion, so the two read as one brand. Anime leads its own department, because that is the word people search.' : '<b>Fashion tab.</b> The real shopfront: sign, red strip, window. The main heading says what is sold, for Google.')}<p>${f ? 'The other half of London Rock, the independent shop for the bold and different in London, Ontario since 1991.' : 'The independent shop for the bold and different in London, Ontario since 1991.'}</p>
        <div class="cta">${f ? '<a class="btn black" href="#/c/plush">Shop plush</a><a class="btn line" href="#/c/anime">Shop anime</a>' : '<a class="btn red" href="#/c/band-tees">Shop band tees</a><a class="btn line" href="#/c/clothing">Shop clothing</a>'}</div></div></div></section>`;
    const rib = (f ? ['plush', 'enamel-pins', 'character-patches', 'comic-tees', 'music-posters'] : ['band-tees', 'clothing', 'platform-boots', 'body', 'originals']).map(find).map(i => `<li>${a(i)}</li>`).join('');
    const ribbon = `<nav class="ribbon" aria-label="Popular departments"><div class="in"><ul>${rib}</ul></div></nav>`;
    return hero + ribbon + `<div class="window">${f && bold() ? img('hero-boldfandom', 'Two friends laughing beside a mountain of plush toys, one hugging a giant Kuromi and one holding up Pikachu', 'width="1672" height="941" fetchpriority="high"') : f ? img('hero-fandom', 'Three friends at an anime convention in a One Piece T-shirt and straw hat, a printed face mask, and a Naruto Akatsuki backpack', 'width="1536" height="1024" fetchpriority="high"') : bold() ? img('hero-boldfashion', 'Five regulars outside the London Rock shop on Dundas Street, one of them sprinting to get into the photo', 'width="1672" height="941" fetchpriority="high"') : img('hero-fashion', 'Two people backstage in London Rock clothing: a leather vest with embroidered skulls and red tartan bondage pants, and a tartan buckle skirt with a net trim', 'width="1672" height="941" fetchpriority="high"')}</div>` + `
      <section class="sec in">${note(`<b>Shop by type.</b> ${depts().length} departments on this tab. Each opens a hub page that links down to its narrow collections.`)}
        <div class="head"><h2>Pick a wall</h2><a class="more" href="#/i/map">See every collection</a></div>${wall(depts())}</section>
      ${f ? '' : `<section class="origin"><div class="in"><div class="collar">${cover('originals-collar')}${LABEL}</div><div class="tx">${note('<b>Originals.</b> The shop\'s own line gets its own woven label. The same label can be sewn into the jackets, printed on swing tags and used on the wallet card. No other retailer can copy these pages, so they get real detail.')}<h2>Our name is sewn into these</h2><p class="lede">London Rock Originals: premium leather jackets and vests, hand-crafted spike bracelets and in-house designs.</p><ul class="rows">${lis(FASHION.find(d => d.id === 'originals').kids)}</ul></div></div></section>`}
      ${bold() && !f ? `<section class="snaps"><div class="in"><div class="head"><h2>Wear it anywhere</h2></div><div class="sn">${SNAPS.map(find).map(i => `<a class="ct" href="#/c/${i.id}">${cover('q-' + i.id)}<b>${L(i.name)}</b></a>`).join('')}</div></div></section>` : ''}
      <section class="sec in"><div class="head"><h2>New in</h2><a class="more" href="#/c/${f ? 'plush' : 'band-tees'}">Shop ${f ? 'plush' : 'band tees'}</a></div>${cards(pick(NEW[mode]))}</section>
      <section class="sec in">${note(f ? '<b>Worlds and occasions.</b> The way fans sort themselves, and the reason they are buying. Each one is its own collection page.' : '<b>Scenes and occasions.</b> How these shoppers search, and why they are buying today. Each one is its own collection page. Occasions catch intent that plain categories miss, a point from Edward Sturm\'s e-commerce episodes.')}
        <div class="head"><h2>${f ? 'What are you a fan of?' : 'What are you into?'}</h2></div><div class="doors n${(f ? WORLDS : STYLES).length}">${(f ? WORLDS : STYLES).map(s => ctile(s, false)).join('')}</div></section>
      <section class="sec in"><div class="head"><h2>${f ? 'Buying for someone?' : 'Dressing for something?'}</h2></div><div class="occ">${(f ? OCC_FANDOM : OCC_FASHION).map(s => ctile(s, false)).join('')}</div></section>
      <section class="sec in">${note(`<b>${f ? 'Fandoms' : 'Bands'}, set like a gig poster.</b> ${f ? 'Fandom pages catch searches like "Dragon Ball backpack".' : 'Band pages catch searches like "Rush t-shirt".'} Every name is a real link. The shop picks who headlines.`)}${bill()}</section>`
      + rewards() + visit()
      + `<section class="sec in">${note('<b>Reviews and questions.</b> Three named Google reviews, then the questions staff answer most. Both feed AI answers.')}<div class="two-col"><div><h2>What customers say</h2><div class="slot" style="margin-top:20px"><b>Slot:</b> three Google reviews with the reviewer's name and city.</div></div>
      <div><h2>Quick answers</h2><div style="margin-top:14px">${faq([['Where is London Rock?', 'London Rock is at 202 Dundas Street in downtown London, Ontario, Canada. Call (519) 432-2608.'], ['Do you ship to the UK?', 'Slot. Delivery times, cost, VAT and duties once the UK plan is set.'], ['Can I collect my order from the shop?', 'Slot for the shop to confirm.']])}</div></div></div></section>`;
  },

  c(id) {
    const i = find(id); if (!i) return pages.missing();
    const c = COPY[id], d = i.dept, w = worldOf(i), name = c ? c.h1 : i.kind === 'fandom' || i.kind === 'world' ? `${i.name} Merch & Gifts` : i.kind === 'band' ? `${i.name} T-Shirts & Merch` : i.kind === 'style' ? `${i.name} Clothing & Accessories` : L(i.name);
    const sub = i.hub ? i.kids : c ? c.sub.map(find) : d ? d.kids.filter(k => k.id !== id) : w === 'fandom' ? ['plush', 'anime-bags', 'enamel-pins', 'character-patches', 'posters'].map(find) : i.kind === 'style' || i.kind === 'occasion' ? ['band-tees', 'hoodies-sweaters', 'platform-boots', 'chains', 'band-patches'].map(find) : i.kind === 'brand' ? ['platform-boots', 'skate-shoes', 'pants'].map(find) : ['band-tees', 'band-hoodies', 'music-posters', 'band-patches'].map(find);
    const next = (c ? c.next : (w === 'fandom' ? ['plush', 'enamel-pins', 'anime-bags', 'gifts-under-30'] : ['band-tees', 'platform-boots', 'band-patches', 'leather-jackets']).filter(x => x !== id)).map(find);
    const low = name.toLowerCase(), stock = inC(i);
    return `<div class="in"><nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a> / ${d ? `<a href="#/c/${d.id}">${L(d.name)}</a> / ` : ''}<span aria-current="page">${name}</span></nav>
      ${note(`<b>${i.hub ? 'Department hub' : 'Collection page'}.</b> The opening answers the search in about 40 words, so Google and ChatGPT can quote it. ${i.hub ? 'Links down to every narrow collection.' : 'Links up to its department and across to related collections.'}`)}
      ${i.hold ? `<p class="slot" style="margin-bottom:20px"><b>On hold:</b> ${i.hold}</p>` : ''}${!i.ok ? '<p class="slot" style="margin-bottom:20px"><b>To confirm:</b> proposed collection. Only build it if the shop stocks enough to fill the page.</p>' : ''}
      <header class="c-head"><div><h1>${name}</h1>${c ? `<p class="lede">${c.intro}</p>` : `<div class="slot" style="margin-top:16px"><b>Opening answer, about 40 words:</b> what ${low} London Rock stocks, who it suits, real brands or bands, and where it ships.</div>`}</div>${cover(coverOf(i))}</header>
      <nav class="chips" aria-label="Related collections">${sub.map(k => `<a href="#/c/${k.id}">${thumb(k)}<span>${L(k.name)}</span></a>`).join('')}</nav>
      ${note('<b>Filters.</b> These help people browse. Only combinations people actually search for become their own page; the rest stay out of Google.')}
      <div class="tools">${(w === 'fandom' ? ['Fandom', 'Character', 'Type', 'Price'] : ['Size', 'Colour', 'Scene', 'Price']).map(f => `<select aria-label="${f}"><option>${f}</option></select>`).join('')}<span class="n">${stock.length ? `${stock.length} product${stock.length > 1 ? 's' : ''}` : 'Products to come'}</span></div>
      ${stock.length ? cards(stock) : `<p class="slot"><b>No products here yet.</b> They go in once this collection is photographed.</p><h2 class="alt">In the shop now</h2>${cards((d && inC(d).length ? inC(d) : pick(NEW[w])).slice(0, 4))}`}</div>
      <section class="sec in prose">${note('<b>Buying help under the products.</b> Useful copy sits below the grid so it never pushes products down. Unique on every page, no filler.')}
        <div class="two-col">${(c ? c.body : [[`How to choose ${low}`, 'slot'], ['Sizing and fit', 'slot']]).map(([h, p]) => `<div><h2>${h}</h2>${p === 'slot' || p.startsWith('Slot') ? `<div class="slot">${p === 'slot' ? '<b>Slot:</b> the advice staff give in the shop, in plain words.' : p.replace(/^Slot/, '<b>Slot</b>')}</div>` : `<p>${p}</p>`}</div>`).join('')}</div></section>
      <section class="sec in"><div class="two-col"><div><h2>Goes with</h2><ul class="rows" style="margin-top:18px">${lis(next)}</ul></div><div><h2>Questions about ${low}</h2><div style="margin-top:12px">${faq(c ? c.faq : [['Question customers ask most', 'Slot. Answer first, under 110 words.'], ['Delivery and returns question', 'Slot.'], ['Sizing question', 'Slot.']])}</div></div></div></section>`;
  },

  p(id) {
    const p = PRODUCTS.find(x => x.id === id); return p ? pages.item(p) : pages.missing();
  },

  item(p) {
    const home = find(p.in[0]), d = home.dept || home, name = L(p.name.replace('Pants', '{Pants}')), wear = !!home.dept && ['band', 'clothing', 'comic-film'].includes(d.id) || home.id === 'anime-tees';
    const kin = PRODUCTS.filter(x => x !== p).map(x => [x.in.filter(t => p.in.includes(t)).length + (x.in[0] === p.in[0] ? .5 : 0), x]).filter(x => x[0]).sort((m, n) => n[0] - m[0]).slice(0, 4).map(x => x[1]);
    return `<div class="in"><nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a> / ${home.dept ? `<a href="#/c/${d.id}">${L(d.name)}</a> / ` : ''}<a href="#/c/${home.id}">${L(home.name)}</a> / <span aria-current="page">${name}</span></nav>
      ${note('<b>Product page with a real photo.</b> Price, sizes, stock and materials still need to come from the shop.')}
      <div class="pdp"><div class="gal real"${p.img.length > 1 ? ' tabindex="0" role="group" aria-label="Product photos"' : ''}>${p.img.map((n, k) => pimg(n, `${name}, ${n.split('-').pop()}`, k > 0)).join('')}</div>
      <div class="buy"><h1>${name.replace('T-Shirt', '<span class="nb">T-Shirt</span>')}</h1><p class="price">${REGION[region].cur}00 <span style="font-weight:400;font-size:15px;color:var(--soft)">price to set</span></p><p>${p.text}</p>
        ${wear ? `<fieldset style="border:0;padding:0;margin:0"><legend class="lbl" style="width:100%;display:flex">Size, to confirm <a href="#/i/size-guides">Size guide</a></legend><div class="sizes">${['S', 'M', 'L', 'XL', '2XL'].map((z, n) => `<label><input type="radio" name="z"${n === 1 ? ' checked' : ''}><span>${z}</span></label>`).join('')}</div></fieldset>` : ''}
        <div class="addbar"><button class="btn red" type="button">Add to bag</button></div>
        <ul class="assure"><li>${REGION[region].ship}. Slot for the delivery date.</li><li>Collect from 202 Dundas St. Slot for live shop stock.</li><li>Questions? Call <a href="tel:+15194322608">(519) 432-2608</a></li></ul>
        <div class="faq">${['Details and materials', ...(wear ? ['Fit and measurements', 'Care'] : []), 'Delivery and returns'].map(t => `<details><summary>${t}</summary><p>Slot.</p></details>`).join('')}</div></div></div></div>
      <section class="sec in"><div class="head"><h2>You might also like</h2><a class="more" href="#/c/${home.id}">Shop ${L(home.name).toLowerCase()}</a></div>${cards(kin)}</section>
      <section class="sec in"><h2>Find it under</h2><nav class="chips" aria-label="Collections with this product" style="margin-top:18px">${p.in.map(find).map(i => a(i)).join('')}</nav></section>`;
  },

  i(id) {
    if (id === 'map') return pages.map();
    const i = [...HELP, ...COMPANY].find(x => x.id === id); if (!i) return pages.missing();
    const job = { visit: 'Local page for the London, Ontario shop: hours, parking, photos, what is stocked, map and phone.', delivery: 'Costs and times for Canada and the UK, with duties and VAT explained.', returns: 'Window, condition, who pays, and piercing hygiene exceptions.', 'size-guides': 'Charts per department, linked from every product.', 'piercing-guide': 'Gauges and lengths in mm, linked from all body jewelry.', rewards: 'How to earn and spend, with the wallet sign-up.', about: 'The shop since 1991, the owner, the Originals line.', conventions: 'Dates and stands, with the rewards QR. Each event can get its own page.', guides: 'A few genuinely useful guides that link to collections. No mass articles.' }[id] || 'Standard support page.';
    return `<div class="in"><nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a> / <span aria-current="page">${i.name}</span></nav><header class="c-head" style="grid-template-columns:minmax(0,1fr)"><h1>${i.name}</h1><div class="slot"><b>What this page does:</b> ${job}</div></header></div>${id === 'visit' ? visit() : ''}${id === 'rewards' ? rewards() : ''}`;
  },

  map() {
    const row = i => `<li class="dot${i.ok ? '' : ' no'}">${a(i)}</li>`.replace('<li class="', '<li style="display:flex;align-items:center" class="');
    const sec = (t, l) => `<section><h2>${L(t)}</h2><ul>${l.map(row).join('')}</ul></section>`;
    const grp = l => l.map(d => sec(d.name, [{ id: d.id, name: `All ${d.name}`, ok: true }, ...d.kids])).join('');
    const n = items(), all = [...n, ...HELP, ...COMPANY.filter(x => x.id !== 'map')];
    return `<div class="in"><header class="c-head" style="grid-template-columns:minmax(0,1fr);padding-top:36px"><h1>Every page in the plan</h1><div><p class="lede">${all.length} pages plus the two home views and the products. ${all.filter(x => x.ok).length} rest on things the shop already sells or publishes. ${all.filter(x => !x.ok).length} need a yes from the shop.</p>
      <div class="legend"><span class="dot">Seen in the shop or on its website</span><span class="dot no">Proposed, to confirm</span></div></div></header>
      <h2 class="mh">Fashion tab</h2><div class="map">${grp(FASHION)}${sec('Scenes', STYLES)}${sec('Occasions', OCC_FASHION)}${sec('Bands', n.filter(x => x.kind === 'band'))}${sec('Brands', n.filter(x => x.kind === 'brand'))}</div><h2 class="mh">Fandom tab</h2><div class="map">${grp(FANDOM)}${sec('Worlds', WORLDS)}${sec('Occasions', OCC_FANDOM)}${sec('Fandoms', n.filter(x => x.kind === 'fandom'))}</div><h2 class="mh">Shared</h2><div class="map">${sec('Help', HELP)}${sec('About', COMPANY.filter(x => x.id !== 'map'))}</div>
      <section class="sec"><h2 style="margin-bottom:20px">What each page type is for</h2><div class="scroll"><table class="types"><thead><tr><th>Page type</th><th>Search it answers</th><th>Order on the page</th></tr></thead><tbody>
      ${[['Home, Fashion tab', 'London Rock, alternative clothing store', 'Sign, ribbon, window, departments, Originals, new in, scenes and occasions, band poster, rewards, visit, reviews, questions'], ['Home, Fandom tab', 'anime store, pop culture gifts', 'Masthead, panels, ribbon, departments, new in, worlds and occasions, fandom poster, rewards, visit, reviews, questions'], ['Department hub', 'body jewelry, plush toys', 'Opening answer, narrow collections, products, buying help, questions'], ['Collection', 'punk band tees, platform boots', 'Opening answer, related collections, filters, products, buying help, goes with, questions'], ['Band or fandom page', 'Rush t-shirt, Dragon Ball backpack', 'Same as a collection. Only built when there are enough products to fill it'], ['Occasion', 'anime convention outfits', 'Hand-picked products across departments, then advice'], ['Product', 'black leather vest with skulls', 'Photos, title, price, size, add to bag, delivery, details, wear it with, reviews'], ['Visit the shop', 'alternative clothing store London Ontario', 'Photos, address, hours, phone, what is in store']].map(r => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table></div></section></div>`;
  },
  look() {
    const half = (k, t, p, hero, pics) => `<section class="lk ${k}"><div class="sign">${SIGN}</div><button type="button" class="lh" data-look="${k}" aria-label="Open the ${t} look">${img(hero, '', 'width="1672" height="941"')}</button><h2>${t}</h2><p>${p}</p><div class="lp">${pics.map(x => cover(x, '', true)).join('')}</div><button class="btn ${k === 'bold' ? 'red' : 'white'}" type="button" data-look="${k}">See this look</button></section>`;
    return `<div class="looks"><h1>Which one feels like London Rock?</h1><div class="lks">${half('dark', 'Black and red', 'Moody, backstage, after dark. The clothes do the talking.', 'hero-fashion', ['punk', 'metal', 'footwear'])}${half('bold', 'Bold', 'Loud colour, real personalities and a story in every photo.', 'hero-boldfashion', ['b-leather-jackets', 'b-hair-dye', 'b-goth'])}</div><p class="lf">Same shop, same pages, two looks. You can switch between them at any time.</p></div>`;
  },
  missing: () => '<div class="in sec"><h1>That page is not in the skeleton</h1><div class="cta"><a class="btn red" href="#/i/map">See every page</a></div></div>',
};

function chrome() {
  const f = mode === 'fandom', short = d => L({ originals: 'Originals', bags: 'Bags', beauty: 'Hair & Beauty', 'comic-film': 'Comic & Film', posters: 'Posters', gifts: 'Gifts', anime: 'Anime', plush: 'Plush' }[d.id] || d.name), scene = f ? 'Worlds' : 'Scenes';
  $('#nav').innerHTML = [...depts(), { id: 'scenes', name: scene }].map(d => `<li><button type="button" data-m="${d.id}" aria-expanded="false" aria-controls="mega">${short(d)}</button></li>`).join('');
  const det = d => `<details><summary>${short(d)}</summary><ul><li><a href="#/c/${d.id}">Shop all</a></li>${lis(d.kids)}</ul></details>`;
  const kids = d => { const ok = d.kids.filter(thumb), no = d.kids.filter(k => !ok.includes(k)); return `<div class="pt">${ok.map(ptile).join('')}</div>${no.length ? `<ul>${lis(no)}</ul>` : ''}`; };
  $('#mnav').innerHTML = `<div class="tabs">${['fashion', 'fandom'].map(t => `<a href="#/${t}" data-tab="${t}">${t === 'fashion' ? 'Fashion' : 'Fandom'}</a>`).join('')}</div>` + depts().map(d => `<details name="m"><summary>${cover(coverOf(d), '', true)}<span>${L(d.name)}</span></summary><a class="all" href="#/c/${d.id}">Shop all ${L(d.name)}</a>${kids(d)}</details>`).join('')
    + `<details name="m"><summary>${cover(coverOf(find(f ? 'kawaii' : 'punk')), '', true)}<span>${scene} and occasions</span></summary><div class="pt">${[...(f ? WORLDS : STYLES), ...(f ? OCC_FANDOM : OCC_FASHION)].map(i => ctile(i)).join('')}</div></details><details name="m" class="plain"><summary><span>Help and the shop</span></summary><ul>${lis(HELP)}</ul></details>`;
  const col = (t, l) => `<details><summary>${t}</summary><ul>${lis(l)}</ul></details>`, by = l => l.map(b => ({ id: slug(b), name: b }));
  $('#dir').innerHTML = `<p class="fh">Fashion</p>${FASHION.map(det).join('')}${col('Scenes', [...STYLES, ...OCC_FASHION])}${col('Popular bands', by(['Rush', 'Led Zeppelin', 'The Tragically Hip', 'Bad Brains', 'Wu-Tang Clan', 'My Chemical Romance', 'AC/DC', 'Iron Maiden']))}
    <p class="fh">Fandom</p>${FANDOM.map(det).join('')}${col('Worlds', [...WORLDS, ...OCC_FANDOM])}${col('Popular fandoms', by(['Pokémon', 'Hello Kitty', 'Kuromi', 'Dragon Ball', 'Naruto', 'One Piece', 'Sailor Moon', 'Marvel']))}
    <p class="fh">London Rock</p>${col('Brands', by(BRANDS))}${col('Help', HELP)}${col('The shop', COMPANY)}`;
  openDir();
  $$('.region button').forEach(b => b.setAttribute('aria-pressed', b.dataset.r === region));
  $$('.tabs a').forEach(t => t.dataset.tab === mode ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current'));
}
const wide = matchMedia('(min-width:761px)');
const openDir = () => $$('#dir details').forEach(d => { d.open = wide.matches; });
wide.addEventListener('change', openDir);

function setMode(m) { mode = m; root.dataset.mode = m; store.set('lr.mode', m); }
// Menu panel. The whole department cover, every collection by name, then real products or related covers.
function megaHTML(id) {
  const f = mode === 'fandom';
  if (id === 'scenes') { const l = [...(f ? WORLDS : STYLES), ...(f ? OCC_FANDOM : OCC_FASHION)]; return `<div class="sc" style="--c:${Math.ceil((l.length + 1) / 2)}">${l.map(i => ctile(i)).join('')}<a class="every" href="#/i/map">See every collection</a></div>`; }
  const d = depts().find(x => x.id === id), own = coverOf(d), st = inC(d), seen = new Set(), lead = d.kids.map(k => PRODUCTS.find(p => p.id === 'lr-' + LEAD[k.id])).filter(Boolean);
  const four = [...lead, ...st].filter(p => !seen.has(p.id) && seen.add(p.id)).slice(0, 4);
  return `<a class="ct lead" href="#/c/${d.id}">${cover(own)}<b>${L(d.name)}<small>Shop all</small></b></a><div class="rt"><ul class="names" data-own="${own}">${d.kids.map(k => `<li><a href="#/c/${k.id}" data-cv="${coverOf({ ...k, dept: d })}">${L(k.name)}</a></li>`).join('')}</ul>
    ${four.length > 2 ? `<div class="row4">${four.map(p => `<a href="#/p/${p.id}" aria-label="${L(p.name.replace('Pants', '{Pants}')).replace(/"/g, '&quot;')}">${pimg(p.img[0], '')}</a>`).join('')}</div>` : `<div class="row3">${(MORE[d.id] || []).map(x => ctile(find(x))).join('')}</div>`}</div>`;
}
// Pointing at a collection shows its own cover in the big picture, when it has one.
for (const t of ['pointerover', 'focusin']) $('#mega').addEventListener(t, e => {
  const u = $('#mega .names'), n = e.target.closest('[data-cv]'); if (!u) return;
  const id = n ? n.dataset.cv : u.dataset.own, i = $('#mega .lead img'), src = (window.IMG && IMG['c/' + id]) || `img/c/${id}.webp`; if (i.getAttribute('src') !== src) i.src = src;
});
let hoverT, openedAt = 0;
function openMega(b) {
  if (b.getAttribute('aria-expanded') === 'true') return;
  const was = !$('#mega').hidden; closeMega();
  $('#mega .in').innerHTML = megaHTML(b.dataset.m); $('#mega').classList.toggle('swap', was);
  $('#mega').hidden = false; b.setAttribute('aria-expanded', 'true'); document.body.classList.add('mega-on'); openedAt = Date.now();
}
function closeMega() { clearTimeout(hoverT); $('#mega').hidden = true; document.body.classList.remove('mega-on'); $$('#nav button').forEach(b => b.setAttribute('aria-expanded', 'false')); }
// Mouse: opens on a short pause, so sliding past the bar does not set it off. Touch and keyboard use the click.
$('.top').addEventListener('pointerover', e => {
  if (e.pointerType !== 'mouse') return; clearTimeout(hoverT);
  const b = e.target.closest('[data-m]'); if (b) hoverT = setTimeout(() => openMega(b), $('#mega').hidden ? 130 : 70);
  else if (!e.target.closest('#mega') && !$('#mega').hidden) hoverT = setTimeout(closeMega, 350);
});
$('.top').addEventListener('pointerleave', () => { clearTimeout(hoverT); hoverT = setTimeout(closeMega, 250); });
// On home the big sign is the logo, so the header one waits until it has scrolled away.
// Gig poster: no star left hanging at the end of a line.
const billEnds = () => $$('.bill li').forEach(li => { const n = li.nextElementSibling; li.classList.toggle('end', !!n && n.offsetTop > li.offsetTop + 4); });
addEventListener('resize', billEnds); document.fonts.ready.then(billEnds);
let mastEye;
function watchMast() {
  mastEye && mastEye.disconnect(); const m = $('.mast'); document.body.classList.toggle('mast-on', !!m);
  if (m) (mastEye = new IntersectionObserver(([e]) => document.body.classList.toggle('mast-on', e.isIntersecting), { rootMargin: '-80px 0px 0px' })).observe(m);
}
function go(first) {
  const [, p = '', id = ''] = location.hash.split('/');
  if (p === 'fashion' || p === 'fandom') setMode(p);
  const item = p === 'c' && find(id);
  if (item) setMode(worldOf(item)); // collections carry the colours of the tab they belong to
  if (p === 'p') { const x = PRODUCTS.find(q => q.id === id); setMode(x ? worldOf(find(x.in[0])) : 'fashion'); }
  const choosing = p === 'look' || !look; document.body.classList.toggle('choosing', choosing);
  root.dataset.mode = choosing ? 'fashion' : mode; root.dataset.look = look || 'dark';
  $$('#switch [data-look]').forEach(b => b.setAttribute('aria-pressed', b.dataset.look === look));
  $('#main').innerHTML = (choosing ? pages.look : p === 'c' ? pages.c : p === 'p' ? pages.p : p === 'i' ? pages.i : pages.home)(id);
  document.body.classList.toggle('pdp-on', p === 'p');
  watchMast(); billEnds(); chrome(); closeMega(); if ($('#menu').open) $('#menu').close();
  document.title = `${$('#main h1').textContent} | London Rock preview`;
  if (!first) { scrollTo(0, 0); $('#main').focus({ preventScroll: true }); }
}

$$('[data-sign]').forEach(e => { e.innerHTML = SIGN; });
$('#badge').innerHTML = img('logo', 'London Rock, est. 1991, for the bold and different');
document.addEventListener('click', e => {
  const m = e.target.closest('[data-m]');
  if (m) {
    if (m.getAttribute('aria-expanded') === 'true') { if (Date.now() - openedAt > 400) closeMega(); } else openMega(m);
    return;
  }
  if (!e.target.closest('#mega')) closeMega();
  const k = e.target.closest('[data-look]');
  if (k) { const y = scrollY, from = document.body.classList.contains('choosing'); look = k.dataset.look; store.set('lr.look', look); if (from && location.hash !== '#/fashion') location.hash = '#/fashion'; else { go(true); scrollTo(0, from ? 0 : y); } return; }
  const r = e.target.closest('[data-r]'); if (r) { region = r.dataset.r; store.set('lr.region', region); const y = scrollY; go(true); scrollTo(0, y); $(`[data-r=${region}]`).focus(); }
  if (e.target.closest('#burger')) $('#menu').showModal();
  if (e.target.closest('#menu .x') || e.target.id === 'menu') $('#menu').close();
});
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#mega').hidden) { const b = $('#nav [aria-expanded=true]'); closeMega(); b && b.focus(); } });
addEventListener('hashchange', () => go());
go(true);
