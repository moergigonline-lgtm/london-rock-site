// London Rock site skeleton: the whole catalogue structure lives here.
// ok: true  = seen in the shop's own photos, shop sign or current website
// ok: false = proposed, needs the shop to confirm it is stocked
// "jewel"/"pants" style words swap by region (see REGION in app.js)
const S = (id, name, ok = true, x = {}) => ({ id, name, ok, ...x });

// Two tabs. Every department belongs to exactly one, and so does every page under it.
const FASHION = [
  { id: 'band', name: 'Band Merch', img: 'tees', kids: [
    S('band-tees', 'Band T-Shirts', true, { img: 'tees' }), S('punk-tees', 'Punk Band Tees'), S('metal-tees', 'Metal Band Tees'),
    S('classic-rock-tees', 'Classic Rock Tees'), S('hip-hop-tees', 'Hip-Hop Tees'), S('tie-dye-tees', 'Tie-Dye Band Tees'), S('band-hoodies', 'Band Hoodies', false) ] },
  { id: 'clothing', name: 'Clothing', img: 'sweaters', kids: [
    S('hoodies-sweaters', 'Hoodies & Sweaters', true, { img: 'sweaters' }), S('pants', '{Pants}', true, { img: 'pants' }), S('dresses', 'Dresses & Pinafores', true, { img: 'dress' }),
    S('denim-jackets', 'Denim Jackets & Vests'), S('hats', 'Hats & {Beanies}'),
    S('skirts', 'Skirts'), S('corsets', 'Corsets', false), S('plus-size', 'Plus Size', false) ] },
  { id: 'footwear', name: 'Boots & Shoes', img: 'boots', kids: [
    S('platform-boots', 'Platform Boots', true, { img: 'boots' }), S('combat-boots', 'Combat Boots'), S('skate-shoes', 'Skate Shoes', true, { img: 'vans' }),
    S('heels-flats', 'Heels & Flats'), S('creepers', 'Creepers', false) ] },
  { id: 'jewelry', name: '{Jewelry}', img: 'rings', kids: [
    S('rings', 'Rings', true, { img: 'rings' }), S('chains', 'Chains & Necklaces', true, { img: 'chains' }), S('bracelets', 'Bracelets', true, { img: 'studs' }),
    S('earrings', 'Earrings'), S('watches', 'Watches & Cuffs', true, { img: 'watches' }), S('chokers', 'Chokers', false) ] },
  { id: 'body', name: 'Body {Jewelry}', img: 'piercing', kids: [
    S('labrets', 'Labrets', true, { img: 'piercing' }), S('plugs-tunnels', 'Plugs & Tunnels'), S('barbells', 'Barbells', false),
    S('nose', 'Nose Studs & Rings', false), S('navel', 'Navel Bars', false), S('septum', 'Septum Rings', false) ] },
  { id: 'bags', name: 'Bags & Accessories', img: 'bandanas', kids: [
    S('backpacks', 'Backpacks'), S('handbags', 'Handbags'), S('bandanas', 'Bandanas', true, { img: 'bandanas' }),
    S('belts', 'Belts', false), S('wallets', 'Wallets & Chains', false) ] },
  { id: 'beauty', name: 'Hair & Beauty', img: 'front', kids: [
    S('hair-dye', 'Hair Dye'), S('cosmetics', 'Cosmetics'), S('beard-oil', 'Beard Oil'),
    S('costume-lenses', 'Costume Lenses', true, { hold: 'Seen in the shop. Contact lenses, including costume ones, are regulated as medical devices in Canada and the UK. Check the rules before selling them online.' }) ] },
  { id: 'originals', name: 'London Rock Originals', img: 'leather-hero', kids: [
    S('leather-jackets', 'Leather Jackets', true, { img: 'leather-hero' }), S('leather-vests', 'Leather Vests', true, { img: 'vest-skull' }),
    S('spike-bracelets', 'Spike & Stud Bracelets', true, { img: 'studs' }), S('in-house-clothing', 'In-House Clothing', true, { img: 'sweaters' }), S('originals-tees', 'London Rock Tees', false) ] },
];

