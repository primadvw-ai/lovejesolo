// The Love Network: raccoglie le ultime notizie dagli altri portali (/network-feed.json)
// e le salva in src/data/feed.json sotto la chiave "network". Gira dopo aggregate.mjs.
// Se un portale non risponde usa l'istantanea src/data/network-news.json.
import fs from 'node:fs';

const portals = JSON.parse(fs.readFileSync('src/data/network.json', 'utf8'));
const snap = JSON.parse(fs.readFileSync('src/data/network-news.json', 'utf8'));
const SELF = fs.readFileSync('src/lib/network.ts', 'utf8').match(/SELF = '([^']+)'/)[1];
const LANGS = [...fs.readFileSync('src/lib/i18n.ts', 'utf8').match(/LANGS = \[([^\]]*)\]/)[1].matchAll(/'(\w+)'/g)].map((m) => m[1]);

const others = portals.filter((p) => p.slug !== SELF);
const got = {};
await Promise.all(others.map(async (p) => {
  try {
    const r = await fetch(`${p.url}/network-feed.json`, { signal: AbortSignal.timeout(12000), headers: { 'User-Agent': `${SELF}-network/1.0` } });
    if (!r.ok) throw new Error(r.status);
    const j = await r.json();
    if (j && j.items) got[p.slug] = j.items;
  } catch (e) { /* riserva: istantanea */ }
}));

const fromSnap = (slug, L) => (snap[L] || snap.en || []).filter((x) => x.p === slug);
const out = {};
for (const L of LANGS) {
  const per = others.map((p) => {
    const it = got[p.slug];
    const list = it ? (it[L] || it.en || it.it || []) : fromSnap(p.slug, L);
    return list.filter((x) => x && x.t && x.u).slice(0, 3).map((x) => ({ ...x, p: p.slug }));
  });
  // alterna i portali: prima la notizia più recente di ciascuno, poi la seconda
  const rounds = [];
  for (let i = 0; i < 3; i++) rounds.push(per.map((l) => l[i]).filter(Boolean).sort((a, b) => (b.d || '').localeCompare(a.d || '')));
  out[L] = rounds.flat().slice(0, 40);
}

const feedPath = 'src/data/feed.json';
const feed = JSON.parse(fs.readFileSync(feedPath, 'utf8'));
feed.network = { updated: new Date().toISOString(), live: Object.keys(got).length, items: out };
fs.writeFileSync(feedPath, JSON.stringify(feed, null, 2) + '\n');
console.log(`network: ${Object.keys(got).length}/${others.length} portali letti`);
