// Shared page parts for the Xenia site (2026-12-20): head, header with dropdowns, footer, small helpers.
export const V = '2026-12-30a';
export const ARROW = '<svg class="arrow" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 6h8M5.5 2.5 9 6l-3.5 3.5"/></svg>';
export const OUT = '<svg class="arrow" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3M4 3h5v5"/></svg>';
export const GI_MARK = '<svg class="logo__mark" viewBox="0 0 100 108" aria-hidden="true"><path class="gi-1" pathLength="1" d="M8 30 L58 6"/><path class="gi-2" pathLength="1" d="M46 15 V48"/><path class="gi-3" pathLength="1" d="M50.5 32.4 A26 26 0 1 0 72 58 H55 V68"/><path class="gi-4" pathLength="1" d="M10 100 L94 62"/><path class="gi-5" pathLength="1" d="M24 104 L86 76"/></svg>';
const CHEV = '<svg class="dd__chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5"/></svg>';

export const SERVICES = [
  ['services.html', 'All services'],
  ['advertising.html', 'Advertising'],
  ['production.html', 'Production'],
  ['branding.html', 'Branding'],
  ['social-media.html', 'Social media'],
  ['graphic-design.html', 'Graphic design'],
  ['web-design.html', 'Web design'],
  ['seo.html', 'SEO'],
];
export const PORTFOLIO = [
  ['portfolio.html', 'Websites'],
  ['case-studies.html', 'Case studies'],
  ['multimedia.html', 'Multimedia'],
  ['print.html', 'Cards and guides'],
  ['other-work.html', 'More work'],
];
export const PRICING = [
  ['prices.html', 'Prices'],
  ['gi-prices.html', 'Guest Insiders prices'],
  ['invoice.html', 'Pay your invoice'],
];

