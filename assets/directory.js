/* Team directory (from canadawidefruits.com/contact). Office extensions only; mobile numbers are left out on purpose.
   Photos: assets/team/<email name>.webp, cropped from the headshots on the same page. */
const DEPTS = {
  management: {label:'Management', c:'#ffc83d'},
  sales: {label:'Purchasing & sales', c:'#cde35a'},
  organic: {label:'Organic products', c:'#7fd3a8'},
  marketing: {label:'Marketing', c:'#f7a8c8'},
  logistics: {label:'Logistics', c:'#a9d8f5'},
  accounting: {label:'Accounting', c:'#c6b7f2'},
  operations: {label:'Operations', c:'#ffb347'},
  safety: {label:'Food safety', c:'#ff9f6b'},
  hr: {label:'Human resources', c:'#e9d8a6'},
};

const TEAM = [
  ['management','Ioannis (John) Pitsikoulis','Founder','john',null],
  ['management','George Pitsikoulis','President & CEO','george',640],
  ['management','Mike Pitsikoulis','Executive Vice President','mike',648],
  ['management','Nick Pitsikoulis','Executive Vice President','nick',639],
  ['management','Chris Sarantis','Senior Vice President, Business Development','chris',652],
  ['management','Nunzio Trocchia, CA','Chief Financial Officer','nunzio',648],
  ['sales','Yanni Alexakis','Senior Director, Sales and Purchasing','yanni',248],
  ['sales','Angelo Spanos','Sales and purchasing','angelo',644],
  ['sales','Biagio Fonicolo','Sales and purchasing','biagio',675],
  ['sales','Nick Kouimanis','Sales and purchasing','nick.k',647],
  ['sales','Martin Dupuis','Sales and purchasing','martin',394],
  ['sales','Frank Vitoratos','Sales and purchasing','frank',247],
  ['sales','Elena Pitsikoulis','Sales and purchasing','elena',223],
  ['sales','Nick Tsirmbas','Sales and purchasing','nick.t',381],
  ['sales','Ritchie Haddad','Sales and purchasing','ritchie',641],
  ['sales','Daniel Ouimet','Sales and purchasing','daniel',668],
  ['sales','Darwin Luciano','Sales and purchasing','darwin',660],
  ['sales','Rafek Shehata','Sales and purchasing','rafek',109],
  ['sales','Sebastien Padritge','Sales and purchasing','sebastien',275],
  ['sales','Cristiana Sarantis','Sales and purchasing','cristiana',375],
  ['sales','Dominic Scardera','Sales and purchasing','dominic',116],
  ['sales','Peter-Jagger Sarantis','Sales and purchasing','peterjagger',694],
  ['sales','Piera Passarelli','Sales support','piera',233],
  ['organic','George Tsigakis','Organic products','george.t',672],
  ['organic','Carole Giroux','Organic products','carole',269],
  ['organic','Nathalie Daoust','Organic products','nathalie',686],
  ['marketing','Ozane Faubert','Marketing','ozane',274],
  ['marketing','Vanessa Benoit','Marketing','vanessa',388],
  ['marketing','Audrey Louis-Marie','Marketing','audrey',390],
  ['logistics','Roxanne Cloutier','Logistics','roxanne',323],
  ['logistics','Peter Tsatoumas','Logistics','peter',251],
  ['logistics','Simon-Dan Petrescu','Logistics','simon',380],
  ['logistics','Harleen Kaur','Logistics','harleen',350],
  ['accounting','Martine Genest','Financial Controller','martine',234],
  ['accounting','Nicolina Caterina','Accounts payable, U.S. and international','nickie',249],
  ['accounting','Stacey Kagadis','Canadian accounts payable','stacey',229],
  ['accounting','Mary Spanos','Accounts receivable','mary',230],
  ['accounting','Marymena D\'Orazio','Accounts receivable','marymena',232],
  ['accounting','Roula Spanos','Accounts receivable','roula',231],
  ['accounting','Kiki Voukelatos','Accounting','kiki',387],
  ['operations','Emmanuel Bitsakis','Chief of Operations','manny',651],
  ['operations','Billy Kritselas','Operations','billy',646],
  ['operations','Dennis Angelopoulos','Operations','dennis',354],
  ['operations','Serge D\'Amour','Operations','serge',265],
  ['operations','George Alatzas','Operations','georgealatzas',260],
  ['operations','Yianni Pitsikoulis','Operations','yianni',114],
  ['operations','Michael Floreskul','IT','michael',339],
  ['safety','Seynabou Diop','Food safety','seynabou',291],
  ['safety','Shirley Atoche','Food safety','shirley',391],
  ['hr','Stella Scalia','Human resources','stella',236],
  ['hr','Nancy Fradette','Human resources','nancy',287],
].map(([dept, name, role, user, ext]) => ({dept, name, role, user, email: ext ? user + '@canadawidefruits.com' : null, ext}));

(() => {
  const grid = document.getElementById('people');
  if (!grid) return;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const chips = document.getElementById('deptChips');
  chips.insertAdjacentHTML('beforeend', Object.entries(DEPTS).map(([k, d]) =>
    `<button data-v="${k}" aria-pressed="false"><span class="dotc" style="background:${d.c}"></span>${d.label}</button>`).join(''));
  const state = {dept:'all', q:''};
  const count = document.getElementById('peopleCount');
  // one card: photo, name and contact buttons (no position title; the department is the group heading)
  const card = p => `
      <article class="person">
        <span class="avatar ph" style="--cm:${DEPTS[p.dept].c}"><img src="assets/team/${p.user}.webp?v=480" alt="" loading="lazy" width="480" height="480"></span>
        <div class="who"><b>${esc(p.name)}</b>
          ${p.ext ? `<div class="links"><a href="mailto:${p.email}" title="${p.email}"><svg><use href="#mail"/></svg>Email</a><a href="tel:+15143823232,${p.ext}"><svg><use href="#phone"/></svg>Ext. ${p.ext}</a></div>` : ''}
        </div>
      </article>`;
  function render(){
    const q = state.q.trim().toLowerCase();
    const list = TEAM.filter(p => (state.dept === 'all' || p.dept === state.dept) && (!q || (p.name + ' ' + p.role + ' ' + DEPTS[p.dept].label).toLowerCase().includes(q)));
    count.textContent = `${list.length} ${list.length === 1 ? 'person' : 'people'}`;
    // one block per department, in the order of the filter chips
    grid.innerHTML = list.length ? Object.entries(DEPTS).map(([k, d]) => {
      const people = list.filter(p => p.dept === k);
      if (!people.length) return '';
      return `
    <section class="dept-group" aria-label="${esc(d.label)}">
      <h3 class="dept-title"><span class="dotc" style="background:${d.c}"></span>${esc(d.label)}<span class="n">${people.length}</span></h3>
      <div class="people">${people.map(card).join('')}</div>
    </section>`;
    }).join('')
      : `<div class="empty"><h3>No one by that name</h3><p>Try another search, or call our main line at 514 382-3232.</p></div>`;
  }
  chips.addEventListener('chips', e => { state.dept = e.detail; render(); });
  document.getElementById('peopleSearch').addEventListener('input', e => { state.q = e.target.value; render(); });
  render();
})();
