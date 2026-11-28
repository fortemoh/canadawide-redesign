/* Shared behaviour for every page. Each block only runs when its elements exist. */
(() => {
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.CW = { $, $$, reduce };

  /* theme toggle */
  const themeMeta = $('meta[name=theme-color]');
  const syncMeta = () => { if (themeMeta) themeMeta.content = root.dataset.theme === 'dark' ? '#0e1613' : '#f4f6f5'; };
  syncMeta();
  $('#themeBtn')?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    syncMeta();
    try { localStorage.setItem('cw-theme', root.dataset.theme); } catch (e) {}
  });

  /* header shadow once the page scrolls */
  const onScroll = () => document.body.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, {passive:true}); onScroll();

  /* mobile menu */
  const burger = $('.burger');
  const closeMenu = () => { document.body.classList.remove('menu-open'); burger?.setAttribute('aria-expanded', false); };
  burger?.addEventListener('click', () => { const o = document.body.classList.toggle('menu-open'); burger.setAttribute('aria-expanded', o); });
  $$('#mobileMenu a').forEach(a => a.addEventListener('click', closeMenu));
  addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  /* toast for concept-only actions */
  const toast = document.createElement('div');
  toast.className = 'toast'; toast.setAttribute('role', 'status');
  document.body.append(toast);
  let tt;
  CW.toast = msg => { toast.textContent = msg; toast.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('show'), 2800); };
  $$('form[data-concept]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); CW.toast(f.dataset.concept); }));

  /* gentle reveal on scroll */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.1, rootMargin:'0px 0px -30px 0px'});
  $$('.rv').forEach(el => io.observe(el));

  /* hero video: pause button, hide poster once it plays */
  const v = $('#heroVideo'), hero = $('#hero');
  if (v && hero) {
    const poster = $('.poster', hero);
    v.addEventListener('playing', () => { if (poster) poster.style.display = 'none'; });
    if (reduce) { v.removeAttribute('autoplay'); v.pause(); hero.classList.add('paused'); }
    $('#vidToggle')?.addEventListener('click', e => {
      if (v.paused) { v.play(); hero.classList.remove('paused'); e.currentTarget.setAttribute('aria-label', 'Pause video'); }
      else { v.pause(); hero.classList.add('paused'); e.currentTarget.setAttribute('aria-label', 'Play video'); }
    });
  }

  /* live sales room status (Montréal time) */
  const HOURS = {1:[3,12],2:[3,12],3:[3,12],4:[3,12],5:[3,12],6:[4,11],0:null};
  const DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  function mtl(){
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/Toronto',weekday:'short',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()).map(x => [x.type, x.value]));
    return {d:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday), h:+p.hour + (+p.minute) / 60};
  }
  function status(){
    const {d, h} = mtl(), t = HOURS[d];
    if (t && h >= t[0] && h < t[1]) return {open:true, short:`open now until ${t[1]}:00`, long:`Open now · until ${t[1]}:00`, d};
    if (t && h < t[0]) return {open:false, short:`opens today at ${t[0]}:00`, long:`Closed · opens today at ${t[0]}:00`, d};
    for (let i = 1; i <= 7; i++) { const n = (d + i) % 7; if (HOURS[n]) { const w = i === 1 ? 'tomorrow' : DAYS[n]; return {open:false, short:`opens ${w} at ${HOURS[n][0]}:00`, long:`Closed · opens ${w} at ${HOURS[n][0]}:00`, d}; } }
  }
  function paint(){
    const s = status();
    $$('.js-status').forEach(el => { el.classList.toggle('is-open', s.open); const t = $('.js-status-text', el); if (t) t.textContent = 'long' in el.dataset ? s.long : s.short; });
    $$('tr[data-d]').forEach(tr => tr.classList.toggle('today', +tr.dataset.d === s.d));
  }
  if ($('.js-status')) { paint(); setInterval(paint, 60000); }

  /* chip groups: one pressed at a time */
  $$('[data-chips]').forEach(g => g.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', g).forEach(x => x.setAttribute('aria-pressed', x === b));
    g.dispatchEvent(new CustomEvent('chips', {detail: b.dataset.v}));
  }));
})();
