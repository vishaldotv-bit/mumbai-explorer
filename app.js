/* Mumbai Explorer. Vanilla JS, no build step. Personal data lives in localStorage on the phone. */
'use strict';
{
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const LINE = { treks: '#138a4e', hills: '#2f6fd6', beaches: '#00939c', adventure: '#e2541e', city: '#8a3fb0', nature: '#6f9a1e', cafes: '#9a5b2f', other: '#5b6670' };
const FOOD_TYPE = { c: 'Cafe', r: 'Restaurant', f: 'Fast food', i: 'Desserts' };
const FOOD_LINE = { c: '#9a5b2f', r: '#c0392b', f: '#e2741e', i: '#c2417e' };
const STATUS_LABEL = { wishlist: 'Wishlist', planned: 'Planned', done: 'Done' };

const ICON = {
  compass: '<circle cx="12" cy="12" r="10"/><path d="m16.2 7.8-2.1 6.3-6.3 2.1 2.1-6.3z"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  cup: '<path d="M17 8h1a4 4 0 0 1 0 8h-1"/><path d="M3 8h14v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z"/><path d="M7 2v2M11 2v2M15 2v2"/>',
  bookmark: '<path d="M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="11" cy="11" r="7.5"/><path d="m20.5 20.5-4-4"/>',
  sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.6 1-1.1a5.5 5.5 0 0 0 0-7.7z"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  share: '<path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M16 6l-4-4-4 4M12 2v13"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  nav: '<path d="M3 11 22 2l-9 19-2-8z"/>',
  train: '<rect x="4" y="3" width="16" height="14" rx="3"/><path d="M4 11h16M8 21l2-4M16 21l-2-4M8 14h.01M16 14h.01"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  left: '<path d="m15 18-6-6 6-6"/>',
  right: '<path d="m9 18 6-6-6-6"/>',
  out: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  locate: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
  install: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
  tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
};
const icon = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON[n] || ''}</svg>`;

const PACKING = {
  'Essentials': ['Trek shoes with good grip', 'Backpack, 20 to 30 L', '2 to 3 L of water', 'ORS or electrolyte sachets', 'Snacks: chikki, dates, bananas', 'Cap and sunscreen', 'Power bank', 'ID card and some cash', 'First aid and personal medicines'],
  'Monsoon': ['Rain jacket or poncho', 'Rain cover for the backpack', 'Zip-lock bags for phone and wallet', 'Spare socks', 'Quick-dry clothes, no jeans'],
  'Night or overnight': ['Headlamp and spare batteries', 'Light jacket', 'Sleeping bag or mat', 'Toothbrush and small towel'],
};

// ---------- state ----------
const KEY = 'mumbai-explorer.v1';
const state = (() => {
  try { const s = JSON.parse(localStorage.getItem(KEY)) || {}; return { items: s.items || {}, plans: s.plans || [], custom: s.custom || [], prices: s.prices || {} }; }
  catch { return { items: {}, plans: [], custom: [], prices: {} }; }
})();
const save = () => localStorage.setItem(KEY, JSON.stringify(state));
const itemState = (id) => (state.items[id] ||= {});

let BASE = { categories: [], items: [] };
let FOOD = null;
const NOW = new Date();
const NOW_MONTH = NOW.getMonth();
const ui = {
  tab: 'discover', cat: '', q: '', seasonOnly: false, sort: 'season',
  f: { dist: '', diff: '', fee: '', status: '', month: '' },
  cal: { y: NOW.getFullYear(), m: NOW_MONTH, sel: null },
  saved: 'wishlist',
  eat: { pos: null, label: '', radius: 3, type: '', sort: 'price', veg: false, q: '' },
};

// ---------- helpers ----------
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const allItems = () => [...BASE.items, ...state.custom];
const findItem = (id) => allItems().find((i) => i.id === id);
const catLabel = (id) => BASE.categories.find((c) => c.id === id)?.label || 'Other';
const catShort = (id) => ({ treks: 'Treks', hills: 'Getaways', beaches: 'Beaches', adventure: 'Adventure', city: 'City', nature: 'Nature', cafes: 'Cafes' }[id] || 'Other');
const lineOf = (it) => LINE[it?.category] || LINE.other;
const toISO = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const fromISO = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const todayISO = () => toISO(new Date());
const addDays = (iso, n) => { const d = fromISO(iso); d.setDate(d.getDate() + n); return toISO(d); };
const fmtDate = (iso) => { const d = fromISO(iso); return `${d.getDate()} ${MONTHS[d.getMonth()]}`; };
const fmtRange = (a, b) => (a === b ? fmtDate(a) : `${fmtDate(a)} to ${fmtDate(b)}`);
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

function seasonMonths(season) {
  if (!season) return null;
  if (/all year|weekdays/i.test(season)) return new Set(MONTHS.map((_, i) => i));
  const found = [...season.matchAll(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*/gi)].map((m) => MONTHS.findIndex((x) => x.toLowerCase() === m[1].toLowerCase()));
  if (!found.length) return null;
  if (found.length === 1) return new Set(found);
  const out = new Set();
  for (let i = found[0]; ; i = (i + 1) % 12) { out.add(i); if (i === found[1]) break; }
  return out;
}
const inSeason = (it, m) => { const s = seasonMonths(it.season); return s ? s.has(m) && s.size < 12 : false; };
const goodIn = (it, m) => { const s = seasonMonths(it.season); return s ? s.has(m) : false; };

function durationDays(it) {
  const d = it.duration || '';
  let m = d.match(/(\d+)\s*(?:-\s*(\d+))?\s*day/i);
  if (m) return Math.max(1, Math.min(7, Number(m[2] || m[1])));
  m = d.match(/(\d+)\s*night/i);
  if (m) return Math.min(7, Number(m[1]) + 1);
  return 1;
}
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(() => (t.hidden = true), 2600);
}
function download(name, text, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
function hydrateIcons(root = document) {
  $$('[data-icon]', root).forEach((el) => { if (!el.querySelector('svg')) el.insertAdjacentHTML('afterbegin', icon(el.dataset.icon)); });
}

// ---------- status & plans ----------
function statusOf(id) {
  const s = state.items[id];
  if (s?.status === 'done') return 'done';
  if (state.plans.some((p) => p.itemId === id && p.end >= todayISO())) return 'planned';
  return s?.status || '';
}
const plansOn = (iso) => state.plans.filter((p) => p.start <= iso && p.end >= iso);
const conflicts = (s, e) => state.plans.filter((p) => p.start <= e && p.end >= s);
function icsFor(plans) {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const ie = (s) => String(s || '').replace(/\\/g, '\\\\').replace(/[,;]/g, (m) => '\\' + m).replace(/\n/g, '\\n');
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Mumbai Explorer//EN', 'CALSCALE:GREGORIAN'];
  for (const p of plans) {
    const it = findItem(p.itemId);
    const desc = [it?.getThere && `Getting there: ${it.getThere}`, it?.cost && `Cost: ${it.cost}`, it?.link].filter(Boolean).join('\n');
    L.push('BEGIN:VEVENT', `UID:${p.id}@mumbai-explorer`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${p.start.replace(/-/g, '')}`,
      `DTEND;VALUE=DATE:${addDays(p.end, 1).replace(/-/g, '')}`, `SUMMARY:${ie(p.title)}`, `DESCRIPTION:${ie(desc)}`, `LOCATION:${ie(it?.area)}`,
      'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:Reminder', 'END:VALARM', 'END:VEVENT');
  }
  L.push('END:VCALENDAR');
  return L.join('\r\n');
}

