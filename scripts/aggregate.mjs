#!/usr/bin/env node
/**
 * Lovejesolo, aggregatore delle fonti.
 *
 * Legge src/data/sources.json e scrive:
 *   src/data/eventi.json  eventi, sagre e feste da Visit Lake Como, dai comuni e da sagr.it
 *   src/data/feed.json    titoli e link delle testate locali (titolo, fonte, data, link, estratto per la riscrittura)
 *   src/data/meteo.json   meteo e vento attuali da Open-Meteo
 *
 * Se una fonte non risponde, i suoi dati precedenti vengono mantenuti.
 * Uso: node scripts/aggregate.mjs
 */
import { readFile, writeFile } from 'node:fs/promises';
import { XMLParser } from 'fast-xml-parser';
import { gunzipSync } from 'node:zlib';

const ROOT = new URL('../src/data/', import.meta.url);
const UA = 'Mozilla/5.0 (compatible; LovejesoloBot/1.0; +https://lovejesolo.eu/chi-siamo/)';
const TIMEOUT = 25000;
const NOW = new Date();
const TODAY = isoDate(NOW);
const log = (...a) => console.log('[aggregate]', ...a);

/* ---------- Gazzettiere: località della riviera ---------- */
const TOWNS = {
  pineta: ["Jesolo Pineta", "Pineta", "Cortellazzo", "Eraclea Mare", "Eraclea", "Laguna del Mort", "Golf Club Jesolo"],
  paese: ["Jesolo Paese", "Jesolo Centro Storico", "Piave Vecchia", "Passarella", "Ca' Pirami", "Torre del Caligo", "San Donà di Piave", "Musile di Piave"],
  laguna: ["Cavallino-Treporti", "Cavallino", "Treporti", "Punta Sabbioni", "Ca' Savio", "Lio Piccolo", "Ca' Pasquali", "Burano"],
  lido: ["Jesolo Lido", "Lido di Jesolo", "Jesolo", "Piazza Mazzini", "Piazza Brescia", "Piazza Aurora", "Piazza Milano", "Caribe Bay", "Tropicarium", "Faro di Jesolo"],
};
const LAKE_WORDS = ["Jesolo", "Cavallino-Treporti", "Eraclea Mare"];
const NOT_AREA = /Via Jesolo|Viale Jesolo|Via Eraclea/g;
const BLOCK = /(vaccin|scrutator|seggio|Centro di Raccolta|rifiuti|\bASST\b|\bAUSL\b|bollett|tribut|\bIMU\b|\bTARI\b|togliersi la vita|soccors|eliambulanz|incendi|fiamme|vigili del fuoco|\bNas\b|sanzion|abusiv|evas|Fisco|\bmult[ae]\b|maltratt|aggress|lite\b|risse|rissa|\bmort[oaie]|muor[ei]|decess|incident|schiant|ferit[oaie]|arrest|rapin|furt[oi]|spaccio|droga|denunciat|violen|accoltell|omicid|tragedi|annegat|suicid|cadavere|indagat|processo|condann|carabinieri|polizia|questura|sequestr|truffa|investit|stupr|molest|pestagg|coltell|palpeg|denuncia|avviso pubblico|procedura aperta|istruttoria pubblica|revisori|\bbando\b|gara d'appalto|project financing|candidat[oi] sindaco|centrodestra|centrosinistra|rub[aoi]\b|rubat|minacc|evade|evaso|domiciliari|questore|fogli di via|\bil Como\b|\bdel Como\b|\bal Como\b|\bsul Como\b|Como 1907|Serie A|Serie B|Calcio Lecco|Calcio Como|Fabregas|lariani|blucelesti|bluceleste|bomba|evacuat|allarme bomba)/i;

// Nomi propri: confronto sensibile alle maiuscole.
const ORDER = ["pineta", "paese", "laguna", "lido"];
const townIndex = ORDER.flatMap((sponda) => TOWNS[sponda].map((t) => ({ t, sponda, re: new RegExp('(?<![\p{L}])' + esc(t) + '(?![\p{L}])', 'u') })));
const TOWN_NAME = {"Lido di Jesolo": "Jesolo Lido", "Jesolo": "Jesolo Lido", "Pineta": "Jesolo Pineta", "Cavallino": "Cavallino-Treporti", "Treporti": "Cavallino-Treporti", "Punta Sabbioni": "Cavallino-Treporti", "Ca' Savio": "Cavallino-Treporti", "Lio Piccolo": "Cavallino-Treporti", "Eraclea": "Eraclea Mare", "Piazza Mazzini": "Jesolo Lido", "Piazza Brescia": "Jesolo Lido", "Piazza Aurora": "Jesolo Lido", "Piazza Milano": "Jesolo Lido", "Jesolo Centro Storico": "Jesolo Paese"};
function findTown(text) {
  const s = String(text).replace(NOT_AREA, ' ');
  for (const x of townIndex) if (x.re.test(s)) return { ...x, t: TOWN_NAME[x.t] ?? x.t };
  return null;
}
function isLake(text) { return !!findTown(text) || LAKE_WORDS.some((w) => String(text).includes(w)); }

/* ---------- Utilità ---------- */
function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
function isoDate(d) { const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000); return z.toISOString().slice(0, 10); }
function addDays(iso, n) { const d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
function clean(s = '') { return String(s).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&#8217;|&rsquo;/g, '’').replace(/&#8211;|&ndash;/g, '-').replace(/&quot;/g, '"').replace(/&#039;|&#x27;|&#39;|&apos;/g, "'").replace(/&amp;/g, '&').replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/\s+/g, ' ').trim(); }
function slug(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80); }
async function get(url, type = 'text') {
  const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: type === 'json' ? 'application/json' : '*/*', 'Accept-Language': 'it-IT,it;q=0.9' }, signal: AbortSignal.timeout(TIMEOUT), redirect: 'follow' });
  if (!r.ok) throw new Error(`HTTP ${r.status} ${url}`);
  return type === 'json' ? r.json() : r.text();
}
async function readJson(name, fallback) { try { return JSON.parse(await readFile(new URL(name, ROOT), 'utf8')); } catch { return fallback; } }
async function writeJson(name, data) { await writeFile(new URL(name, ROOT), JSON.stringify(data, null, 1) + '\n'); }
async function pool(items, n, fn) { const out = []; let i = 0; await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); } })); return out; }

