/* Shared behaviour for every page. Each block only runs when its elements exist. */
(() => {
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
  window.CW = { $, $$, reduce, clamp };

  /* theme toggle */
  const themeMeta = $('meta[name=theme-color]');
  const syncMeta = () => { if (themeMeta) themeMeta.content = root.dataset.theme === 'dark' ? '#0d241b' : '#fff7e3'; };
  syncMeta();
  $('#themeBtn')?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    syncMeta();
    try { localStorage.setItem('cw-theme', root.dataset.theme); } catch (e) {}
  });

  /* nav hides on scroll down, returns on scroll up */
  const nav = $('#nav'); let lastY = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    if (nav && Math.abs(y - lastY) > 4) nav.classList.toggle('hide', y > lastY && y > 300 && !document.body.classList.contains('menu-open'));
    lastY = y;
  }, {passive:true});

  /* mobile menu */
  const burger = $('.burger');
  burger?.addEventListener('click', () => { const o = document.body.classList.toggle('menu-open'); burger.setAttribute('aria-expanded', o); });
  $$('#mobileMenu a').forEach(a => a.addEventListener('click', () => { document.body.classList.remove('menu-open'); burger?.setAttribute('aria-expanded', false); }));

  /* toast for concept-only actions */
  const toast = document.createElement('div');
  toast.className = 'toast'; toast.setAttribute('role', 'status');
  document.body.append(toast);
  let tt;
  CW.toast = msg => { toast.textContent = msg; toast.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('show'), 2800); };
  $$('form[data-concept]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); CW.toast(f.dataset.concept); }));

  /* reveal on scroll */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.12, rootMargin:'0px 0px -40px 0px'});
  CW.observe = el => io.observe(el);
  $$('.rv').forEach(el => io.observe(el));

  /* hero video: pause button, hide poster once it plays */
  const v = $('#heroVideo'), frame = $('#heroFrame');
  if (v && frame) {
    const poster = $('.poster', frame);
    v.addEventListener('playing', () => { if (poster) poster.style.display = 'none'; });
    if (reduce) { v.removeAttribute('autoplay'); v.pause(); frame.classList.add('paused'); }
    $('#vidToggle')?.addEventListener('click', e => {
      if (v.paused) { v.play(); frame.classList.remove('paused'); e.currentTarget.setAttribute('aria-label', 'Pause video'); }
      else { v.pause(); frame.classList.add('paused'); e.currentTarget.setAttribute('aria-label', 'Play video'); }
    });
  }

  /* scroll-driven: circle reveal + floating produce parallax */
  const rev = $('#reveal');
  const floats = $$('[data-par]');
  function onScroll(){
    if (reduce) return;
    if (rev) {
      const r = rev.getBoundingClientRect();
      const p = clamp(-r.top / (r.height - innerHeight), 0, 1);
      const e = 1 - Math.pow(1 - p, 2);
      rev.style.setProperty('--rr', (14 + e * 64).toFixed(2) + '%');
      rev.style.setProperty('--rs', (1.15 - e * .15).toFixed(3));
      rev.style.setProperty('--ro', clamp(1 - p * 2.4, 0, 1).toFixed(3));
      rev.style.setProperty('--co', clamp((p - .62) * 4, 0, 1).toFixed(3));
    }
    floats.forEach(f => { const b = f.parentElement.getBoundingClientRect(); const k = (b.top + b.height / 2 - innerHeight / 2) / innerHeight; f.style.transform = `translateY(${(k * +f.dataset.par).toFixed(1)}px)`; });
  }
  if (rev || floats.length) { addEventListener('scroll', () => requestAnimationFrame(onScroll), {passive:true}); onScroll(); }

  /* homepage product categories: hover / click / auto-cycle */
  const tabs = $$('#catList button');
  if (tabs.length) {
    const DESC = [
      'Berries, citrus, stone fruit and tropicals. A full fruit program all year, local in season and imported the rest of the time.',
      'Field and greenhouse vegetables, conventional and organic, picked for flavour and shelf life.',
      'Bitter melon, dragon fruit and other specialties. Browse them all in our Exotic Produce Guide.',
      'Twenty-two ripening rooms bring every load to the exact colour your stores ask for.',
      'Clamshells, bags and trays packed in-house under the Frescadel brand, or under yours.'
    ];
    const panels = $$('.cat-panel'), desc = $('#catDesc p');
    let cur = 0, auto, touched = false;
    const show = i => { cur = i; tabs.forEach((t, j) => t.setAttribute('aria-selected', j === i)); panels.forEach((p, j) => p.classList.toggle('on', j === i)); desc.textContent = DESC[i]; };
    const pick = i => { touched = true; clearInterval(auto); show(i); };
    tabs.forEach((t, i) => ['mouseenter', 'click', 'focus'].forEach(ev => t.addEventListener(ev, () => pick(i))));
    if (!reduce) new IntersectionObserver(([e]) => { clearInterval(auto); if (e.isIntersecting && !touched) auto = setInterval(() => show((cur + 1) % tabs.length), 3200); }, {threshold:.4}).observe($('#products'));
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
    if (t && h >= t[0] && h < t[1]) return {open:true, text:'Open now', sub:`Closes at ${t[1]}:00 · 1370 De Beauharnois W.`, d};
    if (t && h < t[0]) return {open:false, text:`Opens today at ${t[0]}:00`, sub:'1370 De Beauharnois West, Montréal', d};
    for (let i = 1; i <= 7; i++) { const n = (d + i) % 7; if (HOURS[n]) return {open:false, text:`Opens ${i === 1 ? 'tomorrow' : DAYS[n]} at ${HOURS[n][0]}:00`, sub:'1370 De Beauharnois West, Montréal', d}; }
  }
  function paint(){
    const s = status();
    $$('.js-status').forEach(el => { el.classList.toggle('is-open', s.open); const t = $('.js-status-text', el); if (t) t.textContent = (el.closest('.hours') || 'long' in el.dataset) ?(s.open ? 'Open now' : 'Closed · ' + s.text.toLowerCase()) : s.text; });
    $$('.js-status-sub').forEach(el => el.textContent = s.sub);
    $$('tr[data-d]').forEach(tr => tr.classList.toggle('today', +tr.dataset.d === s.d));
  }
  if ($('.js-status')) { paint(); setInterval(paint, 60000); }

  /* floating info card: appears after the hero, dismissible */
  const info = $('#info');
  if (info) {
    let closed = false;
    const exp = $('#expertise'), small = matchMedia('(max-width:600px)');
    const sync = () => { if (closed) return; info.classList.toggle('gone', scrollY < innerHeight * .6 || innerHeight + scrollY > document.body.scrollHeight - 420); info.classList.toggle('mini', small.matches || (exp && exp.getBoundingClientRect().top < innerHeight * .5)); };
    sync(); addEventListener('scroll', sync, {passive:true});
    $('#infoClose')?.addEventListener('click', () => { closed = true; info.classList.add('gone'); });
  }

  /* generic chip groups: one pressed at a time */
  $$('[data-chips]').forEach(g => g.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', g).forEach(x => x.setAttribute('aria-pressed', x === b));
    g.dispatchEvent(new CustomEvent('chips', {detail: b.dataset.v}));
  }));
})();

/* Hero line: size it so it is exactly as wide as the row of buttons under it,
   so the two line up edge to edge at every screen width. */
(() => {
  const line = document.querySelector('.hero h1.hero-serif');
  const row = document.querySelector('.hero .hero-ctas');
  if (!line || !row) return;
  const fit = () => {
    line.style.fontSize = '';
    const btns = [...row.children].map(b => b.getBoundingClientRect());
    if (!btns.length) return;
    const target = Math.max(...btns.map(r => r.right)) - Math.min(...btns.map(r => r.left));
    const range = document.createRange();
    range.selectNodeContents(line);
    const now = range.getBoundingClientRect().width;
    const size = parseFloat(getComputedStyle(line).fontSize);
    if (!now || !target) return;
    const next = Math.max(14, Math.min(40, size * target / now));
    line.style.fontSize = next.toFixed(2) + 'px';
  };
  fit();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  let t;
  addEventListener('resize', () => { clearTimeout(t); t = setTimeout(fit, 80); });
})();
