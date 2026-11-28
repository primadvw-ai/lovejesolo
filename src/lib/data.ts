import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './i18n';
import eventi from '../data/eventi.json';
import feed from '../data/feed.json';
import meteo from '../data/meteo.json';
import avvisi from '../data/avvisi.json';
import mercati from '../data/mercati.json';
import settings from '../data/settings.json';
import credits from '../data/credits.json';

export { eventi, feed, meteo, avvisi, mercati, settings, credits };

type Coll = 'esperienze' | 'articoli' | 'localita';

/** Restituisce le voci nella lingua richiesta, con l'italiano come riserva se manca la traduzione. */
async function byLang<C extends Coll>(coll: C, lang: Lang): Promise<(CollectionEntry<C> & { slug: string })[]> {
  const all = await getCollection(coll, (e: any) => !e.data.draft);
  const map = new Map<string, any>();
  for (const e of all) {
    const [l, ...rest] = e.id.split('/');
    const slug = rest.join('/');
    if (l === 'it' && !map.has(slug)) map.set(slug, { ...e, slug });
    if (l === lang) map.set(slug, { ...e, slug });
  }
  return [...map.values()];
}

export async function getExperiences(lang: Lang) {
  return (await byLang('esperienze', lang)).sort((a, b) => a.data.order - b.data.order);
}
export async function getArticles(lang: Lang) {
  return (await byLang('articoli', lang)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
export async function getPlaces(lang: Lang) {
  return (await byLang('localita', lang)).sort((a, b) => a.data.order - b.data.order);
}

export type Ev = (typeof eventi.events)[number];

/** Eventi futuri, opzionalmente filtrati per sponda o località */
export function upcomingEvents(opts: { sponda?: string; towns?: string[]; limit?: number } = {}) {
  const today = new Date().toISOString().slice(0, 10);
  let list = (eventi.events as Ev[]).filter((e) => e.end >= today);
  if (opts.sponda) list = list.filter((e) => e.sponda === opts.sponda);
  if (opts.towns?.length) {
    const t = opts.towns.map((x) => x.toLowerCase());
    list = list.filter((e) => t.some((x) => townMatch(e.town || '', x)));
  }
  return opts.limit ? list.slice(0, opts.limit) : list;
}

/** Il nome del paese coincide o contiene quello cercato; "Garda" vale solo come comune esatto. */
export function townMatch(town: string, x: string) {
  const n = town.toLowerCase().replace(/\s*\(.*\)/, '').trim();
  x = x.toLowerCase();
  return n === x || (x !== 'garda' && n.includes(x));
}

export function fmtDate(iso: string, lang: Lang, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long' }) {
  return new Date(iso + (iso.length === 10 ? 'T12:00:00' : '')).toLocaleDateString(lang === 'it' ? 'it-IT' : lang === 'de' ? 'de-DE' : 'en-GB', opts);
}
export function fmtRange(a: string, b: string, lang: Lang) {
  if (!b || a === b) return fmtDate(a, lang, { weekday: 'short', day: 'numeric', month: 'short' });
  return `${fmtDate(a, lang, { day: 'numeric', month: 'short' })} – ${fmtDate(b, lang, { day: 'numeric', month: 'short' })}`;
}
export function readingTime(text: string) {
  return Math.max(2, Math.round(text.split(/\s+/).length / 200));
}