const xml = new XMLParser({ ignoreAttributes: false, cdataPropName: '__cdata', textNodeName: '#text', processEntities: false });
const txt = (v) => (v == null ? '' : typeof v === 'object' ? v.__cdata ?? v['#text'] ?? '' : String(v));
function rssItems(body) {
  const doc = xml.parse(body);
  const items = doc?.rss?.channel?.item ?? doc?.feed?.entry ?? [];
  return (Array.isArray(items) ? items : [items]).map((it) => ({
    title: clean(txt(it.title)),
    link: typeof it.link === 'object' ? it.link['@_href'] ?? txt(it.link) : txt(it.link),
    date: txt(it.pubDate ?? it.published ?? it.updated ?? it['dc:date']),
    desc: clean(txt(it['content:encoded']) + ' ' + txt(it.description ?? it.summary)).slice(0, 1200),
  }));
}

const MONTHS = { gennaio: 1, febbraio: 2, marzo: 3, aprile: 4, maggio: 5, giugno: 6, luglio: 7, agosto: 8, settembre: 9, ottobre: 10, novembre: 11, dicembre: 12 };
const MONTH_NAMES = Object.keys(MONTHS);
function itDate(day, month, year) { const m = MONTHS[month.toLowerCase()]; if (!m) return null; return `${year}-${String(m).padStart(2, '0')}-${String(+day).padStart(2, '0')}`; }
/** "2 ottobre – 4 ottobre 2026", "30 settembre - 4 ottobre 2026", "4 ottobre 2026", "2 – 4 ottobre 2026" */
function parseItRange(s) {
  s = s.replace(/[–—]/g, '-');
  const full = [...s.matchAll(/(\d{1,2})\s+([a-zà]+)(?:\s+(\d{4}))?/gi)];
  const year = (s.match(/\b(20\d{2})\b/) || [])[1];
  if (!full.length || !year) return null;
  const a = full[0], b = full[full.length - 1];
  let start = itDate(a[1], a[2], a[3] || year), end = itDate(b[1], b[2], b[3] || year);
  const lone = s.match(/^\s*(\d{1,2})\s*-\s*(\d{1,2})\s+([a-zà]+)\s+(\d{4})/i);
  if (lone) { start = itDate(lone[1], lone[3], lone[4]); end = itDate(lone[2], lone[3], lone[4]); }
  if (!start) return null;
  if (end && end < start) end = start;
  return { start, end: end || start };
}