// ---------- shared markup ----------
function kmCell(km) {
  if (km === 0) return '<span class="row-km"><b class="city">In city</b></span>';
  if (km == null) return '<span class="row-km"><b>–</b></span>';
  return `<span class="row-km"><b>${km}</b><small>km</small></span>`;
}
function statusTags(it) {
  const st = statusOf(it.id), s = state.items[it.id] || {};
  return [
    inSeason(it, NOW_MONTH) ? `<span class="tag tag-now">Good in ${MONTHS[NOW_MONTH]}</span>` : '',
    st ? `<span class="tag tag-${st}">${STATUS_LABEL[st]}</span>` : '',
    st === 'done' && s.rating ? `<span class="stars">${'★'.repeat(s.rating)}</span>` : '',
    it.custom ? '<span class="tag tag-mine">Added by you</span>' : '',
  ].join('');
}
function row(it, extraMeta = '') {
  const meta = [it.area, it.difficulty, it.duration].filter(Boolean).join(', ');
  const tags = statusTags(it);
  return `<button class="row" style="--c:${lineOf(it)}" data-open="${esc(it.id)}">
    ${kmCell(it.distanceKm)}<span class="row-line"></span>
    <span class="row-main"><span class="row-title">${esc(it.name)}</span>
      ${meta ? `<span class="row-meta">${esc(meta)}</span>` : ''}${extraMeta}
      ${tags ? `<span class="row-tags">${tags}</span>` : ''}</span>
  </button>`;
}
function emptyState(title, text, btn) {
  return `<div class="empty"><b>${title}</b>${text}${btn || ''}</div>`;
}

