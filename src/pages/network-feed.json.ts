/** Feed pubblico delle ultime notizie del portale, letto dagli altri portali del network */
import { getArticles } from '../lib/data';
import { LANGS, url } from '../lib/i18n';
import { SELF } from '../lib/network';

export async function GET() {
  const base = `https://${SELF}.eu`;
  const abs = (s: string) => (s && s.startsWith('/') ? base + s : s);
  const items: Record<string, any[]> = {};
  for (const l of LANGS) {
    items[l] = (await getArticles(l)).slice(0, 8).map((a: any) => ({
      p: SELF,
      t: a.data.title,
      s: a.data.summary,
      d: new Date(a.data.date).toISOString().slice(0, 10),
      u: base + url(l, 'notizie', a.slug),
      i: abs(a.data.image) || `${base}/img/og.jpg`,
    }));
  }
  return new Response(JSON.stringify({ p: SELF, updated: new Date().toISOString(), items }), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