// Appuntamenti poco utili a chi visita il lago (corsi, sedute, servizi della biblioteca per residenti)
const SKIP_EVENT = /\b(corso|corsi|universit|anno accademico|gruppo di lettura|GDL|GdL|iscrizion|consiglio comunale|seduta|bando|scacchi|conversazion|English through|Lasst uns|\d+\s*-\s*\d+\s*mesi|salotto letterario|allenamente|SensoriAmo|assemblea|riunione|sportello|vaccin|elezion|truffe|nuova sede|fatti i tuoi conti)/i;

function category(text) {
  const s = text.toLowerCase();
  if (/mercat|fiera|antiquariato|hobbist|bancarell|mercatin/.test(s)) return 'mercato';
  if (/sagra|festa d|degust|vino|vini|olio|gastronom|enogastr|polenta|spiedo|castagn|zucca|tartufo|birra|food|cena|pranzo|street food|formagg|pesce|miele|vendemmia|aperitiv/.test(s)) return 'sagra';
  if (/bambin|ragazz|famigl|halloween|baby|laboratori/.test(s)) return 'famiglie';
  if (/corsa|gara|regata|maraton|bike|trail|torneo|sport|vela|ciclis|camminat|nuoto|gran fondo|granfondo|\bcup\b|triathlon|run\b/.test(s)) return 'sport';
  if (/concert|musica|teatro|mostra|cinema|festival|rassegna|libr|presentazion|visit|museo|arte|danza|coro|banda|conferenz|spettacol|display|esposizion|opere|autore|autrice|incontro con|letture|anniversario|storia|stagione concertistica|violoncell|chitarr|pianofort|vernissage/.test(s)) return 'cultura';
  return 'altro';
}

/* ---------- Eventi: OpenCity (API open data) ---------- */
async function fromOpenCity(src) {
  const q = encodeURIComponent('classes [event] sort [published=>desc] limit 40');
  const data = await get(`${src.base}/api/opendata/v2/content/search/${q}`, 'json');
  const out = [];
  for (const h of data.searchHits ?? []) {
    const d = h.data?.['ita-IT'] ?? Object.values(h.data ?? {})[0] ?? {};
    const title = clean(d.event_title || h.metadata?.name?.['ita-IT'] || '');
    const rec = d.time_interval?.recurrences ?? [];
    const place = clean((d.takes_place_in ?? []).map((p) => p.name?.['ita-IT']).filter(Boolean).join(', '));
    const link = h.metadata?.mainNodeId ? `${src.base}/content/view/full/${h.metadata.mainNodeId}` : src.base;
    for (const r of rec.slice(0, 30)) {
      const start = (r.start || '').slice(0, 10), end = (r.end || r.start || '').slice(0, 10);
      if (!start || end < TODAY) continue;
      out.push({ title, start, end, town: src.town, place, sponda: src.sponda, url: link, source: src.id, sourceName: src.name });
      break; // una sola occorrenza futura per evento
    }
  }
  return out;
}

