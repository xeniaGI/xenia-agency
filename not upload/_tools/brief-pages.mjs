// Pages from the owner's 12-22 Xenia briefing: Services overview, Hospitality & tourism, About.
import { ARROW, cta, pageHead, icon, engineBand, OUT } from './parts.mjs';

const ul = (items, cls = 'blist') => `<ul class="${cls}">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const head = (id, eyebrow, h2, lead = '') => `<div class="section-head">
        <p class="eyebrow">${eyebrow}</p>
        <h2 id="${id}-h">${h2}</h2>${lead ? `\n        <p class="lead">${lead}</p>` : ''}
      </div>`;

export const SVC = [
  ['strategy', 'Marketing strategy and consulting', 'Every successful campaign begins with a plan. We find the opportunities, learn your audience and build a strategy around your goals.',
    ['Marketing consultations', 'Competitor and market research', 'Brand positioning', 'Annual marketing plans', 'Advertising budgets', 'Seasonal campaign development', 'New business and product launches', 'Promotional strategy', 'Campaign analysis and reporting'], [['index.html#book', 'Book a consultation']]],
  ['branding', 'Branding and creative', 'Your brand is often the first impression customers have. We create identities and messaging that make you recognizable and memorable.',
    ['Logo design', 'Brand development', 'Corporate identity', 'Brand guidelines', 'Graphic design', 'Copywriting and messaging', 'Packaging and merchandise', 'Business cards and stationery', 'Signage and displays'], [['branding.html', 'Branding'], ['graphic-design.html', 'Graphic design']]],
  ['web', 'Website design and development', 'Attractive, mobile-friendly websites built around how your customers browse, shop, reserve and book.',
    ['Custom website design', 'Website redesigns', 'Mobile optimization', 'Landing pages', 'E-commerce websites', 'Online menus', 'Reservation and booking integration', 'Website maintenance', 'Hosting coordination', 'Mobile apps and digital guest experiences <em class="tbc">through partners</em>'], [['web-design.html', 'Web design']]],
  ['seo', 'SEO and AI search visibility', 'Be found wherever customers search, from Google and Google Maps to AI tools like ChatGPT.',
    ['Search engine optimization', 'Local SEO', 'Google Business Profile', 'Google Maps visibility', 'Keyword research', 'Website content optimization', 'Online directory management', 'Answer engine optimization (AEO)', 'AI search visibility, including ChatGPT', 'Online reputation management'], [['seo.html', 'SEO']]],
  ['social', 'Social media marketing', 'Build relationships, show off your business and stay connected with professionally managed social media.',
    ['Facebook and Instagram management', 'Social media strategy', 'Content calendars', 'Post design', 'Reels and short-form video', 'Caption writing', 'Paid social advertising', 'Community engagement', 'Influencer collaborations', 'Social media reporting'], [['social-media.html', 'Social media']]],
  ['advertising', 'Advertising and media placement', 'The right message, audience and timing. We plan campaigns and place media across digital, print and traditional channels.',
    ['Advertising strategy', 'Media planning and buying <em class="tbc">through partners</em>', 'Google Ads', 'Facebook and Instagram ads', 'Digital display', 'Print, magazine and newspaper', 'Outdoor advertising', 'Radio and TV coordination', 'Visitor and destination advertising', 'Campaign tracking'], [['advertising.html', 'Advertising']]],
  ['content', 'Photography, video and content', 'Bring your business to life with professional imagery, storytelling and production.',
    ['Commercial photography', 'Food and beverage photography', 'Hotel and accommodation photography', 'Lifestyle photography', 'Promotional videos', 'Drone photo and video', 'Social media content', 'Blogs and editorial features', 'Website copywriting', 'Advertising production'], [['production.html', 'Production'], ['branding.html#multimedia', 'Multimedia']]],
  ['print', 'Print design, production and distribution', 'From first concept to final delivery, we design, print and distribute your marketing materials.',
    ['Brochures and rack cards', 'Restaurant menus', 'Postcards and flyers', 'Business cards', 'Gift certificates', 'Concierge discount cards', 'Printed guides and publications', 'Banners and signage', 'QR code materials', 'Hotel and visitor distribution', 'Printing and fulfillment'], [['graphic-design.html', 'Graphic design']]],
  ['mail', 'Direct mail', 'Put your business into the hands of residents, neighborhoods and targeted businesses.',
    ['Residential direct mail', 'Every Door Direct Mail (EDDM)', 'Targeted mailing lists', 'Business-to-business mailers', 'New resident campaigns', 'Promotional postcards', 'Seasonal offers', 'Design, printing and mailing', 'QR codes and response tracking'], [['advertising.html#mail', 'Direct mail']]],
  ['email', 'Email marketing and retention', 'Stay connected with customers and give new ones a reason to return.',
    ['Email marketing strategy', 'Branded newsletters', 'Promotional campaigns', 'Automated welcome emails', 'Seasonal promotions', 'Digital coupons', 'Loyalty campaigns', 'Database management', 'Email performance reporting'], [['index.html#book', 'Ask about email marketing']]],
  ['pr', 'Public relations and community', 'Build awareness and reputation through stories, local connections and community involvement.',
    ['Press releases', 'Media outreach', 'Editorial features', 'Grand openings', 'Event promotion', 'Community partnerships', 'Influencer outreach', 'Product launches', 'Sponsorships', 'Business introductions'], [['advertising.html#pr', 'Public relations']]],
  ['hospitality', 'Hospitality and tourism marketing', 'Our specialty. We reach visitors before they arrive, during their stay and while they decide where to spend.',
    ['Hotel and concierge marketing', 'Concierge Engine™ discount cards', 'Guest referral programs', 'Destination marketing', 'Attraction and tour promotion', 'Restaurant marketing', 'Guest incentives and offers', 'Digital and printed visitor guides', 'In-room and front desk marketing', 'Familiarization tours', 'Seasonal tourism campaigns', 'Guest Insiders Guide advertising'], [['hospitality.html', 'Hospitality marketing']]],
];

export const services = () => `<main id="main">
  ${pageHead('Our services', 'Everything your business needs to get noticed.', 'Strategy, creative, advertising and production under one roof. Pick one service or let us run your whole marketing department.', `
      <div class="btn-row"><a class="btn btn--primary btn--lg" href="index.html#book">Let’s talk marketing${ARROW}</a><a class="btn btn--line btn--lg" href="hospitality.html">Hospitality marketing</a></div>`)}

  <section class="section" aria-label="All services">
    <div class="wrap">
      <p class="fine svc-note">Services marked <em class="tbc">through partners</em> are delivered with our specialist partners, managed by us.</p>
      <nav class="svc-jump" aria-label="Jump to a service">${SVC.map(([id, t], k) => `<a href="#${id}">${String(k + 1).padStart(2, '0')} ${t}</a>`).join('')}</nav>
      <div class="svc-grid">${SVC.map(([id, t, lead, items, links], k) => `
        <article class="svc" id="${id}">
          <p class="svc__n">${String(k + 1).padStart(2, '0')}</p>
          <h2>${t}</h2>
          <p>${lead}</p>
          ${ul(items)}
          <p class="svc__links">${links.map(([h, l]) => `<a href="${h}">${l}${ARROW}</a>`).join('')}</p>
        </article>`).join('')}
      </div>
    </div>
  </section>

  ${cta('Think of us as your outsourced marketing department.', 'One point of contact, a network of specialists.')}
