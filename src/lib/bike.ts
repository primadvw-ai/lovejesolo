import type { Lang } from './i18n';
import bikeData from '../data/bike.json';

export type BikeCat = 'mare' | 'laguna' | 'venezia';
export type Diff = 'easy' | 'mid' | 'hard';
export interface BikeRoute {
  cat: BikeCat; n: number; name: string; slug: string; diff: Diff; km: number; gain: number;
  start: string; via: string; note: string | null; loop: string | null; oneway?: boolean;
  gpx: string | null;
  src?: Record<Lang, string>; desc?: Record<Lang, string>; family?: boolean;
  links: { rwgps: string | null; wikiloc: string | null; outdooractive: string | null; komoot: string | null };
  poly: [number, number][] | null; prof: [number, number][] | null;
}
export const routes = bikeData as unknown as BikeRoute[];
export const CATS: BikeCat[] = ['mare', 'laguna', 'venezia'];

export const CAT: Record<BikeCat, { label: Record<Lang, string>; claim: Record<Lang, string>; intro: Record<Lang, string>; map: string }> = {
  mare: { label: { it: 'Mare e Piave', de: 'Meer und Piave', en: 'Sea and Piave' }, claim: { it: 'Il litorale in piano, da un capo all’altro', de: 'Die Küste ganz flach, von einem Ende zum anderen', en: 'The coast on the flat, end to end' }, intro: { it: 'Il lungomare di Jesolo e le strade di campagna verso il Piave: percorsi pianeggianti, adatti a famiglie e bambini.', de: 'Die Strandpromenade von Jesolo und die Landstraßen zur Piave: flache Strecken für Familien und Kinder.', en: 'The Jesolo seafront and the country roads towards the Piave: flat routes for families and children.' }, map: '' },
  laguna: { label: { it: 'Laguna', de: 'Lagune', en: 'Lagoon' }, claim: { it: 'Barene, orti e borghi d’acqua', de: 'Salzwiesen, Gemüsegärten und Wasserdörfer', en: 'Salt marshes, market gardens and water villages' }, intro: { it: 'La penisola di Cavallino-Treporti e la laguna nord di Venezia, fino a Punta Sabbioni e Lio Piccolo.', de: 'Die Halbinsel Cavallino-Treporti und die nördliche Lagune von Venedig, bis Punta Sabbioni und Lio Piccolo.', en: 'The Cavallino-Treporti peninsula and Venice’s northern lagoon, to Punta Sabbioni and Lio Piccolo.' }, map: '' },
  venezia: { label: {"it": "Venezia", "de": "Venedig", "en": "Venice"}, claim: {"it": "Il Lido, l’isola dove a Venezia si pedala", "de": "Der Lido, wo man in Venedig Rad fährt", "en": "The Lido, where Venice goes by bike"}, intro: {"it": "Da Punta Sabbioni il vaporetto porta al Lido con la bici: l’unica parte di Venezia dove pedalare, tra ville liberty, spiagge e murazzi.", "de": "Von Punta Sabbioni bringt das Vaporetto mit dem Rad zum Lido: der einzige Teil Venedigs zum Radfahren, zwischen Jugendstilvillen, Stränden und Murazzi.", "en": "From Punta Sabbioni the vaporetto takes you and your bike to the Lido: the only part of Venice to ride, among Art Nouveau villas, beaches and sea walls."}, map: '' },
};

export const DIFF: Record<Diff, Record<Lang, string>> = {
  easy: { it: 'Facile', de: 'Leicht', en: 'Easy' },
  mid: { it: 'Intermedio', de: 'Mittel', en: 'Intermediate' },
  hard: { it: 'Difficile', de: 'Schwer', en: 'Hard' },
};

