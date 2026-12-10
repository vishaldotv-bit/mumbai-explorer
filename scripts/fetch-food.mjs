// Downloads cafes & restaurants inside Mumbai, Thane, Navi Mumbai, Mira-Bhayandar
// and Vasai-Virar from OpenStreetMap and writes a compact data/food.json.
// Run: node scripts/fetch-food.mjs   (Node 18+, no dependencies)
// Data (c) OpenStreetMap contributors, ODbL.
import { writeFile, mkdir } from 'node:fs/promises';

const CITIES = [
  { name: 'Mumbai', rel: 7888990 },
  { name: 'Thane', rel: 7120000 },
  { name: 'Navi Mumbai', rel: 13180880 },
  { name: 'Mira-Bhayandar', rel: 13180677 },
  { name: 'Vasai-Virar', rel: 13253971 },
];
const SERVERS = [
  'https://overpass-api.de/api/interpreter',
  'https://maps.mail.ru/osm/tools/overpass/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
];
const TYPES = { cafe: 'c', restaurant: 'r', fast_food: 'f', ice_cream: 'i' };

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function overpass(query) {
  let wait = 5000;
  for (let attempt = 0; attempt < 6; attempt++) {
    for (const url of SERVERS) {
      try {
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'mumbai-experiences-page/1.0' },
          body: 'data=' + encodeURIComponent(query),
        });
        const text = await res.text();
        if (!res.ok || !text.startsWith('{')) throw new Error(`HTTP ${res.status}`);
        return JSON.parse(text);
      } catch (e) {
        console.warn(`  ${url} failed: ${e.message}`);
      }
    }
    console.warn(`  all servers busy, retrying in ${wait / 1000}s`);
    await sleep(wait);
    wait *= 2;
  }
  throw new Error('Overpass unavailable');
}

const round = (n) => Math.round(n * 1e5) / 1e5;
const places = [];
const seen = new Set();

for (const [ci, city] of CITIES.entries()) {
  console.log(`Fetching ${city.name}...`);
  const q = `[out:json][timeout:180];area(${3600000000 + city.rel})->.a;
nwr["amenity"~"^(cafe|restaurant|fast_food|ice_cream)$"]["name"](area.a);out center tags;`;
  const data = await overpass(q);
  let n = 0;
  for (const el of data.elements) {
    const t = el.tags || {};
    const lat = el.lat ?? el.center?.lat;
    const lon = el.lon ?? el.center?.lon;
    if (!lat || !t.name) continue;
    const key = t.name.toLowerCase() + round(lat).toFixed(3) + round(lon).toFixed(3);
    if (seen.has(key)) continue;
    seen.add(key);
    const p = { n: t['name:en'] && /[^\x00-\x7F]/.test(t.name) ? t['name:en'] : t.name, t: TYPES[t.amenity], la: round(lat), lo: round(lon), c: ci };
    if (t.cuisine) p.cu = t.cuisine.replace(/_/g, ' ');
    if (t.brand) p.b = t.brand;
    const area = t['addr:suburb'] || t['addr:neighbourhood'] || t['addr:district'];
    if (area) p.a = area;
    if (t.opening_hours) p.h = t.opening_hours;
    if (t['diet:vegetarian'] === 'only' || /pure veg/i.test(t.name)) p.v = 1;
    const price = t.price || t['price:range'];
    if (price) p.pr = price;
    places.push(p);
    n++;
  }
  console.log(`  ${n} places`);
  await sleep(3000);
}

// Stations (suburban rail + metro) inside the same cities, used to label each place "near X".
console.log('Fetching stations...');
const areas = CITIES.map((c) => `area(${3600000000 + c.rel});`).join('');
const sq = `[out:json][timeout:120];(${areas})->.a;
(nwr["railway"="station"]["name"](area.a);nwr["public_transport"="station"]["name"](area.a););out center tags;`;
const sdata = await overpass(sq);
const stations = [];
const sseen = new Set();
for (const el of sdata.elements) {
  const t = el.tags || {};
  const lat = el.lat ?? el.center?.lat;
  const lon = el.lon ?? el.center?.lon;
  if (!lat || t.railway === 'halt' || /bus|depot/i.test(t.name)) continue;
  if (t.public_transport === 'station' && !t.railway && !t.train && !t.subway && !t.light_rail && !t.monorail) continue;
  const name = (t['name:en'] || t.name).replace(/\s+(railway|metro)?\s*station$/i, '').trim();
  if (sseen.has(name.toLowerCase())) continue;
  sseen.add(name.toLowerCase());
  stations.push({ n: name, la: round(lat), lo: round(lon) });
}
console.log(`  ${stations.length} stations`);
const dist = (a, b) => {
  const k = Math.cos((a.la * Math.PI) / 180);
  return Math.hypot(a.la - b.la, (a.lo - b.lo) * k) * 111.32;
};
for (const p of places) {
  let best = null, bd = Infinity;
  for (const s of stations) { const d = dist(p, s); if (d < bd) { bd = d; best = s; } }
  if (best && bd < 4) { p.s = best.n; p.sd = Math.round(bd * 10) / 10; }
}

await mkdir('data', { recursive: true });
await writeFile('data/food.json', JSON.stringify({
  updated: new Date().toISOString().slice(0, 10),
  cities: CITIES.map((c) => c.name),
  attribution: '© OpenStreetMap contributors (ODbL)',
  stations: stations.sort((a, b) => a.n.localeCompare(b.n)),
  places,
}));
console.log(`Wrote data/food.json with ${places.length} places`);