const FANDOM = [
  { id: 'plush', name: 'Plush Toys', img: 'plush', kids: [
    S('anime-plush', 'Anime Plush', true, { img: 'plush' }), S('pokemon-plush', 'Pokémon Plush', true, { img: 'plush' }), S('gaming-plush', 'Gaming Plush'), S('kawaii-plush', 'Kawaii Plush') ] },
  { id: 'anime', name: 'Anime Merch', img: 'anime', kids: [
    S('anime-bags', 'Anime Backpacks', true, { img: 'bags' }), S('anime-posters', 'Anime Posters'), S('anime-pins', 'Anime Pins', true, { img: 'pins' }),
    S('anime-tees', 'Anime T-Shirts'), S('anime-figures', 'Anime Figures') ] },
  { id: 'pins-patches', name: 'Pins & Patches', img: 'patches', kids: [
    S('enamel-pins', 'Enamel Pins', true, { img: 'pins' }), S('band-patches', 'Band Patches', true, { img: 'patches' }), S('character-patches', 'Character Patches', true, { img: 'patches' }), S('film-patches', 'Film & Horror Patches') ] },
  { id: 'comic-film', name: 'Comic & Film Tees', img: 'comic', kids: [
    S('comic-tees', 'Comic T-Shirts'), S('film-tees', 'Film & TV T-Shirts'), S('horror-tees', 'Horror T-Shirts'), S('gaming-tees', 'Gaming T-Shirts', false) ] },
  { id: 'posters', name: 'Posters & Prints', img: 'posters', kids: [
    S('music-posters', 'Music Posters', true, { img: 'posters' }), S('film-posters', 'Film Posters'), S('reversible-posters', 'Reversible Posters') ] },
  { id: 'character-bags', name: 'Character Bags', img: 'bags', kids: [
    S('hello-kitty-bags', 'Hello Kitty & Kuromi Bags', true, { img: 'bags' }), S('film-bags', 'Film & Series Bags', true, { img: 'bags' }) ] },
  { id: 'gifts', name: 'Gifts & Games', img: 'pins', kids: [
    S('gifts-under-30', 'Gifts Under {30}'), S('stocking-fillers', 'Stocking Fillers'), S('keyrings', 'Keyrings', false), S('card-games', 'Card & Tabletop Games', false), S('blind-boxes', 'Blind Boxes', false) ] },
];

// "Scenes" on the Fashion side, "worlds" on the Fandom side
const STYLES = [S('goth', 'Goth'), S('punk', 'Punk'), S('metal', 'Metal'), S('emo', 'Emo'), S('classic-rock', 'Classic Rock'), S('skate', 'Skate'), S('grunge', 'Grunge', false)];
const WORLDS = [S('kawaii', 'Kawaii'), S('gaming', 'Gaming'), S('comics', 'Comics'), S('horror', 'Horror'), S('film-tv', 'Film & TV')];

const OCC_FASHION = [S('concert-outfits', 'Concert Outfits'), S('first-platforms', 'First Pair of Platforms'), S('battle-jacket', 'Build a Battle Jacket'), S('halloween', 'Halloween')];
const OCC_FANDOM = [S('convention-outfits', 'Anime Convention Outfits'), S('gifts-for-anime-fans', 'Gifts for Anime Fans'), S('gifts-for-gamers', 'Gifts for Gamers'), S('desk-and-bedroom', 'Desk & Bedroom')];

const BANDS = ['AC/DC', 'Aerosmith', 'Bad Brains', 'Bad Religion', 'Black Flag', 'David Bowie', 'Duran Duran', 'Elton John', 'Elvis Presley', 'The Exploited',
  'Iron Maiden', 'Johnny Cash', 'Korn', 'Led Zeppelin', 'My Chemical Romance', 'Poison', 'Rancid', 'The Rolling Stones', 'Rush', 'Sex Pistols', 'The Tragically Hip', 'Wu-Tang Clan'];
// All seen on plush, pins, patches, bags or posters in the shop's photos
const FANDOMS = ['Pokémon', 'Hello Kitty', 'Kuromi', 'Dragon Ball', 'Naruto', 'One Piece', 'Sailor Moon', 'Spy x Family', 'Fullmetal Alchemist', 'Kirby', 'Resident Evil',
  'Marvel', 'DC', 'Harry Potter', 'The Simpsons', 'Jurassic Park', 'Star Trek', 'Friday the 13th', 'Chucky', 'Godzilla'];
const BRANDS = ['Vans', 'Dr. Martens', 'Demonia', 'Dickies', 'T.U.K.'];

const HELP = [S('visit', 'Visit the Shop'), S('delivery', 'Delivery'), S('returns', 'Returns & Exchanges'), S('size-guides', 'Size Guides'), S('piercing-guide', 'Piercing Size Guide', false), S('rewards', 'London Rock Rewards', false), S('gift-cards', 'Gift Cards', false), S('contact', 'Contact'), S('faq', 'Questions')];
const COMPANY = [S('about', 'Since 1991: Our Story'), S('conventions', 'Find Us at Conventions', false), S('guides', 'Style Guides', false), S('privacy', 'Privacy'), S('terms', 'Terms'), S('map', 'Every Page')];

