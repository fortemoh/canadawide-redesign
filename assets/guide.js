/* Exotic Produce Guide: data (from lexiquecanadawide.com) and page behaviour. */
const COMMUNITIES = {
  asian: 'Asian', arab: 'Arab', caribbean: 'Caribbean', greek: 'Greek',
  hispanic: 'Hispanic', indian: 'Indian', italian: 'Italian', jewish: 'Jewish'
};

const GUIDE = [
  { id:'minimango', name:'Mini mango', type:'fruit', cm:['asian','caribbean','hispanic'], t:[8,12], keep:'5 to 7 days in the fridge once ripe',
    desc:'A small variety of tropical mango with juicy, sweet and very fragrant flesh. Its skin ranges from yellow to orange-red depending on the variety.',
    buy:'Take it in your hands: a ripe mini mango is slightly soft to the touch. Small black spots are normal.',
    nut:'Rich in vitamin C, vitamin A, fibre and antioxidants, and about 80% water.',
    eat:'The thin skin is edible, so eat it whole as a snack or slice it into salads, salsas, desserts and smoothies.' },
  { id:'maracuya', name:'Maracuya', type:'fruit', cm:['asian','caribbean','hispanic'], t:[7,10], keep:'7 to 14 days in the fridge',
    desc:'A tropical fruit native to South America. Unlike purple passion fruit, it has yellow skin and a more tart, intense flavour.',
    buy:'Ripe maracuya is bright yellow with wrinkled skin. If it is still green and smooth, it is simply unripe.',
    nut:'Rich in vitamin C, vitamin A, fibre and antioxidants, with potassium and magnesium.',
    eat:'Cut it in half and scoop out the flesh and seeds with a spoon. Widely used in juices, desserts and sauces.' },
  { id:'yucca', name:'Yucca', type:'vegetable', cm:['caribbean','hispanic','indian'], t:[5,7], keep:'5 to 7 days, whole and unpeeled',
    desc:'A tropical tuber with firm, starchy white flesh under rough brown skin. It is the fifth most consumed plant in the world, after rice, wheat, corn and potatoes.',
    buy:'Look for a hard, dry and clean yucca. It should not be sticky.',
    nut:'An excellent source of complex carbohydrates. Naturally gluten-free, with fibre, potassium, vitamin C and B vitamins.',
    eat:'Peel, wash and cook it in chunks, mashed, as flour or fried. Yucca should never be eaten raw.' },
  { id:'mamey', name:'Mamey', type:'fruit', cm:['caribbean','hispanic'], t:[10,13], keep:'5 to 7 days once ripe',
    desc:'Also called sapote mamey: bright orange flesh that is sweet, creamy and fragrant, reminiscent of sweet potato, squash and vanilla.',
    buy:'Choose fruit that is firm but yields slightly when pressed, with slightly wrinkled skin and a strong, sweet aroma.',
    nut:'Rich in fibre, vitamins C, B6 and E, potassium and antioxidants.',
    eat:'Eat it raw, blend it into smoothies or use it in desserts.' },
  { id:'kumquat', name:'Kumquat', type:'fruit', cm:['asian','greek','italian'], t:[5,10], keep:'2 to 3 weeks in the fridge',
    desc:'Olive-sized citrus with a thin, edible rind. The flesh is tart while the peel is sweet.',
    buy:'Look for vibrant orange fruit with a firm texture. Avoid soft or spotted kumquats.',
    nut:'Rich in vitamin C, fibre and antioxidants, and around 80% water.',
    eat:'Rinse well and eat whole, in a single bite, for a mix of tart and sweet.' },
  { id:'grenadilla', name:'Grenadilla', type:'fruit', cm:['asian','caribbean','hispanic'], t:[7,10], keep:'10 to 14 days in the fridge',
    desc:'A passion fruit cousin with a hard, smooth orange-yellow shell. Its translucent pulp is sweet, floral and slightly tart.',
    buy:'Look for shiny, blemish-free skin and fruit that feels heavy for its size.',
    nut:'Rich in vitamin C, fibre and antioxidants, with iron, potassium and magnesium.',
    eat:'Cut it in half, then scoop out the pulp and seeds with a spoon.' },
  { id:'nopal', name:'Nopal cactus leaf', type:'vegetable', cm:['hispanic'], t:[7,10], keep:'7 to 10 days in the fridge, in a perforated bag',
    desc:'A staple vegetable of Mexican cuisine, with a taste reminiscent of green beans and asparagus.',
    buy:'Choose firm leaves free of spots or bruises. Young, tender leaves are milder.',
    nut:'Nearly 90% water, low in calories and rich in fibre, calcium, magnesium and vitamin C.',
    eat:'Remove the spines with a vegetable peeler, then slice into salads, stir-fries or tacos.' },
  { id:'eddo', name:'Eddo', type:'vegetable', cm:['asian','caribbean','indian'], t:[10,13], keep:'1 to 2 weeks in a dry, ventilated place',
    desc:'Also known as taro root: a starchy tuber with rough, hairy skin and creamy white flesh with a nutty flavour.',
    buy:'Roots should be firm, spot-free and heavy for their size.',
    nut:'An excellent source of complex carbohydrates, with fibre, potassium, magnesium and vitamins E and C.',
    eat:'Boil or steam it, or add it to soups and stews.' },
  { id:'chestnut', name:'Chestnut', type:'nut', cm:['arab','greek','italian'], t:[0,2], keep:'7 to 10 days in the fridge',
    desc:'The fruit of the chestnut tree: a spiky burr that opens to reveal one to three large, shiny brown nuts.',
    buy:'Choose chestnuts that are hard, shiny and heavy. If you hear movement inside when you shake one, it is past its best.',
    nut:'Higher in calories than most fruits, with complex carbohydrates, fibre and vitamins B1, B6 and C.',
    eat:'Usually cooked: boiled, steamed or roasted after scoring the shell.' },
  { id:'napa', name:'Napa cabbage', type:'vegetable', cm:['asian'], t:[0,2], keep:'1 to 2 weeks, wrapped, in the crisper',
    desc:'Also called Chinese cabbage. Native to East Asia and a staple of Chinese, Korean and Japanese cooking.',
    buy:'Look for firm heads, heavy for their size, with crisp, bright leaves.',
    nut:'Low in calories and high in water, with fibre and vitamins C, K, B6 and B9.',
    eat:'Stir-fries, soups and salads, or fermented into kimchi.' },
  { id:'groundcherry', name:'Ground cherry', type:'fruit', cm:['hispanic'], t:[10,12], keep:'2 to 3 weeks in a breathable container',
    desc:'Also called physalis or Cape gooseberry: a small round fruit in a delicate, lantern-shaped husk.',
    buy:'Look for bright, firm fruit with intact husks and no mould.',
    nut:'Low in calories, with fibre and vitamins C, A and B3.',
    eat:'Pop them whole, or use them in salads, desserts, jams and sauces.' },
  { id:'bokchoy', name:'Bok choy', type:'vegetable', cm:['asian'], t:[0,2], keep:'5 to 7 days, wrapped in a damp towel',
    desc:'A leafy vegetable from the cabbage family, cultivated in China for thousands of years.',
    buy:'Look for firm, crisp stalks and vibrant green leaves.',
    nut:'Low in calories and rich in water, with fibre and vitamins A, C, K and B9.',
    eat:'Stir-fry or sauté the stalks, or add them to soups. The tender leaves can be eaten raw.' },
  { id:'asianpear', name:'Asian pear', type:'fruit', cm:['asian'], t:[0,1], keep:'2 to 3 months refrigerated',
    desc:'Also known as nashi or apple pear: round like an apple, with the sweetness and aroma of a pear.',
    buy:'Look for smooth, taut skin, no bruising, and the stem still attached.',
    nut:'Hydrating and low in calories, and rich in dietary fibre.',
    eat:'Best fresh and chilled: rinse, peel if you like, and slice into wedges.' },
  { id:'atemoya', name:'Atemoya', type:'fruit', cm:['asian','caribbean','hispanic'], t:[12,15], keep:'3 to 5 days',
    desc:'A cross between cherimoya and sugar apple, prized for its white, creamy flesh.',
    buy:'Choose fruit that is heavy for its size, a sign that it is ripe and juicy.',
    nut:'Rich in natural carbohydrates, with fibre, vitamin C and vitamin B6.',
    eat:'Eat it raw, blend it into juices and smoothies, or dice it into fruit salads.' },
  { id:'cneggplant', name:'Chinese eggplant', type:'vegetable', cm:['asian'], t:[10,12], keep:'4 to 7 days',
    desc:'A long, slender eggplant variety native to Asia.',
    buy:'Look for firm, shiny, smooth eggplants with a bright violet colour.',
    nut:'Low in calories, with fibre, potassium and vitamins B1, B6 and K.',
    eat:'Stir-fry, braise, roast or grill it with garlic, ginger and soy sauce.' },
  { id:'ineggplant', name:'Indian eggplant', type:'vegetable', cm:['asian','indian'], t:[10,12], keep:'5 to 7 days in a cool, dry place',
    desc:'Also known as brinjal or baby eggplant: a small variety highly valued in South Asian cuisine.',
    buy:'Look for firm, smooth skin free of bruises or discoloration.',
    nut:'Low in calories, with fibre and vitamins B1, B6 and K.',
    eat:'Cut into pieces and cook in a curry with cumin, coriander and turmeric.' },
  { id:'almond', name:'Fresh almond', type:'nut', cm:['arab'], t:[0,4], keep:'10 days to 2 weeks in the fridge',
    desc:'The young, tender seed of the almond, from a tree native to Central Asia and widely grown around the Mediterranean.',
    buy:'Look for uniform colour and size, no spots or cracks, and a firm feel when pressed.',
    nut:'A source of plant protein, fibre, vitamins E and B, magnesium and calcium.',
    eat:'Remove the soft green hull, crack the shell and enjoy it as is.' },
  { id:'aloe', name:'Aloe vera', type:'vegetable', cm:['caribbean','hispanic'], t:[12,14], keep:'2 to 3 weeks, away from light',
    desc:'A succulent plant native to North Africa, renowned since ancient times for its medicinal and cosmetic properties.',
    buy:'Choose thick, dark green leaves with no spots or mould.',
    nut:'The gel is 99% water, with vitamins A, C, E and B, plus calcium, magnesium and zinc.',
    eat:'Cut and rinse the leaf, slice it lengthwise and scoop out the gel.' },
  { id:'mangosteen', name:'Mangosteen', type:'fruit', cm:['asian'], t:[13,13], keep:'3 to 4 weeks, cool and ventilated',
    desc:'From a Southeast Asian tree that can reach 25 metres, with small, juicy and fragrant white flesh.',
    buy:'Select fruit with deep purple or reddish-purple skin.',
    nut:'Rich in vitamin C, calcium, magnesium and potassium, and among the most antioxidant-rich fruits.',
    eat:'Delicious raw, or in jams, sorbets, juices and salads. The flesh oxidizes quickly once open.' },
  { id:'breadfruit', name:'Breadfruit', type:'fruit', cm:['caribbean'], t:[12,14], keep:'2 to 4 weeks; store it like a banana',
    desc:'A jackfruit relative native to Asia and Oceania. Cooked, its flesh resembles fresh bread.',
    buy:'Choose one that is firm and heavy, with green to yellowish skin. A white residue on the skin is normal.',
    nut:'About 71% water, rich in carbohydrates, gluten-free and low in fat.',
    eat:'Very versatile: purée it, or stir-fry it with garlic and oil.' },
];

