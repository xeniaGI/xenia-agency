import re
rd = lambda p: open(p, encoding='utf8').read()
def wr(p, s): open(p, 'w', encoding='utf8', newline='').write(s); print('edited', p)
def rep(s, a, b, n=1):
    assert a in s, a[:90]; return s.replace(a, b, n)
# ---------- parts ----------
s = rd('_tools/parts.mjs')
s = rep(s, "V = '2026-12-22'", "V = '2026-12-23'")
hosp = """      <a href="hospitality.html"${cur('hospitality.html', page)}>Hospitality</a>\n"""
s = rep(s, hosp, ''); s = rep(s, """${ddLinks(PRICING, page)}</div></div>\n""", """${ddLinks(PRICING, page)}</div></div>\n""" + hosp)
hs = """      <a href="hospitality.html"${cur('hospitality.html', page)}>Hospitality marketing</a>\n"""
s = rep(s, hs, ''); pg = """      <div class="sheet__group">${ddLinks(PRICING, page)}</div>\n"""; s = rep(s, pg, pg + hs)
s = rep(s, '<a href="partners.html">Partners</a><a href="about.html">About</a><a href="questions.html">Questions</a><a href="index.html#book">', '<a href="hospitality.html">Hospitality</a><a href="partners.html">Partners</a><a href="about.html">About</a><a href="questions.html">Questions</a><a href="index.html#book">')
s += '''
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
'''
wr('_tools/parts.mjs', s)

