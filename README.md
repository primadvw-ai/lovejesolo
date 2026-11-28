# Lovejesolo

Portale indipendente di Jesolo (lovejesolo.eu), del network Lovegarda.

- Astro 5, sito statico pubblicato su Cloudflare Pages (build: `npm run build`, cartella `dist`).
- `scripts/aggregate.mjs` raccoglie eventi, notizie e meteo dalle fonti in `src/data/sources.json`.
- `scripts/rewrite-news.mjs` riscrive le notizie della redazione in IT, DE, EN (serve il segreto ANTHROPIC_API_KEY).
- Il workflow "Aggiorna dati" gira ogni 8 ore.
