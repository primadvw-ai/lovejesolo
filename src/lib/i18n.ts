export const LANGS = ['it', 'de', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'it';

/** Nomi delle sezioni nell'URL, per lingua */
export const ROUTES = {
  it: { esperienze: 'esperienze', notizie: 'notizie', eventi: 'eventi', mercati: 'mercati', localita: 'localita', bike: 'in-bici', golf: 'golf', wedding: 'wedding', nightlife: 'by-night', partner: 'diventa-partner', chi: 'chi-siamo', privacy: 'privacy', crediti: 'crediti', network: 'il-network' },
  de: { esperienze: 'erlebnisse', notizie: 'news', eventi: 'veranstaltungen', mercati: 'wochenmaerkte', localita: 'orte', bike: 'mit-dem-rad', golf: 'golf', wedding: 'wedding', nightlife: 'by-night', partner: 'partner-werden', chi: 'ueber-uns', privacy: 'datenschutz', crediti: 'bildnachweise', network: 'netzwerk' },
  en: { esperienze: 'experiences', notizie: 'news', eventi: 'events', mercati: 'markets', localita: 'places', bike: 'by-bike', golf: 'golf', wedding: 'wedding', nightlife: 'by-night', partner: 'become-a-partner', chi: 'about', privacy: 'privacy', crediti: 'credits', network: 'network' },
} as const;
export type Section = keyof (typeof ROUTES)['it'];

export function url(lang: Lang, section?: Section, slug?: string, hash?: string) {
  const parts: string[] = [];
  if (lang !== DEFAULT_LANG) parts.push(lang);
  if (section) parts.push(ROUTES[lang][section]);
  if (slug) parts.push(slug);
  return '/' + parts.join('/') + (parts.length ? '/' : '') + (hash ? '#' + hash : '');
}

export const SPONDE = {
  lido: { it: 'Jesolo Lido', de: 'Jesolo Lido', en: 'Jesolo Lido' },
  pineta: { it: 'Jesolo Pineta ed Eraclea', de: 'Jesolo Pineta und Eraclea', en: 'Jesolo Pineta and Eraclea' },
  paese: { it: 'Jesolo Paese e il Piave', de: 'Jesolo Paese und der Piave', en: 'Jesolo Paese and the Piave' },
  laguna: { it: 'Cavallino-Treporti e la laguna', de: 'Cavallino-Treporti und die Lagune', en: 'Cavallino-Treporti and the lagoon' },
} as const;
export type Sponda = keyof typeof SPONDE;

export const XP_CATS = {
  spiagge: { it: 'Spiagge e mare', de: 'Strände und Meer', en: 'Beaches and sea' },
  barca: { it: 'In barca', de: 'Mit dem Boot', en: 'By boat' },
  famiglie: { it: 'Con i bambini', de: 'Mit Kindern', en: 'With children' },
  cultura: { it: 'Cultura e storia', de: 'Kultur und Geschichte', en: 'Culture and history' },
  sport: { it: 'Sport e golf', de: 'Sport und Golf', en: 'Sport and golf' },
  gusto: { it: 'Gusto', de: 'Genuss', en: 'Food and wine' },
  benessere: { it: 'Benessere', de: 'Wohlbefinden', en: 'Wellbeing' },
  romantiche: { it: 'Romantiche', de: 'Romantisch', en: 'Romantic' },
  soggiorni: { it: 'Soggiorni', de: 'Unterkünfte', en: 'Stays' },
} as const;
export type XpCat = keyof typeof XP_CATS;

export const EV_CATS = {
  sagra: { it: 'Sagre e gusto', de: 'Feste und Genuss', en: 'Food festivals' },
  mercato: { it: 'Mercati e fiere', de: 'Märkte', en: 'Markets and fairs' },
  cultura: { it: 'Cultura e musica', de: 'Kultur und Musik', en: 'Culture and music' },
  sport: { it: 'Sport', de: 'Sport', en: 'Sport' },
  famiglie: { it: 'Famiglie', de: 'Familien', en: 'Families' },
  altro: { it: 'Altri eventi', de: 'Weitere', en: 'Other events' },
} as const;

export const WEEKDAYS = {
  it: ['Domenica', 'Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato'],
  de: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
};

export const LOCALE: Record<Lang, string> = { it: 'it-IT', de: 'de-DE', en: 'en-GB' };

const it = {
  claim: 'Il portale del litorale di Jesolo',
  nav: { esperienze: 'Esperienze', notizie: 'Notizie', eventi: 'Eventi', mercati: 'Mercati', localita: 'Località', bike: 'In bici', golf: 'Golf', wedding: 'Wedding', nightlife: 'By night', partner: 'Diventa partner' },
  book: "Prenota un'esperienza",
  search: 'Cerca',
  openMenu: 'Apri il menu',
  closeMenu: 'Chiudi il menu',
  home: 'Lovejesolo, home',
  hero: {
    eyebrow: 'Lido, Pineta, Cavallino e la laguna',
    a: 'Jesolo,',
    pre: 'da',
    words: ['amare.', 'vivere.', 'nuotare.', 'scoprire.'],
    sub: 'Eventi, esperienze e notizie di ogni giorno: quindici chilometri di spiaggia tra il Piave, il Sile e la laguna di Venezia.',
    cta1: 'Scopri le esperienze',
    cta2: 'Eventi della settimana',
    images: 'Immagini',
  },
  form: { what: 'Cosa', whatPh: 'Esperienze, luoghi, eventi', where: 'Dove', wherePh: 'Tutta Jesolo', when: 'Quando', whenPh: 'Scegli la data', who: 'Chi', whoVal: '2 persone' },
  oggi: {
    title: 'Oggi a Jesolo', updated: 'Aggiornato alle', meteo: 'Meteo', wind: 'Vento', knots: 'km/h',
    ferries: 'Battelli', ferriesOk: 'Nessun avviso', ferriesOne: '1 avviso attivo', ferriesWarn: 'avvisi attivi', level: 'Livello del lago', levelAt: 'rilevato il',
  },
  xp: {
    eyebrow: 'Cose da fare', title: 'Scegli come vivere Jesolo.', all: 'Tutte', from: 'da', recommended: 'Consigliato',
    allLink: 'Tutte le esperienze', prev: 'Esperienze precedenti', next: 'Esperienze successive', filter: 'Filtra per tipo',
    duration: 'Durata', where: 'Dove', partner: 'Fonte ufficiale', bookNow: 'Vai al sito ufficiale', request: 'Richiedi disponibilità',
    requestText: 'Scrivici la data e il numero di persone: ti rispondiamo con la conferma del partner.',
    name: 'Nome', email: 'Email', date: 'Data preferita', people: 'Persone', message: 'Messaggio', send: 'Invia la richiesta',
    sent: 'Richiesta inviata. Ti rispondiamo entro 24 ore.', example: 'Esempio', soon: 'Prossimamente', soonText: 'Le proposte di visita e degustazione sono in aggiornamento. Saranno prenotabili da qui appena disponibili.', visitSite: 'Visita il sito', noResults: 'Nessuna esperienza per questa ricerca.',
    others: 'Altre esperienze', listIntro: 'Cose da fare a Jesolo e dintorni, scelte dalla redazione, con il collegamento diretto per orari e prenotazioni.',
    sponsoredNote: 'Contenuto in evidenza di un partner',
  },
  news: {
    eyebrow: 'Notizie', title: 'Da Jesolo.', all: 'Tutte le notizie', others: 'Dalle altre testate', live: 'Aggiornato automaticamente',
    read: 'min di lettura', guides: 'Guide e racconti', listIntro: 'Le guide della redazione e le notizie delle testate locali, in un solo posto.',
    feedNote: 'Titoli e link dalle testate locali. Gli articoli si aprono sul sito della fonte.', back: 'Tutte le notizie', related: 'Da leggere anche',
    empty: 'Nessuna notizia al momento.', latest: 'Ultime notizie', source: 'Fonte',
  },
  events: {
    eyebrow: 'Eventi', title: 'Cosa succede a Jesolo.', all: 'Tutti gli eventi', week: 'Questa settimana', markets: 'Mercati settimanali',
    marketsIntro: 'I mercati della zona giorno per giorno. Orario indicativo 8-13, salvo diversa indicazione.', today: 'Oggi', source: 'Fonte',
    allSponde: 'Tutte le zone', allCats: 'Tutti i tipi', empty: 'Nessun evento in programma con questi filtri.', listIntro: 'Concerti, feste, sagre e appuntamenti a Jesolo, Cavallino-Treporti ed Eraclea, aggiornati ogni giorno.',
    info: 'Dettagli e orari', verify: 'Date e programmi possono cambiare: verifica sempre sulla fonte prima di partire.', upcoming: 'In programma',
    weekly: 'ogni settimana', farmers: 'Mercato agricolo', evening: 'serale', nth: 'Solo alcune settimane del mese',
  },
  places: { eyebrow: 'Il mare', title: 'Jesolo e dintorni, luogo per luogo.', all: 'Tutte le località', explore: 'Esplora', listIntro: 'Jesolo Lido, Pineta e Paese, Cavallino-Treporti ed Eraclea Mare: i luoghi della costa tra il Piave e la laguna di Venezia.', xpHere: 'Esperienze in zona', evHere: 'Eventi in zona', marketsHere: 'Mercato settimanale' },
  partners: { label: 'Consigliato da Lovejesolo', sub: 'Partner selezionati', slot: 'Il tuo spazio qui' },
  newsletter: {
    eyebrow: 'La newsletter del venerdì', title: 'Jesolo nel weekend, ogni venerdì.', text: 'Eventi, mare e notizie scelte dalla redazione, nella tua lingua.',
    email: 'Email', ph: 'nome@esempio.it', lang: 'Lingua della newsletter', submit: 'Iscriviti', privacy: "Iscrivendoti accetti l'informativa privacy. Puoi cancellarti in ogni momento.",
    invalid: 'Inserisci un indirizzo email valido, ad esempio nome@esempio.it.',
  },
  footer: {
    about: 'Il portale di Jesolo: esperienze, eventi, notizie e luoghi tra il mare e la laguna di Venezia.',
    colLake: 'Jesolo', colInfo: 'Lovejesolo', about2: 'Chi siamo', advertise: 'Pubblicità', contact: 'Contatti', privacy: 'Privacy e cookie', credits: 'Crediti fotografici',
    sponsored: 'I contenuti sponsorizzati sono sempre segnalati',
  },
  partnerPage: {
    eyebrow: 'Per le attività di Jesolo', title: 'Fatti scegliere da chi ama Jesolo.',
    intro: 'Lovejesolo porta ogni giorno sul portale turisti e residenti che cercano cosa fare a Jesolo. Le attività partner compaiono dove contano, sempre segnalate e senza banner.',
    offers: [
      { t: 'Scheda esperienza', d: 'La tua esperienza sul portale, in tre lingue, con le richieste che arrivano direttamente a te, senza commissioni.' },
      { t: 'Consigliato da Lovejesolo', d: 'Il bollino con il cuore sulle tue schede e la presenza nella striscia dei partner.' },
      { t: 'Sponsor di sezione', d: 'Un solo sponsor per sezione e per zona: per esempio "Gli stabilimenti del mese" a Pineta.' },
      { t: 'Newsletter del venerdì', d: 'Uno spazio dedicato nella newsletter, in italiano, tedesco o inglese.' },
    ],
    radart: {
      eyebrow: 'Strumenti per gli operatori', title: 'Radart: i dati del tuo mercato, letti con chiarezza.',
      intro: 'Radart è la piattaforma di analisi per hotel, ristoranti e operatori del turismo. Mette su una mappa le strutture della tua zona e ti aiuta a capire come ti posizioni rispetto ai concorrenti, prima di decidere prezzi, investimenti e comunicazione.',
      points: [
        { t: 'Analisi della zona', d: 'Scegli un comune o un’area sulla mappa e vedi quali strutture ci sono e come sono distribuite.' },
        { t: 'Confronto con i concorrenti', d: 'Metti la tua struttura accanto a quelle simili e leggi le differenze in una sola schermata.' },
        { t: 'Stagionalità', d: 'L’andamento nel corso dell’anno, per capire quando conviene spingere e quando preparare la stagione.' },
        { t: 'Report pronti', d: 'Ogni analisi si esporta in PDF o CSV, da portare in riunione o al consulente.' },
      ],
      note: 'Radart è un progetto dello stesso gruppo di lavoro di Lovejesolo. È un servizio separato dal portale.',
      cta: 'Chiedi una demo',
    },
    formTitle: 'Parliamone', company: 'Attività', phone: 'Telefono', interest: 'Mi interessa', send: 'Invia', sent: 'Grazie, ti ricontattiamo a breve.',
  },
  about: {
    title: 'Chi siamo',
    body: [
      'Lovejesolo è un portale dedicato a Jesolo Lido, Jesolo Pineta e Jesolo Paese, con Cavallino-Treporti, Eraclea Mare e la laguna di Venezia. Fa parte del network di Lovegarda, il portale del Lago di Garda.',
      'Raccogliamo ogni giorno eventi, sagre e mercati dai siti ufficiali dei comuni e degli enti turistici, segnaliamo attività della zona e scriviamo guide pensate per chi Jesolo la vuole vivere davvero.',
      'Non siamo un ente pubblico né un consorzio turistico: i contenuti sponsorizzati sono sempre segnalati come tali.',
    ],
  },
  privacy: {
    title: 'Privacy e cookie',
    body: [
      'Informativa ai sensi degli articoli 13 e 14 del Regolamento (UE) 2016/679 (GDPR). Ultimo aggiornamento: 1 ottobre 2026.',
      'Titolare del trattamento: UN1QUE S.R.L., Contrada Santa Chiara 31, 25125 Brescia (BS), P.IVA e C.F. 04491740983. Per qualsiasi richiesta sulla privacy puoi scrivere a info@lovejesolo.eu.',
      'Dati di navigazione: per far funzionare il sito e proteggerlo da abusi, il server che lo ospita registra in modo automatico dati tecnici come indirizzo IP, data e ora della richiesta e tipo di browser. Base giuridica: legittimo interesse del titolare alla sicurezza del servizio (art. 6.1.f GDPR).',
      'Newsletter: trattiamo l’indirizzo email e la lingua scelta per inviarti la newsletter del venerdì. Base giuridica: il tuo consenso (art. 6.1.a GDPR), che puoi revocare in ogni momento con il link presente in ogni invio o scrivendo a info@lovejesolo.eu.',
      'Richieste di disponibilità per le esperienze: trattiamo nome, email, data, numero di persone e messaggio per verificare la disponibilità con l’attività che organizza l’esperienza. Questi dati sono comunicati solo a quell’attività, che li tratta come autonomo titolare. Base giuridica: esecuzione di misure precontrattuali su tua richiesta (art. 6.1.b GDPR).',
      'Contatti per diventare partner: trattiamo i dati dell’attività e della persona di riferimento (nome, email, telefono, messaggio) per rispondere alla richiesta commerciale. Base giuridica: misure precontrattuali (art. 6.1.b GDPR).',
      'Fornitori che trattano i dati per nostro conto: Cloudflare, Inc. (hosting del sito), con sede negli Stati Uniti. Il trasferimento avviene con le garanzie previste dagli articoli 44 e seguenti del GDPR (Data Privacy Framework UE-USA o clausole contrattuali standard). Il riquadro meteo interroga direttamente dal tuo browser il servizio Open-Meteo, che riceve il tuo indirizzo IP per rispondere alla richiesta. Alcuni link verso GetYourGuide e Stay22 sono link di affiliazione: se prenoti, riceviamo una commissione, senza costi per te. La mappa degli alloggi di Stay22 e il calcolo dei percorsi di Google Maps si caricano solo se premi il relativo pulsante; da quel momento il servizio esterno riceve il tuo indirizzo IP e applica la propria informativa.',
      'Conservazione: le richieste di disponibilità e di contatto sono conservate per 24 mesi; i dati della newsletter fino alla revoca del consenso; i dati di navigazione per il tempo strettamente necessario alla sicurezza del servizio.',
      'Cookie: il sito non usa cookie di profilazione, cookie statistici o strumenti di tracciamento di terze parti, e i caratteri tipografici sono serviti dal nostro server. Per questo non ti chiediamo alcun consenso all’apertura del sito.',
      'I tuoi diritti: puoi chiedere in ogni momento l’accesso ai tuoi dati, la rettifica, la cancellazione, la limitazione del trattamento, la portabilità e opporti al trattamento (articoli 15-22 GDPR) scrivendo a info@lovejesolo.eu. Hai inoltre il diritto di proporre reclamo al Garante per la protezione dei dati personali (www.garanteprivacy.it).',
    ],
  },
  credits: { title: 'Crediti fotografici', intro: 'Le immagini provengono da Wikimedia Commons e sono usate secondo le rispettive licenze.' },
  common: { readMore: 'Leggi', back: 'Indietro', notFound: 'Pagina non trovata', notFoundText: 'La pagina che cerchi non esiste o è stata spostata.', goHome: 'Torna alla home', skip: 'Vai al contenuto' },
};

type Dict = typeof it;

const de: Dict = {
  claim: 'Das Portal zur Küste von Jesolo',
  nav: { esperienze: 'Erlebnisse', notizie: 'News', eventi: 'Veranstaltungen', mercati: 'Märkte', localita: 'Orte', bike: 'Mit dem Rad', golf: 'Golf', wedding: 'Wedding', nightlife: 'Nachtleben', partner: 'Partner werden' },
  book: 'Erlebnis buchen',
  search: 'Suchen',
  openMenu: 'Menü öffnen',
  closeMenu: 'Menü schließen',
  home: 'Lovejesolo, Startseite',
  hero: {
    eyebrow: 'Lido, Pineta, Cavallino und die Lagune', a: 'Jesolo,', pre: 'zum', words: ['Verlieben.', 'Erleben.', 'Schwimmen.', 'Entdecken.'],
    sub: 'Veranstaltungen, Erlebnisse und tägliche News: fünfzehn Kilometer Strand zwischen Piave, Sile und der Lagune von Venedig.',
    cta1: 'Erlebnisse entdecken', cta2: 'Veranstaltungen der Woche', images: 'Bilder',
  },
  form: { what: 'Was', whatPh: 'Erlebnisse, Orte, Events', where: 'Wo', wherePh: 'Ganz Jesolo', when: 'Wann', whenPh: 'Datum wählen', who: 'Wer', whoVal: '2 Personen' },
  oggi: {
    title: 'Heute in Jesolo', updated: 'Aktualisiert um', meteo: 'Wetter', wind: 'Wind', knots: 'km/h',
    ferries: 'Schiffe', ferriesOk: 'Keine Meldungen', ferriesOne: '1 aktive Meldung', ferriesWarn: 'aktive Meldungen', level: 'Wasserstand', levelAt: 'gemessen am',
  },
  xp: {
    eyebrow: 'Buchbare Erlebnisse', title: 'Wähle, wie du Jesolo erlebst.', all: 'Alle', from: 'ab', recommended: 'Empfohlen',
    allLink: 'Alle Erlebnisse', prev: 'Vorherige Erlebnisse', next: 'Nächste Erlebnisse', filter: 'Nach Art filtern',
    duration: 'Dauer', where: 'Wo', partner: 'Offizielle Quelle', bookNow: 'Zur offiziellen Website', request: 'Verfügbarkeit anfragen',
    requestText: 'Schreib uns Datum und Personenzahl: Wir antworten mit der Bestätigung des Partners.',
    name: 'Name', email: 'E-Mail', date: 'Wunschdatum', people: 'Personen', message: 'Nachricht', send: 'Anfrage senden',
    sent: 'Anfrage gesendet. Wir antworten innerhalb von 24 Stunden.', example: 'Beispiel', soon: 'Demnächst', soonText: 'Die Besuchs- und Verkostungsangebote werden derzeit überarbeitet. Sie sind hier buchbar, sobald sie verfügbar sind.', visitSite: 'Zur Website', noResults: 'Keine Erlebnisse für diese Suche.',
    others: 'Weitere Erlebnisse', listIntro: 'Erlebnisse in Jesolo und Umgebung, von der Redaktion ausgewählt, mit direktem Link für Öffnungszeiten und Buchung.',
    sponsoredNote: 'Hervorgehobener Inhalt eines Partners',
  },
  news: {
    eyebrow: 'News', title: 'Aus Jesolo.', all: 'Alle News', others: 'Aus der Lokalpresse', live: 'Automatisch aktualisiert',
    read: 'Min. Lesezeit', guides: 'Reiseführer und Geschichten', listIntro: 'Die Reiseführer der Redaktion und die News der Lokalpresse an einem Ort.',
    feedNote: 'Schlagzeilen und Links aus der Lokalpresse (auf Italienisch). Die Artikel öffnen sich auf der Website der Quelle.', back: 'Alle News', related: 'Lesenswert',
    empty: 'Derzeit keine News.', latest: 'Neueste News', source: 'Quelle',
  },
  events: {
    eyebrow: 'Veranstaltungen', title: 'Was in Jesolo los ist.', all: 'Alle Veranstaltungen', week: 'Diese Woche', markets: 'Wochenmärkte',
    marketsIntro: 'Die Märkte der Gegend Tag für Tag. Richtzeit 8 bis 13 Uhr, sofern nicht anders angegeben.', today: 'Heute', source: 'Quelle',
    allSponde: 'Alle Gebiete', allCats: 'Alle Arten', empty: 'Keine Veranstaltungen mit diesen Filtern.', listIntro: 'Konzerte, Feste und Termine in Jesolo, Cavallino-Treporti und Eraclea, täglich aktualisiert.',
    info: 'Details und Zeiten', verify: 'Termine und Programme können sich ändern: Bitte vor der Abfahrt bei der Quelle prüfen.', upcoming: 'Demnächst',
    weekly: 'jede Woche', farmers: 'Bauernmarkt', evening: 'abends', nth: 'Nur an bestimmten Wochen im Monat',
  },
  places: { eyebrow: 'Das Meer', title: 'Jesolo und Umgebung, Ort für Ort.', all: 'Alle Orte', explore: 'Entdecken', listIntro: 'Jesolo Lido, Pineta und Paese, Cavallino-Treporti und Eraclea Mare: die Orte der Küste zwischen Piave und Lagune von Venedig.', xpHere: 'Erlebnisse in der Nähe', evHere: 'Veranstaltungen in der Nähe', marketsHere: 'Wochenmarkt' },
  partners: { label: 'Empfohlen von Lovejesolo', sub: 'Ausgewählte Partner', slot: 'Ihr Platz hier' },
  newsletter: {
    eyebrow: 'Der Freitags-Newsletter', title: 'Jesolo am Wochenende, jeden Freitag.', text: 'Veranstaltungen, Meer und News, ausgewählt von der Redaktion, in deiner Sprache.',
    email: 'E-Mail', ph: 'name@beispiel.de', lang: 'Sprache des Newsletters', submit: 'Anmelden', privacy: 'Mit der Anmeldung akzeptierst du die Datenschutzerklärung. Abmeldung jederzeit möglich.',
    invalid: 'Bitte gib eine gültige E-Mail-Adresse ein, zum Beispiel name@beispiel.de.',
  },
  footer: {
    about: 'Das Portal für Jesolo: Erlebnisse, Veranstaltungen, News und Orte zwischen Meer und Lagune von Venedig.',
    colLake: 'Jesolo', colInfo: 'Lovejesolo', about2: 'Über uns', advertise: 'Werbung', contact: 'Kontakt', privacy: 'Datenschutz und Cookies', credits: 'Bildnachweise',
    sponsored: 'Gesponserte Inhalte sind immer gekennzeichnet',
  },
  partnerPage: {
    eyebrow: 'Für Betriebe in Jesolo', title: 'Lass dich von Jesolo-Liebhabern finden.',
    intro: 'Lovejesolo bringt täglich Gäste und Einheimische auf das Portal, die Ideen für Jesolo suchen. Partnerbetriebe erscheinen dort, wo es zählt, immer gekennzeichnet und ohne Banner.',
    offers: [
      { t: 'Erlebnis-Eintrag', d: 'Dein Erlebnis auf dem Portal, in drei Sprachen, mit Anfragen direkt an dich, ohne Provision.' },
      { t: 'Empfohlen von Lovejesolo', d: 'Das Herz-Siegel auf deinen Einträgen und Präsenz in der Partnerleiste.' },
      { t: 'Rubrik-Sponsor', d: 'Ein Sponsor pro Rubrik und Gebiet, zum Beispiel "Die Strandbäder des Monats" in Pineta.' },
      { t: 'Freitags-Newsletter', d: 'Ein eigener Platz im Newsletter, auf Italienisch, Deutsch oder Englisch.' },
    ],
    radart: {
      eyebrow: 'Werkzeuge für Betriebe', title: 'Radart: die Daten deines Marktes, klar gelesen.',
      intro: 'Radart ist die Analyseplattform für Hotels, Restaurants und touristische Betriebe. Sie zeigt die Betriebe deiner Gegend auf einer Karte und hilft dir zu verstehen, wie du im Vergleich zum Wettbewerb dastehst, bevor du über Preise, Investitionen und Kommunikation entscheidest.',
      points: [
        { t: 'Gebietsanalyse', d: 'Wähle eine Gemeinde oder ein Gebiet auf der Karte und sieh, welche Betriebe es gibt und wie sie verteilt sind.' },
        { t: 'Vergleich mit dem Wettbewerb', d: 'Stelle deinen Betrieb neben ähnliche und lies die Unterschiede auf einem Bildschirm.' },
        { t: 'Saisonalität', d: 'Der Verlauf über das Jahr, um zu erkennen, wann sich Einsatz lohnt und wann die Saison vorzubereiten ist.' },
        { t: 'Fertige Berichte', d: 'Jede Analyse lässt sich als PDF oder CSV exportieren.' },
      ],
      note: 'Radart ist ein Projekt desselben Teams wie Lovejesolo. Es ist ein vom Portal getrennter Dienst.',
      cta: 'Demo anfragen',
    },
    formTitle: 'Sprechen wir darüber', company: 'Betrieb', phone: 'Telefon', interest: 'Interesse an', send: 'Senden', sent: 'Danke, wir melden uns in Kürze.',
  },
  about: {
    title: 'Über uns',
    body: [
      'Lovejesolo ist ein Portal über Jesolo Lido, Jesolo Pineta und Jesolo Paese, mit Cavallino-Treporti, Eraclea Mare und der Lagune von Venedig. Es gehört zum Netzwerk von Lovegarda, dem Portal zum Gardasee.',
      'Wir sammeln täglich Feste, Märkte und Veranstaltungen von den offiziellen Websites der Gemeinden und Tourismusämter, stellen Betriebe der Gegend vor und schreiben Reiseführer für alle, die Jesolo wirklich erleben wollen.',
      'Wir sind weder eine Behörde noch ein Tourismusverband: Gesponserte Inhalte sind immer als solche gekennzeichnet.',
    ],
  },
  privacy: {
    title: 'Datenschutz und Cookies',
    body: [
      'Datenschutzhinweise gemäß Artikel 13 und 14 der Verordnung (EU) 2016/679 (DSGVO). Stand: 1. Oktober 2026.',
      'Verantwortlicher: UN1QUE S.R.L., Contrada Santa Chiara 31, 25125 Brescia (BS), Italien, USt-IdNr. und Steuernummer 04491740983. Für Anfragen zum Datenschutz schreib an info@lovejesolo.eu.',
      'Nutzungsdaten: Damit die Website funktioniert und vor Missbrauch geschützt ist, speichert der Server automatisch technische Daten wie IP-Adresse, Datum und Uhrzeit der Anfrage und Browsertyp. Rechtsgrundlage: berechtigtes Interesse an der Sicherheit des Dienstes (Art. 6 Abs. 1 lit. f DSGVO).',
      'Newsletter: Wir verarbeiten deine E-Mail-Adresse und die gewählte Sprache, um dir den Freitags-Newsletter zu senden. Rechtsgrundlage: deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), die du jederzeit über den Link in jeder Ausgabe oder per E-Mail an info@lovejesolo.eu widerrufen kannst.',
      'Verfügbarkeitsanfragen für Erlebnisse: Wir verarbeiten Name, E-Mail, Datum, Personenzahl und Nachricht, um die Verfügbarkeit beim Veranstalter des Erlebnisses zu prüfen. Diese Daten werden nur an diesen Veranstalter weitergegeben, der sie als eigener Verantwortlicher verarbeitet. Rechtsgrundlage: vorvertragliche Maßnahmen auf deine Anfrage (Art. 6 Abs. 1 lit. b DSGVO).',
      'Partneranfragen: Wir verarbeiten die Daten des Betriebs und der Ansprechperson (Name, E-Mail, Telefon, Nachricht), um die geschäftliche Anfrage zu beantworten. Rechtsgrundlage: vorvertragliche Maßnahmen (Art. 6 Abs. 1 lit. b DSGVO).',
      'Auftragsverarbeiter: Cloudflare, Inc. (Hosting der Website) mit Sitz in den USA. Die Übermittlung erfolgt mit den Garantien der Artikel 44 ff. DSGVO (EU-US Data Privacy Framework oder Standardvertragsklauseln). Das Wetter-Feld fragt direkt aus deinem Browser den Dienst Open-Meteo ab, der dafür deine IP-Adresse erhält. Einige Links zu GetYourGuide und Stay22 sind Affiliate-Links: Wenn du buchst, erhalten wir eine Provision, ohne Mehrkosten für dich. Die Unterkunftskarte von Stay22 und die Routenberechnung von Google Maps werden erst geladen, wenn du auf die jeweilige Schaltfläche klickst; ab dann erhält der externe Dienst deine IP-Adresse und wendet seine eigene Datenschutzerklärung an.',
      'Speicherdauer: Verfügbarkeits- und Kontaktanfragen werden 24 Monate gespeichert, Newsletter-Daten bis zum Widerruf der Einwilligung, Nutzungsdaten nur so lange, wie es für die Sicherheit des Dienstes nötig ist.',
      'Cookies: Die Website verwendet keine Profiling- oder Statistik-Cookies und keine Tracking-Tools von Dritten; die Schriften werden von unserem eigenen Server geladen. Deshalb fragen wir beim Öffnen der Website keine Einwilligung ab.',
      'Deine Rechte: Du kannst jederzeit Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit verlangen sowie der Verarbeitung widersprechen (Art. 15-22 DSGVO), per E-Mail an info@lovejesolo.eu. Außerdem hast du das Recht, Beschwerde bei der italienischen Datenschutzbehörde (Garante per la protezione dei dati personali, www.garanteprivacy.it) oder bei der Aufsichtsbehörde deines Wohnsitzlandes einzulegen.',
    ],
  },
  credits: { title: 'Bildnachweise', intro: 'Die Bilder stammen von Wikimedia Commons und werden gemäß den jeweiligen Lizenzen verwendet.' },
  common: { readMore: 'Lesen', back: 'Zurück', notFound: 'Seite nicht gefunden', notFoundText: 'Die gesuchte Seite existiert nicht oder wurde verschoben.', goHome: 'Zur Startseite', skip: 'Zum Inhalt' },
};

const en: Dict = {
  claim: 'The guide to the Jesolo coast',
  nav: { esperienze: 'Experiences', notizie: 'News', eventi: 'Events', mercati: 'Markets', localita: 'Places', bike: 'By bike', golf: 'Golf', wedding: 'Wedding', nightlife: 'By night', partner: 'Become a partner' },
  book: 'Book an experience',
  search: 'Search',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  home: 'Lovejesolo, home',
  hero: {
    eyebrow: 'Lido, Pineta, Cavallino and the lagoon', a: 'Jesolo,', pre: 'to', words: ['love.', 'live.', 'swim.', 'discover.'],
    sub: 'Events, experiences and daily news: fifteen kilometres of beach between the Piave, the Sile and the Venetian lagoon.',
    cta1: 'Discover experiences', cta2: "This week's events", images: 'Images',
  },
  form: { what: 'What', whatPh: 'Experiences, places, events', where: 'Where', wherePh: 'All of Jesolo', when: 'When', whenPh: 'Pick a date', who: 'Who', whoVal: '2 people' },
  oggi: {
    title: 'Today in Jesolo', updated: 'Updated at', meteo: 'Weather', wind: 'Wind', knots: 'km/h',
    ferries: 'Ferries', ferriesOk: 'No notices', ferriesOne: '1 active notice', ferriesWarn: 'active notices', level: 'Lake level', levelAt: 'measured on',
  },
  xp: {
    eyebrow: 'Bookable experiences', title: 'Choose how to live Jesolo.', all: 'All', from: 'from', recommended: 'Recommended',
    allLink: 'All experiences', prev: 'Previous experiences', next: 'Next experiences', filter: 'Filter by type',
    duration: 'Duration', where: 'Where', partner: 'Official source', bookNow: 'Go to the official website', request: 'Check availability',
    requestText: 'Send us the date and number of people: we reply with the partner’s confirmation.',
    name: 'Name', email: 'Email', date: 'Preferred date', people: 'People', message: 'Message', send: 'Send request',
    sent: 'Request sent. We reply within 24 hours.', example: 'Example', soon: 'Coming soon', soonText: 'Visits and tastings are being updated. You will be able to book them here as soon as they are available.', visitSite: 'Visit the website', noResults: 'No experiences match this search.',
    others: 'More experiences', listIntro: 'Things to do in and around Jesolo, picked by our editors, with a direct link for hours and bookings.',
    sponsoredNote: 'Featured partner content',
  },
  news: {
    eyebrow: 'News', title: 'From Jesolo.', all: 'All news', others: 'From the local press', live: 'Updated automatically',
    read: 'min read', guides: 'Guides and stories', listIntro: 'Our editorial guides and the local press headlines, in one place.',
    feedNote: 'Headlines and links from the local press (in Italian). Articles open on the source website.', back: 'All news', related: 'Read next',
    empty: 'No news at the moment.', latest: 'Latest news', source: 'Source',
  },
  events: {
    eyebrow: 'Events', title: "What's on in Jesolo.", all: 'All events', week: 'This week', markets: 'Weekly markets',
    marketsIntro: 'Local markets day by day. Usually 8am to 1pm unless stated otherwise.', today: 'Today', source: 'Source',
    allSponde: 'All areas', allCats: 'All types', empty: 'No events match these filters.', listIntro: 'Concerts, festivals and events in Jesolo, Cavallino-Treporti and Eraclea, updated daily.',
    info: 'Details and times', verify: 'Dates and programmes can change: always check the source before you go.', upcoming: 'Coming up',
    weekly: 'every week', farmers: "Farmers' market", evening: 'evening', nth: 'Only on certain weeks of the month',
  },
  places: { eyebrow: 'The sea', title: 'Jesolo and around, place by place.', all: 'All places', explore: 'Explore', listIntro: 'Jesolo Lido, Pineta and Paese, Cavallino-Treporti and Eraclea Mare: the places on the coast between the Piave and the Venetian lagoon.', xpHere: 'Experiences nearby', evHere: 'Events nearby', marketsHere: 'Weekly market' },
  partners: { label: 'Recommended by Lovejesolo', sub: 'Selected partners', slot: 'Your space here' },
  newsletter: {
    eyebrow: 'The Friday newsletter', title: 'Jesolo this weekend, every Friday.', text: 'Events, sea and news picked by our editors, in your language.',
    email: 'Email', ph: 'name@example.com', lang: 'Newsletter language', submit: 'Subscribe', privacy: 'By subscribing you accept the privacy policy. Unsubscribe at any time.',
    invalid: 'Enter a valid email address, for example name@example.com.',
  },
  footer: {
    about: 'The guide to Jesolo: experiences, events, news and places between the sea and the Venetian lagoon.',
    colLake: 'Jesolo', colInfo: 'Lovejesolo', about2: 'About', advertise: 'Advertising', contact: 'Contact', privacy: 'Privacy and cookies', credits: 'Photo credits',
    sponsored: 'Sponsored content is always labelled',
  },
  partnerPage: {
    eyebrow: 'For Jesolo businesses', title: 'Get chosen by people who love Jesolo.',
    intro: 'Every day Lovejesolo brings visitors and locals looking for things to do in Jesolo. Partner businesses appear where it matters, always labelled and with no banners.',
    offers: [
      { t: 'Experience listing', d: 'Your experience on the portal, in three languages, with enquiries sent straight to you and no commission.' },
      { t: 'Recommended by Lovejesolo', d: 'The heart badge on your listings and a place in the partner strip.' },
      { t: 'Section sponsor', d: 'One sponsor per section and area, for example "Beach clubs of the month" in Pineta.' },
      { t: 'Friday newsletter', d: 'A dedicated slot in the newsletter, in Italian, German or English.' },
    ],
    radart: {
      eyebrow: 'Tools for businesses', title: 'Radart: your market data, read clearly.',
      intro: 'Radart is the analysis platform for hotels, restaurants and tourism businesses. It puts the businesses in your area on a map and helps you see how you compare with competitors before deciding on prices, investments and communication.',
      points: [
        { t: 'Area analysis', d: 'Pick a town or an area on the map and see which businesses are there and how they are spread.' },
        { t: 'Competitor comparison', d: 'Put your business next to similar ones and read the differences on a single screen.' },
        { t: 'Seasonality', d: 'The trend across the year, to see when to push and when to prepare the season.' },
        { t: 'Ready-made reports', d: 'Every analysis exports to PDF or CSV.' },
      ],
      note: 'Radart is a project by the same team behind Lovejesolo. It is a separate service from the portal.',
      cta: 'Ask for a demo',
    },
    formTitle: "Let's talk", company: 'Business', phone: 'Phone', interest: "I'm interested in", send: 'Send', sent: "Thank you, we'll be in touch soon.",
  },
  about: {
    title: 'About',
    body: [
      'Lovejesolo is a guide to Jesolo Lido, Jesolo Pineta and Jesolo Paese, with Cavallino-Treporti, Eraclea Mare and the Venetian lagoon. It is part of the Lovegarda network, the Lake Garda portal.',
      'Every day we collect festivals, markets and events from the official municipal and tourist board websites, feature local businesses and write guides for people who want to truly live Jesolo.',
      'We are neither a public body nor a tourist board: sponsored content is always labelled as such.',
    ],
  },
  privacy: {
    title: 'Privacy and cookies',
    body: [
      'Privacy notice under Articles 13 and 14 of Regulation (EU) 2016/679 (GDPR). Last updated: 1 October 2026.',
      'Data controller: UN1QUE S.R.L., Contrada Santa Chiara 31, 25125 Brescia (BS), Italy, VAT and tax number 04491740983. For any privacy request, write to info@lovejesolo.eu.',
      'Browsing data: to run the website and protect it from abuse, the hosting server automatically records technical data such as IP address, date and time of the request and browser type. Legal basis: our legitimate interest in the security of the service (Art. 6(1)(f) GDPR).',
      'Newsletter: we process your email address and chosen language to send you the Friday newsletter. Legal basis: your consent (Art. 6(1)(a) GDPR), which you can withdraw at any time through the link in every issue or by writing to info@lovejesolo.eu.',
      'Availability requests for experiences: we process your name, email, date, number of people and message to check availability with the business running the experience. This data is shared only with that business, which processes it as an independent controller. Legal basis: pre-contractual steps at your request (Art. 6(1)(b) GDPR).',
      'Partner enquiries: we process the details of the business and contact person (name, email, phone, message) to answer the commercial enquiry. Legal basis: pre-contractual steps (Art. 6(1)(b) GDPR).',
      'Processors: Cloudflare, Inc. (website hosting), based in the United States. Transfers take place under the safeguards of Articles 44 et seq. GDPR (EU-US Data Privacy Framework or standard contractual clauses). The weather panel queries the Open-Meteo service directly from your browser, which receives your IP address to answer the request. Some links to GetYourGuide and Stay22 are affiliate links: if you book, we earn a commission at no extra cost to you. The Stay22 accommodation map and Google Maps route planning only load when you press the relevant button; from then on the external service receives your IP address and applies its own privacy policy.',
      'Retention: availability and contact requests are kept for 24 months, newsletter data until you withdraw consent, and browsing data only as long as needed for the security of the service.',
      'Cookies: this website uses no profiling or analytics cookies and no third-party tracking tools, and fonts are served from our own server. That is why we do not ask for consent when you open the site.',
      'Your rights: you can request access, rectification, erasure, restriction of processing and data portability, and object to processing (Articles 15-22 GDPR), at any time by writing to info@lovejesolo.eu. You also have the right to lodge a complaint with the Italian data protection authority (Garante per la protezione dei dati personali, www.garanteprivacy.it) or the authority in your country of residence.',
    ],
  },
  credits: { title: 'Photo credits', intro: 'Images come from Wikimedia Commons and are used under their respective licences.' },
  common: { readMore: 'Read', back: 'Back', notFound: 'Page not found', notFoundText: 'The page you are looking for does not exist or has moved.', goHome: 'Back to home', skip: 'Skip to content' },
};

export const UI: Record<Lang, Dict> = { it, de, en };
export const t = (lang: Lang) => UI[lang];

export const ART_CATS: Record<string, Record<Lang, string>> = {
  guide: { it: 'Guide', de: 'Reiseführer', en: 'Guides' },
  enogastronomia: { it: 'Enogastronomia', de: 'Essen und Wein', en: 'Food and wine' },
  cultura: { it: 'Cultura', de: 'Kultur', en: 'Culture' },
  natura: { it: 'Natura', de: 'Natur', en: 'Nature' },
  eventi: { it: 'Eventi', de: 'Veranstaltungen', en: 'Events' },
  notizie: { it: 'Notizie', de: 'News', en: 'News' },
};
export const artCat = (c: string, lang: Lang) => ART_CATS[c]?.[lang] ?? c.replace(/-/g, ' ');

/** Titoli e descrizioni pensati per i motori di ricerca (pagine elenco e località) */
export const SEO: Record<string, Record<Lang, { t: string; d: string }>> = {
  mercati: {
    it: { t: "Mercatini di Natale a Jesolo 2026: orari e presepe di sabbia", d: "Jesolo Christmas Village fino al 6 gennaio 2027 tra Piazza Mazzini e Piazza Aurora, nei weekend 10-20, e presepe di sabbia in Piazza Brescia fino al 7 febbraio, ingresso libero." },
    de: { t: "Weihnachtsmarkt Jesolo 2026: Öffnungszeiten und Sandkrippe", d: "Jesolo Christmas Village bis 6. Januar 2027 zwischen Piazza Mazzini und Piazza Aurora, am Wochenende 10-20 Uhr, und Sandkrippe auf der Piazza Brescia bis 7. Februar, Eintritt frei." },
    en: { t: "Jesolo Christmas market 2026: opening hours and sand nativity", d: "Jesolo Christmas Village until 6 January 2027 between Piazza Mazzini and Piazza Aurora, weekends 10am-8pm, plus the sand nativity on Piazza Brescia until 7 February, free entry." },
  },
  esperienze: {
    it: { t: "Cosa fare a Jesolo", d: "Caribe Bay, Tropicarium Park, Venezia in battello da Punta Sabbioni, golf e la laguna del Mort: le cose da fare a Jesolo, con orari e biglietti sui siti ufficiali." },
    de: { t: "Erlebnisse in Jesolo", d: "Caribe Bay, Tropicarium Park, mit dem Boot ab Punta Sabbioni nach Venedig, Golf und die Laguna del Mort: Erlebnisse in Jesolo, mit Öffnungszeiten und Tickets auf den offiziellen Websites." },
    en: { t: "Things to do in Jesolo", d: "Caribe Bay, Tropicarium Park, Venice by water bus from Punta Sabbioni, golf and the Laguna del Mort: things to do in Jesolo, with hours and tickets on the official websites." },
  },
  notizie: {
    it: { t: "Notizie da Jesolo, ogni giorno", d: "Le notizie di Jesolo, Cavallino-Treporti ed Eraclea dalle testate locali, aggiornate ogni giorno: eventi, spiaggia, viabilità e appuntamenti." },
    de: { t: "Nachrichten aus Jesolo, täglich", d: "Aktuelle Nachrichten aus Jesolo, Cavallino-Treporti und Eraclea aus den lokalen Medien, täglich aktualisiert." },
    en: { t: "Jesolo news, every day", d: "News from Jesolo, Cavallino-Treporti and Eraclea from local media, updated every day: events, beach, roads and what is on." },
  },
  eventi: {
    it: { t: "Eventi a Jesolo: concerti, feste e sagre", d: "Il calendario degli eventi a Jesolo, Cavallino-Treporti ed Eraclea: concerti, feste, sagre e mercatini, aggiornato ogni giorno." },
    de: { t: "Veranstaltungen in Jesolo", d: "Der Veranstaltungskalender für Jesolo, Cavallino-Treporti und Eraclea: Konzerte, Feste und Märkte, täglich aktualisiert." },
    en: { t: "Jesolo events: concerts, festivals and fairs", d: "The events calendar for Jesolo, Cavallino-Treporti and Eraclea: concerts, festivals and fairs, updated every day." },
  },
  localita: {
    it: { t: "Jesolo e dintorni: cosa vedere", d: "Jesolo Lido, Pineta e Paese, Cavallino-Treporti ed Eraclea Mare: cosa vedere tra il Piave e la laguna di Venezia, con gli eventi in programma." },
    de: { t: "Jesolo und Umgebung: Sehenswertes", d: "Jesolo Lido, Pineta und Paese, Cavallino-Treporti und Eraclea Mare: Sehenswertes zwischen Piave und Lagune von Venedig, mit aktuellen Veranstaltungen." },
    en: { t: "Jesolo and around: what to see", d: "Jesolo Lido, Pineta and Paese, Cavallino-Treporti and Eraclea Mare: what to see between the Piave and the Venetian lagoon, with upcoming events." },
  },
  bike: {
    it: { t: 'Jesolo in bici: percorsi, GPX e QR', d: 'Il lungomare dal Faro a Cortellazzo, l’anello del Piave, Jesolo–Punta Sabbioni e Lio Piccolo: percorsi in piano con tracciato e traccia GPX.' },
    de: { t: 'Jesolo mit dem Rad: Routen, GPX und QR', d: 'Die Promenade vom Leuchtturm bis Cortellazzo, die Piave-Runde, Jesolo–Punta Sabbioni und Lio Piccolo: flache Routen mit Verlauf und GPX-Track.' },
    en: { t: 'Jesolo by bike: routes, GPX and QR', d: 'The seafront from the lighthouse to Cortellazzo, the Piave loop, Jesolo–Punta Sabbioni and Lio Piccolo: flat routes with outline and GPX track.' },
  },
  partner: {
    it: { t: "Diventa partner di Lovejesolo", d: "Hotel, stabilimenti, locali e operatori di Jesolo: una scheda in tre lingue con link diretto alla vostra prenotazione, senza commissioni." },
    de: { t: "Partner von Lovejesolo werden", d: "Hotels, Strandbäder, Lokale und Anbieter in Jesolo: ein Eintrag in drei Sprachen mit direktem Link zu Ihrer Buchung, ohne Provisionen." },
    en: { t: "Become a Lovejesolo partner", d: "Hotels, beach clubs, venues and operators in Jesolo: a listing in three languages with a direct link to your own booking, no commissions." },
  },
};
export const PLACE_SEO: Record<Lang, (name: string) => string> = {
  it: (n) => `${n}: cosa vedere ed eventi`,
  de: (n) => `${n}: Sehenswertes und Events`,
  en: (n) => `${n}: what to see and events`,
};
export const PLACE_DESC: Record<Lang, (name: string, tag: string) => string> = {
  it: (n, tg) => `${n}. ${tg}: cosa vedere ed eventi in programma, aggiornati ogni giorno.`,
  de: (n, tg) => `${n}. ${tg}: Sehenswertes und aktuelle Veranstaltungen, täglich aktualisiert.`,
  en: (n, tg) => `${n}. ${tg}: what to see and upcoming events, updated every day.`,
};
