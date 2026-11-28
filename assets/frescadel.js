/* Frescadel product catalogue (pack shots from frescadel.com) and filters. */
const FRESCADEL_PACKS = [
  // conventional
  { id:'c01', name:'Avocados', range:'conventional', format:'net' },
  { id:'c06', name:'Avocados', range:'conventional', format:'carton' },
  { id:'c07', name:'Baby bok choy', range:'conventional', format:'bag' },
  { id:'c04', name:'Brussels sprouts', range:'conventional', format:'bag' },
  { id:'c10', name:'Brussels sprouts', range:'conventional', format:'handle' },
  { id:'c08', name:'Clementines', range:'conventional', format:'net' },
  { id:'c11', name:'Grapefruit', range:'conventional', format:'net' },
  { id:'c02', name:'Kiwis', range:'conventional', format:'clamshell' },
  { id:'c12', name:'Lemons', range:'conventional', format:'net' },
  { id:'c03', name:'Limes', range:'conventional', format:'net' },
  { id:'c05', name:'Oranges', range:'conventional', format:'net' },
  { id:'c13', name:'Oranges', range:'conventional', format:'net', note:'Frescadel sleeve' },
  { id:'c09', name:'Red field peppers', range:'conventional', format:'tray' },
  // organic (Frescadel Bio)
  { id:'o03', name:'Avocados', range:'organic', format:'net' },
  { id:'o08', name:'Blood oranges', range:'organic', format:'net' },
  { id:'o04', name:'Brussels sprouts', range:'organic', format:'bag' },
  { id:'o05', name:'Clementines', range:'organic', format:'carton' },
  { id:'o12', name:'Clementines', range:'organic', format:'net' },
  { id:'o07', name:'Corn', range:'organic', format:'tray' },
  { id:'o01', name:'Grapefruit', range:'organic', format:'net' },
  { id:'o10', name:'Kale', range:'organic', format:'bag' },
  { id:'o02', name:'Kiwis', range:'organic', format:'clamshell' },
  { id:'o11', name:'Kiwis', range:'organic', format:'handle' },
  { id:'o06', name:'Lemons', range:'organic', format:'net' },
  { id:'o15', name:'Limes', range:'organic', format:'net' },
  { id:'o14', name:'Oranges', range:'organic', format:'net' },
  { id:'o13', name:'Red onions', range:'organic', format:'net' },
  { id:'o09', name:'Turmeric', range:'organic', format:'clamshell' },
];
const PACK_FORMATS = { net:'Net bag', bag:'Bag', handle:'Handle bag', clamshell:'Clamshell', tray:'Tray', carton:'Carton' };

(() => {
  const grid = document.getElementById('packs');
  if (!grid) return;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const tints = ['var(--banana)', 'var(--dragon)', 'var(--lime)', 'var(--sky)'];
  const state = { range:'all', format:'all' };
  const count = document.getElementById('packCount');

  // optional pack-type chips, built from the data when the page includes the row
  const fchips = document.getElementById('formatChips');
  if (fchips) {
    const used = [...new Set(FRESCADEL_PACKS.map(p => p.format))];
    fchips.insertAdjacentHTML('beforeend', Object.entries(PACK_FORMATS).filter(([k]) => used.includes(k))
      .map(([k, v]) => `<button data-v="${k}" aria-pressed="false">${v}s</button>`).join(''));
  }

  function render(){
    const list = FRESCADEL_PACKS.filter(p => (state.range === 'all' || p.range === state.range) && (state.format === 'all' || p.format === state.format));
    count.textContent = `${list.length} product${list.length === 1 ? '' : 's'}`;
    grid.innerHTML = list.length ? list.map((p, i) => `
      <figure class="pack">
        <div class="pack-ph" style="--t:${tints[i % 4]}"><img src="assets/frescadel/products/${p.id}.webp" alt="Frescadel ${p.range === 'organic' ? 'organic ' : ''}${esc(p.name.toLowerCase())}, ${PACK_FORMATS[p.format].toLowerCase()}" loading="lazy"></div>
        <figcaption><b>${esc(p.name)}</b><span>${PACK_FORMATS[p.format]}${p.note ? ' · ' + esc(p.note) : ''}</span>${p.range === 'organic' ? '<em class="bio">Organic</em>' : ''}</figcaption>
      </figure>`).join('')
      : `<div class="empty"><h3>No pack in this format yet</h3><p>Ask us: our packing line adapts quickly to custom formats.</p></div>`;
  }
  document.querySelector('[data-chips="range"]').addEventListener('chips', e => { state.range = e.detail; render(); });
  fchips?.addEventListener('chips', e => { state.format = e.detail; render(); });
  render();
})();