export const NOTES: Record<string, Record<Lang, string>> = {
  lido: { it: 'Adatto a qualsiasi bicicletta e alle famiglie. Sola andata; d’estate il lungomare è molto frequentato, quindi si va piano.', de: 'Für jedes Rad und für Familien geeignet. Einfache Strecke; im Sommer ist die Promenade sehr belebt, also langsam fahren.', en: 'Suitable for any bike and for families. One way; in summer the seafront is busy, so take it slowly.' },
  piave: { it: 'Anello su strade secondarie aperte al traffico, praticamente senza dislivello.', de: 'Runde auf Nebenstraßen mit Verkehr, praktisch ohne Höhenmeter.', en: 'A loop on back roads open to traffic, with practically no climbing.' },
  sabbioni: { it: 'Sola andata: si torna sulla stessa strada. D’estate le strade della penisola sono trafficate, meglio partire presto.', de: 'Einfache Strecke: zurück auf demselben Weg. Im Sommer sind die Straßen der Halbinsel stark befahren, besser früh starten.', en: 'One way: ride back the same way. In summer the peninsula’s roads are busy, so set off early.' },
  lio: { it: 'Strada stretta a fondo cieco, poco trafficata. D’estate porta acqua e un repellente per le zanzare.', de: 'Schmale Sackgasse mit wenig Verkehr. Im Sommer Wasser und Mückenschutz mitnehmen.', en: 'A narrow dead-end road with little traffic. In summer bring water and insect repellent.' },
  eraclea: {"it": "Tutto in piano, adatto a tutti. Sola andata.", "de": "Ganz flach, für alle. Einfache Strecke.", "en": "Entirely flat, for everyone. One way."},
  lidove: {"it": "Tutto in piano, adatto a tutti. Da Punta Sabbioni il vaporetto porta al Lido anche la bici. Sola andata.", "de": "Ganz flach, für alle. Ab Punta Sabbioni nimmt das Vaporetto auch das Rad mit. Einfache Strecke.", "en": "Entirely flat, for everyone. From Punta Sabbioni the vaporetto also takes bikes. One way."},
  sile: {"it": "Tutto in piano, in parte sull’argine. Sola andata.", "de": "Ganz flach, teils auf dem Damm. Einfache Strecke.", "en": "Entirely flat, partly on the embankment. One way."},
};

export const fmtKm = (km: number, lang: Lang) => (lang === 'en' ? String(km) : String(km).replace('.', ','));

export const oneWay = (r: BikeRoute) => !!r.oneway;

/** Percorso SVG dalla traccia, in un riquadro w×h */
export function routePath(poly: [number, number][] | null, w = 400, h = 300, pad = 16) {
  if (!poly || poly.length < 2) return { d: '', start: null as null | [number, number] };
  const lat0 = poly.reduce((s, p) => s + p[1], 0) / poly.length;
  const k = Math.cos((lat0 * Math.PI) / 180);
  const xs = poly.map((p) => p[0] * k), ys = poly.map((p) => -p[1]);
  const minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
  const s = Math.min((w - 2 * pad) / (maxx - minx || 1), (h - 2 * pad) / (maxy - miny || 1));
  const ox = (w - (maxx - minx) * s) / 2, oy = (h - (maxy - miny) * s) / 2;
  const pts = xs.map((x, i) => [ox + (x - minx) * s, oy + (ys[i] - miny) * s] as [number, number]);
  return { d: 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L'), start: pts[0] };
}

/** Profilo altimetrico SVG */
export function profilePath(prof: [number, number][] | null, w = 800, h = 160, pad = 6) {
  if (!prof || prof.length < 2) return { line: '', area: '', min: 0, max: 0 };
  const maxd = prof[prof.length - 1][0] || 1;
  const es = prof.map((p) => p[1]);
  const min = Math.min(...es), max = Math.max(...es);
  const sy = (h - 2 * pad) / (max - min || 1);
  const pts = prof.map((p) => [(p[0] / maxd) * w, h - pad - (p[1] - min) * sy]);
  const line = 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
  return { line, area: line + `L${w} ${h}L0 ${h}Z`, min: Math.round(min), max: Math.round(max) };
}