# ---------- pages ----------
s = rd('_tools/pages.mjs')
s = rep(s, "roas, GUARANTEE }", "roas, GUARANTEE, engineBand }")
s = s.replace('Hotel Concierge Engine™', 'Concierge Engine™')
# partners
s = rep(s, '''const plogo = ([name, id, , ext = 'png']) => `<img src="assets/partners/${id}.${ext}" alt="${name}" loading="lazy" decoding="async">`;''',
 '''const plogo = ([name, id, , ext = 'png']) => `<span class="plogo"><img class="plogo__day" src="assets/partners/${id}.${ext}" alt="${name}" loading="lazy" decoding="async"><img class="plogo__night" src="assets/partners/${id}-night.${ext}" alt="${name}" loading="lazy" decoding="async"></span>`;
const clogo = (id, name) => `<div class="clogo"><img class="plogo__day" src="assets/clients/${id}.png" alt="${name} logo" loading="lazy" decoding="async"><img class="plogo__night" src="assets/clients/${id}-night.png" alt="${name} logo" loading="lazy" decoding="async"></div>`;''')
s = rep(s, '<div class="brands3">\n        <article><p class="svc__n">Emeralds', '<div class="brands3 brands3--clients">\n        <article>${clogo(\'emeralds\', \'Emeralds International\')}<p class="svc__n">Emeralds')
s = rep(s, '<article><p class="svc__n">Ron Jon Surf Shop', '<article>${clogo(\'ron-jon\', \'Ron Jon Surf Shop\')}<p class="svc__n">Ron Jon Surf Shop')
s = rep(s, '<article><p class="svc__n">Fury Watersports', '<article>${clogo(\'fury\', \'Fury\')}<p class="svc__n">Fury Watersports')
s = rep(s, '<p class="fine">Logos belong to their owners.', '<p class="plogos__cta">Logos belong to their owners.')
s = rep(s, 'hands over the <a href="dining-guide.html">Historic Dining Guide</a> and a QR card to the online guide.', 'hands over the <a href="dining-guide.html">Historic Dining Guide</a>, a <a href="branding.html#print">discount card</a> from a local restaurant and a QR card to the online guide.')
# production, graphic design, advertising
s = rep(s, "${cta('Produce it with us.')}", "${engineBand('We design and print the card, place it in hotels and count what comes back. The concierge signs each one, so you know who sent every guest.')}\n\n  ${cta('Produce it with us.')}")
i = s.index('export const advertising'); j = s.index('${cta(', i)
s = s[:j] + "${engineBand('A two-for-one drink or a free starter, placed at the front desk by our concierge network. Guests bring it in the same night, and you pay for results you can count.')}\n\n  " + s[j:]
# branding
a = s.index('  <section class="section" id="print" aria-labelledby="print-h">', s.index('export const branding')); b = s.index("  ${sec('materials'", a)
s = s[:a] + '''  <section class="section" id="print" aria-labelledby="print-h">
    <div class="wrap split split--flip">
      <div class="split__text">
        <p class="eyebrow">Shape your logo and print cards with us</p>
        <h2 id="print-h">A discount card that brings guests to your door. <span class="muted">Handed out in hotels through our Concierge Engine™.</span></h2>
        <ol class="funnel">
          <li><b>You set the offer</b><span>Buy one, get one free, a free starter, 10% off. We shape your logo, design the card and print it.</span></li>
          <li><b>We place it in hotels</b><span>Your cards go to the front desks and concierges in our network, the people guests ask for tips.</span></li>
          <li><b>The concierge signs it</b><span>They write their name on the back and hand it to a guest who is hungry tonight.</span></li>
          <li><b>The guest walks in</b><span>They show the card and get the deal. You get a table you would not have had.</span></li>
          <li><b>You count the cards</b><span>At the end of the month, the names on the back show who sent you business, so you know exactly which concierge to reimburse.</span></li>
        </ol>
      </div>
      <div class="split__visual print-visual print-visual--cards">
        <figure class="barcards" tabindex="0" aria-label="Two real Key West bar cards, and the back of a card signed by a concierge">
          <img class="barcard barcard--a" src="assets/work/card-half-shell.jpg" width="700" height="1214" alt="Half Shell Raw Bar, Key West: buy 1, get 1 free, one drink of equal or lesser value. 305.294.7496, 231 Margaret Street, halfshellrawbar.com" loading="lazy" decoding="async">
          <img class="barcard barcard--b" src="assets/work/card-island-dogs.jpg" width="700" height="1214" alt="Island Dogs Bar, Key West, come as you are: buy one, get one free, one drink of equal or lesser value. 505 Front Street, 305-509-7136. One per person per visit, $6.50 value" loading="lazy" decoding="async">
          <div class="barcard barcard--back">
            <small>Courtesy of:</small>
            <span class="barcard__sign">Marisol Vega</span>
            <i>Concierge</i>
            <p>One per person, per visit.<br>($5.50 value)</p>
            <p>Not valid with any other discounts or during happy hour, special events or private parties.</p>
          </div>
        </figure>
        <p class="barcards__note">Fronts: Half Shell Raw Bar and Island Dogs Bar, Key West. Back: the concierge’s name is an example.</p>
        <div class="swatches swatches--cards" aria-label="Colours of the two cards">
          <span style="--c:#e0a94f"><b>Leopard</b>#E0A94F</span>
          <span style="--c:#eadcb0"><b>Shell</b>#EADCB0</span>
          <span style="--c:#6b1a26"><b>Raw bar red</b>#6B1A26</span>
          <span style="--c:#1f6583"><b>Harbor</b>#1F6583</span>
          <span style="--c:#f08a3c"><b>Island orange</b>#F08A3C</span>
          <span style="--c:#24201a"><b>Night</b>#24201A</span>
        </div>
      </div>
    </div>
  </section>

''' + s[b:]
# graphic design
a = s.index('const gdSamples = ['); b = s.index('const seoCats = [')
s = s[:a] + r'''// [title, text, [image, what it is, crop], [second image, what it is, crop]]
const gdSamples = [
  ['Menus', 'Dine-in, drinks and takeaway.', ['menu-print-casa-reina', 'Dinner menu, Casa Reina', 'top'], ['menu-casa-reina', 'What it sells']],
  ['Brochures', 'Tri-folds that tell your story.', ['emeralds-brochure', 'Emeralds International'], ['gi-coastal-brochure', 'Guest Insiders Guide']],
  ['Flyers', 'One event, one offer, one page.', ['gi-hotel-guide', 'St. Augustine visitor flyer', 'top'], ['gi-moves-guests', 'Guest Insiders promo']],
  ['Promotions', 'Coupons, bar cards and seasonal offers.', ['emeralds-gift', 'Holiday gift certificate'], ['card-half-shell', 'Bar card, Half Shell Raw Bar', '50% 62%']],
  ['Logos', 'Marks that hold up at any size.', null, null],
  ['Custom design', 'Murals, signs, packaging and more.', ['mural-bandit', 'Hello Saint Petersburg mural'], ['mural-brewing', 'Painted wall, St. Pete']],
  ['Ads that convert', 'Built to be clicked and remembered.', ['gi-sta-street', 'Guest Insiders, St. Augustine'], ['emeralds-cleaning', 'Emeralds holiday ad']],
  ['Rack cards', 'For hotel lobbies and visitor centers.', ['rack-coastal', 'Guest Insiders rack card', 'top'], ['gi-keywest-card', 'Key West guide card']],
];
const gdArt = ([t, , a, b]) => a ? `<div class="gd__art">${[a, b].map(([f, c, pos], k) => `<img src="assets/work/${f}.jpg" alt="${c}" style="object-position:${pos || 'center'}"${k ? ' aria-hidden="true"' : ''} loading="lazy" decoding="async">`).join('')}<span class="gd__cap"><i>${a[1]}</i><i>${b[1]}</i></span></div>`
  : `<div class="gd__art gd__art--logos"><span><img src="logo/xenia-logo.png" alt="Xenia Creative Agency logo" loading="lazy"></span><span><img src="logo/gig-logo.png" alt="Guest Insiders Guide logo" loading="lazy"></span><span class="is-dark"><img src="logo/xenia-logo-light.png" alt="" loading="lazy"></span><span class="is-mark"><svg viewBox="0 0 100 108" role="img" aria-label="Guest Insiders mark"><g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 30 L58 6"/><path d="M46 15 V48"/><path d="M50.5 32.4 A26 26 0 1 0 72 58 H55 V68"/><path d="M10 100 L94 62"/><path d="M24 104 L86 76"/></g></svg></span></div>`;

export const graphicDesign = () => `<main id="main">
  <header class="page-head page-head--duo">
    <div class="wrap">
      <div>
        <p class="eyebrow">Graphic design</p>
        <h1>Design that sells, on paper and on screen.</h1>
      </div>
      <div>
        <p class="eyebrow">What we design</p>
        <h2>Everything your customers hold, read and scroll past.</h2>
        <p>Menus, brochures, flyers, promotions, logos, custom design, ads and rack cards, all in one brand look.</p>
      </div>
    </div>
  </header>

  <section class="section section--gd" id="work" aria-label="Design samples">
    <div class="wrap">
      <div class="gd-grid">${gdSamples.map((g) => `
        <article class="gd" tabindex="0">${gdArt(g)}<h2>${g[0]}</h2><p>${g[1]}</p></article>`).join('')}
      </div>
      <a class="with__all" href="xray.html">See how we design an ad, layer by layer${ARROW}</a>
    </div>
  </section>

  ${engineBand('One of the hardest-working pieces we design: a pocket-size offer with your logo on the front and the concierge’s name on the back.')}

  ${cta('Design it with us.')}
</main>`;

''' + s[b:]
# portfolio
s = rep(s, "['https://www.allsaintscarpentry.com/gallery', 'Gallery'], ['https://www.allsaintscarpentry.com/schedule', 'Schedule']", "['https://www.allsaintscarpentry.com/catalog', 'Gallery'], ['https://www.allsaintscarpentry.com/about', 'About']")
s = rep(s, "[['dining-guide.html', 'Home'], ['dining-guide.html#guide', 'The guide']", "[['index.html', 'Home'], ['dining-guide.html', 'The guide']")
wr('_tools/pages.mjs', s)