/* ---------- Eventi: schema.org Event nelle pagine (riccione.it, comune di Misano) ---------- */
function ldEvents(html) {
  const out = [];
  for (const m of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)) {
    let d; try { d = JSON.parse(m[1]); } catch { continue; }
    const walk = (x) => { if (Array.isArray(x)) return x.forEach(walk); if (!x || typeof x !== 'object') return; if (x['@graph']) walk(x['@graph']); if (/Event/.test(String(x['@type']))) out.push(x); };
    walk(d);
  }
  return out;
}
async function fromJsonLd(src) {
  const out = [];
  let pages = [].concat(src.url);
  if (src.follow) {
    const links = new Set();
    for (const u of pages) { try { const h = await get(u); for (const m of h.matchAll(new RegExp(src.follow, 'g'))) links.add(m[0]); } catch (e) { log('  elenco non letto', u, e.message); } }
    pages = [...links].slice(0, src.max || 60);
  }
  for (const u of pages) {
    let html; try { html = await get(u); } catch (e) { log('  pagina non letta', u, e.message); continue; }
    for (const x of ldEvents(html)) {
      const title = clean(x.name || ''); const start = String(x.startDate || '').slice(0, 10); const end = String(x.endDate || x.startDate || '').slice(0, 10);
      if (!title || !/^\d{4}-\d{2}-\d{2}$/.test(start) || (end || start) < TODAY) continue;
      const loc = Array.isArray(x.location) ? x.location[0] : x.location;
      const place = clean(typeof loc === 'string' ? loc : loc?.name || '');
      const hit = findTown(`${place} ${loc?.address?.addressLocality ?? ''}`);
      if (src.lakeOnly && !hit) continue;
      out.push({ title, start, end: end < start ? start : end, town: src.town ?? hit?.t ?? '', place: /^vari luoghi/i.test(place) ? '' : place, sponda: src.sponda ?? hit?.sponda ?? null, url: x.url || x['@id'] || u, source: src.id, sourceName: src.name });
    }
  }
  return out;
}

/* ---------- Eventi: Plone / io-Comune (@search pubblico, es. comune di Jesolo) ---------- */
async function fromPlone(src) {
  const q = `${src.base}/++api++/@search?portal_type=Event&end.query=${TODAY}&end.range=min&sort_on=start&b_size=100&metadata_fields=start&metadata_fields=end`;
  const data = await get(q, 'json');
  const day = (s) => new Date(s).toLocaleDateString('sv-SE', { timeZone: 'Europe/Rome' });
  const out = [];
  for (const x of data.items ?? []) {
    const title = clean(x.title || ''); if (!title || !x.start) continue;
    const start = day(x.start), end = day(x.end || x.start);
    if (end < TODAY) continue;
    const hit = findTown(`${title} ${clean(x.description || '')}`);
    out.push({ title, start: start < TODAY ? TODAY : start, end, town: hit?.t ?? src.town, place: '', sponda: hit?.sponda ?? src.sponda, url: x['@id'], source: src.id, sourceName: src.name });
  }
  return out;
}

/* ---------- Eventi: Visit Lake Como (calendario ufficiale del lago) ---------- */
const IT_MONTHS = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
function dayMonth(d, m) {
  const mi = IT_MONTHS.indexOf(String(m).toLowerCase().trim()); if (mi < 0) return null;
  const now = new Date(TODAY + 'T12:00:00Z'); let y = now.getUTCFullYear();
  if (mi < now.getUTCMonth() - 2) y += 1; // dicembre -> gennaio dell'anno dopo
  return `${y}-${String(mi + 1).padStart(2, '0')}-${String(+d).padStart(2, '0')}`;
}
async function fromVisitLakeIseo(src) {
  const out = [];
  for (const u of [].concat(src.url)) {
    let html; try { html = await get(u); } catch (e) { log('  pagina non letta', u, e.message); continue; }
    for (const block of html.split('<div class="eventi grid-item').slice(1)) {
      const link = (block.match(/<a href="([^"]+)"/) || [])[1];
      const title = clean((block.match(/<h4>([\s\S]*?)<\/h4>/) || [])[1] || '');
      const where = clean((block.match(/<p class="luogo_evento">([\s\S]*?)<\/p>/) || [])[1] || '');
      const days = [...block.matchAll(/<p class="e_day">\s*(\d{1,2})\s*<\/p>\s*<p class="e_month">\s*([A-Za-zà]+)\s*<\/p>/g)].map((m) => dayMonth(m[1], m[2])).filter(Boolean);
      if (!title || !days.length) continue;
      let start = days[0], end = days[days.length - 1];
      if (end < start) end = start;
      if (end < TODAY) continue;
      const parts = where.split(/\s+[-–]\s+/); const townTxt = parts.length > 1 ? parts[parts.length - 1] : where;
      const hit = findTown(where) || findTown(title);
      out.push({ title, start, end, town: hit?.t ?? townTxt, place: parts.length > 1 ? parts.slice(0, -1).join(' - ') : '', sponda: hit?.sponda ?? null, url: link || u, source: src.id, sourceName: src.name });
    }
  }
  return out;
}

