/**
 * The Love Network: elenco dei portali, distanze e notizie dagli altri portali.
 * network.json è identico su tutti i portali; SELF indica il portale corrente.
 * Le notizie arrivano da feed.json (aggiornato da scripts/network.mjs a ogni giro dei dati)
 * con l'istantanea network-news.json come riserva.
 */
import portals from '../data/network.json';
import snap from '../data/network-news.json';
import feed from '../data/feed.json';

export const SELF = 'lovejesolo';

export interface NetPortal {
  slug: string; brand: string; url: string; kind: 'lago' | 'mare' | 'montagna'; lat: number; lon: number;
  area: Record<string, string>; claim: Record<string, string>; img: string;
}
export interface NetNews { p: string; t: string; s: string; d: string; u: string; i: string }

export const PORTALS = portals as NetPortal[];
export const self = PORTALS.find((p) => p.slug === SELF)!;
export const others = PORTALS.filter((p) => p.slug !== SELF);
export const bySlug = (s: string) => PORTALS.find((p) => p.slug === s);

/** Testo nella lingua richiesta, con inglese e italiano come riserva */
export const tr = (o: Record<string, string> | undefined, lang: string) => (o ? o[lang] ?? o.en ?? o.it : '');
export const L = (lang: string, it: string, de: string, en: string, fr: string, es?: string, el?: string) => ({ it, de, en, fr, es, el } as Record<string, string | undefined>)[lang] ?? en;

/** Distanza in linea d'aria, in km */
export function km(a: { lat: number; lon: number }, b: { lat: number; lon: number }) {
  const r = Math.PI / 180;
  const h = Math.sin(((b.lat - a.lat) * r) / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(((b.lon - a.lon) * r) / 2) ** 2;
  return Math.round(12742 * Math.asin(Math.sqrt(h)));
}
export function nearest(n = 4) {
  return [...others].sort((a, b) => km(self, a) - km(self, b)).slice(0, n);
}

export const KINDS = ['lago', 'mare', 'montagna'] as const;
export const kindLabel = (k: string, lang: string) =>
  k === 'lago' ? L(lang, 'Laghi', 'Seen', 'Lakes', 'Lacs', 'Lagos', 'Λίμνες') : k === 'mare' ? L(lang, 'Mare', 'Meer', 'Sea', 'Mer', 'Mar', 'Θάλασσα') : L(lang, 'Montagna', 'Berge', 'Mountains', 'Montagne', 'Montaña', 'Βουνό');

export const netLabel = (lang: string) => L(lang, 'Il network', 'Das Netzwerk', 'The network', 'Le réseau', 'La red', 'Το δίκτυο');

/** Notizie più recenti degli altri portali, alternando i portali */
export function networkNews(lang: string, limit = 12): NetNews[] {
  const live = (feed as any)?.network?.items;
  const pick = (src: any) => (src ? src[lang] ?? src.en ?? src.it ?? [] : []);
  let list: NetNews[] = pick(live);
  if (!list.length) list = pick(snap);
  return list.filter((n) => n.p !== SELF).slice(0, limit);
}
/** Notizie dei portali più vicini, per i link contestuali */
export function nearNews(lang: string, n = 3): NetNews[] {
  const near = nearest(8).map((p) => p.slug);
  const all = networkNews(lang, 60);
  const seen = new Set<string>();
  const out: NetNews[] = [];
  for (const s of near) {
    const x = all.find((a) => a.p === s);
    if (x && !seen.has(s)) { out.push(x); seen.add(s); }
    if (out.length >= n) break;
  }
  return out;
}

const LOC: Record<string, string> = { it: 'it-IT', de: 'de-DE', en: 'en-GB', fr: 'fr-FR' };
export const netDate = (iso: string, lang: string) =>
  iso ? new Date(iso.slice(0, 10) + 'T12:00:00').toLocaleDateString(LOC[lang] ?? 'en-GB', { day: 'numeric', month: 'short' }) : '';

/** Una notizia (la più recente) per ogni altro portale, con i portali vicini in testa: base per la rotazione */
export function rotationPool(lang: string, nearCount = 6) {
  const seen = new Set<string>();
  const one = networkNews(lang, 80).filter((n) => (seen.has(n.p) ? false : (seen.add(n.p), true)));
  const nearSet = new Set(nearest(nearCount).map((p) => p.slug));
  const near = one.filter((n) => nearSet.has(n.p));
  const far = one.filter((n) => !nearSet.has(n.p));
  return { near, far };
}
