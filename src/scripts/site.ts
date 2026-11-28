/* Lovejesolo: interazioni del sito. Ogni blocco si attiva solo se gli elementi sono presenti nella pagina. */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));
const body = document.body;

/* ---------- Header: compattazione e trasparenza sopra la hero ---------- */
const header = $('header.main');
const hero = $('#hero');
const overHero = header?.dataset.overHero === 'true' && !!hero;
const slidesEl = $('#slides');
const rvs = $$('.rv');
if (!reduce) rvs.forEach((el) => { if (el.getBoundingClientRect().top > innerHeight) el.classList.add('low'); });
let ticking = false;
function onScroll() {
  const y = scrollY;
  body.classList.toggle('scrolled', y > 40);
  if (overHero && hero) {
    body.classList.toggle('on-hero', y < hero.offsetHeight - 110);
    body.classList.toggle('show-book', y > hero.offsetTop + hero.offsetHeight * 0.8);
    if (!reduce && slidesEl && y < hero.offsetHeight) slidesEl.style.translate = `0 ${(y * 0.3).toFixed(1)}px`;
  } else {
    body.classList.toggle('show-book', y > 600);
  }
  rvs.forEach((el) => { if (el.getBoundingClientRect().top < innerHeight * 0.92) el.classList.remove('low'); });
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

/* ---------- Menu a tendina ---------- */
const burger = $<HTMLButtonElement>('#burger');
function setMenu(open: boolean) {
  body.classList.toggle('menu-open', open);
  if (!burger) return;
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', (open ? burger.dataset.close : burger.dataset.open) || '');
}
burger?.addEventListener('click', () => setMenu(!body.classList.contains('menu-open')));
$$('#drawer a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

/* ---------- Hero: immagini e parola che ruota ---------- */
const slides = $$('.slide');
if (slides.length) {
  const dots = $$('.dot');
  const place = $('#place');
  const snum = $('#snum');
  let cur = 0;
  let timer: number | undefined;
  const go = (n: number) => {
    n = (n + slides.length) % slides.length;
    if (n === cur) return;
    slides[cur].classList.remove('is-active');
    slides[n].classList.add('is-active');
    if (!slides[n].style.backgroundImage && slides[n].dataset.bg) slides[n].style.backgroundImage = `url(${slides[n].dataset.bg})`;
    dots.forEach((d, i) => { d.classList.remove('is-active'); d.classList.toggle('done', i < n); const ii = $('i', d) as HTMLElement; ii.style.animation = 'none'; void ii.offsetWidth; ii.style.animation = ''; });
    dots[n]?.classList.add('is-active');
    place?.classList.add('fade');
    setTimeout(() => { if (place) place.textContent = slides[n].dataset.place || ''; if (snum) snum.textContent = `0${n + 1} / 0${slides.length}`; place?.classList.remove('fade'); }, 400);
    cur = n;
    restart();
  };
  const restart = () => { clearTimeout(timer); if (!reduce) timer = window.setTimeout(() => go(cur + 1), 6500); };
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
  if (reduce) dots.forEach((d) => (($('i', d) as HTMLElement).style.animation = 'none'));
  // carica le immagini successive dopo la prima
  addEventListener('load', () => slides.forEach((s) => { if (s.dataset.bg && !s.style.backgroundImage) s.style.backgroundImage = `url(${s.dataset.bg})`; }));
  restart();
  document.addEventListener('visibilitychange', () => (document.hidden ? clearTimeout(timer) : restart()));
}
const rot = $('#rot');
if (rot && !reduce) {
  const words: string[] = JSON.parse(rot.dataset.words || '[]');
  const w = $('.w', rot) as HTMLElement;
  let wi = 0;
  setInterval(() => {
    if (document.hidden || words.length < 2) return;
    wi = (wi + 1) % words.length;
    w.classList.add('out');
    setTimeout(() => { w.textContent = words[wi]; w.classList.remove('out'); w.classList.add('in'); setTimeout(() => w.classList.remove('in'), 650); }, 480);
  }, 3200);
}

/* ---------- Esperienze: filtri, ricerca e carosello ---------- */
const params = new URLSearchParams(location.search);
$$('[data-filter-group]').forEach((group) => {
  const target = $(group.dataset.filterGroup!) as HTMLElement;
  if (!target) return;
  const cards = $$('[data-c]', target);
  const chips = $$<HTMLButtonElement>('.chip', group);
  const qInput = $<HTMLInputElement>(group.dataset.search || '#nope');
  const empty = $(group.dataset.empty || '#nope');
  let cat = params.get('cat') || 'all';
  if (qInput && params.get('q')) qInput.value = params.get('q')!;
  const apply = (animate = true) => {
    const q = (qInput?.value || '').trim().toLowerCase();
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.f === cat)));
    let i = 0;
    cards.forEach((el) => {
      const show = (cat === 'all' || el.dataset.c === cat) && (!q || (el.dataset.text || el.textContent || '').toLowerCase().includes(q));
      el.hidden = !show;
      el.classList.remove('enter');
      if (show && animate && !reduce) { void (el as HTMLElement).offsetWidth; (el as HTMLElement).style.animationDelay = `${i++ * 60}ms`; el.classList.add('enter'); }
    });
    if (empty) empty.hidden = cards.some((c) => !c.hidden);
    target.scrollTo?.({ left: 0, behavior: reduce ? 'auto' : 'smooth' });
    setTimeout(progress, 400);
  };
  chips.forEach((c) => c.addEventListener('click', () => { cat = c.dataset.f || 'all'; apply(); }));
  qInput?.addEventListener('input', () => apply(false));
  if (!chips.some((c) => c.dataset.f === cat)) cat = 'all';
  apply(false);
});
if (params.get('focus')) $<HTMLInputElement>('#q')?.focus();