</main>`;

const JOURNEY = [
  ['Before they arrive', 'Help visitors discover you while they research and plan.', ['Search engine optimization', 'AI search visibility', 'Destination websites', 'Social media advertising', 'Travel content and editorial', 'Advance booking promotions'], 'web-gi-global', 'seo.html'],
  ['During their stay', 'Reach guests through the people and places they ask for local tips.', ['Hotel and concierge relationships', 'Front desk marketing', 'Digital concierge guides', 'Printed visitor guides', 'Signed concierge discount cards', 'QR marketing', 'Exclusive guest offers'], 'hotel-embassy-suites', 'advertising.html#gig'],
  ['When they’re ready to spend', 'Make it easy to reserve, buy a ticket or walk through your door.', ['Mobile-friendly menus', 'Digital coupons', 'Online reservations', 'Ticketing integration', 'Targeted promotions', 'Trackable guest incentives'], 'photo-harrys', 'web-design.html'],
  ['After their visit', 'Turn great experiences into reviews, repeat visits and referrals.', ['Follow-up email campaigns', 'Review requests', 'Loyalty programs', 'Return visitor incentives', 'Referral campaigns'], 'tv-sunset-tour', 'social-media.html'],
];

// each industry: its own two muted colors (about 25% darker than the bold version)
const INDUSTRIES = [
  ['Hotels, resorts and inns', 'Fill rooms and feed your guests local tips.', 'hotel', 'partners.html', '#2b4a8a', '#b8665a'],
  ['Bed and breakfasts', 'Direct bookings and a guide for every room.', 'bnb', 'web-design.html#bnb', '#7a3f2c', '#4e6b34'],
  ['Vacation rentals', 'Works with the platforms you already run.', 'rental', 'partners.html#logos', '#1f6b67', '#a8823f'],
  ['Restaurants, cafés and bars', 'Discount cards, menus and the dining guide.', 'dining', 'dining-guide.html', '#7a2535', '#6b6e2f'],
  ['Attractions and museums', 'Placement in guides, trolleys and lobbies.', 'museum', 'advertising.html#placement', '#583d6c', '#a47826'],
  ['Tours and sightseeing', 'Be the plan guests make the night before.', 'trolley', 'constellation.html', '#2f5a3b', '#9e4d24'],
  ['Watersports and charters', 'Fill every seat, all the way to sunset.', 'sail', 'web-design.html#watersports', '#1e5a80', '#2f8072'],
  ['Retail and specialty stores', 'Turn foot traffic into first-time buyers.', 'bag', 'seo.html#seo-boutiques', '#6a2f58', '#a3862b'],
  ['Jewelry and luxury retail', 'See how 100+ new customers walked in.', 'gem', 'index.html#emeralds', '#1f6a4b', '#a2812c'],
  ['Spas and wellness', 'Offers guests can book from their room.', 'lotus', 'branding.html#print', '#557353', '#76669a'],
  ['Entertainment venues', 'Video and social ads that fill the calendar.', 'ticket', 'social-media.html', '#8a2b2b', '#353a6e'],
  ['Destinations and tourism groups', 'City guides, editorial and visitor campaigns.', 'map', 'dining-guide.html', '#243f63', '#ad5c3a'],
];
// detailed two-color art: .s lines in the first color, .t lines and .f fills in the second, .k fills in the first
const WAVE = 'M4 43c3-2 5-2 8 0s5 2 8 0 5-2 8 0 5 2 8 0 5-2 8 0';
const ART = {
  hotel: `<path class="f o" d="M12 16h24v26H12z"/><path class="s" d="M12 42V16h24v26M7 42h34M16 16l3-6h10l3 6"/><path class="t" d="M24 10V3.5l5 2-5 2"/><path class="k" d="M16 20h4v4h-4zM22 20h4v4h-4zM28 20h4v4h-4zM16 27h4v4h-4zM28 27h4v4h-4zM16 34h4v4h-4zM28 34h4v4h-4z"/><path class="s" d="M21 42v-9a3 3 0 0 1 6 0v9"/>`,
  bnb: `<path class="f o" d="M10 22 24 10l14 12v20H10z"/><path class="s" d="M5 24 24 8l19 16M10 20v22h28V20M31 13V7h4v9.5M7 42h34"/><path class="k" d="M27 25h7v7h-7z"/><path class="s" d="M15 42v-11h7v11"/><path class="t" d="M41 42c-1-5 0-9-3-12M38 30c2 0 3.5-1.2 3.5-3.4-2 0-3.5 1.2-3.5 3.4zM40 36c-2 0-3.4-1-3.4-3 2 0 3.4 1 3.4 3z"/>`,
  rental: `<circle class="f" cx="38" cy="9" r="4.5"/><path class="f o" d="M12 22h20v12H12z"/><path class="s" d="M7 23 22 11l15 12M12 21v13h20V21M15 34v6M29 34v6M10 34h24"/><path class="k" d="M19 25h6v9h-6z"/><path class="t" d="${WAVE}"/>`,
  dining: `<circle class="f o" cx="24" cy="25" r="12"/><circle class="s" cx="24" cy="25" r="12"/><circle class="t" cx="24" cy="25" r="7.5"/><path class="s" d="M6 7v9a3 3 0 0 0 6 0V7M9 7v35M42 42V7c-3.5 2.2-5 6.5-5 13h5"/><path class="k" d="M20 22.5a4.5 3.5 0 0 1 8 0z"/>`,
  museum: `<path class="f o" d="M10 19h28v19H10z"/><path class="f" d="M24 5 6 15h36z"/><path class="s" d="M24 5 6 15h36zM8 19h32M8 38h32M5 42h38"/><path class="s" d="M13 22v13M20 22v13M28 22v13M35 22v13"/><circle class="k" cx="24" cy="11" r="1.8"/>`,
  trolley: `<path class="f o" d="M7 14h34v20H7z"/><path class="s" d="M7 34V14a4 4 0 0 1 4-4h26a4 4 0 0 1 4 4v20zM7 25h34M4 10h40M3 41h42"/><path class="t" d="M20 10l9-7"/><path class="k" d="M11 15h6v6h-6zM21 15h6v6h-6zM31 15h6v6h-6z"/><circle class="t" cx="14" cy="37" r="3.5"/><circle class="t" cx="34" cy="37" r="3.5"/>`,
  sail: `<circle class="f" cx="39" cy="8" r="4"/><path class="f o" d="M22 9v23H9z"/><path class="s" d="M22 5v29M22 9 9 32h13M25 13l10 19H25"/><path class="k" d="M7 34h32l-4.5 5H11.5z"/><path class="t" d="${WAVE}"/>`,
  bag: `<path class="f o" d="M10 16h28l-2 26H12z"/><path class="s" d="M10 16h28l-2 26H12zM18 20v-6a6 6 0 0 1 12 0v6"/><path class="k" d="M10.9 29h26.2l-.4 5H11.3z"/><circle class="t" cx="18" cy="20" r="1.6"/><circle class="t" cx="30" cy="20" r="1.6"/><path class="t" d="M38 4h6v6l-6.5 6.5-6-6zM41 7h.01"/>`,
  gem: `<path class="f o" d="M14 10h20l8 10-18 22L6 20z"/><path class="k" d="M18 20h12l-6 22z"/><path class="s" d="M14 10h20l8 10-18 22L6 20zM6 20h36M14 10l4 10 6-10 6 10 4-10M18 20l6 22 6-22"/><path class="t" d="M41 2v6M38 5h6M6 32v5M3.5 34.5h5"/>`,
  lotus: `<path class="f o" d="M24 7c5 5 5 13 0 18-5-5-5-13 0-18z"/><path class="s" d="M24 7c5 5 5 13 0 18-5-5-5-13 0-18zM24 25c-6 0-12-4-14-11 6 0 11 3 14 11zM24 25c6 0 12-4 14-11-6 0-11 3-14 11z"/><ellipse class="k" cx="24" cy="39.5" rx="11" ry="3.5"/><ellipse class="t" cx="24" cy="33" rx="7" ry="2.6"/><path class="t" d="M5 44h38"/>`,
  ticket: `<path class="f o" d="M6 15h36v6a4 4 0 0 0 0 8v6H6v-6a4 4 0 0 0 0-8z"/><path class="s" d="M6 15h36v6a4 4 0 0 0 0 8v6H6v-6a4 4 0 0 0 0-8z"/><path class="t" d="M32 17v16" stroke-dasharray="2.5 3"/><path class="k" d="m19 18 2.1 4.3 4.7.7-3.4 3.3.8 4.7-4.2-2.2-4.2 2.2.8-4.7-3.4-3.3 4.7-.7z"/><path class="f" d="m41 3 1.4 3.1 3.1 1.4-3.1 1.4L41 12l-1.4-3.1-3.1-1.4 3.1-1.4z"/>`,
  map: `<path class="f o" d="M6 12l11-4 14 4 11-4v28l-11 4-14-4-11 4z"/><path class="s" d="M6 12l11-4 14 4 11-4v28l-11 4-14-4-11 4zM17 8v28M31 12v28"/><path class="t" d="M9 35c4-1 6-4 9-4" stroke-dasharray="2.5 3"/><path class="k" d="M24 31s-7-7.5-7-12a7 7 0 0 1 14 0c0 4.5-7 12-7 12z"/><circle class="f" cx="24" cy="19" r="2.6"/>`,
};
const art = (k) => `<svg class="ind__art" viewBox="0 0 48 48" aria-hidden="true">${ART[k]}</svg>`;
// small example charts: the shape of the goal, not client results
const cap = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const G = '<defs><linearGradient id="fg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2f6a86"/><stop offset="1" stop-color="#e0782a"/></linearGradient><linearGradient id="fh"><stop offset="0" stop-color="#2f6a86"/><stop offset="1" stop-color="#e0782a"/></linearGradient></defs>';
const week = [['Mon', 38], ['Tue', 26, 74], ['Wed', 44], ['Thu', 62], ['Fri', 88], ['Sat', 96], ['Sun', 70]];
const months = [44, 58, 92, 96, 84, 78, 82, 60, 40, 48, 56, 70], lift = [58, 66, 94, 97, 88, 84, 86, 74, 66, 68, 70, 78];
const line = (v) => v.map((y, i) => `${i ? 'L' : 'M'}${12 + i * 27} ${116 - y}`).join('');
const FILL = [
  { q: 'More tables on Tuesday nights?', img: 'photo-harrys', alt: 'Courtyard dining in St. Augustine', h: 'Tables taken, by night', how: 'A Tuesday-only card at hotel front desks fills the gap in the middle of the week.',
    chart: `<svg viewBox="0 0 320 150" aria-hidden="true">${G}${week.map(([d, v, t], i) => `${t ? `<rect class="fx-grow" x="${10 + i * 44}" y="${122 - t}" width="30" height="${t}" rx="5" fill="url(#fg)"/>` : ''}<rect x="${10 + i * 44}" y="${122 - v}" width="30" height="${v}" rx="5" class="fx-b"/>${cap(25 + i * 44, 142, d)}`).join('')}<text x="69" y="40" text-anchor="middle" class="fx-hot">+ card</text></svg>` },
  { q: 'More seats on your sunset cruise?', img: 'tv-sunset-tour', alt: 'A sunset boat tour', h: 'Seats sold tonight', how: 'Concierges, map listings and same-day ads reach guests while they plan the evening.',
    chart: `<svg viewBox="0 0 320 150" aria-hidden="true">${G}<path d="M14 26H270Q312 74 270 124H14Q4 75 14 26Z" class="fx-hull"/>${Array.from({ length: 40 }, (_, i) => { const c = i % 10, r = Math.floor(i / 10); return `<circle cx="${34 + c * 25}" cy="${44 + r * 20}" r="7.5" class="${i % 10 < 4 ? 'fx-b' : 'fx-seat'}" style="--i:${i % 10 * 4 + r}"/>`; }).join('')}${cap(20, 145, 'Before', 'start')}<text x="250" y="145" text-anchor="end" class="fx-hot">Seats we go after</text></svg>` },
  { q: 'More rooms in the shoulder season?', img: 'drone-bayfront', alt: 'The St. Augustine bayfront from above', h: 'Rooms filled, by month', how: 'Seasonal campaigns and email to past guests lift the quiet months, not just the peak.',
    chart: `<svg viewBox="0 0 320 150" aria-hidden="true">${G}<path d="M8 116H316M8 76H316M8 36H316" class="fx-grid"/><path d="${line(lift)}${[...months].map((_, k) => k).reverse().map((i) => `L${12 + i * 27} ${116 - months[i]}`).join('')}Z" fill="url(#fh)" opacity=".22"/><path d="${line(months)}" class="fx-line"/><path d="${line(lift)}" class="fx-line fx-line--up" pathLength="1" stroke="url(#fh)"/>${'JFMAMJJASOND'.split('').map((m, i) => cap(12 + i * 27, 140, m)).join('')}</svg>` },
  { q: 'More visitors through your doors?', img: 'fb-cafe-front', alt: 'A café storefront with its doors open on a St. Augustine street', h: 'Where walk-ins start', how: 'Every card, listing and ad has its own QR code, so you see which door each guest came through.',
    chart: `<svg viewBox="0 0 320 150" aria-hidden="true">${G}${[['Concierge card', 92], ['City guide', 74], ['Google Maps', 60], ['Social ad', 46]].map(([t, w], i) => `${cap(0, 25 + i * 34, t, 'start')}<rect x="108" y="${10 + i * 34}" width="206" height="20" rx="6" class="fx-b"/><rect class="fx-wide" x="108" y="${10 + i * 34}" width="${w * 2}" height="20" rx="6" fill="url(#fh)"/>`).join('')}</svg>` },
  { q: 'More appointments on your calendar?', img: 'emeralds-cleaning', alt: 'Emeralds International holiday jewelry cleaning offer', h: 'This month’s calendar', how: 'Online booking, reminders and offers put new names in the empty slots.',
    chart: `<svg viewBox="0 0 320 162" aria-hidden="true">${G}${Array.from({ length: 28 }, (_, i) => { const on = [2, 5, 11, 12, 19, 26].includes(i), add = [0, 3, 8, 9, 14, 16, 17, 21, 23, 24].includes(i); return `<rect x="${8 + i % 7 * 44}" y="${8 + Math.floor(i / 7) * 34}" width="38" height="28" rx="5" class="${on ? 'fx-line--fill' : add ? 'fx-seat' : 'fx-b'}" style="--i:${i}"/>`; }).join('')}<text x="8" y="160" text-anchor="start">Booked</text><text x="314" y="160" text-anchor="end" class="fx-hot">New bookings</text></svg>` },
];

export const hospitality = () => `<main id="main">
  ${pageHead('Hospitality and tourism marketing', 'Marketing that moves guests.', 'From the moment visitors start planning to the moment they ask, “Where should we go tonight?” With more than 20 years in hospitality marketing, we help your business become part of the guest experience.', `
      <div class="btn-row"><a class="btn btn--primary btn--lg" href="index.html#book">Schedule a complimentary consultation${ARROW}</a></div>`)}

  <section class="section" id="why" aria-labelledby="why-h">
    <div class="wrap hosp-intro">
      ${head('why', 'Our specialty', 'We know how visitors decide.')}
      <p class="lead">Timing, personal recommendations and local relationships drive the choices guests make on a trip. We combine digital marketing, traditional advertising and direct hospitality connections, so you’re in front of visitors at every one of those moments.</p>
    </div>
  </section>

  <section class="section consult" id="consulting" aria-labelledby="consulting-h">
    <div class="wrap split split--even">
      <div class="split__text">
        ${head('consulting', 'Marketing consulting and strategy', 'Start with a plan.', 'A clear plan for reaching visitors, before you spend on ads, print or a new website.')}
        <p>Good marketing starts with knowing which guests you want and where they decide. We look at what you’re doing now, find what’s missing and give you a plan you can act on, with our team or your own.</p>
      </div>
      <div class="consult__card">
        <ul class="blist consult__list"><li><b>Marketing review:</b> your website, listings, print, social media and guest offers, seen the way a visitor sees them.</li><li><b>Guest and market strategy:</b> who to reach, when, and through which channels.</li><li><b>Hotel and concierge strategy:</b> how to earn front desk recommendations.</li><li><b>Offers and promotions:</b> guest incentives you can track.</li><li><b>Campaign calendar and budget:</b> what to do each month and what to spend.</li><li><b>Ongoing advice:</b> regular check-ins to see what is working.</li></ul>
        <p class="consult__price"><b>A $995.00 value</b>, included in your service agreement, or pay for our review and marketing strategy to be executed by your own team.</p>
        <div class="btn-row"><a class="btn btn--grad btn--grad60 btn--lg" href="index.html#book">Book a consultation${ARROW}</a></div>
      </div>
    </div>
  </section>

  <section class="section" id="journey" aria-labelledby="journey-h">
    <div class="wrap">
      ${head('journey', 'The guest journey', 'Reach guests throughout their trip.')}
      <div class="journey" data-route>
        <svg class="journey__map" aria-hidden="true"></svg>
        <ol class="journey__list">${JOURNEY.map(([t, lead, items, img, href], k) => `
          <li class="jr__card">
            <span class="jr__pin" aria-hidden="true"><b>${k + 1}</b></span>
            <img src="assets/hov/${img}.jpg" alt="${k === 1 ? 'Embassy Suites hotel, seen from the street' : ''}" loading="lazy" decoding="async">
            <h3>${t}</h3>
            <p>${lead}</p>
            ${ul(items)}
            <a class="tp__link" href="${href}">Learn more${ARROW}</a>
          </li>`).join('')}
        </ol>
      </div>
    </div>
  </section>

  <section class="section" id="industries" aria-labelledby="industries-h">
    <div class="wrap">
      ${head('industries', 'We know hospitality', 'Industries we serve.')}
      <div class="inds__bar"><button type="button" class="btn btn--line inds__toggle" data-inds-toggle aria-pressed="false">Color the cards instead</button></div>
      <ul class="inds" data-inds>${INDUSTRIES.map(([t, d, ic, href, c1, c2]) => `<li><a class="ind" href="${href}" style="--c1:${c1};--c2:${c2}">${art(ic)}<b>${t}</b><span>${d}</span>${ARROW}</a></li>`).join('')}</ul>
    </div>
  </section>

  <section class="section" id="three-brands" aria-labelledby="three-brands-h">
    <div class="wrap">
      ${head('three-brands', 'Your three-brand advantage', 'Three brands. One mission.', 'Creative marketing, visitor engagement and hospitality relationships, working together to bring you more customers.')}
      ${BRANDS()}
    </div>
  </section>

  ${engineBand('Guests ask the concierge where to go tonight. Our Concierge Engine™ puts your offer in the concierge’s hand, with their name on the back so every visit can be traced and rewarded.')}

  <section class="section fill" aria-labelledby="fill-h">
    <div class="wrap">
      <div class="section-head"><p class="eyebrow">Your goal</p><h2 id="fill-h">What would you like to fill?</h2></div>
      <div class="fillx" data-fill>
        <div class="fillx__list" role="tablist" aria-orientation="vertical" aria-label="What would you like to fill?">${FILL.map((f, k) => `
          <button type="button" role="tab" id="ft-${k}" aria-controls="fp-${k}" aria-selected="${k === 0}"${k ? ' tabindex="-1"' : ''}>${f.q}</button>`).join('')}
        </div>
        <div class="fillx__stage">${FILL.map((f, k) => `
          <figure class="fillx__pane${k ? '' : ' is-on'}" role="tabpanel" id="fp-${k}" aria-labelledby="ft-${k}">
            <img src="assets/hov/${f.img}.jpg" alt="${f.alt}" loading="lazy" decoding="async">
            <div class="fillx__card"><p class="fillx__h">${f.h}<small>Example</small></p>${f.chart}<figcaption>${f.how}</figcaption></div>
          </figure>`).join('')}
        </div>
      </div>
      <p class="lead">Tell us what you want to accomplish, and we’ll build a campaign around it.</p>
    </div>
  </section>

  ${cta('Schedule a complimentary consultation.', 'We know hospitality. We know marketing.')}
