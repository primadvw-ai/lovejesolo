/** Dati strutturati condivisi (schema.org) */
import settings from '../data/settings.json';
const SITE = 'https://lovejesolo.eu';
export const abs = (u: string) => (u.startsWith('http') ? u : SITE + u);
export const crumbs = (items: { name: string; url: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.url) })),
});
export const ORG = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Lovejesolo',
  url: SITE,
  logo: SITE + '/img/logo-light.png',
  email: 'info@lovejesolo.eu',
  legalName: 'UN1QUE S.R.L.',
  vatID: 'IT04491740983',
  sameAs: Object.values(settings.social as Record<string, string>).filter(Boolean),
  address: { '@type': 'PostalAddress', streetAddress: 'Contrada Santa Chiara 31', postalCode: '25125', addressLocality: 'Brescia', addressCountry: 'IT' },
};
