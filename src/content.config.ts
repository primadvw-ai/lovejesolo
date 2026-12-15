import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const sponda = z.enum(['lido', 'pineta', 'paese', 'laguna']);

/** Esperienze prenotabili. Un file per lingua: src/content/esperienze/<lingua>/<slug>.md */
const esperienze = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/esperienze' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    /** Titolo e descrizione per Google, se diversi da titolo e sommario */
    seoTitle: z.string().optional(),
    seoDesc: z.string().optional(),
    category: z.enum(['spiagge', 'barca', 'famiglie', 'cultura', 'sport', 'gusto', 'benessere', 'romantiche', 'soggiorni']),
    place: z.string(),
    sponda,
    duration: z.string(),
    priceFrom: z.number().optional(),
    partner: z.string(),
    image: z.string(),
    sponsored: z.boolean().default(false),
    example: z.boolean().default(false),
    bookingUrl: z.string().url().optional().or(z.literal('')),
    /** Scheda pubblicata senza prenotazione: mostra "Prossimamente" al posto del pulsante */
    comingSoon: z.boolean().default(false),
    /** Sito del partner, mostrato nelle schede "Prossimamente" */
    partnerUrl: z.string().url().optional().or(z.literal('')),
    order: z.number().default(100),
    draft: z.boolean().default(false),
    /** Solo schede In evidenza: impaginazione estesa */
    gallery: z.array(z.object({ src: z.string(), alt: z.string() })).optional(),
    highlights: z.array(z.object({ title: z.string(), text: z.string(), image: z.string() })).optional(),
    perks: z.array(z.object({ title: z.string(), text: z.string() })).optional(),
    contacts: z.object({ whatsapp: z.string().optional(), phone: z.string().optional(), email: z.string().optional() }).optional(),
    cta: z.object({ title: z.string().optional(), text: z.string().optional(), band: z.string().optional() }).optional(),
  }),
});

/** Guide e articoli della redazione */
const articoli = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articoli' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    /** Titolo e descrizione per Google, se diversi da titolo e sommario */
    seoTitle: z.string().optional(),
    seoDesc: z.string().optional(),
    date: z.coerce.date(),
    category: z.string(),
    sponda: sponda.optional(),
    image: z.string(),
    author: z.string().default('Redazione Lovejesolo'),
    /** Notizia riscritta dalla redazione a partire da un'altra testata */
    news: z.boolean().default(false),
    source: z.string().optional(),
    sourceUrl: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

/** Località e zone */
const localita = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/localita' }),
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    sponda,
    image: z.string(),
    towns: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

export const collections = { esperienze, articoli, localita };