const track = $('#track');
const progEl = $('#prog');
function progress() {
  if (!track || !progEl) return;
  const max = track.scrollWidth - track.clientWidth;
  const vis = track.clientWidth / track.scrollWidth;
  progEl.style.width = Math.min(100, vis * 100) + '%';
  const r = max > 0 ? track.scrollLeft / max : 0;
  progEl.style.transform = `translateX(${r * (1 / Math.min(1, vis) - 1) * 100}%)`;
}
if (track) {
  const step = () => { const c = $('.xcard:not([hidden])', track) as HTMLElement | null; return c ? c.offsetWidth + 24 : 300; };
  $('#next')?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  $('#prev')?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  track.addEventListener('scroll', progress, { passive: true });
  addEventListener('resize', progress);
  let down = false, sx = 0, sl = 0, moved = false;
  track.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = track.scrollLeft; });
  addEventListener('pointermove', (e) => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) { moved = true; track.classList.add('drag'); } track.scrollLeft = sl - dx; });
  addEventListener('pointerup', () => { if (!down) return; down = false; track.classList.remove('drag'); });
  track.addEventListener('click', (e) => { if (moved) { e.preventDefault(); moved = false; } }, true);
  progress();
}

/* ---------- Contatori ---------- */
const counters = $$('[data-count]');
if (counters.length && !reduce && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target as HTMLElement; io.unobserve(el);
    const end = parseFloat(el.dataset.count || '0'), t0 = performance.now();
    const tick = (now: number) => { const p = Math.min(1, (now - t0) / 1100); el.textContent = String(Math.round(end * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: 0.4 });
  counters.forEach((c) => io.observe(c));
}

/* ---------- Meteo aggiornato dal browser (Open-Meteo, senza cookie) ---------- */
const meteoEl = $('[data-meteo]');
if (meteoEl) {
  const [lat, lon] = (meteoEl.dataset.meteo || '').split(',');
  fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,wind_speed_10m,wind_direction_10m&wind_speed_unit=kmh&timezone=Europe%2FRome`)
    .then((r) => r.json())
    .then((d) => {
      const c = d.current; if (!c) return;
      const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'];
      const set = (sel: string, v: string) => { const el = $(sel); if (el) { el.textContent = v; el.removeAttribute('data-count'); } };
      set('#m-temp', String(Math.round(c.temperature_2m)));
      set('#m-wind', String(Math.round(c.wind_speed_10m)));
      set('#m-dir', dirs[Math.round(c.wind_direction_10m / 45) % 8]);
      const ora = $('#ora'); if (ora) ora.textContent = new Date().toLocaleTimeString(document.documentElement.lang, { hour: '2-digit', minute: '2-digit' });
      const lbl = $('#m-label'); const codes: Record<string, string> = JSON.parse(meteoEl.dataset.codes || '{}');
      if (lbl) lbl.textContent = codes[weatherGroup(c.weather_code)] || lbl.textContent;
    })
    .catch(() => {});
}
function weatherGroup(c: number) { if (c === 0) return 'clear'; if (c <= 3) return 'cloudy'; if (c <= 48) return 'fog'; if (c <= 67 || (c >= 80 && c <= 82)) return 'rain'; if (c <= 77 || c === 85 || c === 86) return 'snow'; return 'storm'; }

/* ---------- Partner: scorrimento continuo ---------- */
const mtrack = $('#mtrack');
if (mtrack && !reduce) mtrack.innerHTML += mtrack.innerHTML;

/* ---------- Footer a fisarmonica (mobile) ---------- */
$$<HTMLButtonElement>('.fcol button').forEach((b) => b.addEventListener('click', () => {
  const c = b.parentElement!; const o = !c.classList.contains('open');
  c.classList.toggle('open', o); b.setAttribute('aria-expanded', String(o));
}));

/* ---------- Moduli (Netlify Forms o servizio esterno) ---------- */
$$<HTMLFormElement>('form[data-ajax]').forEach((form) => {
  form.addEventListener('submit', async (e) => {
    const email = $<HTMLInputElement>('input[type=email]', form);
    const msg = $('[data-msg]', form);
    if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)) { e.preventDefault(); if (msg) msg.textContent = form.dataset.invalid || ''; email.focus(); return; }
    if (form.getAttribute('action') && !form.hasAttribute('data-netlify')) return; // servizio esterno: invio normale
    e.preventDefault();
    if (form.dataset.busy) return; // evita invii doppi
    form.dataset.busy = '1';
    const lang = (document.documentElement.lang || 'it').slice(0, 2);
    const T = ({ it: ['Invio in corso...', 'Invio non riuscito, riprova tra qualche istante.'], de: ['Wird gesendet...', 'Senden fehlgeschlagen, bitte gleich nochmal versuchen.'], en: ['Sending...', 'Sending failed, please try again in a moment.'] } as Record<string, string[]>)[lang] || ['Sending...', 'Sending failed, please try again.'];
    const btn = $<HTMLButtonElement>('button[type=submit], button:not([type])', form);
    const btnHtml = btn?.innerHTML || '';
    if (btn) { btn.disabled = true; btn.setAttribute('aria-busy', 'true'); btn.textContent = T[0]; }
    const fd = Object.fromEntries(new FormData(form) as any) as Record<string, string>;
    if (fd['bot-field']) { form.innerHTML = `<div class="formok" role="status"><svg class="ico"><use href="#i-check"/></svg>${form.dataset.ok}</div>`; return; }
    const formName = fd['form-name'] || 'modulo';
    delete fd['form-name']; delete fd['bot-field'];
    const payload: Record<string, string> = { ...fd, _subject: 'Lovejesolo: ' + formName, _template: 'table', _captcha: 'false' };
    if (fd.email) payload._replyto = fd.email;
    try {
      // Invio diretto a FormSubmit: la richiesta arriva via mail a info@lovejesolo.eu
      const r = await fetch('https://formsubmit.co/ajax/info@lovejesolo.eu', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) });
      if (!r.ok) throw new Error(String(r.status));
      form.innerHTML = `<div class="formok" role="status"><svg class="ico"><use href="#i-check"/></svg>${form.dataset.ok}</div>`;
    } catch {
      delete form.dataset.busy;
      if (btn) { btn.disabled = false; btn.removeAttribute('aria-busy'); btn.innerHTML = btnHtml; }
      if (msg) msg.textContent = T[1];
    }
  });
});

/* ---------- Eventi: filtri ---------- */
const evList = $('#evlist');
if (evList) {
  const fs = $<HTMLSelectElement>('#f-sponda'), fc = $<HTMLSelectElement>('#f-cat'), empty = $('#evempty');
  if (params.get('sponda') && fs) fs.value = params.get('sponda')!;
  if (params.get('cat') && fc) fc.value = params.get('cat')!;
  const apply = () => {
    const s = fs?.value || '', c = fc?.value || '';
    let any = false;
    $$('.evday', evList).forEach((day) => {
      let n = 0;
      $$('.ev', day).forEach((ev) => { const ok = (!s || ev.dataset.sponda === s) && (!c || ev.dataset.cat === c); ev.hidden = !ok; if (ok) n++; });
      day.hidden = n === 0; if (n) any = true;
    });
    if (empty) empty.hidden = any;
  };
  fs?.addEventListener('change', apply); fc?.addEventListener('change', apply); apply();
}

/* ---------- Mercati: giorno della settimana ---------- */
const mdays = $$<HTMLButtonElement>('.mdays button');
if (mdays.length) {
  const show = (d: string) => {
    mdays.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.day === d)));
    $$('.mrow').forEach((r) => (r.hidden = r.dataset.day !== d));
  };
  mdays.forEach((b) => b.addEventListener('click', () => show(b.dataset.day!)));
  show(String(new Date().getDay()));
}