// Worked examples. Every other collection shows the empty slots these fill.
const COPY = {
  'band-tees': {
    h1: 'Band T-Shirts',
    intro: 'London Rock stocks band T-shirts across punk, metal, classic rock and hip-hop, from Bad Brains and Rancid to Rush, Led Zeppelin and Wu-Tang Clan. Every design hangs on the wall at 202 Dundas Street in London, Ontario, and ships across Canada and the UK.',
    sub: ['punk-tees', 'metal-tees', 'classic-rock-tees', 'hip-hop-tees', 'tie-dye-tees', 'band-hoodies'],
    body: [['Which band tee should you start with?', 'Start with the band you would queue for. If it is a gift, pick an album cover over a tour date, since it reads well even to people who do not know the record. For a first punk tee, Black Flag, Bad Brains and Rancid are all on the wall.'],
      ['How do our band tees fit?', 'Slot for the real answer: cut, shrinkage and whether to size up, with chest measurements per size from the actual stock.']],
    faq: [['Are the band tees official merchandise?', 'Slot. The shop confirms licensing per supplier before this goes live.'], ['Can I collect a tee from the London, Ontario shop?', 'Slot. Yes or no, plus how long it takes to be ready.'], ['Do you have band tees in plus sizes?', 'Slot. List the sizes carried, with a link to Plus Size.']],
    next: ['band-patches', 'music-posters', 'battle-jacket', 'leather-jackets'] },
  'leather-jackets': {
    h1: 'London Rock Leather Jackets',
    intro: 'London Rock leather jackets are our own line, sold only by us. Expect heavy leather, stand collars and embroidered artwork like the twin skulls shown here. Try one on at 202 Dundas Street in London, Ontario, or order to Canada and the UK.',
    sub: ['leather-vests', 'spike-bracelets', 'in-house-clothing'],
    body: [['What makes an Originals jacket different?', 'Slot: hide type, weight, lining, hardware, who designs it and where it is made. This is the section no other shop can copy, so it needs the real details.'],
      ['How should a leather jacket fit?', 'Slot for the fitting advice staff give in the shop, plus a size chart with shoulder, chest and sleeve.']],
    faq: [['Where are London Rock leather jackets made?', 'Slot for the shop to answer.'], ['How do I look after the leather?', 'Slot: conditioning, rain and storage.']],
    next: ['leather-vests', 'spike-bracelets', 'band-patches', 'battle-jacket'] },
  'plush': {
    h1: 'Plush Toys',
    intro: 'London Rock stocks plush from anime, games and cartoons, including Pokémon, Kirby, Kuromi and Sailor Moon characters. They fill a whole wall at 202 Dundas Street in London, Ontario, and ship across Canada and the UK.',
    sub: ['pokemon-plush', 'anime-plush', 'gaming-plush', 'kawaii-plush'],
    body: [['Which plush makes a good gift?', 'Go by the character they already talk about, not the cutest one on the wall. If you only know the show, pick the sidekick or the creature over the hero, since fans usually have the hero already.'],
      ['How big are they?', 'Slot for sizes in cm and inches, and which ones suit young children. Safety labels differ between Canada and the UK.']],
    faq: [['Are the plush toys official?', 'Slot. The shop confirms licensing per supplier before this goes live.'], ['Are they safe for babies?', 'Slot. Age guidance per item.'], ['Can you find a character that is not listed?', 'Slot. Say how to ask, and link to contact.']],
    next: ['anime-bags', 'enamel-pins', 'gifts-for-anime-fans', 'kawaii'] },
};