/* ---------- Eventi: Municipium (RSS + pagina evento) ---------- */
async function fromMunicipium(src) {
  const items = rssItems(await get(src.feed ?? `${src.base}/it/eventi/feed`));
  const out = [];
  await pool(items.slice(0, 10), 3, async (it) => {
    try {
      const html = await get(it.link);
      const t = clean(html);
      const a = t.match(/Data inizio\s*:?\s*(\d{1,2})\s+([a-zà]+)\s+(\d{4})/i);
      const b = t.match(/Data fine\s*:?\s*(\d{1,2})\s+([a-zà]+)\s+(\d{4})/i);
      if (!a) return;
      const start = itDate(a[1], a[2], a[3]); const end = b ? itDate(b[1], b[2], b[3]) : start;
      if (!start || (end || start) < TODAY) return;
      out.push({ title: it.title, start, end: end || start, town: src.town, place: '', sponda: src.sponda, url: it.link.replace('/it/events/', '/it/eventi/'), source: src.id, sourceName: src.name });
    } catch (e) { log('  pagina evento non letta', it.link, e.message); }
  });
  return out;
}

/* ---------- Eventi: Pro Loco Gargnano (thisisgargnano.it, calendario pubblico) ---------- */
async function fromThisIsGargnano(src) {
  const res = await fetch(`${src.base}/mod/eventi/action.php`, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded', 'user-agent': UA },
    body: 'action=fetch_data&lg=4&dates%5B%5D=period-3-months',
  });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const html = (await res.json()).html || '';
  const dmy = (s) => { const m = s.match(/(\d{2})\/(\d{2})\/(\d{4})/); return m ? `${m[3]}-${m[2]}-${m[1]}` : null; };
  const out = [];
  for (const block of html.split('event-wrapper').slice(1)) {
    const title = clean((block.match(/class="event-title"[^>]*>([\s\S]*?)<\/p>/) || [])[1] || '');
    const dates = [...block.matchAll(/<p class="date">([^<]+)<\/p>/g)].map((m) => dmy(m[1])).filter(Boolean);
    const place = clean((block.match(/<p class="place">([\s\S]*?)<\/p>/) || [])[1] || '');
    const label = clean((block.match(/class="label"[^>]*>([\s\S]*?)<\/div>/) || [])[1] || '');
    if (!title || !dates.length) continue;
    const start = dates[0], end = dates[1] || dates[0];
    if (end < TODAY) continue;
    out.push({ title, start, end, town: src.town, place: (/^gargnano$/i.test(place) ? '' : place.replace(/,\s*Gargnano$/i, '')), sponda: src.sponda, url: src.url, source: src.id, sourceName: src.name, type: GG_CAT[label.toLowerCase()] ?? label });
  }
  return out;
}
const GG_CAT = { natura: 'camminata', sport: 'sport', cultura: 'cultura', festa: 'festa di paese', gastronomia: 'gastronomia', fede: '' };