# ---------- brief pages ----------
s = rd('_tools/brief-pages.mjs').replace('Hotel Concierge Engine™', 'Concierge Engine™')
s = rep(s, "import { ARROW, cta, pageHead } from", "import { ARROW, cta, pageHead, icon, engineBand } from")
s = rep(s, "'Promotional and referral cards'", "'Concierge discount cards'"); s = rep(s, "'Guest referral programs', 'Destination", "'Concierge Engine™ discount cards', 'Guest referral programs', 'Destination")
s = rep(s, "'Guest referral cards', 'QR marketing'", "'Signed concierge discount cards', 'QR marketing'")
a = s.index("      ${ul(['Hotels, resorts and independent inns'"); b = s.index("'chips chips--list')}", a) + len("'chips chips--list')}")
s = s[:a] + '''      <ul class="inds">${INDUSTRIES.map(([t, d, ic, href]) => `<li><a class="ind" href="${href}">${icon(ic, 'ind__ico')}<b>${t}</b><span>${d}</span>${ARROW}</a></li>`).join('')}</ul>''' + s[b:]
a = s.index('  <section class="section fill"'); b = s.index("  ${cta('Schedule a complimentary", a)
s = s[:a] + '''  ${engineBand('Guests ask the concierge where to go tonight. Our Concierge Engine™ puts your offer in the concierge’s hand, with their name on the back so every visit can be traced and rewarded.')}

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

''' + s[b:]
s = rep(s, 'export const hospitality = ()', r'''const INDUSTRIES = [
  ['Hotels, resorts and inns', 'Fill rooms and feed your guests local tips.', 'key', 'partners.html'],
  ['Bed and breakfasts', 'Direct bookings and a guide for every room.', 'star', 'web-design.html'],
  ['Vacation rentals', 'Works with the platforms you already run.', 'web', 'partners.html#logos'],
  ['Restaurants, cafés and bars', 'Discount cards, menus and the dining guide.', 'doc', 'dining-guide.html'],
  ['Attractions and museums', 'Placement in guides, trolleys and lobbies.', 'pin', 'advertising.html#placement'],
  ['Tours and sightseeing', 'Be the plan guests make the night before.', 'camera', 'gi-prices.html'],
  ['Watersports and outdoor', 'Hotel cards and search that sell out trips.', 'target', 'seo.html#seo-watersports'],
  ['Retail and specialty stores', 'Turn foot traffic into first-time buyers.', 'megaphone', 'seo.html#seo-boutiques'],
  ['Jewelry and luxury retail', 'See how 100+ new customers walked in.', 'bolt', 'index.html#emeralds'],
  ['Spas and wellness', 'Offers guests can book from their room.', 'qr', 'branding.html#print'],
  ['Entertainment venues', 'Video and social ads that fill the calendar.', 'tv', 'social-media.html'],
  ['Destinations and tourism groups', 'City guides, editorial and visitor campaigns.', 'news', 'gi-prices.html'],
];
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
  { q: 'More visitors through your doors?', img: 'gi-sta-street', alt: 'Guest Insiders street promotion in St. Augustine', h: 'Where walk-ins start', how: 'Every card, listing and ad has its own QR code, so you see which door each guest came through.',
    chart: `<svg viewBox="0 0 320 150" aria-hidden="true">${G}${[['Concierge card', 92], ['City guide', 74], ['Google Maps', 60], ['Social ad', 46]].map(([t, w], i) => `${cap(0, 25 + i * 34, t, 'start')}<rect x="108" y="${10 + i * 34}" width="206" height="20" rx="6" class="fx-b"/><rect class="fx-wide" x="108" y="${10 + i * 34}" width="${w * 2}" height="20" rx="6" fill="url(#fh)"/>`).join('')}</svg>` },
  { q: 'More appointments on your calendar?', img: 'emeralds-brochure', alt: 'Emeralds International brochure', h: 'This month’s calendar', how: 'Online booking, reminders and offers put new names in the empty slots.',
    chart: `<svg viewBox="0 0 320 150" aria-hidden="true">${G}${Array.from({ length: 28 }, (_, i) => { const on = [2, 5, 11, 12, 19, 26].includes(i), add = [0, 3, 8, 9, 14, 16, 17, 21, 23, 24].includes(i); return `<rect x="${8 + i % 7 * 44}" y="${8 + Math.floor(i / 7) * 34}" width="38" height="28" rx="5" class="${on ? 'fx-line--fill' : add ? 'fx-seat' : 'fx-b'}" style="--i:${i}"/>`; }).join('')}<text x="8" y="149" text-anchor="start">Booked</text><text x="314" y="149" text-anchor="end" class="fx-hot">New bookings</text></svg>` },
];

export const hospitality = ()''')
# about
a = s.index('export const about = ()'); b = s.index('''  <section class="section" id="brands" aria-labelledby="brands-h">''', a)
s = s[:a] + '''const NUM = [['29', 29, 'booking platforms we work alongside', 'partners.html'], ['20+', 20, 'years of hospitality marketing', '#story'], ['18', 18, 'restaurants and best spots in our Historic Dining Guide', 'dining-guide.html'], ['12', 12, 'services under one roof', 'services.html']];
export const about = () => `<main id="main">
  <header class="page-head page-head--about">
    <div class="wrap">
      <div class="abh__text">
        <p class="eyebrow">About Xenia</p>
        <h1>Hospitality is in our name.</h1>
        <p class="lead">Xenia comes from the ancient Greek tradition of hospitality: the bond between a host and a guest. It’s how we treat our clients and the businesses we represent.</p>
        <div class="btn-row"><a class="btn btn--primary btn--lg" href="index.html#book">Meet us${ARROW}</a><a class="btn btn--line btn--lg" href="portfolio.html">See our work</a></div>
      </div>
      <div class="abh__pics" aria-hidden="true"><img src="assets/hov/drone-bayfront.jpg" alt=""><img src="assets/hov/photo-harrys.jpg" alt=""><img src="assets/hov/hdg-cover.jpg" alt=""></div>
    </div>
  </header>

  <section class="section section--tight" aria-label="Xenia in numbers">
    <div class="wrap">
      <ul class="nums">${NUM.map(([n, v, t, h]) => `<li><a href="${h}"><b>${n}</b><span>${t}</span><i style="--w:${(v / 29 * 100).toFixed(1)}%"></i></a></li>`).join('')}</ul>
    </div>
  </section>

  <section class="section" id="story" aria-labelledby="story-h">
    <div class="wrap">
      ${head('story', 'Our story', 'Two decades of hospitality marketing, one personal agency.')}
      <ol class="trail">
        <li><img src="assets/work/gi-keywest-card.jpg" alt="Guest Insiders Key West card" loading="lazy" decoding="async"><p class="svc__n">The Florida Keys</p><h3>It starts with a card</h3><p>Founder Cheri Clark builds hotel card programs and promotions for shops, tours and restaurants, one concierge at a time.</p></li>
        <li><img src="assets/work/emeralds-brochure.jpg" alt="Emeralds International brochure" loading="lazy" decoding="async"><p class="svc__n">Names you know</p><h3>National brands and local shops</h3><p>Ron Jon Surf Shop, Fury Watersports, Emeralds International, museums and tourism operators, many for years on end.</p></li>
        <li><img src="assets/hov/drone-fort.jpg" alt="The Castillo in St. Augustine from above" loading="lazy" decoding="async"><p class="svc__n">Florida’s Historic Coast</p><h3>Xenia, based in St. Augustine</h3><p>That experience, now one agency for businesses that want a personal, coordinated approach to marketing.</p></li>
      </ol>
      <blockquote class="abq"><p>Your business is personal to you. It should be personal to your marketing agency, too.</p></blockquote>
    </div>
  </section>

''' + s[b:]
s = rep(s, "<article><h3>Project-based</h3>", "<article>${icon('doc', 'way-ico')}<h3>Project-based</h3>")
s = rep(s, "<article><h3>Monthly marketing management</h3>", "<article>${icon('chart', 'way-ico')}<h3>Monthly marketing management</h3>")
s = rep(s, "<article><h3>Full-service partnership</h3>", "<article>${icon('star', 'way-ico')}<h3>Full-service partnership</h3>")
wr('_tools/brief-pages.mjs', s)