export function head({ title, desc, extra = '', noindex = false }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<!-- the site has its own dark mode: stop browsers and extensions from repainting it (Chrome auto dark, Dark Reader) -->
<meta name="color-scheme" content="only light">
<meta name="darkreader-lock">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${desc}">${noindex ? '\n<meta name="robots" content="noindex">' : ''}
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="logo.svg" type="image/svg+xml">
<link rel="stylesheet" href="css/fonts.css?v=${V}">
<link rel="stylesheet" href="css/style.css?v=${V}">${extra}
<script>/* apply the saved theme before anything paints: saved choice, or ?theme= carried over from the last page when opened from disk */(function(){var t,m=/[?&]theme=(dark|light)/.exec(location.search);try{t=localStorage.getItem('xenia-theme')}catch(e){}if(m){t=m[1];try{localStorage.setItem('xenia-theme',t)}catch(e){}}if(t==='dark')document.documentElement.dataset.theme='dark'})()</script>
</head>`;
}

const cur = (href, page) => (href === page ? ' aria-current="page"' : '');
const ddLinks = (list, page) => list.map(([h, t]) => `<a href="${h}"${cur(h, page)}>${t}</a>`).join('');

export function header(page) {
  const inServices = SERVICES.some(([h]) => h === page) || page === 'xray.html';
  const inPricing = PRICING.some(([h]) => h === page);
  const inPortfolio = PORTFOLIO.some(([h]) => h === page);
  return `<header class="nav" id="nav">
  <div class="wrap nav__bar">
    <a class="skip-link" href="#main">Skip to content</a>
    <a class="logo logo--full" href="index.html" aria-label="Xenia Agency, home"><img class="logo__img logo__img--day" src="logo/xenia-agency.png" width="720" height="315" alt=""><img class="logo__img logo__img--night" src="logo/xenia-agency-light.png" width="720" height="315" alt=""></a>
    <nav class="nav__links" aria-label="Main">
      <div class="dd${inServices ? ' is-here' : ''}"><button class="dd__btn" type="button" aria-expanded="false" aria-controls="dd-services">Services${CHEV}</button>
        <div class="dd__menu" id="dd-services">${ddLinks(SERVICES, page)}</div></div>
      <a href="hospitality.html"${cur('hospitality.html', page)}>Hospitality</a>
      <a href="partners.html"${cur('partners.html', page)}>Partners</a>
      <div class="dd${inPortfolio ? ' is-here' : ''}"><button class="dd__btn" type="button" aria-expanded="false" aria-controls="dd-portfolio">Portfolio${CHEV}</button>
        <div class="dd__menu" id="dd-portfolio">${ddLinks(PORTFOLIO, page)}</div></div>
      <div class="dd${inPricing ? ' is-here' : ''}"><button class="dd__btn" type="button" aria-expanded="false" aria-controls="dd-pricing">Pricing${CHEV}</button>
        <div class="dd__menu" id="dd-pricing">${ddLinks(PRICING, page)}</div></div>
      <a href="about.html"${cur('about.html', page)}>About</a>
      <a href="questions.html"${cur('questions.html', page)}>Questions</a>
    </nav>
    <button class="theme-toggle" type="button" aria-pressed="false" aria-label="Dark mode">
      <svg class="theme-toggle__moon" width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><path d="M16.5 12.6A7 7 0 0 1 7.4 3.5a7 7 0 1 0 9.1 9.1z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
      <svg class="theme-toggle__sun" width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="10" cy="10" r="3.6"/><path d="M10 1.8v2M10 16.2v2M1.8 10h2M16.2 10h2M4.2 4.2l1.4 1.4M14.4 14.4l1.4 1.4M4.2 15.8l1.4-1.4M14.4 5.6l1.4-1.4"/></g></svg>
    </button>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="sheet" aria-label="Open menu">
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 7h14M3 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
    </button>
  </div>
  <div class="sheet" id="sheet" hidden>
    <div class="wrap sheet__inner">
      <p class="sheet__h">Services</p>
      <div class="sheet__group">${ddLinks(SERVICES, page)}</div>
      <a href="hospitality.html"${cur('hospitality.html', page)}>Hospitality marketing</a>
      <a href="partners.html"${cur('partners.html', page)}>Partners</a>
      <p class="sheet__h">Portfolio</p>
      <div class="sheet__group">${ddLinks(PORTFOLIO, page)}</div>
      <p class="sheet__h">Pricing</p>
      <div class="sheet__group">${ddLinks(PRICING, page)}</div>
      <a href="about.html"${cur('about.html', page)}>About</a>
      <a href="questions.html"${cur('questions.html', page)}>Questions</a>
    </div>
  </div>
</header>`;
}

// kind 'gi' keeps the Guest Insiders email on the Guest Insiders pages
export function footer(page, kind = 'xenia') {
  const mail = kind === 'gi' ? 'hello@guestinsiders.com' : 'info@xenia-branding.com';
  const globe = page === 'index.html' ? '<span>Globe land shapes from NASA Blue Marble data</span>' : '';
  return `<footer class="footer">
  <div class="wrap">
    <div class="footer__top">
      <div class="footer__brand">
        <a class="footer__mark" href="index.html" aria-label="Xenia, home">${GI_MARK}</a>
        <p class="footer__lede">Xenia Agency: websites, branding, advertising and media for businesses at home and abroad.</p>
        <address class="footer__contact"><a href="mailto:${mail}">${mail}</a><a href="tel:+19043475955">904-347-5955</a></address>
      </div>
      <nav class="footer__cols" aria-label="Footer">
        <div><h3>Services</h3>${SERVICES.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}<a href="xray.html">Xray<span class="footer__sub">How we make an ad</span></a></div>
        <div><h3>Studio</h3><a href="hospitality.html">Hospitality</a><a href="partners.html">Partners</a><a href="portfolio.html">Our websites</a><a href="case-studies.html">Case studies</a><a href="multimedia.html">Multimedia</a><a href="print.html">Cards and guides</a><a href="other-work.html">More work</a><a href="prices.html">Prices</a><a href="gi-prices.html">Guest Insiders prices</a><a href="invoice.html">Pay your invoice</a><a href="about.html">About</a><a href="questions.html">Questions</a></div>
      </nav>
    </div>
    <div class="footer__legal">
      <div class="footer__fine"><span>&copy; 2026 Xenia Agency</span><nav class="footer__law" aria-label="Legal"><a href="privacy.html">Privacy</a><a href="terms.html">Terms</a><a href="accessibility.html">Accessibility</a></nav>${globe}</div>
      <div class="footer__logos">
        <a class="footer__logo" href="index.html" aria-label="Xenia Agency"><img class="logo__img--day" src="logo/xenia-agency.png" width="720" height="315" alt="Xenia Agency" loading="lazy"><img class="logo__img--night" src="logo/xenia-agency-light.png" width="720" height="315" alt="Xenia Agency" loading="lazy"></a>
        <a class="footer__logo footer__logo--tile" href="https://guestinsidersguide.com" target="_blank" rel="noopener" aria-label="Guest Insiders Guide (opens in a new tab)"><img class="logo__img--day" src="logo/gig-logo.png" width="840" height="516" alt="Guest Insiders Guide" loading="lazy"><img class="logo__img--night" src="logo/gig-logo-light.png" width="840" height="516" alt="Guest Insiders Guide" loading="lazy"></a>
        <a class="footer__logo footer__logo--fcc" href="https://flconciergeclub.com" target="_blank" rel="noopener" aria-label="Florida Concierge Club"><img class="logo__img--day" src="logo/fcc-logo.png" width="900" height="300" alt="Florida Concierge Club" loading="lazy"><img class="logo__img--night" src="logo/fcc-logo-light.png" width="900" height="300" alt="Florida Concierge Club" loading="lazy"></a>
      </div>
    </div>
  </div>
</footer>`;
}

export function scripts(extra = []) {
  return [...extra, 'js/site.js'].map((s) => `<script src="${s}?v=${V}" defer></script>`).join('\n');
}

export const cta = (h = 'Design your brand with us.', m = 'You get a written plan and quote before anything starts.') => `<section class="cta-band" aria-labelledby="cta-h">
    <div class="wrap cta-band__inner">
      <h2 id="cta-h">${h} <span class="muted">${m}</span></h2>
      <a class="btn btn--primary btn--grad btn--lg" href="index.html#book">Join us${ARROW}</a>
    </div>
  </section>`;

export const pageHead = (eyebrow, h1, lead, extra = '') => `<header class="page-head">
    <div class="wrap">
      <p class="eyebrow">${eyebrow}</p>
      <h1>${h1}</h1>
      <p class="lead">${lead}</p>${extra}
    </div>
  </header>`;

// simple line icons, 40 x 40
export const ICON = {
  doc: '<path d="M8 4h18l6 6v26H8zM26 4v6h6M13 17h14M13 23h14M13 29h9"/>',
  megaphone: '<path d="M6 16v8h6l14 8V8l-14 8zM30 14c3 2 3 10 0 12M12 24l2 9h4l-2-8"/>',
  news: '<path d="M5 8h24v24H9a4 4 0 0 1-4-4zM29 14h6v14a4 4 0 0 1-4 4M10 13h14M10 19h6M19 19h5v6h-5zM10 25h6"/>',
  star: '<path d="M20 4l4.6 10.4L36 15.6l-8.6 7.6 2.6 11.2L20 28.6l-10 5.8 2.6-11.2L4 15.6l11.4-1.2z"/>',
  postcard: '<rect x="4" y="9" width="32" height="22" rx="2"/><path d="M22 13v14M26 14h6v6h-6zM8 15h10M8 20h10M8 25h7"/>',
  printer: '<path d="M11 15V5h18v10M11 28H7V15h26v13h-4M11 22h18v13H11z"/>',
  mailbox: '<path d="M6 32V18a8 8 0 0 1 16 0v14zM14 10h14a8 8 0 0 1 8 8v14H22M28 4v8h5"/>',
  qr: '<rect x="11" y="3" width="18" height="34" rx="3"/><path d="M15 9h4v4h-4zM21 9h4v4h-4zM15 15h4v4h-4zM21.5 15.5h3v3h-3zM17 31h6"/>',
  chart: '<path d="M5 35h30M9 35V24M17 35V16M25 35V20M33 35V8"/>',
  bars: '<path d="M5 34h30"/><rect x="8" y="21" width="5" height="10" rx="1.5"/><rect x="15.5" y="14" width="5" height="17" rx="1.5"/><rect x="23" y="18" width="5" height="13" rx="1.5"/><rect x="30.5" y="8" width="5" height="23" rx="1.5"/>',
  key: '<circle cx="12" cy="20" r="7"/><path d="M19 20h17M30 20v6M35 20v4"/>',
  pin: '<path d="M20 36s11-10 11-19a11 11 0 0 0-22 0c0 9 11 19 11 19z"/><circle cx="20" cy="17" r="4"/>',
  target: '<circle cx="20" cy="20" r="15"/><circle cx="20" cy="20" r="9"/><circle cx="20" cy="20" r="3"/>',
  tv: '<rect x="4" y="7" width="32" height="21" rx="2"/><path d="M14 34h12M20 28v6M16 13l8 4.5-8 4.5z"/>',
  camera: '<rect x="4" y="11" width="32" height="22" rx="3"/><path d="M14 11l3-5h6l3 5"/><circle cx="20" cy="22" r="6"/>',
  drone: '<rect x="15" y="17" width="10" height="7" rx="2"/><path d="M15 19l-6-6M25 19l6-6M15 22l-6 6M25 22l6 6"/><circle cx="8" cy="12" r="4"/><circle cx="32" cy="12" r="4"/><circle cx="8" cy="29" r="4"/><circle cx="32" cy="29" r="4"/>',
  motion: '<rect x="4" y="8" width="32" height="24" rx="3"/><path d="M10 26c4-10 8-10 10-4s6 6 10-4"/><circle cx="30" cy="14" r="2"/>',
  spray: '<rect x="12" y="14" width="12" height="22" rx="2"/><path d="M14 14v-4h8v4M18 10V6h4M28 6h2M30 9h3M28 12h2"/>',
  web: '<rect x="4" y="7" width="32" height="26" rx="3"/><path d="M4 13h32M9 10h1M12 10h1M10 19h12M10 24h20M10 28h8"/>',
  search: '<circle cx="17" cy="17" r="11"/><path d="M25 25l10 10"/>',
  ai: '<path d="M20 4l3.2 9.8L33 17l-9.8 3.2L20 30l-3.2-9.8L7 17l9.8-3.2zM32 27l1.4 3.6L37 32l-3.6 1.4L32 37l-1.4-3.6L27 32l3.6-1.4z"/>',
  bolt: '<path d="M22 3L8 23h10l-2 14 14-20H20z"/>',
};
export const icon = (k, cls = 'ico') => `<svg class="${cls}" viewBox="0 0 40 40" aria-hidden="true">${ICON[k]}</svg>`;

// an auto slideshow: slides = [{icon, img, title, text}]; reuses the [data-slides] script in site.js
export function show(slides, label, tone = '') {
  return `<div class="show${tone ? ' show--' + tone : ''}" data-slides="3400" role="group" aria-label="${label}">
        <div class="show__stage">${slides.map((s, k) => `
          <figure class="show__slide${k === 0 ? ' is-on' : ''}${s.piece ? ' show__slide--piece' : ''}" data-slide>
            <div class="show__art${s.piece ? ' show__art--piece' : ''}">${s.img ? `<img src="${s.img}" alt="${s.alt || ''}" width="960" height="600" loading="lazy" decoding="async">` : icon(s.icon, 'show__ico')}</div>
            <figcaption><span class="show__n">${String(k + 1).padStart(2, '0')}</span><b>${s.title}</b> ${s.text}</figcaption>
          </figure>`).join('')}
        </div>
        <div class="show__dots" aria-hidden="true">${slides.map(() => '<i data-dot></i>').join('')}</div>
      </div>`;
}

// estimated ROAS bars: rows = [[name, low, high]]; max sets the full bar width
export function roas(rows, caption, max = 8) {
  return `<figure class="roas">
        <figcaption>${caption}</figcaption>
        <ul>${rows.map(([n, lo, hi, note]) => `
          <li><span class="roas__name">${n}</span><span class="roas__bar" style="--lo:${(lo / max).toFixed(3)};--hi:${(hi / max).toFixed(3)}"><i></i></span><b>${lo}–${hi}×</b>${note ? `<small>${note}</small>` : ''}</li>`).join('')}
        </ul>
      </figure>`;
}

export const GUARANTEE = '<p class="promise"><b>Our ROAS promise:</b> “We will beat your current ROAS or we return the fee.” <small class="promise__fine">Same kind of ads you run now, current ROAS up to 6× online or 3× in print, measured from your ads dashboard. <a href="terms.html#roas">Terms apply</a>.</small></p>';

// 12-23: the concierge discount card engine, in brief; the full story is on the Branding page
export const engineBand = (lead) => `<section class="section section--tight" aria-labelledby="engine-h">
    <div class="wrap">
      <a class="engine" href="branding.html#print">
        <span class="engine__cards" aria-hidden="true"><img src="assets/work/card-half-shell.jpg" alt="" width="700" height="1214" loading="lazy" decoding="async"><img src="assets/work/card-island-dogs.jpg" alt="" width="700" height="1214" loading="lazy" decoding="async"></span>
        <span class="engine__text">
          <span class="eyebrow">Concierge Engine™</span>
          <strong id="engine-h">Your discount card, handed over by a hotel concierge.</strong>
          <span>${lead}</span>
          <em>See how the card works${ARROW}</em>
        </span>
      </a>
    </div>
  </section>`;

// 12-24c: brands we work with (clients, Key West partners, hotel brands), for the home and partners carousels.
// [file in assets/partners/brands (null = name only, no logo sent yet), name, what they are, website]
export const BRANDS = [
  ['key-west-concierge', 'Key West Concierge', 'Concierge, under Fury', 'https://www.keywestconcierge.com/'],
  ['ron-jon', 'Ron Jon Surf Shop', 'Surf retail', 'https://www.ronjonsurfshop.com/'],
  ['diamonds-international', 'Diamonds International', 'Jewelry, Key West', ''],
  ['emeralds', 'Emeralds International', 'Jewelry, Key West', 'https://emeraldsinternational.com/'],
  ['all-saints-carpentry', 'All Saints Carpentry', 'Construction', 'https://www.allsaintscarpentry.com/'],
  ['history-illustrations', 'History Illustrations', 'Art and history', 'https://www.historyillustrations.com/'],
  ['key-west-survivor', 'Key West Survivor', 'Key West guide', 'https://keywestsurvivor.com/'],
  ['courtyard', 'Courtyard by Marriott', 'Key West', 'https://courtyard.marriott.com/'],
  ['marriott', 'Marriott', 'Hotels', 'https://www.marriott.com/'],
  ['hyatt', 'Hyatt', 'Hotels', 'https://www.hyatt.com/'],
  ['hilton', 'Hilton', 'Hotels and resorts', 'https://www.hilton.com/'],
  ['hilton-garden-inn', 'Hilton Garden Inn', 'Hotels', 'https://www.hilton.com/en/hilton-garden-inn/'],
  ['embassy-suites', 'Embassy Suites', 'Hotels', 'https://www.hilton.com/en/embassy/'],
  ['holiday-inn', 'Holiday Inn', 'Hotels', 'https://www.ihg.com/holidayinn/'],
  ['best-western', 'Best Western', 'Hotels', 'https://www.bestwestern.com/'],
  ['ihg', 'IHG Hotels & Resorts', 'Hotels', 'https://www.ihg.com/'],
  [null, 'Hampton by Hilton', 'Hotels', 'https://www.hilton.com/en/hampton/'],
  ['renaissance-st-augustine', 'Renaissance St. Augustine', 'Hotels, historic downtown', 'https://www.marriott.com/en-us/hotels/jaxrj-renaissance-st-augustine-historic-downtown-hotel/overview/'],
];
export const HOTELS = BRANDS.filter((b) => ['key-west-concierge', 'key-west-survivor', 'courtyard'].includes(b[0]) || b[2].startsWith('Hotels'));
// 12-25e: transparent, carousel-sized logos from assets/partners/m (made by logos-1225e.py), day + night
export const btile = ([f, name], alt = '', lazy = true) => f
  ? `<span class="btile"><img class="plogo__day" src="assets/partners/m/${f}.webp" alt="${alt}"${lazy ? ' loading="lazy"' : ''} decoding="async"><img class="plogo__night" src="assets/partners/m/${f}-night.webp" alt="${alt}"${lazy ? ' loading="lazy"' : ''} decoding="async"></span>`
  : `<span class="btile btile--txt">${name}</span>`;
// a moving strip of brand tiles; rev = runs the other way
export const brandMarquee = (rev = false) => `<div class="pmarq pmarq--brands${rev ? ' pmarq--rev' : ''}" aria-hidden="true"><div class="pmarq__track">${[...BRANDS, ...BRANDS].map((b) => btile(b, '', false)).join('')}</div></div>`;
