import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

// Le esperienze di esempio restano visibili sul sito ma non vanno ai motori di ricerca
const XP_DIR = './src/content/esperienze/it';
const examples = readdirSync(XP_DIR)
  .filter((f) => f.endsWith('.md') && /^example:\s*true/m.test(readFileSync(`${XP_DIR}/${f}`, 'utf8')))
  .map((f) => f.replace(/\.md$/, ''));
const isExample = (page) => examples.some((s) => new RegExp(`/(esperienze|erlebnisse|experiences)/${s}/?$`).test(page));

export default defineConfig({
  site: 'https://lovejesolo.eu',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'it', locales: { it: 'it-IT', de: 'de-DE', en: 'en-GB' } },
      filter: (page) => !page.includes('/admin') && !page.includes('/anteprima') && !isExample(page),
    }),
  ],
});