/* ---------- Eventi: sagr.it (elenco pubblico) ---------- */
async function fromSagr(src) {
  const now = new Date();
  const months = [0, 1].map((k) => { const d = new Date(now.getFullYear(), now.getMonth() + k, 1); return `${MONTH_NAMES[d.getMonth()]}-${d.getFullYear()}`; });
  const pages = [src.url, ...months.map((m) => `${src.url}/${m}`)];
  const out = [];
  for (const p of pages) {
    let html;
    try { html = await get(p); } catch (e) { log('  pagina sagr non letta', p, e.message); continue; }
    const re = /<a class="group[^"]*" href="(\/[^"]+\/eventi\/[^"]+)">([\s\S]*?)<\/a>/g;
    for (const m of html.matchAll(re)) {
      const inner = m[2];
      const spans = [...inner.matchAll(/<span class="text-xs[^"]*">([^<]+)<\/span>/g)].map((x) => clean(x[1]));
      const title = clean((inner.match(/<h3[^>]*>([\s\S]*?)<\/h3>/) || [])[1] || '');
      const when = clean((inner.match(/calendar_today<\/span>([^<]+)/) || [])[1] || '');
      const where = clean((inner.match(/location_on<\/span>([^<]+)/) || [])[1] || spans[1] || '');
      const range = parseItRange(when);
      if (!title || !range || range.end < TODAY) continue;
      const hit = findTown(where) || findTown(title);
      if (!hit) continue; // solo località della riviera
      out.push({ title, start: range.start, end: range.end, town: where, place: '', sponda: hit.sponda, url: 'https://sagr.it' + m[1], source: src.id, sourceName: src.name, type: spans[0] });
    }
  }
  return out;
}