// ---------- DISCOVER ----------
function filteredItems() {
  const q = ui.q.trim().toLowerCase();
  const month = ui.seasonOnly ? NOW_MONTH : ui.f.month === '' ? null : Number(ui.f.month);
  const list = allItems().filter((it) => {
    if (ui.cat && it.category !== ui.cat) return false;
    if (q) {
      const hay = [it.name, it.area, it.notes, it.getThere, catLabel(it.category), it.difficulty, ...(it.tags || [])].join(' ').toLowerCase();
      if (!q.split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    if (month !== null && !goodIn(it, month)) return false;
    if (ui.f.dist !== '' && (it.distanceKm == null || it.distanceKm > Number(ui.f.dist))) return false;
    if (ui.f.diff && it.difficulty !== ui.f.diff) return false;
    if (ui.f.fee && it.fee !== ui.f.fee) return false;
    if (ui.f.status) { const s = statusOf(it.id); if (ui.f.status === 'none' ? s : s !== ui.f.status) return false; }
    return true;
  });
  const dist = (i) => i.distanceKm ?? 9999;
  if (ui.sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
  else if (ui.sort === 'distance') list.sort((a, b) => dist(a) - dist(b));
  else list.sort((a, b) => (inSeason(b, NOW_MONTH) - inSeason(a, NOW_MONTH)) || dist(a) - dist(b));
  return list;
}

function renderStrip() {
  const pool = allItems().filter((i) => inSeason(i, NOW_MONTH) && i.distanceKm > 0 && !['cafes', 'city'].includes(i.category)).sort((a, b) => a.distanceKm - b.distanceKm);
  const n = Math.min(12, pool.length);
  const picks = [];
  for (let k = 0; k < n; k++) { const it = pool[Math.round((k * (pool.length - 1)) / Math.max(1, n - 1))]; if (!picks.includes(it)) picks.push(it); }
  $('#strip-title').textContent = `Good in ${MONTHS_LONG[NOW_MONTH]}`;
  $('#strip').innerHTML = `<div class="stop terminus" role="listitem" style="--c:#fff"><span class="stop-name">Mumbai</span><span class="stop-dot"></span><span class="stop-km">0 km</span></div>` +
    picks.map((it) => `<button class="stop" role="listitem" style="--c:${lineOf(it)}" data-open="${esc(it.id)}"><span class="stop-name">${esc(it.name)}</span><span class="stop-dot"></span><span class="stop-km">${it.distanceKm} km</span></button>`).join('');
}

function renderLines() {
  const counts = {}; allItems().forEach((i) => (counts[i.category] = (counts[i.category] || 0) + 1));
  $('#lines').innerHTML = [{ id: '', label: 'All' }, ...BASE.categories].map((c) =>
    `<button class="line-chip" role="tab" aria-selected="${ui.cat === c.id}" data-cat="${c.id}" style="--c:${c.id ? LINE[c.id] : 'var(--ink)'}"><i></i>${esc(c.id ? catShort(c.id) : 'All')}<small>${c.id ? counts[c.id] || 0 : allItems().length}</small></button>`).join('');
}

const FILTER_TEXT = {
  dist: (v) => (v === '10' ? 'In the city' : `Within ${v} km`),
  diff: (v) => v, fee: (v) => (v === 'free' ? 'Free' : 'Paid'),
  status: (v) => ({ wishlist: 'Wishlist', planned: 'Planned', done: 'Done', none: 'Not saved' }[v]),
  month: (v) => `Good in ${MONTHS_LONG[v]}`,
};
function renderDiscover() {
  renderLines();
  const n = Object.values(ui.f).filter((v) => v !== '').length + (ui.seasonOnly ? 1 : 0);
  $('#filter-count').hidden = !n; $('#filter-count').textContent = n;
  $('#active-filters').innerHTML = [
    ui.seasonOnly ? `<button class="af" data-clear="season">Good in ${MONTHS_LONG[NOW_MONTH]}${icon('x')}</button>` : '',
    ...Object.entries(ui.f).filter(([, v]) => v !== '').map(([k, v]) => `<button class="af" data-clear="${k}">${esc(FILTER_TEXT[k](v))}${icon('x')}</button>`),
  ].join('');
  const list = filteredItems();
  $('#result-count').textContent = plural(list.length, ui.cat === 'cafes' ? 'cafe' : 'place');
  $('#list').innerHTML = list.length ? list.map((it) => row(it)).join('') : emptyState('Nothing on this line', 'Try another bucket or clear a filter.', '<button class="btn btn-outline" data-reset-filters>Clear filters</button>');
}

function openFilters() {
  const opt = (k, v, label) => `<button data-f="${k}" data-v="${v}" aria-pressed="${ui.f[k] === v}">${label}</button>`;
  const body = () => `
    ${sheetBand({ c: 'var(--band)', kicker: 'Discover', title: 'Filters' })}
    <div class="sheet-content">
      <label class="toggle"><input type="checkbox" id="ff-season" ${ui.seasonOnly ? 'checked' : ''}> Only what's good in ${MONTHS_LONG[NOW_MONTH]}</label>
      <div class="filter-group"><h3>Distance from Mumbai</h3><div class="chips">${opt('dist', '', 'Any')}${opt('dist', '10', 'In the city')}${opt('dist', '60', '60 km')}${opt('dist', '100', '100 km')}${opt('dist', '150', '150 km')}${opt('dist', '250', '250 km')}</div></div>
      <div class="filter-group"><h3>Difficulty</h3><div class="chips">${opt('diff', '', 'Any')}${opt('diff', 'Easy', 'Easy')}${opt('diff', 'Moderate', 'Moderate')}${opt('diff', 'Difficult', 'Difficult')}</div></div>
      <div class="filter-group"><h3>Cost</h3><div class="chips">${opt('fee', '', 'Any')}${opt('fee', 'free', 'Free or nearly')}${opt('fee', 'paid', 'Paid')}</div></div>
      <div class="filter-group"><h3>My status</h3><div class="chips">${opt('status', '', 'Any')}${opt('status', 'wishlist', 'Wishlist')}${opt('status', 'planned', 'Planned')}${opt('status', 'done', 'Done')}${opt('status', 'none', 'Not saved')}</div></div>
      <div class="filter-group"><h3>Good in a month</h3><label class="field"><select id="ff-month"><option value="">Any month</option>${MONTHS_LONG.map((m, i) => `<option value="${i}" ${ui.f.month === String(i) ? 'selected' : ''}>${m}</option>`).join('')}</select></label></div>
    </div>
    <div class="sheet-actions" style="grid-template-columns:1fr 2fr"><button class="act" data-reset-filters>Reset</button><button class="act" aria-pressed="true" style="--c:var(--band)" data-close>Show ${plural(filteredItems().length, 'result')}</button></div>`;
  openSheet(body(), 'filters');
  const refresh = () => { const y = $('.sheet-body').parentElement.scrollTop; $('#sheet-body').innerHTML = body(); hydrateIcons($('#sheet-body')); bindFilterInputs(); $('.sheet-body').parentElement.scrollTop = y; renderDiscover(); };
  const bindFilterInputs = () => {
    $('#ff-season').addEventListener('change', (e) => { ui.seasonOnly = e.target.checked; refresh(); });
    $('#ff-month').addEventListener('change', (e) => { ui.f.month = e.target.value; refresh(); });
  };
  bindFilterInputs();
  openFilters.refresh = refresh;
}

// ---------- SHEET ----------
const sheet = () => $('#sheet');
function sheetBand({ c, kicker, title, extra = '' }) {
  return `<div class="sheet-band" style="--c:${c}"><div class="band-top"><span class="band-kicker">${kicker}</span><button class="icon-btn" data-close aria-label="Close">${icon('x')}</button></div><h2 class="display">${esc(title)}</h2>${extra}</div>`;
}
function openSheet(html, kind = '') {
  const d = sheet();
  $('#sheet-body').innerHTML = html;
  hydrateIcons($('#sheet-body'));
  d.dataset.kind = kind;
  if (!d.open) { d.showModal(); history.pushState({ sheet: true }, ''); }
  d.scrollTop = 0;
}
function closeSheet() {
  if (!sheet().open) return;
  if (history.state?.sheet) history.back(); else sheet().close();
}

function openItem(id) {
  const it = findItem(id);
  if (!it) return;
  const c = lineOf(it), s = state.items[id] || {}, st = statusOf(id);
  const months = seasonMonths(it.season);
  const plans = state.plans.filter((p) => p.itemId === id).sort((a, b) => a.start.localeCompare(b.start));
  const dest = (it.area || it.name).split(/[,/(]/)[0].trim();
  const steps = (it.getThere || '').split(/,\s*then\s+|\s+then\s+|,\s+(?=[A-Z])|;\s*/).map((x) => x.trim()).filter(Boolean).map((x) => x[0].toUpperCase() + x.slice(1));
  const isTrekish = it.category === 'treks' || (it.tags || []).some((t) => /camp|night|trek|firefl/i.test(t));
  const mapsQ = it.lat ? `${it.lat},${it.lon}` : `${it.name} ${it.area || ''} Maharashtra`;
  const packed = Object.keys(s.packing || {}).length, packTotal = Object.values(PACKING).flat().length;
  const route = it.distanceKm > 0
    ? `<div class="route"><span class="end"><i></i>Mumbai</span><span class="track"><span>${it.distanceKm} km</span></span><span class="end to"><i></i>${esc(dest)}</span></div>`
    : `<p class="route-via">${it.distanceKm === 0 ? 'In the city' : ''}${it.area ? (it.distanceKm === 0 ? ', ' : '') + esc(it.area) : ''}</p>`;
  const facts = [['Difficulty', it.difficulty], ['Duration', it.duration], ['Cost per person', it.cost], ['Entry', it.fee === 'free' ? 'Free or nearly' : it.fee === 'paid' ? 'Paid' : null]].filter(([, v]) => v);

  openSheet(`
    ${sheetBand({ c, kicker: `<span style="width:12px;height:12px;border-radius:50%;background:#fff;display:inline-block"></span>${esc(catLabel(it.category))}`, title: it.name, extra: route })}
    <div class="sheet-content">
      ${statusTags(it) ? `<div class="row-tags">${statusTags(it)}</div>` : ''}
      ${facts.length ? `<div class="facts">${facts.map(([k, v]) => `<div class="fact"><span>${k}</span><b>${esc(v)}</b></div>`).join('')}</div>` : ''}
      ${months ? `<div class="block"><h3>Best season</h3><div class="months" style="--c:${c}">${MONTHS.map((m, i) => `<span class="${months.has(i) ? 'on' : ''} ${i === NOW_MONTH ? 'now' : ''}">${m[0]}</span>`).join('')}</div>
        <p class="months-note">${esc(it.season)}${goodIn(it, NOW_MONTH) ? `. ${MONTHS_LONG[NOW_MONTH]} is a good time to go.` : `. Not ideal in ${MONTHS_LONG[NOW_MONTH]}.`}</p></div>` : ''}
      ${steps.length ? `<div class="block"><h3>Getting there</h3><ol class="via-steps" style="--c:${c}">${steps.map((x) => `<li><span>${esc(x)}</span></li>`).join('')}</ol></div>` : ''}
      ${it.notes ? `<div class="block"><h3>Good to know</h3><p>${esc(it.notes)}</p></div>` : ''}
      <div class="links">
        ${it.link ? `<a class="mini" href="${esc(it.link)}" target="_blank" rel="noopener">${icon('out')}Trek guide</a>` : ''}
        <a class="mini" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQ)}" target="_blank" rel="noopener">${icon('pin')}Map</a>
        <button class="mini" data-share="${esc(id)}">${icon('share')}Share</button>
        ${it.custom ? `<button class="mini" data-edit="${esc(id)}">${icon('edit')}Edit</button><button class="mini" data-delete="${esc(id)}">${icon('trash')}Delete</button>` : ''}
      </div>
      ${plans.length ? `<div class="box"><h3>Your dates</h3>${plans.map((p) => planItem(p)).join('')}</div>` : ''}
      ${s.status === 'done' ? `<div class="box"><h3>How was it?</h3>
        <div class="star-input" id="stars">${[1, 2, 3, 4, 5].map((n) => `<button data-star="${n}" class="${(s.rating || 0) >= n ? 'on' : ''}" aria-label="${n} stars">★</button>`).join('')}</div>
        <div class="form" style="margin-top:12px"><label class="field full">Date you went<input type="date" id="done-date" value="${esc(s.doneDate || '')}"></label>
        <label class="field full">Notes<textarea id="done-notes" placeholder="Who you went with, what to do differently">${esc(s.notes || '')}</textarea></label></div></div>` : ''}
      ${isTrekish ? `<details class="box" style="--c:${c}"><summary>Packing checklist <small>${packed} of ${packTotal} packed</small></summary>
        ${Object.entries(PACKING).map(([g, things]) => `<p class="group-label">${g}</p>` + things.map((t) => `<label class="check ${s.packing?.[t] ? 'done' : ''}"><input type="checkbox" data-pack="${esc(t)}" ${s.packing?.[t] ? 'checked' : ''}><span>${esc(t)}</span></label>`).join('')).join('')}
        <button class="btn btn-outline btn-small" data-pack-reset style="margin-top:10px">Untick all</button></details>` : ''}
    </div>
    <div class="sheet-actions" style="--c:${c}">
      <button class="act" data-status="wishlist" aria-pressed="${s.status === 'wishlist'}">${icon('heart')}${s.status === 'wishlist' ? 'Saved' : 'Save'}</button>
      <button class="act" data-plan-new="${esc(id)}" aria-pressed="${st === 'planned'}">${icon('calendar')}Plan</button>
      <button class="act check" data-status="done" aria-pressed="${s.status === 'done'}">${icon('check')}Done</button>
    </div>`, 'item');
  sheet().dataset.item = id;
}
function planItem(p) {
  const it = findItem(p.itemId);
  return `<div class="plan-item" style="--c:${lineOf(it)}"><span class="plan-swatch"></span><span class="grow"><button data-open="${esc(p.itemId)}">${esc(p.title)}</button><small>${esc(fmtRange(p.start, p.end))}</small></span>
    <button class="mini" data-ics="${esc(p.id)}" aria-label="Add to phone calendar">${icon('download')}Cal</button><button class="mini" data-unplan="${esc(p.id)}" aria-label="Remove plan">${icon('trash')}</button></div>`;
}

function openPlanForm(id) {
  const it = findItem(id), c = lineOf(it), days = durationDays(it);
  const start = ui.cal.sel && ui.cal.sel >= todayISO() ? ui.cal.sel : nextSaturday();
  openSheet(`
    ${sheetBand({ c, kicker: 'Plan a date', title: it.name, extra: `<p class="route-via">${esc([it.duration, it.season && `best ${it.season}`].filter(Boolean).join(', '))}</p>` })}
    <div class="sheet-content">
      <div class="form">
        <label class="field">From<input type="date" id="plan-start" value="${start}"></label>
        <label class="field">To<input type="date" id="plan-end" value="${addDays(start, days - 1)}"></label>
        <label class="field full">Name in calendar<input type="text" id="plan-title" value="${esc(it.name)}"></label>
      </div>
      <div id="plan-warn" style="display:grid;gap:8px"></div>
    </div>
    <div class="sheet-actions" style="grid-template-columns:1fr 2fr;--c:${c}"><button class="act" data-open="${esc(id)}">Back</button><button class="act" aria-pressed="true" id="plan-save" data-item="${esc(id)}">${icon('calendar')}Block these days</button></div>`, 'plan');
  const check = () => {
    const s = $('#plan-start').value, e = $('#plan-end').value, warn = [];
    if (s && e && e < s) warn.push('The end date is before the start date.');
    if (s && e) for (const p of conflicts(s, e)) warn.push(`Clashes with ${p.title} (${fmtRange(p.start, p.end)}).`);
    const sm = s ? fromISO(s).getMonth() : null;
    if (sm !== null && seasonMonths(it.season) && !goodIn(it, sm)) warn.push(`${MONTHS_LONG[sm]} is outside the best season (${it.season}).`);
    $('#plan-warn').innerHTML = warn.map((w) => `<div class="warn">${esc(w)}</div>`).join('');
  };
  $('#plan-start').addEventListener('change', () => { $('#plan-end').value = addDays($('#plan-start').value, days - 1); check(); });
  $('#plan-end').addEventListener('change', check);
  check();
}
function nextSaturday() { const d = new Date(); d.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7 || 7)); return toISO(d); }
function savePlan(id) {
  const start = $('#plan-start').value, end = $('#plan-end').value, title = $('#plan-title').value.trim();
  if (!start || !end || end < start) return toast('Pick a valid start and end date');
  state.plans.push({ id: 'p' + Date.now().toString(36), itemId: id, start, end, title: title || findItem(id).name });
  const s = itemState(id); if (s.status === 'wishlist') delete s.status;
  save();
  const d = fromISO(start); ui.cal.y = d.getFullYear(); ui.cal.m = d.getMonth(); ui.cal.sel = start;
  toast(`Blocked ${fmtRange(start, end)}`);
  openItem(id); renderAll();
}
async function shareItem(id) {
  const it = findItem(id);
  const text = `${it.name}${it.area ? ` (${it.area})` : ''}\n${[it.duration, it.difficulty, it.season && 'Best ' + it.season].filter(Boolean).join(', ')}${it.getThere ? `\nGetting there: ${it.getThere}` : ''}${it.cost ? `\nCost: ${it.cost}` : ''}${it.link ? `\n${it.link}` : ''}`;
  if (navigator.share) { try { await navigator.share({ title: it.name, text }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener');
}

// ---------- add / edit ----------
function openAddForm(editId) {
  const it = editId ? findItem(editId) : { category: ui.cat || 'treks' };
  const parts = (it.season || '').split('-').map((x) => MONTHS.findIndex((m) => x?.trim().startsWith(m)));
  const mo = (sel) => `<option value="">Pick</option>` + MONTHS_LONG.map((m, i) => `<option value="${i}" ${sel === i ? 'selected' : ''}>${m}</option>`).join('');
  openSheet(`
    ${sheetBand({ c: lineOf(it), kicker: editId ? 'Edit' : 'New experience', title: editId ? it.name : 'Add a place' })}
    <form id="add-form" class="sheet-content">
      <div class="form">
        <label class="field full">Name<input type="text" name="name" required value="${esc(it.name || '')}" placeholder="e.g. Sandhan Valley"></label>
        <label class="field">Bucket<select name="category">${BASE.categories.map((c) => `<option value="${c.id}" ${it.category === c.id ? 'selected' : ''}>${esc(catShort(c.id))}</option>`).join('')}</select></label>
        <label class="field">Area<input type="text" name="area" value="${esc(it.area || '')}" placeholder="Base village"></label>
        <label class="field">Km from Mumbai<input type="number" inputmode="numeric" name="distanceKm" min="0" value="${it.distanceKm ?? ''}"></label>
        <label class="field">Difficulty<select name="difficulty"><option value="">None</option>${['Easy', 'Moderate', 'Difficult'].map((d) => `<option ${it.difficulty === d ? 'selected' : ''}>${d}</option>`).join('')}</select></label>
        <label class="field">Duration<input type="text" name="duration" placeholder="1 day" value="${esc(it.duration || '')}"></label>
        <label class="field">Entry<select name="fee"><option value="">Not sure</option><option value="free" ${it.fee === 'free' ? 'selected' : ''}>Free</option><option value="paid" ${it.fee === 'paid' ? 'selected' : ''}>Paid</option></select></label>
        <label class="field">Best from<select name="sFrom">${mo(parts[0] >= 0 ? parts[0] : null)}</select></label>
        <label class="field">Best until<select name="sTo">${mo(parts[1] >= 0 ? parts[1] : null)}</select></label>
        <label class="toggle full"><input type="checkbox" name="allYear" ${/all year/i.test(it.season || '') ? 'checked' : ''}> Good all year</label>
        <label class="field full">Getting there<input type="text" name="getThere" placeholder="CR to Karjat, then rickshaw" value="${esc(it.getThere || '')}"></label>
        <label class="field full">Cost per person<input type="text" name="cost" placeholder="₹500-800" value="${esc(it.cost || '')}"></label>
        <label class="field full">Link<input type="url" name="link" placeholder="https://" value="${esc(it.link || '')}"></label>
        <label class="field full">Tags<input type="text" name="tags" placeholder="waterfall, monsoon" value="${esc((it.tags || []).join(', '))}"></label>
        <label class="field full">Notes<textarea name="notes">${esc(it.notes || '')}</textarea></label>
        <label class="toggle full"><input type="checkbox" name="here" ${it.lat ? 'checked' : ''}> Save my current location (cafes saved this way show up in Eat)</label>
      </div>
      <button class="btn" type="submit" style="width:100%;margin-top:22px">${editId ? 'Save changes' : 'Add to my list'}</button>
    </form>`, 'add');
  $('#add-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const item = editId ? findItem(editId) : { id: 'u-' + Date.now().toString(36), custom: true };
    const a = f.sFrom === '' ? null : Number(f.sFrom), b = f.sTo === '' ? null : Number(f.sTo);
    Object.assign(item, {
      name: f.name.trim(), category: f.category, area: f.area.trim() || null,
      distanceKm: f.distanceKm === '' ? null : Number(f.distanceKm), difficulty: f.difficulty || null, duration: f.duration.trim() || null, fee: f.fee || null,
      season: f.allYear ? 'All year' : a !== null ? (b !== null && b !== a ? `${MONTHS[a]}-${MONTHS[b]}` : MONTHS[a]) : null,
      getThere: f.getThere.trim() || null, cost: f.cost.trim() || null, link: f.link.trim() || null,
      tags: f.tags.split(',').map((t) => t.trim()).filter(Boolean), notes: f.notes.trim() || null,
    });
    if (f.here && !item.lat) {
      try { const p = await getPosition(); item.lat = +p.coords.latitude.toFixed(5); item.lon = +p.coords.longitude.toFixed(5); }
      catch { toast('Could not get your location, saved without it'); }
    } else if (!f.here) { delete item.lat; delete item.lon; }
    if (!editId) state.custom.push(item);
    save(); renderAll(); openItem(item.id);
    toast(editId ? 'Saved' : 'Added to your list');
  });
}

// ---------- PLAN ----------
function renderPlan() {
  const { y, m } = ui.cal;
  $('#cal-title').textContent = `${MONTHS_LONG[m]}${y !== NOW.getFullYear() ? ' ' + y : ''}`;
  const monthPlans = state.plans.filter((p) => p.start.startsWith(`${y}-${String(m + 1).padStart(2, '0')}`)).length;
  $('#cal-sub').textContent = `${monthPlans ? plural(monthPlans, 'trip') + ' planned' : 'Nothing planned yet'}. ${goodIdeas(m)}`;
  const offset = (new Date(y, m, 1).getDay() + 6) % 7, today = todayISO(), cells = [];
  for (let i = 0; i < 42; i++) {
    const d = new Date(y, m, 1 - offset + i);
    if (i >= 35 && d.getMonth() !== m) break;
    const iso = toISO(d), ps = plansOn(iso);
    cells.push(`<button class="cal-cell ${d.getMonth() !== m ? 'out' : ''} ${iso === today ? 'today' : ''} ${ui.cal.sel === iso ? 'sel' : ''}" data-day="${iso}" aria-label="${d.getDate()} ${MONTHS_LONG[d.getMonth()]}${ps.length ? ', ' + ps.map((p) => p.title).join(', ') : ''}">
      <span class="d">${d.getDate()}</span><span class="cal-bars">${ps.slice(0, 3).map((p) => `<i style="--c:${lineOf(findItem(p.itemId))}"></i>`).join('')}</span></button>`);
  }
  $('#cal-grid').innerHTML = cells.join('');
  const sel = ui.cal.sel;
  if (sel) {
    const ps = plansOn(sel), d = fromISO(sel);
    $('#cal-day').innerHTML = `<div class="cal-day"><h3>${DAYS[d.getDay()]}, ${d.getDate()} ${MONTHS_LONG[d.getMonth()]}</h3>${ps.length ? ps.map(planItem).join('') : `<p style="margin:0;color:var(--ink-2)">Nothing planned. ${goodIdeas(d.getMonth())}</p>`}</div>`;
  } else $('#cal-day').innerHTML = '';
  const up = state.plans.filter((p) => p.end >= today).sort((a, b) => a.start.localeCompare(b.start));
  $('#upcoming').innerHTML = up.length ? up.map((p) => {
    const it = findItem(p.itemId), d = fromISO(p.start), days = Math.round((fromISO(p.end) - d) / 864e5) + 1;
    return `<button class="row" style="--c:${lineOf(it)}" data-open="${esc(p.itemId)}"><span class="row-km"><b>${d.getDate()}</b><small>${MONTHS[d.getMonth()]}</small></span><span class="row-line"></span>
      <span class="row-main"><span class="row-title">${esc(p.title)}</span><span class="row-meta">${DAYS[d.getDay()]}${days > 1 ? `, ${days} days` : ''}${it?.getThere ? `. ${esc(it.getThere)}` : ''}</span></span></button>`;
  }).join('') : emptyState('No plans yet', 'Open anything in Discover and tap Plan to block the days here.', '<button class="btn" data-goto="discover">Find something</button>');
  $('#ics-all').hidden = !up.length;
}
function goodIdeas(m) {
  const n = allItems().filter((i) => inSeason(i, m)).length;
  return n ? `${n} places are good in ${MONTHS_LONG[m]}.` : '';
}

// ---------- EAT ----------
const PRICE_BRANDS = {
  1: ['jumbo king', 'goli vada pav', 'rail ahar', 'wow! momo', 'wow momo', 'mojo pizza', 'chai point', 'chaayos', 'haldiram', 'burger singh', 'naturals', 'domino', 'mcdonald', 'subway', 'cafe coffee day', 'kfc', 'burger king', 'baskin', 'taco bell', 'tibbs frankie'],
  2: ['pizza hut', 'barista', 'third wave', 'blue tokai', 'costa', 'tim hortons', 'sbarro', 'cinnabon', 'starbucks', "nature's basket", 'theobroma', 'kala ghoda'],
  3: ['pizzaexpress', 'smoke house deli', 'nando', "chili's", 'barbeque nation', 'le pain quotidien', 'häagen-dazs', 'haagen', 'mainland china', 'social', 'bombay canteen'],
  4: ['hard rock', 'punjab grill', 'masque', 'wasabi', 'trishna', 'residence inn', 'taj ', 'oberoi', 'trident', 'four seasons', 'jw marriott', 'st. regis', 'grand hyatt'],
};
const CHEAP = /irani|udupi|vada ?pav|bhel|pav bhaji|chai|tea|canteen|dhaba|bhojanalay|lunch home|misal|juice|sandwich|stall|snacks|bakery|idli|dosa|thali|bhavan|vihar|sweets|mithai|tapri|rolls|frankie|momo/i;
const POSH = /lounge|bistro|brasserie|fine din|grill|bar & |bar and|tavern|pub|rooftop|sushi|steak/i;
const foodKey = (p) => `${p.n}|${p.la}|${p.lo}`;
function priceOf(p) {
  const key = foodKey(p);
  if (state.prices[key]) return { band: state.prices[key], est: false };
  const n = (p.b || p.n).toLowerCase(), cu = p.cu || '';
  for (const [band, list] of Object.entries(PRICE_BRANDS)) if (list.some((b) => n.includes(b))) return { band: Number(band), est: true };
  if (/japanese|sushi|steak|french|mediterranean|fine/i.test(cu) || POSH.test(p.n)) return { band: 3, est: true };
  if (p.t === 'f' || CHEAP.test(p.n) || /tea|juice|south indian|regional|vada|chaat|street/i.test(cu)) return { band: 1, est: true };
  return { band: 2, est: true };
}
function km(aLat, aLon, bLat, bLon) {
  const r = Math.PI / 180, dLat = (bLat - aLat) * r, dLon = (bLon - aLon) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(aLat * r) * Math.cos(bLat * r) * Math.sin(dLon / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}
function getPosition() {
  return new Promise((res, rej) => {
    if (!navigator.geolocation) return rej(new Error('unsupported'));
    navigator.geolocation.getCurrentPosition(res, rej, { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 });
  });
}
async function loadFood() {
  if (FOOD) return FOOD;
  FOOD = await (await fetch('data/food.json')).json();
  $('#eat-intro').textContent = `${FOOD.places.length.toLocaleString('en-IN')} places across Mumbai, Thane, Navi Mumbai, Mira-Bhayandar and Vasai-Virar. Works offline.`;
  return FOOD;
}
function renderEat() {
  const e = ui.eat;
  $$('#radius button').forEach((b) => b.setAttribute('aria-pressed', Number(b.dataset.r) === e.radius));
  $$('#eat-types [data-t]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.t === e.type));
  $('#veg').setAttribute('aria-pressed', e.veg);
  if (!FOOD) { $('#eat-status').textContent = 'Loading places…'; return; }
  if (!e.pos) {
    $('#eat-status').textContent = '';
    $('#eat-list').innerHTML = emptyState('Where are you?', 'Use your location, or choose a station to see cheap places around it. Choosing a station works without signal.');
    return;
  }
  const q = e.q.trim().toLowerCase();
  const pool = [...FOOD.places, ...state.custom.filter((c) => c.lat && c.category === 'cafes').map((c) => ({ n: c.name, t: 'c', la: c.lat, lo: c.lon, cu: (c.tags || []).join(', '), mine: c.id }))];
  let nearest = Infinity;
  const list = [];
  for (const p of pool) {
    const d = km(e.pos.lat, e.pos.lon, p.la, p.lo);
    if (d < nearest) nearest = d;
    if (d > e.radius || (e.type && p.t !== e.type) || (e.veg && !p.v)) continue;
    if (q && !`${p.n} ${p.cu || ''} ${p.b || ''}`.toLowerCase().includes(q)) continue;
    list.push({ p, d, price: priceOf(p) });
  }
  if (e.sort === 'price') list.sort((a, b) => a.price.band - b.price.band || a.price.est - b.price.est || a.d - b.d);
  else list.sort((a, b) => a.d - b.d);
  if (!list.length && nearest > 8) {
    $('#eat-status').innerHTML = '';
    $('#eat-list').innerHTML = emptyState('Outside the food map', 'Places are listed for Mumbai, Thane, Navi Mumbai, Mira-Bhayandar and Vasai-Virar only.');
    return;
  }
  $('#eat-status').innerHTML = `<b>${list.length}</b> within ${e.radius} km of ${esc(e.label)}${list.length > 120 ? ', showing the first 120' : ''}`;
  $('#eat-list').innerHTML = list.length ? list.slice(0, 120).map(({ p, d, price }) => {
    const dist = d < 1 ? `<b>${Math.round(d * 1000 / 10) * 10}</b><small>m</small>` : `<b>${d.toFixed(1)}</b><small>km</small>`;
    const meta = [FOOD_TYPE[p.t], p.cu && p.cu.split(';').slice(0, 2).join(', '), p.v ? 'Pure veg' : ''].filter(Boolean).join(', ');
    return `<div class="row" style="--c:${FOOD_LINE[p.t]}"><span class="row-km">${dist}</span><span class="row-line"></span>
      <span class="row-main"><span class="title-line"><span class="row-title">${esc(p.n)}</span><span class="price">${'₹'.repeat(price.band)}${price.est ? '<small>est.</small>' : ''}</span></span><span class="row-meta">${esc(meta)}</span>
        ${p.s ? `<span class="row-meta">Near ${esc(p.s)} station${p.h ? '. ' + esc(p.h) : ''}</span>` : p.h ? `<span class="row-meta">${esc(p.h)}</span>` : ''}
        <span class="row-sub">
          <a class="mini primary" href="https://www.google.com/maps/dir/?api=1&destination=${p.la},${p.lo}" target="_blank" rel="noopener">${icon('nav')}Directions</a>
          <button class="mini" data-price="${esc(foodKey(p))}" data-name="${esc(p.n)}">${icon('tag')}Price</button>
          ${p.mine ? `<button class="mini" data-open="${esc(p.mine)}">Open</button>` : `<button class="mini" data-wish-food="${esc(foodKey(p))}">${icon('heart')}Save</button>`}
        </span></span></div>`;
  }).join('') : emptyState('Nothing here', 'Try a bigger radius or remove a filter.');
}
function openStationPicker() {
  const list = (q) => (FOOD.stations || []).filter((s) => !q || s.n.toLowerCase().includes(q.toLowerCase())).map((s) => `<button data-station="${FOOD.stations.indexOf(s)}"><i></i>${esc(s.n)}</button>`).join('') || '<p class="muted">No station by that name.</p>';
  openSheet(`${sheetBand({ c: 'var(--band)', kicker: 'Eat', title: 'Choose a station' })}
    <div class="sheet-content"><label class="search search-plain">${icon('search')}<input id="st-q" type="search" placeholder="Type a station: Dadar, Thane, Vashi" autocomplete="off"></label><div id="st-list" class="station-list">${list('')}</div></div>`, 'station');
  $('#st-q').addEventListener('input', (e) => ($('#st-list').innerHTML = list(e.target.value)));
}
function openPriceForm(key, name) {
  const cur = state.prices[key] || 0;
  openSheet(`${sheetBand({ c: FOOD_LINE.r, kicker: 'What does it cost?', title: name })}
    <div class="sheet-content"><p style="margin:0;color:var(--ink-2)">Roughly what one person spends.</p>
    <div style="display:grid;gap:8px">${[[1, '₹', 'Under ₹250'], [2, '₹₹', '₹250 to ₹600'], [3, '₹₹₹', '₹600 to ₹1,500'], [4, '₹₹₹₹', 'Over ₹1,500']].map(([b, sym, l]) =>
      `<button class="act" style="justify-content:space-between;padding:0 16px;--c:var(--band)" data-setprice="${b}" aria-pressed="${cur === b}"><span>${sym}</span><span>${l}</span></button>`).join('')}
    <button class="act" data-setprice="0">Use the estimate</button></div></div>`, 'price');
  sheet().dataset.price = key;
}
function wishFood(key) {
  const p = FOOD.places.find((x) => foodKey(x) === key);
  if (!p) return;
  const item = { id: 'u-' + Date.now().toString(36), custom: true, name: p.n, category: 'cafes', area: p.s ? `Near ${p.s} station` : p.a || null,
    distanceKm: 0, difficulty: null, duration: null, season: 'All year', fee: 'paid', tags: [FOOD_TYPE[p.t], ...(p.cu ? p.cu.split(';') : [])].filter(Boolean),
    notes: p.h ? `Hours: ${p.h}` : null, getThere: p.s ? `Get off at ${p.s}` : null, cost: null, link: null, lat: p.la, lon: p.lo };
  state.custom.push(item); itemState(item.id).status = 'wishlist';
  save(); renderAll(); toast(`${p.n} saved to your wishlist`);
}

// ---------- SAVED ----------
function renderSaved() {
  const by = (s) => allItems().filter((i) => statusOf(i.id) === s);
  const counts = { wishlist: by('wishlist').length, planned: by('planned').length, done: by('done').length };
  $('#stats').innerHTML = Object.entries(counts).map(([k, n]) => `<div class="stat"><b>${n}</b><span>${STATUS_LABEL[k]}</span></div>`).join('');
  $$('#saved-tabs button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.s === ui.saved));
  let list = ui.saved === 'custom' ? [...state.custom] : by(ui.saved);
  if (ui.saved === 'done') list.sort((a, b) => (state.items[b.id]?.doneDate || '').localeCompare(state.items[a.id]?.doneDate || ''));
  const empty = {
    wishlist: ['Your wishlist is empty', 'Tap Save on anything you want to do.'],
    planned: ['No plans yet', 'Tap Plan on a place to block the days.'],
    done: ['Nothing done yet', 'When you finish a trek, tap Done and rate it.'],
    custom: ['Nothing added yet', 'Tap + to add a place you found.'],
  }[ui.saved];
  $('#saved-list').innerHTML = list.length ? list.map((it) => {
    const s = state.items[it.id] || {};
    return row(it, ui.saved === 'done' && s.doneDate ? `<span class="row-meta">Went on ${esc(fmtDate(s.doneDate))} ${fromISO(s.doneDate).getFullYear()}${s.notes ? `. ${esc(s.notes.slice(0, 70))}` : ''}</span>` : '');
  }).join('') : emptyState(empty[0], empty[1], ui.saved === 'custom' ? '<button class="btn" data-add>Add a place</button>' : '<button class="btn" data-goto="discover">Browse places</button>');
}

// ---------- routing ----------
function renderAll() { renderStrip(); renderDiscover(); renderPlan(); renderSaved(); if (ui.tab === 'eat') renderEat(); }
function showTab(tab) {
  ui.tab = tab;
  $$('.view').forEach((v) => (v.hidden = v.dataset.view !== tab));
  $$('.tabbar button').forEach((b) => (b.dataset.tab === tab ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')));
  if (tab === 'eat') loadFood().then(renderEat).catch(() => ($('#eat-list').innerHTML = emptyState('Places not loaded', 'Open the app once with signal so it can save them.')));
  if (tab === 'plan') renderPlan();
  if (tab === 'saved') renderSaved();
  if (!history.state?.sheet) history.replaceState(null, '', '#' + tab);
  window.scrollTo(0, 0);
}

function bind() {
  document.addEventListener('click', async (e) => {
    const t = e.target.closest('button, a'); if (!t) return;
    const d = t.dataset, itemId = sheet().dataset.item;
    if (d.tab) return showTab(d.tab);
    if (d.goto) { closeSheet(); return showTab(d.goto); }
    if ('close' in d) return closeSheet();
    if ('add' in d) return openAddForm();
    if (d.open) return openItem(d.open);
    if (d.cat !== undefined && t.classList.contains('line-chip')) { ui.cat = d.cat; return renderDiscover(); }
    if (d.clear) { if (d.clear === 'season') ui.seasonOnly = false; else ui.f[d.clear] = ''; return renderDiscover(); }
    if ('resetFilters' in d) { for (const k in ui.f) ui.f[k] = ''; ui.seasonOnly = false; ui.cat = ''; renderDiscover(); if (sheet().dataset.kind === 'filters') openFilters.refresh(); return; }
    if (d.f) { ui.f[d.f] = d.v; return openFilters.refresh(); }
    if (d.status) { const s = itemState(itemId); if (s.status === d.status) delete s.status; else { s.status = d.status; if (d.status === 'done' && !s.doneDate) s.doneDate = todayISO(); } save(); openItem(itemId); renderAll(); if (s.status) toast(d.status === 'done' ? 'Marked done. Rate it below.' : 'Saved to your wishlist'); return; }
    if (d.planNew) return openPlanForm(d.planNew);
    if (t.id === 'plan-save') return savePlan(d.item);
    if (d.unplan) { const p = state.plans.find((x) => x.id === d.unplan); if (p && confirm(`Remove ${p.title} on ${fmtRange(p.start, p.end)}?`)) { state.plans = state.plans.filter((x) => x.id !== p.id); save(); renderAll(); if (sheet().open && sheet().dataset.kind === 'item') openItem(itemId); } return; }
    if (d.ics) { const p = state.plans.find((x) => x.id === d.ics); if (p) download(`${slug(p.title)}.ics`, icsFor([p]), 'text/calendar'); return; }
    if (d.share) return shareItem(d.share);
    if (d.star) { const s = itemState(itemId); s.rating = Number(d.star); save(); $$('#stars button').forEach((b) => b.classList.toggle('on', Number(b.dataset.star) <= s.rating)); renderAll(); return; }
    if ('packReset' in d) { delete itemState(itemId).packing; save(); openItem(itemId); $('details.box').open = true; return; }
    if (d.edit) return openAddForm(d.edit);
    if (d.delete) { if (confirm('Delete this place you added? Its plans go too.')) { state.custom = state.custom.filter((c) => c.id !== d.delete); state.plans = state.plans.filter((p) => p.itemId !== d.delete); delete state.items[d.delete]; save(); closeSheet(); renderAll(); toast('Deleted'); } return; }
    if (d.price) return openPriceForm(d.price, d.name);
    if (d.setprice !== undefined) { const key = sheet().dataset.price, b = Number(d.setprice); if (b) state.prices[key] = b; else delete state.prices[key]; save(); closeSheet(); renderEat(); return; }
    if (d.wishFood) return wishFood(d.wishFood);
    if (d.station !== undefined) { const s = FOOD.stations[Number(d.station)]; ui.eat.pos = { lat: s.la, lon: s.lo }; ui.eat.label = `${s.n} station`; $('#station-label').textContent = s.n; closeSheet(); renderEat(); return; }
    if (d.day) { ui.cal.sel = ui.cal.sel === d.day ? null : d.day; return renderPlan(); }
    if (d.r) { ui.eat.radius = Number(d.r); return renderEat(); }
    if (d.t !== undefined && t.closest('#eat-types')) { ui.eat.type = d.t; return renderEat(); }
    if (d.s && t.closest('#saved-tabs')) { ui.saved = d.s; return renderSaved(); }
  });
  document.addEventListener('change', (e) => {
    const itemId = sheet().dataset.item;
    if (e.target.dataset.pack) {
      const s = itemState(itemId); s.packing ||= {};
      if (e.target.checked) s.packing[e.target.dataset.pack] = true; else delete s.packing[e.target.dataset.pack];
      e.target.closest('.check').classList.toggle('done', e.target.checked); save();
      $('details.box summary small').textContent = `${Object.keys(s.packing).length} of ${Object.values(PACKING).flat().length} packed`;
    }
    if (e.target.id === 'done-date') { itemState(itemId).doneDate = e.target.value; save(); renderSaved(); }
  });
  document.addEventListener('input', (e) => { if (e.target.id === 'done-notes') { itemState(sheet().dataset.item).notes = e.target.value; save(); } });

  $('#q').addEventListener('input', (e) => { ui.q = e.target.value; renderDiscover(); });
  $('#sort').addEventListener('change', (e) => { ui.sort = e.target.value; renderDiscover(); });
  $('#filters-btn').addEventListener('click', openFilters);
  $('#strip-all').addEventListener('click', () => { ui.seasonOnly = true; ui.cat = ''; renderDiscover(); $('#lines').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  $('#cal-prev').addEventListener('click', () => { if (--ui.cal.m < 0) { ui.cal.m = 11; ui.cal.y--; } renderPlan(); });
  $('#cal-next').addEventListener('click', () => { if (++ui.cal.m > 11) { ui.cal.m = 0; ui.cal.y++; } renderPlan(); });
  $('#cal-today').addEventListener('click', () => { ui.cal.y = NOW.getFullYear(); ui.cal.m = NOW_MONTH; ui.cal.sel = todayISO(); renderPlan(); });
  $('#ics-all').addEventListener('click', () => download('mumbai-plans.ics', icsFor(state.plans.filter((p) => p.end >= todayISO())), 'text/calendar'));

  $('#locate').addEventListener('click', async () => {
    $('#eat-status').textContent = 'Finding you…';
    try {
      await loadFood();
      const p = await getPosition();
      ui.eat.pos = { lat: p.coords.latitude, lon: p.coords.longitude }; ui.eat.label = 'you';
      $('#station-label').textContent = 'Choose a station'; renderEat();
    } catch (err) {
      $('#eat-status').textContent = err.code === 1 ? 'Location is blocked for this site. Allow it in your browser settings, or choose a station.' : 'Could not find you. Try again, or choose a station.';
    }
  });
  $('#pick-station').addEventListener('click', async () => { await loadFood(); openStationPicker(); });
  $('#veg').addEventListener('click', () => { ui.eat.veg = !ui.eat.veg; renderEat(); });
  $('#eat-sort').addEventListener('change', (e) => { ui.eat.sort = e.target.value; renderEat(); });
  $('#eat-q').addEventListener('input', (e) => { ui.eat.q = e.target.value; renderEat(); });

  $('#export-backup').addEventListener('click', () => download(`mumbai-explorer-backup-${todayISO()}.json`, JSON.stringify({ app: 'mumbai-explorer', version: 1, saved: new Date().toISOString(), ...state }, null, 2), 'application/json'));
  $('#import-backup').addEventListener('change', async (e) => {
    const file = e.target.files[0]; if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (data.app !== 'mumbai-explorer') throw new Error();
      if (!confirm('Replace everything saved on this phone with this backup?')) return;
      Object.assign(state, { items: data.items || {}, plans: data.plans || [], custom: data.custom || [], prices: data.prices || {} });
      save(); renderAll(); toast('Backup restored');
    } catch { toast('That file is not a Mumbai Explorer backup'); }
    e.target.value = '';
  });
  $('#copy-custom').addEventListener('click', async () => {
    const out = state.custom.map(({ id, custom, ...rest }) => rest);
    if (!out.length) return toast('You have not added anything yet');
    const text = out.map((o) => '    ' + JSON.stringify(o)).join(',\n');
    try { await navigator.clipboard.writeText(text); toast(`Copied ${plural(out.length, 'item')}`); } catch { download('my-items.json', text, 'application/json'); }
  });

  const d = sheet();
  d.addEventListener('click', (e) => { if (e.target === d) closeSheet(); });
  d.addEventListener('cancel', (e) => { e.preventDefault(); closeSheet(); });
  d.addEventListener('close', () => { delete d.dataset.item; delete d.dataset.price; d.dataset.kind = ''; });
  window.addEventListener('popstate', () => { if (d.open) d.close(); });

  let deferred;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e; $('#install-btn').hidden = false; });
  $('#install-btn').addEventListener('click', async () => { if (!deferred) return; deferred.prompt(); await deferred.userChoice; deferred = null; $('#install-btn').hidden = true; });
  const net = () => ($('#offline-badge').hidden = navigator.onLine);
  window.addEventListener('online', net); window.addEventListener('offline', net); net();
}

async function init() {
  hydrateIcons();
  const tpl = $('#footer-tpl');
  $$('.footer-slot').forEach((slot) => { slot.appendChild(tpl.content.cloneNode(true)); });
  $$('.yr').forEach((el) => (el.textContent = NOW.getFullYear()));
  $('#today-line').textContent = `${DAYS[NOW.getDay()]}, ${NOW.getDate()} ${MONTHS_LONG[NOW_MONTH]}`;
  bind();
  try {
    BASE = await (await fetch('data/experiences.json')).json();
    BASE.items.forEach((it) => (it.id = slug(`${it.category}-${it.name}`)));
  } catch {
    $('#list').innerHTML = emptyState('List not loaded', 'Open the app once with signal so it can save the list.');
  }
  const tab = location.hash.slice(1);
  showTab(['discover', 'plan', 'eat', 'saved'].includes(tab) ? tab : 'discover');
  renderAll();
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
}
init();
}