const CELEBRATIONS = [
  { name:'Hanukkah', cm:'jewish', start:'2026-12-04', end:'2026-12-12', note:'The festival of lights. Foods fried in oil, like potato latkes and sufganiyot, are traditional.' },
  { name:'Lohri', cm:'indian', start:'2027-01-14', end:'2027-01-14', note:'Pomegranate, persimmon, mini mango, kumquat, okra, Indian eggplant and quince.' },
  { name:'Chinese New Year', cm:'asian', start:'2027-02-06', end:'2027-02-20', note:'Tangerines, pomelos and oranges for luck; grapes, plums, jujubes and kumquats for prosperity.' },
  { name:'Ramadan', cm:'arab', start:'2027-02-07', end:'2027-03-08', note:'Fasts are broken with dates, figs, apricots and plums, and vegetables like broad beans, zucchini and okra.' },
  { name:'Lantern Festival', cm:'asian', start:'2027-02-21', end:'2027-02-21', note:'Closes the Lunar New Year season.' },
  { name:'Eid el-Fitr', cm:'arab', start:'2027-03-09', end:'2027-03-10', note:'A sweet breakfast, mint tea, dates, salads, carrots and zucchini.' },
  { name:'Orthodox Easter', cm:'greek', start:'2027-05-02', end:'2027-05-02', note:'Eggplants, lettuce, dandelions and vlita are often on the table.' },
  { name:'Cinco de Mayo', cm:'hispanic', start:'2027-05-05', end:'2027-05-05', note:'Avocados for guacamole, colourful peppers, fresh corn, mango and papaya.' },
  { name:'Rosh Hashanah', cm:'jewish', start:'2027-10-01', end:'2027-10-03', note:'Apples dipped in honey, pomegranate, dates, figs, leeks, beets and squash.' },
  { name:'Sukkot', cm:'jewish', start:'2027-10-15', end:'2027-10-22', note:'A week-long harvest celebration.' },
  { name:'Diwali', cm:'indian', start:'2027-10-29', end:'2027-10-29', note:'The festival of lights, with gifts, sweets and treats over five days.' },
];