</main>`;

export const BRANDS = () => `<div class="brands3">
        <article><p class="svc__n">Xenia</p><h3>The creative and marketing agency</h3><p>We build the strategy, create the advertising and run your campaigns.</p><a class="tp__link" href="services.html">Our services${ARROW}</a></article>
        <article><p class="svc__n">Guest Insiders Guide</p><h3>The guest discovery platform</h3><p>Digital guides, printed publications and guest promotions that connect visitors with local restaurants, attractions, shops and experiences.</p><a class="tp__link" href="https://guestinsidersguide.com" target="_blank" rel="noopener">Visit the guide${OUT}</a></article>
        <article><p class="svc__n">Florida Concierge Club</p><h3>The hospitality connection</h3><p>Connecting local businesses with hotel concierges through our Concierge Engine™: networking, education, business introductions and promotions.</p><a class="tp__link" href="https://flconciergeclub.com" target="_blank" rel="noopener">Join the club${OUT}</a></article>
      </div>`;

const NUM = [['29', 29, 'booking platforms we work alongside', 'partners.html'], ['20+', 20, 'years of hospitality marketing', '#story'], ['18', 18, 'restaurants and best spots in our Historic Dining Guide', 'dining-guide.html'], ['12', 12, 'services under one roof', 'services.html']];
export const about = () => `<main id="main">
  <header class="page-head page-head--about">
    <div class="wrap">
      <div class="abh__text">
        <p class="eyebrow">About Xenia</p>
        <h1>Hospitality is in our name.</h1>
        <p class="lead">Xenia comes from the ancient Greek tradition of hospitality: the bond between a host and a guest. It’s how we treat our clients and the businesses we represent.</p>
        <p>A full-service marketing and advertising agency for hospitality, tourism and local businesses, based in St. Augustine, Florida.</p>
        <div class="btn-row"><a class="btn btn--primary btn--lg" href="index.html#book">Meet us${ARROW}</a><a class="btn btn--line btn--lg" href="portfolio.html">See our work</a></div>
      </div>
      <div class="abh__pics" aria-hidden="true"><img src="assets/hov/drone-bayfront.jpg" alt=""><img src="assets/hov/photo-harrys.jpg" alt=""><img src="assets/hov/hdg-cover.jpg" alt=""></div>
    </div>
  </header>

  <section class="section section--tight" aria-label="Xenia in numbers">
    <div class="wrap">
      <ul class="nums nums--framed">${NUM.map(([n, v, t, h]) => `<li><a href="${h}"><b>${n}</b><span>${t}</span><i style="--w:${(v / 29 * 100).toFixed(1)}%"></i></a></li>`).join('')}</ul>
    </div>
  </section>

  <section class="section" id="story" aria-labelledby="story-h">
    <div class="wrap">
      ${head('story', 'Our story', 'Two decades of hospitality marketing, one personal agency.')}
      <ol class="trail">
        <li><img src="assets/work/gi-keywest-card.jpg" alt="Guest Insiders Key West card" loading="lazy" decoding="async"><p class="svc__n">The Florida Keys</p><h3>It starts with a card</h3><p>Founder Cheri Clark builds hotel card programs and promotions for shops, tours and restaurants, one concierge at a time.</p></li>
        <li><div class="trail__logos" role="img" aria-label="Logos of Ron Jon Surf Shop, Key West Concierge and Emeralds International">${[['ron-jon', 1000, 496], ['key-west-concierge', 758, 758], ['emeralds', 1168, 604]].map(([k, w, h]) => `<span><img class="plogo__day" src="assets/clients/${k}.png" alt="" width="${w}" height="${h}" loading="lazy" decoding="async"><img class="plogo__night" src="assets/clients/${k}-night.png" alt="" width="${w}" height="${h}" loading="lazy" decoding="async"></span>`).join('')}</div><p class="svc__n">Names you know</p><h3>National brands and local shops</h3><p>Ron Jon Surf Shop, Key West Concierge under Fury, Diamonds International, Emeralds International, hotel brands, museums and tourism operators, many for years on end.</p></li>
        <li><img src="assets/hov/drone-fort.jpg" alt="The Castillo in St. Augustine from above" loading="lazy" decoding="async"><p class="svc__n">Florida’s Historic Coast</p><h3>Xenia, based in St. Augustine</h3><p>That experience, now one agency for businesses that want a personal, coordinated approach to marketing.</p></li>
      </ol>
      <blockquote class="abq"><p><span class="abq__your">Your</span> business is personal to you. It should be personal to your marketing agency, too.</p></blockquote>
    </div>
  </section>

  <section class="section" id="brands" aria-labelledby="brands-h">
    <div class="wrap">
      ${head('brands', 'Three brands, one mission', 'Connecting businesses with customers.', 'Through creative marketing, local relationships and hospitality expertise.')}
      ${BRANDS()}
    </div>
  </section>

  <section class="section" id="how" aria-labelledby="how-h">
    <div class="wrap">
      ${head('how', 'How we work', 'One point of contact. <span class="muted">A network of specialists.</span>', 'One project or your whole marketing program: pick the level that fits.')}
      <div class="ways">
        <article>${icon('doc', 'way-ico')}<h3>Project-based</h3><p>Individual design and marketing projects.</p>${ul(['Website design', 'Logo and branding', 'Brochures and menus', 'Advertising creative', 'One-time campaigns'])}</article>
        <article>${icon('bars', 'way-ico')}<h3>Monthly marketing management</h3><p>Ongoing marketing support.</p>${ul(['Social media management', 'Email campaigns', 'Website updates', 'Seasonal promotions', 'Monthly reporting'])}</article>
        <article>${icon('star', 'way-ico')}<h3>Full-service partnership</h3><p>Complete marketing coordination.</p>${ul(['Annual marketing strategy', 'Advertising budget management', 'Media planning and buying', 'Creative and production management', 'Hospitality relationship marketing'])}</article>
      </div>
      <div class="ways__note"><p>We bring in the creative, technical and production professionals your project needs, while you keep one person to talk to. See <a href="prices.html">prices</a>, our <a href="portfolio.html">work</a> or our <a href="partners.html">partners</a>.</p></div>
    </div>
  </section>

  ${cta('Big ideas. Personal service. One agency.', 'Let’s talk about your business.')}
</main>`;