/* ---------- Notizie: sitemap "news" delle testate (titolo, data e link) ---------- */
async function getSitemap(url) {
  const r = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(TIMEOUT), redirect: 'follow' });
  if (!r.ok) throw new Error(`HTTP ${r.status} ${url}`);
  const buf = Buffer.from(await r.arrayBuffer());
  const body = (buf[0] === 0x1f && buf[1] === 0x8b ? gunzipSync(buf) : buf).toString('utf8');
  const subs = [...body.matchAll(/<sitemap>\s*<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  if (subs.length) { let all = ''; for (const u of subs.slice(0, 2)) all += await getSitemap(u); return all; }
  return body;
}
async function fromNewsSitemap(src) {
  const body = await getSitemap(src.url);
  const out = [];
  for (const m of body.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const u = m[1];
    const link = clean((u.match(/<loc>([\s\S]*?)<\/loc>/) || [])[1] || '');
    const title = clean(((u.match(/<(?:news|n):title>([\s\S]*?)<\/(?:news|n):title>/) || [])[1] || '').replace(/<!\[CDATA\[|\]\]>/g, ''));
    const date = ((u.match(/<(?:news|n):publication_date>([^<]+)</) || u.match(/<lastmod>([^<]+)</) || [])[1] || '').trim();
    if (!link) continue;
    const slugTitle = decodeURIComponent(link.split('/').filter(Boolean).pop() || '').replace(/\.html?$/, '').replace(/-[a-z0-9]{6,10}$/, '').replace(/[-_]+/g, ' ');
    const ttl = title || (slugTitle.charAt(0).toUpperCase() + slugTitle.slice(1));
    if (!ttl) continue;
    const text = `${ttl} ${link.replace(/[-_/]/g, ' ').replace(/(^|\s)(\p{L})/gu, (_, a, c) => a + c.toUpperCase())}`;
    if (!isLake(text) || BLOCK.test(text)) continue;
    const d = new Date(date); const iso = isNaN(d) ? NOW.toISOString() : d.toISOString();
    if (NOW - new Date(iso) > 1000 * 60 * 60 * 24 * 10) continue;
    const hit = findTown(ttl) || findTown(text);
    out.push({ title: ttl, url: link, date: iso, source: src.id, sourceName: src.name, sponda: hit?.sponda ?? null, town: hit?.t ?? null, excerpt: '' });
  }
  return out;
}

/* ---------- Notizie: RSS delle testate ---------- */
async function fromNews(src) {
  const items = rssItems(await get(src.url));
  const out = [];
  for (const it of items) {
    if (!it.title || !it.link) continue;
    let sname = src.name;
    if (src.gnews) { const m = it.title.match(/^(.*\S) - ([^-]{2,60})$/); if (m) { it.title = m[1].trim(); sname = m[2].trim(); } if (/^Google News$|Facebook|YouTube|Instagram|Tuttocampo|Marcadoc|TikTok/i.test(sname)) continue; if (/\b20(0\d|1\d|2[0-5])\b|Avvisi Parrocchiali|Convocazione|Scheda squadra|Classifica|Risultati/i.test(it.title)) continue; }
    const text = `${it.title} ${it.desc}`;
    if (src.filter !== false && !isLake(text)) continue;
    if (BLOCK.test(it.title)) continue; // niente cronaca nera
    const d = new Date(it.date); const date = isNaN(d) ? NOW.toISOString() : d.toISOString();
    if (NOW - new Date(date) > 1000 * 60 * 60 * 24 * 10) continue; // ultimi 10 giorni
    const hit = findTown(text);
    out.push({ title: it.title, url: it.link, date, source: src.id, sourceName: sname, sponda: hit?.sponda ?? null, town: hit?.t ?? null, excerpt: it.desc.slice(0, 600) });
  }
  return out;
}

/* ---------- Avvisi traghetti ---------- */
const OTHER_LAKES = /maggiore|como|lugano|stresa|intra|laveno|bellagio|menaggio|varenna|ranco|ispra|valtravaglia|locarno|arona|angera|cannobio|luino|tremezzo|cadenabbia|lecco|colico|pallanza|baveno|isole borromee/i;
const OTHER_FERRY = /garda|navigarda|maggiore|stresa|intra|laveno|arona|angera|cannobio|luino|pallanza|baveno|borromee|locarno|lugano|sirmione|desenzano|riva del garda|malcesine|lazise|bardolino|salò|limone|peschiera|sicilia|piemonte/i;
async function fromFerries(src) {
  if (src.type === 'navigazione-como') {
    const items = rssItems(await get(src.url));
    return items
      .filter((it) => !OTHER_FERRY.test(it.title + ' ' + it.desc) && (isLake(it.title + ' ' + it.desc) || /Lario|Como|sciopero/i.test(it.title + ' ' + it.desc)))
      .filter((it) => NOW - new Date(it.date) < 1000 * 60 * 60 * 24 * 14)
      .map((it) => ({ title: it.title, url: it.link, date: new Date(it.date).toISOString() }));
  }
  if (src.type === 'wpjson') {
    const list = await get(src.url, 'json');
    return (Array.isArray(list) ? list : [])
      .map((x) => ({ title: clean(x.title?.rendered || ''), url: x.link, date: new Date(x.date + '+01:00').toISOString() }))
      .filter((x) => !/lavora con noi|selezione|assunzion|bando/i.test(x.title))
      .filter((x) => NOW - new Date(x.date) < 1000 * 60 * 60 * 24 * 14);
  }
  const items = rssItems(await get(src.url));
  return items
    .filter((it) => !OTHER_LAKES.test(it.title + ' ' + it.desc) && (isLake(it.title + ' ' + it.desc) || /Garda|Navigarda|Maderno|Torri/.test(it.title + ' ' + it.desc)))
    .filter((it) => NOW - new Date(it.date) < 1000 * 60 * 60 * 24 * 14)
    .map((it) => ({ title: it.title, url: it.link, date: new Date(it.date).toISOString() }));
}

/* ---------- Meteo ---------- */
const DIRS = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'];
async function fromWeather(points) {
  const lat = points.map((p) => p.lat).join(','), lon = points.map((p) => p.lon).join(',');
  const u = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,wind_speed_10m,wind_direction_10m,wind_gusts_10m&wind_speed_unit=kmh&timezone=Europe%2FRome`;
  let data = await get(u, 'json');
  if (!Array.isArray(data)) data = [data];
  return points.map((p, i) => {
    const c = data[i]?.current ?? {};
    return { id: p.id, name: p.name, lat: p.lat, lon: p.lon, temp: c.temperature_2m, code: c.weather_code, wind: c.wind_speed_10m, gust: c.wind_gusts_10m, dir: c.wind_direction_10m, dirName: c.wind_direction_10m == null ? null : DIRS[Math.round(c.wind_direction_10m / 45) % 8], time: c.time };
  });
}

/* ---------- Esecuzione ---------- */
async function main() {
  const sources = await readJson('sources.json');
  const prevEvents = await readJson('eventi.json', { events: [] });
  const prevFeed = await readJson('feed.json', { items: [] });
  const report = [];

  // Eventi
  const runners = { manual: async (src) => (src.items || []).map((e) => ({ ...e, source: src.id, sourceName: e.sourceName || src.name })), opencity: fromOpenCity, municipium: fromMunicipium, sagr: fromSagr, thisisgargnano: fromThisIsGargnano, jsonld: fromJsonLd, visitlakeiseo: fromVisitLakeIseo, plone: fromPlone };
  let events = [];
  for (const src of sources.events) {
    try {
      const got = await runners[src.type](src);
      // Fonte che risponde a metà (pagine bloccate): uniamo gli eventi già noti ancora validi
      const kept = prevEvents.events.filter((x) => x.source === src.id && x.end >= TODAY && !got.some((g) => g.title === x.title && g.start === x.start));
      events.push(...got, ...kept); report.push(`${src.id}: ${got.length} eventi` + (kept.length ? ` (+${kept.length} già noti)` : ''));
    } catch (e) {
      const kept = prevEvents.events.filter((x) => x.source === src.id && x.end >= TODAY);
      events.push(...kept); report.push(`${src.id}: ERRORE (${e.message}), mantenuti ${kept.length}`);
    }
  }
  // Deduplica: stesso titolo e stessa data, preferendo la fonte del comune
  const seen = new Map();
  for (const e of events) {
    const key = slug(e.title).slice(0, 40) + '|' + e.start;
    const prev = seen.get(key);
    if (!prev || (prev.source.startsWith('sagr') && !e.source.startsWith('sagr'))) seen.set(key, e);
  }
  events = [...seen.values()]
    .filter((e) => e.end >= TODAY && e.start <= addDays(TODAY, 120) && !SKIP_EVENT.test(e.title))
    .map((e) => ({ id: slug(e.title) + '-' + e.start, category: category(e.title + ' ' + (e.type || '')), ...e }))
    .sort((a, b) => a.start.localeCompare(b.start) || a.title.localeCompare(b.title));
  await writeJson('eventi.json', { updated: NOW.toISOString(), events });

  // Notizie
  let items = [];
  for (const src of sources.news) {
    try { const got = await (src.type === 'sitemap' ? fromNewsSitemap(src) : fromNews(src)); items.push(...got); report.push(`${src.id}: ${got.length} notizie`); }
    catch (e) { const kept = prevFeed.items.filter((x) => x.source === src.id); items.push(...kept); report.push(`${src.id}: ERRORE (${e.message}), mantenute ${kept.length}`); }
  }
  const seenN = new Set();
  items = items.filter((n) => { const k = slug(n.title).slice(0, 50); if (seenN.has(k)) return false; seenN.add(k); return true; })
    .sort((a, b) => b.date.localeCompare(a.date)).slice(0, 60);
  await writeJson('feed.json', { updated: NOW.toISOString(), items });

  // Traghetti
  if (sources.ferries) try { const av = await fromFerries(sources.ferries); await writeJson('avvisi.json', { updated: NOW.toISOString(), source: sources.ferries.url, items: av }); report.push(`traghetti: ${av.length} avvisi`); }
  catch (e) { report.push(`traghetti: ERRORE (${e.message})`); }

  // Meteo
  try { const pts = await fromWeather(sources.weather); await writeJson('meteo.json', { updated: NOW.toISOString(), points: pts }); report.push(`meteo: ${pts.length} punti`); }
  catch (e) { report.push(`meteo: ERRORE (${e.message})`); }

  log(report.join('\n             '));
  log(`Totale: ${events.length} eventi, ${items.length} notizie`);
}

main().catch((e) => { console.error(e); process.exit(1); });