// Pictures, made by covers.py. COVERS: branded scenes. Always shown whole, never cropped.
const COVERS = 'band clothing footwear jewelry body bags beauty originals pins-panel anime pins-patches comic-film posters character-bags gifts goth punk metal emo classic-rock skate grunge kawaii gaming comics horror film-tv concert-outfits first-platforms battle-jacket halloween convention-outfits gifts-for-anime-fans gifts-for-gamers desk-and-bedroom'.split(' ');
// Two looks for the owner to choose from. Look 1 (dark) uses COVERS. Look 2 (bold) uses these, and falls back to COVERS where no Bold photo exists yet.
const BOLD = 'anime-bags anime-pins anime-posters band-patches character-patches enamel-pins film-patches leather-vests music-posters plush backpacks bags band band-hoodies bandanas barbells body bracelets chains classic-rock clothing combat-boots corsets cosmetics denim-jackets dresses earrings emo first-platforms footwear goth grunge hair-dye handbags hats hoodies-sweaters jewelry labrets leather-jackets metal platform-boots plugs-tunnels rings skate spike-bracelets wallets watches'.split(' ');
const SNAPS = ['skate', 'heels-flats', 'creepers', 'jewelry', 'skate-shoes', 'chokers', 'watches', 'hoodies-sweaters'];
const BHEAD = { beauty: 'hair-dye', originals: 'leather-jackets', punk: 'handbags', 'concert-outfits': 'chains', 'battle-jacket': 'band-patches', halloween: 'backpacks', 'punk-tees': 'band', 'metal-tees': 'metal', 'classic-rock-tees': 'classic-rock', 'tie-dye-tees': 'classic-rock', pants: 'clothing', skirts: 'clothing', 'plus-size': 'corsets', 'beard-oil': 'barbells', 'costume-lenses': 'cosmetics', belts: 'wallets', 'iron-maiden': 'metal', 'my-chemical-romance': 'emo', vans: 'skate', 'dr-martens': 'combat-boots', demonia: 'first-platforms', dickies: 'clothing', 't-u-k': 'footwear', 'in-house-clothing': 'clothing',
  anime: 'anime-bags', 'pins-patches': 'enamel-pins', posters: 'music-posters', 'reversible-posters': 'anime-posters', 'anime-plush': 'plush', 'pokemon-plush': 'plush', comics: 'character-patches', horror: 'film-patches', 'horror-tees': 'film-patches', 'comic-tees': 'character-patches', 'desk-and-bedroom': 'anime-posters',
  pokemon: 'plush', 'sailor-moon': 'plush', kuromi: 'plush', 'dragon-ball': 'anime-bags', naruto: 'anime-bags', marvel: 'character-patches', 'friday-the-13th': 'film-patches', chucky: 'film-patches', 'resident-evil': 'film-patches', 'jurassic-park': 'film-patches' };
const BSQ = ['skate-shoes', 'creepers', 'heels-flats', 'chokers']; // only exist as square photos, shown whole
// The product that stands for a collection in menus
const LEAD = { 'band-tees': '012', 'punk-tees': '014', 'metal-tees': '011', 'classic-rock-tees': '036', 'hip-hop-tees': '009', 'tie-dye-tees': '020', pants: '108', skirts: '110', 'in-house-clothing': '109',
  'anime-plush': '314', 'pokemon-plush': '313', 'gaming-plush': '318', 'kawaii-plush': '322', 'anime-tees': '006', 'anime-figures': '329', 'film-tees': '040', 'horror-tees': '007', 'gifts-under-30': '334', 'stocking-fillers': '335' };
// Which cover heads a page that has none of its own. A collection falls back to its department.
const HEAD = { 'platform-boots': 'first-platforms', plush: 'gifts-for-anime-fans', // stand-in until the plush cover is made
  'punk-tees': 'punk', 'metal-tees': 'metal', 'classic-rock-tees': 'classic-rock', 'tie-dye-tees': 'classic-rock', dresses: 'goth', corsets: 'goth', 'denim-jackets': 'battle-jacket', 'skate-shoes': 'skate', chokers: 'beauty',
  'pokemon-plush': 'gaming', 'gaming-plush': 'gaming', 'kawaii-plush': 'kawaii', 'anime-figures': 'desk-and-bedroom', 'enamel-pins': 'pins-panel', 'anime-pins': 'pins-panel', 'film-patches': 'pins-panel', 'band-patches': 'battle-jacket', 'comic-tees': 'comics', 'film-tees': 'film-tv', 'horror-tees': 'horror', 'gaming-tees': 'gaming', 'film-bags': 'horror',
  'ac-dc': 'band', 'the-tragically-hip': 'band', 'bad-brains': 'band', 'iron-maiden': 'metal', 'my-chemical-romance': 'emo', pokemon: 'gaming', 'hello-kitty': 'character-bags', kuromi: 'kawaii', 'dragon-ball': 'anime', 'one-piece': 'anime', naruto: 'convention-outfits', 'sailor-moon': 'desk-and-bedroom', marvel: 'comics', dc: 'comics', 'friday-the-13th': 'horror', godzilla: 'comic-film',
  vans: 'skate', 'dr-martens': 'footwear', demonia: 'first-platforms', dickies: 'clothing', 't-u-k': 'footwear' };
// Menu: full covers beside a department that has no product photos yet. Each links to the page it is named after.
const MORE = { footwear: ['goth', 'first-platforms', 'skate'], jewelry: ['emo', 'body', 'punk'], body: ['jewelry', 'emo', 'goth'], bags: ['goth', 'clothing', 'originals'], beauty: ['punk', 'emo', 'goth'],
  'pins-patches': ['battle-jacket', 'punk', 'comics'], posters: ['film-tv', 'desk-and-bedroom', 'comics'], 'character-bags': ['kawaii', 'anime', 'convention-outfits'] };