# ---------- build: styles, questions ----------
s = rd('_tools/build.mjs')
if 'discount card engine' not in s:
    s = rep(s, "  if (file === 'questions.html') s = groupFaq(s);", """  // 12-23: the concierge discount card engine
  if (file === 'questions.html' && !s.includes('Concierge Engine')) s = s.replace(/(<div class="faq__item" data-new-faq><h3>What can you design for print\\?)/, '<div class="faq__item" data-new-faq><h3>How does the concierge discount card engine work?</h3><p>We design and print your discount card and place it in hotels. The concierge writes their name on the back and hands it to a guest. At the end of the month you count the cards and see who sent you business. <a href="branding.html#print">See the cards</a>.</p></div>\\n        $1');

  if (file === 'questions.html') s = groupFaq(s);""")
wr('_tools/build.mjs', s)

# ---------- site.js ----------
s = rd('js/site.js')
a = s.index('// ---------- sideline arrow'); b = s.index('// ---------- Osmium: black and white stars')
s = s[:a] + '''// ---------- sideline arrow: rides the middle of the screen as you scroll, and lights up the way it is level with ----------
(() => {
  document.querySelectorAll('[data-rail]').forEach((box) => {
    const rail = box.querySelector('.ways__rail');
    const items = [...box.querySelectorAll('.way')];
    if (!rail || !box.querySelector('.ways__arrow') || !items.length) return;
    let raf = 0, last = -1;
    const update = () => {
      raf = 0;
      const top = rail.getBoundingClientRect().top;
      const c = items.map((el) => { const r = el.getBoundingClientRect(); return r.top + r.height / 2 - top; });
      const y = Math.min(c[c.length - 1], Math.max(c[0], innerHeight * .52 - top));
      box.style.setProperty('--y', y.toFixed(1) + 'px');
      box.style.setProperty('--fill', y.toFixed(1) + 'px');
      let best = 0;
      c.forEach((v, i) => { if (Math.abs(v - y) < Math.abs(c[best] - y)) best = i; });
      if (best !== last) { last = best; items.forEach((el, i) => el.classList.toggle('is-active', i === best)); }
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(update); };
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    addEventListener('load', ask);
    update();
  });
})();

// ---------- Hospitality: "What would you like to fill?" the list on the left switches the picture and chart ----------
(() => {
  document.querySelectorAll('[data-fill]').forEach((box) => {
    const tabs = [...box.querySelectorAll('[role="tab"]')], panes = [...box.querySelectorAll('[role="tabpanel"]')];
    const go = (k, focus) => {
      tabs.forEach((t, i) => { t.setAttribute('aria-selected', i === k); t.tabIndex = i === k ? 0 : -1; });
      panes.forEach((p, i) => p.classList.toggle('is-on', i === k));
      if (focus) tabs[k].focus();
    };
    tabs.forEach((t, k) => {
      t.addEventListener('click', () => go(k));
      t.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') go(k); });
      t.addEventListener('keydown', (e) => {
        const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (d) { e.preventDefault(); go((k + d + tabs.length) % tabs.length, true); }
      });
    });
  });
})();

''' + s[b:]
wr('js/site.js', s)