(() => {
  const $ = s => document.querySelector(s);
  const grid = $('#guideGrid');
  if (!grid) return;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const tempLabel = t => t[0] === t[1] ? `${t[0]} °C` : `${t[0]}–${t[1]} °C`;
  const typeLabel = {fruit:'Fruit', vegetable:'Vegetable', nut:'Nut'};
  const cmTag = c => `<span class="tag-cm cm-${c}">${COMMUNITIES[c]}</span>`;

  /* ---- celebrations ---- */
  const cel = $('#celebs');
  if (cel) {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const up = CELEBRATIONS.map(c => ({...c, s:new Date(c.start + 'T00:00'), e:new Date(c.end + 'T23:59')})).filter(c => c.e >= today).sort((a, b) => a.s - b.s);
    const fmt = d => d.toLocaleDateString('en-CA', {month:'short', day:'numeric'});
    cel.innerHTML = up.map((c, i) => {
      const days = Math.round((c.s - today) / 864e5);
      const soon = c.s <= today ? 'On now' : i === 0 ? `In ${days} day${days === 1 ? '' : 's'}` : '';
      const range = c.start === c.end ? fmt(c.s) + ', ' + c.s.getFullYear() : `${fmt(c.s)} – ${fmt(c.e)}, ${c.e.getFullYear()}`;
      return `<article class="celeb cm-${c.cm}">${soon ? `<span class="soon">${soon}</span>` : ''}
        <div class="when"><div class="cal"><b>${c.s.getDate()}</b><small>${c.s.toLocaleDateString('en-CA', {month:'short'})}</small></div>
        <div><h3>${esc(c.name)}</h3><div class="dates">${range}</div></div></div>
        <p>${esc(c.note)}</p><div>${cmTag(c.cm)}</div></article>`;
    }).join('');
  }

  /* ---- grid + filters ---- */
  const state = {type:'all', cm:'all', q:''};
  const count = $('#guideCount');
  function render(){
    const q = state.q.trim().toLowerCase();
    const list = GUIDE.filter(p => (state.type === 'all' || p.type === state.type)
      && (state.cm === 'all' || p.cm.includes(state.cm))
      && (!q || (p.name + ' ' + p.desc).toLowerCase().includes(q)));
    count.textContent = `${list.length} product${list.length === 1 ? '' : 's'}`;
    grid.innerHTML = list.length ? list.map(p => `
      <button class="gcard" data-id="${p.id}" aria-haspopup="dialog">
        <div class="ph"><img src="assets/guide/${p.id}.jpg" alt="${esc(p.name)}" loading="lazy">
          <span class="type">${typeLabel[p.type]}</span>
          <span class="temp"><svg><use href="#therm"/></svg>${tempLabel(p.t)}</span></div>
        <div class="body"><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p><div class="cms">${p.cm.map(cmTag).join('')}</div></div>
      </button>`).join('')
      : `<div class="empty"><h3>Nothing here yet</h3><p>Try another filter, or ask your rep: we carry 2,500+ products every day.</p></div>`;
  }
  document.querySelector('[data-chips="type"]').addEventListener('chips', e => { state.type = e.detail; render(); });
  document.querySelector('[data-chips="cm"]').addEventListener('chips', e => { state.cm = e.detail; render(); });
  $('#guideSearch').addEventListener('input', e => { state.q = e.target.value; render(); });
  render();

  /* ---- detail sheet ---- */
  const dlg = $('#sheet'), body = $('#sheetBody');
  function open(id){
    const p = GUIDE.find(x => x.id === id); if (!p) return;
    const pos = v => ((v + 2) / 17 * 100).toFixed(1);
    body.innerHTML = `
      <div class="sheet-ph"><img src="assets/guide/${p.id}.jpg" alt="${esc(p.name)}"></div>
      <div class="sheet-body">
        <div><span class="label" style="background:var(--lime)">${typeLabel[p.type]}</span></div>
        <h2 id="sheetTitle">${esc(p.name)}</h2>
        <p class="desc">${esc(p.desc)}</p>
        <div class="fact wide"><h4>Optimal storage</h4>
          <div class="tbar"><span class="rng" style="left:calc(${pos(p.t[0])}% - 6px);right:calc(${(100 - pos(p.t[1])).toFixed(1)}% - 6px)"></span><span class="lab" style="left:${((+pos(p.t[0]) + +pos(p.t[1])) / 2).toFixed(1)}%">${tempLabel(p.t)}</span></div>
          <div class="tticks"><span>–2 °C</span><span>+15 °C</span></div>
          <p style="margin-top:10px">Keeps ${esc(p.keep)}.</p></div>
        <div class="facts-grid">
          <div class="fact"><h4>Buying tip</h4><p>${esc(p.buy)}</p></div>
          <div class="fact"><h4>How to eat it</h4><p>${esc(p.eat)}</p></div>
          <div class="fact wide"><h4>Nutrition</h4><p>${esc(p.nut)}</p></div>
        </div>
        <div><h4 style="margin:0 0 8px;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:17px">Popular with</h4><div class="cms" style="display:flex;gap:6px;flex-wrap:wrap">${p.cm.map(cmTag).join('')}</div></div>
        <a class="btn btn-main" href="contact.html#account" style="align-self:flex-start">Ask about availability <span class="ar"><svg><use href="#arr"/></svg></span></a>
      </div>`;
    dlg.showModal();
    history.replaceState(null, '', '#' + p.id);
  }
  grid.addEventListener('click', e => { const c = e.target.closest('.gcard'); if (c) open(c.dataset.id); });
  $('#sheetClose').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => history.replaceState(null, '', location.pathname));
  if (location.hash.length > 1) open(location.hash.slice(1));
})();
