# Round 1224c: case studies page, Cards and guides, Key West Concierge under Fury, hotel brands,
# brand carousels (home + partners), home metrics band, 3D icon backdrops.
import re
T = 'not upload/_tools/'
def edit(f, pairs):
    s = open(f, encoding='utf8').read()
    for a, b in pairs:
        if b in s and a not in s: continue
        assert s.count(a) == 1, (f, a[:80], s.count(a))
        s = s.replace(a, b)
    open(f, 'w', encoding='utf8', newline='\n').write(s)

# ---------- parts.mjs ----------
BRANDS_JS = r'''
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
  ['key-west-quest', 'Key West Quest', 'Key West', ''],
  ['courtyard', 'Courtyard by Marriott', 'Key West', 'https://courtyard.marriott.com/'],
  ['marriott', 'Marriott', 'Hotels', 'https://www.marriott.com/'],
  ['hyatt', 'Hyatt', 'Hotels', 'https://www.hyatt.com/'],
  ['hilton', 'Hilton', 'Hotels and resorts', 'https://www.hilton.com/'],
  ['hilton-garden-inn', 'Hilton Garden Inn', 'Hotels', 'https://www.hilton.com/en/hilton-garden-inn/'],
  ['embassy-suites', 'Embassy Suites', 'Hotels', 'https://www.hilton.com/en/embassy/'],
  ['holiday-inn', 'Holiday Inn', 'Hotels', 'https://www.ihg.com/holidayinn/'],
  [null, 'Best Western', 'Hotels', 'https://www.bestwestern.com/'],
  [null, 'IHG Hotels & Resorts', 'Hotels', 'https://www.ihg.com/'],
  [null, 'Hampton by Hilton', 'Hotels', 'https://www.hilton.com/en/hampton/'],
  [null, 'Renaissance Hotels', 'Hotels', 'https://renaissance-hotels.marriott.com/'],
];
export const HOTELS = BRANDS.filter((b) => /Hotels|Key West$/.test(b[2]) || b[0] === 'courtyard');
export const btile = ([f, name], alt = '') => f
  ? `<span class="btile"><img src="assets/partners/brands/${f}.png" alt="${alt}" loading="lazy" decoding="async"></span>`
  : `<span class="btile btile--txt">${name}</span>`;
// a moving strip of brand tiles; rev = runs the other way
export const brandMarquee = (rev = false) => `<div class="pmarq pmarq--brands${rev ? ' pmarq--rev' : ''}" aria-hidden="true"><div class="pmarq__track">${[...BRANDS, ...BRANDS].map((b) => btile(b)).join('')}</div></div>`;
'''
edit(T + 'parts.mjs', [
    ("export const V = '2026-12-24b';", "export const V = '2026-12-24c';"),
    ("  ['portfolio.html', 'Websites'],\n  ['multimedia.html', 'Multimedia'],\n  ['print.html', 'Cards and brochures'],",
     "  ['portfolio.html', 'Websites'],\n  ['case-studies.html', 'Case studies'],\n  ['multimedia.html', 'Multimedia'],\n  ['print.html', 'Cards and guides'],"),
    ('<a href="portfolio.html">Portfolio: websites</a><a href="multimedia.html">Multimedia</a><a href="print.html">Cards and brochures</a>',
     '<a href="portfolio.html">Portfolio: websites</a><a href="case-studies.html">Case studies</a><a href="multimedia.html">Multimedia</a><a href="print.html">Cards and guides</a>'),
])
s = open(T + 'parts.mjs', encoding='utf8').read()
if 'export const BRANDS' not in s:
    open(T + 'parts.mjs', 'a', encoding='utf8', newline='\n').write(BRANDS_JS)

# ---------- about: Fury -> Key West Concierge under Fury ----------
edit(T + 'brief-pages.mjs', [
    ('aria-label="Logos of Ron Jon Surf Shop, Fury Watersports and Emeralds International">${[[\'ron-jon\', 1000, 496], [\'fury\', 1000, 585], [\'emeralds\', 1168, 604]]',
     'aria-label="Logos of Ron Jon Surf Shop, Key West Concierge and Emeralds International">${[[\'ron-jon\', 1000, 496], [\'key-west-concierge\', 799, 156], [\'emeralds\', 1168, 604]]'),
    ('<p>Ron Jon Surf Shop, Fury Watersports, Emeralds International, museums and tourism operators, many for years on end.</p>',
     '<p>Ron Jon Surf Shop, Key West Concierge under Fury, Diamonds International, Emeralds International, hotel brands, museums and tourism operators, many for years on end.</p>'),
])

# ---------- partners ----------
P = T + 'pages.mjs'
edit(P, [
    ("import { ARROW, OUT, cta, pageHead, icon, show, roas, GUARANTEE, engineBand } from './parts.mjs';",
     "import { ARROW, OUT, cta, pageHead, icon, show, roas, GUARANTEE, engineBand, HOTELS, btile, brandMarquee } from './parts.mjs';"),
    ('  <div class="pmarq" aria-hidden="true"><div class="pmarq__track">${[...PARTNERS, ...PARTNERS].map(plogo).join(\'\')}</div></div>\n',
     '  <div class="pmarq" aria-hidden="true"><div class="pmarq__track">${[...PARTNERS, ...PARTNERS].map(plogo).join(\'\')}</div></div>\n  ${brandMarquee(true)}\n'),
    ('<a class="tp__link" href="index.html#emeralds">Read the case study${ARROW}</a>',
     '<a class="tp__link" href="case-studies.html#emeralds">Read the case study${ARROW}</a>'),
    ("<article>${clogo('fury', 'Fury')}<p class=\"svc__n\">Fury Watersports</p><h3>20+ years of steady promotion</h3><p>Hotel card distribution and routine marketing, year after year: the steady, consistent work that keeps big names in front of visitors.</p><a class=\"tp__link\" href=\"advertising.html\">Advertising${ARROW}</a></article>",
     "<article><a href=\"https://www.keywestconcierge.com/\" target=\"_blank\" rel=\"noopener\" aria-label=\"Key West Concierge website\">${clogo('key-west-concierge', 'Key West Concierge')}</a><p class=\"svc__n\">Key West Concierge · under Fury</p><h3>20+ years of steady promotion</h3><p>Hotel card distribution and routine marketing, year after year, for Key West Concierge, the main concierge hiring branch of Fury.</p><a class=\"tp__link\" href=\"case-studies.html#kwc\">Read the case study${ARROW}</a><a class=\"tp__link\" href=\"https://www.keywestconcierge.com/\" target=\"_blank\" rel=\"noopener\">keywestconcierge.com${OUT}</a></article>"),
    ('      <p class="fine">Work delivered through Guest Insiders, now handled by Xenia under our holding company’s policy.</p>`)}',
     '      <a class="with__all" href="case-studies.html">See all case studies${ARROW}</a>\n      <p class="fine">Work delivered through Guest Insiders, now handled by Xenia under our holding company’s policy.</p>`)}'),
    ("  ${sec('logos', 'Platforms we work with', `${PARTNERS.length} platforms, one guest experience.`, `\n      <ul class=\"plogos\">",
     "  ${sec('logos', 'Who we work with', `Hotels, Key West partners and ${PARTNERS.length} stay platforms. <span class=\"muted\">One guest experience.</span>`, `\n      <h3 class=\"plogos__h\">Hotel brands and Key West partners</h3>\n      <ul class=\"plogos plogos--brands\">${HOTELS.map((b) => `\n        <li>${b[3] ? `<a href=\"${b[3]}\" target=\"_blank\" rel=\"noopener\">` : '<div>'}${btile(b, b[0] ? b[1] : '')}<b>${b[1]}</b><span>${b[2]}</span>${b[3] ? '</a>' : '</div>'}</li>`).join('')}\n      </ul>\n      <h3 class=\"plogos__h\">Stay platforms</h3>\n      <ul class=\"plogos\">"),
    # portfolio: the case study block now points to its own page
    ('''      <p class="eyebrow">Case studies</p>
      <h2 id="cases-h">More case studies are on the way. <span class="muted">Start with Emeralds International in Key West.</span></h2>
      <a class="with__all" href="index.html#emeralds">Read the Emeralds case study${ARROW}</a>''',
     '''      <p class="eyebrow">Case studies</p>
      <h2 id="cases-h">Seven clients, real results. <span class="muted">Like a website under $1,000 that landed two $50,000 jobs.</span></h2>
      <a class="with__all" href="case-studies.html">Read the case studies${ARROW}</a>'''),
])

# ---------- folio: rename + case studies page ----------
F = T + 'folio-pages.mjs'
edit(F, [
    ("export const print = () => page('Portfolio · Print', 'Cards, bar cards and brochures.',",
     "export const print = () => page('Portfolio · Cards and guides', 'Cards, bar cards and guides.',"),
])
CASES = r'''

// 12-24c: case studies, one section per client, each with its type of business
const CASES = [
  { id: 'diamonds', name: 'Diamonds International', type: 'Jewelry', where: 'Key West', logo: 'assets/partners/brands/diamonds-international.png',
    h: 'A client for the long run.', text: 'Diamonds International trusts us with their marketing in Key West, season after season.',
    stats: [['10 yrs', 'Average client retention, together with Ron Jon Surf Shop']] },
  { id: 'ron-jon', name: 'Ron Jon Surf Shop', type: 'Surf retail', where: 'Florida', logo: 'assets/clients/ron-jon.png', night: true, site: 'https://www.ronjonsurfshop.com/',
    h: '20+ years of hotel marketing.', text: 'We have placed their cards in hotels and run their everyday marketing for more than two decades.',
    stats: [['20+ yrs', 'Hotel card placement and everyday marketing']] },
  { id: 'emeralds', name: 'Emeralds International', type: 'Jewelry', where: 'Key West', logo: 'assets/clients/emeralds.png', night: true, site: 'https://emeraldsinternational.com/',
    h: 'Zero customers to 100+ new ones.', steps: [
      ['The challenge', 'On Duval Street, foot traffic can be all a business needs, until a recession hits. For a jewelry shop, relying on walk-ins alone can be a fatal mistake.'],
      ['Before us', 'A 10%-off card, placed at the back of the international airport while it was under construction. Thousands printed. Zero customers.'],
      ['What we made', 'New cards, each with its own key, made by hand by the thousands. Bring the card into Emeralds that month, use the key, and get a 1 in 3 chance to win a replica Mel Fisher coin.'],
      ['The result', '<b>More than 100 first-time customers</b> from the first promotion. Doors full. All they had to do was make the sale.']],
    stats: [['100+', 'First-time customers from one promotion']] },
  { id: 'kwc', name: 'Key West Concierge', sub: 'under Fury', type: 'Watersports and concierge', where: 'Key West', logo: 'assets/clients/key-west-concierge.png', night: true, site: 'https://www.keywestconcierge.com/',
    h: '20+ years of steady promotion.', text: 'Hotel card distribution and routine marketing, year after year, for Key West Concierge, the main concierge hiring branch of Fury.',
    stats: [['20+ yrs', 'Hotel cards and routine marketing']] },
  { id: 'carpentry', name: 'All Saints Carpentry', type: 'Construction', where: 'St. Augustine', logo: 'assets/partners/brands/all-saints-carpentry.png', site: 'https://www.allsaintscarpentry.com/', roi: true,
    h: 'A website under $1,000. Two $50,000 jobs.', text: 'We updated their website for less than $1,000. It landed them two $50,000 construction jobs: about 100 times what the site cost.',
    stats: [['Under $1k', 'What the updated website cost'], ['2 × $50k', 'Construction jobs it landed'], ['~100×', 'Return on the website']],
    more: ['portfolio.html#carpentry', 'See the website'] },
  { id: 'history', name: 'History Illustrations', type: 'Art and history publishing', where: 'Florida', logo: 'assets/partners/brands/history-illustrations.png', site: 'https://www.historyillustrations.com/',
    h: 'An updated website for illustrated Florida history.', text: 'We updated their website: illustrated booklets on Florida history, sold in Florida museums, historic attractions and gift shops, with wholesale ordering and art licensing.',
    more: ['portfolio.html#history', 'See the website'] },
  { id: 'tango-mango', name: 'Tango Mango', sub: 'restaurant group', type: 'Restaurant group', where: 'Florida',
    h: 'Marketing for a restaurant group.', text: 'Tango Mango restaurant group works with us to bring visitors and locals to their tables.' },
];
const host = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
const caseLogo = (c) => c.logo
  ? (c.night ? `<img class="plogo__day" src="${c.logo}" alt="${c.name} logo" loading="lazy" decoding="async"><img class="plogo__night" src="${c.logo.replace('.png', '-night.png')}" alt="${c.name} logo" loading="lazy" decoding="async">`
    : `<img src="${c.logo}" alt="${c.name} logo" loading="lazy" decoding="async">`)
  : `<span class="cs__word">${c.name}</span>`;
const caseSec = (c) => `
  <section class="section section--tight cs${c.roi ? ' cs--roi' : ''}" id="${c.id}" aria-labelledby="${c.id}-h">
    <div class="wrap cs__grid">
      <div class="cs__logo">${caseLogo(c)}</div>
      <div class="cs__body">
        <p class="cs__type"><span class="cs__chip">${c.type}</span> ${c.where}${c.roi ? ' <span class="cs__chip cs__chip--roi">Return on investment</span>' : ''}</p>
        <h2 id="${c.id}-h">${c.name}${c.sub ? ` <span class="muted">${c.sub}</span>` : ''}</h2>
        <h3>${c.h}</h3>
        ${c.text ? `<p>${c.text}</p>` : ''}${c.steps ? `
        <dl class="case__steps">${c.steps.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>` : ''}${c.stats ? `
        <ul class="cs__stats">${c.stats.map(([b, t]) => `<li><b>${b}</b><span>${t}</span></li>`).join('')}</ul>` : ''}
        <p class="cs__links">${c.more ? `<a class="tp__link" href="${c.more[0]}">${c.more[1]}${ARROW}</a>` : ''}${c.site ? `<a class="tp__link" href="${c.site}" target="_blank" rel="noopener">${host(c.site)}${OUT}</a>` : ''}</p>
      </div>
    </div>
  </section>`;
export const cases = () => `<main id="main">
  ${pageHead('Portfolio · Case studies', 'Real clients. Real results.', 'Jewelers, surf shops, watersports, builders, artists and restaurants: what we made for each, and what it brought in.', `<nav class="cs__nav" aria-label="Case studies">${CASES.map((c) => `<a href="#${c.id}"><b>${c.name}</b><span>${c.type}</span></a>`).join('')}</nav>`)}
${CASES.map(caseSec).join('\n')}

  <section class="section section--tight"><div class="wrap"><p class="fine">Results from individual clients and promotions; yours depend on your offer, market and season. Earlier work was delivered through Guest Insiders, now handled by Xenia.</p></div></section>

  ${cta('Be our next case study.')}
</main>`;
'''
s = open(F, encoding='utf8').read()
if 'export const cases' not in s:
    s = s.replace("import { ARROW, cta, pageHead } from './parts.mjs';", "import { ARROW, OUT, cta, pageHead } from './parts.mjs';")
    open(F, 'w', encoding='utf8', newline='\n').write(s + CASES)

# ---------- build.mjs ----------
edit(T + 'build.mjs', [
    ("import { V, head, header, footer, scripts, ARROW } from './parts.mjs';", "import { V, head, header, footer, scripts, ARROW, brandMarquee } from './parts.mjs';"),
    ("page('print.html', { title: 'Cards, bar cards and brochures | Xenia', desc: 'Bar cards, concierge and QR cards, postcards and brochures designed and printed by Xenia Agency.' }, F.print());",
     "page('case-studies.html', { title: 'Case studies | Xenia', desc: 'Xenia case studies: Diamonds International, Ron Jon Surf Shop, Emeralds International, Key West Concierge, All Saints Carpentry, History Illustrations and Tango Mango.' }, F.cases());\npage('print.html', { title: 'Cards and guides | Xenia', desc: 'Bar cards, concierge and QR cards, postcards, brochures and guides designed and printed by Xenia Agency.' }, F.print());"),
    ("  if (file === 'index.html') {\n",
     "  if (file === 'index.html') {\n    // 12-24c: the brand carousel in the metrics band comes from BRANDS in parts.mjs\n    s = s.replace(/<!--brands-->[\\s\\S]*?<!--\\/brands-->/, `<!--brands-->${brandMarquee()}<!--/brands-->`);\n"),
])

# ---------- index.html: metrics band in the middle ----------
METRICS = '''  <section class="section" id="metrics" aria-labelledby="metrics-h">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow">Metrics that matter</p>
        <h2 id="metrics-h">Two decades in, our clients stay. <span class="muted">The numbers behind it.</span></h2>
      </div>
      <ul class="metrics">
        <li><b>2002</b><span>In business since</span></li>
        <li><b>10 yrs</b><span>Average client retention, Ron Jon Surf Shop and Diamonds International</span></li>
        <li><b>25+ yrs</b><span>Experience on our leadership team</span></li>
      </ul>
      <p class="metrics__h">Brands we work with</p>
      <!--brands--><!--/brands-->
      <a class="with__all" href="case-studies.html">Read the case studies<svg class="arrow" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 6h8M5.5 2.5 9 6l-3.5 3.5"/></svg></a>
    </div>
  </section>

  <section class="section" id="design" aria-labelledby="design-h">'''
s = open('index.html', encoding='utf8').read()
if 'id="metrics"' not in s:
    assert s.count('  <section class="section" id="design" aria-labelledby="design-h">') == 1
    s = s.replace('  <section class="section" id="design" aria-labelledby="design-h">', METRICS)
    s = s.replace('<a href="https://emeraldsinternational.com/" target="_blank" rel="noopener">Visit Emeralds International</a> or <a href="partners.html#clients">see our clients</a>.',
                  '<a href="https://emeraldsinternational.com/" target="_blank" rel="noopener">Visit Emeralds International</a> or <a href="case-studies.html">read all our case studies</a>.')
    open('index.html', 'w', encoding='utf8', newline='\n').write(s)

# ---------- CSS ----------
CSS = '''
/* 1224c: brand tiles and carousels, metrics band, case studies, 3D icon backdrops */
.pmarq + .pmarq { border-top: 0; }
.pmarq--rev .pmarq__track { animation-direction: reverse; animation-duration: 60s; }
.pmarq--brands .pmarq__track { gap: 18px; }
.btile { display: grid; place-items: center; flex: none; height: 72px; min-width: 120px; padding: 8px 18px; border-radius: 14px; background: #fff; border: 1.7px solid #1d3341; box-shadow: 5px 6px 0 0 rgba(47, 106, 134, .22); }
.btile img, .pmarq__track .btile img { height: 50px; width: auto; max-width: 150px; object-fit: contain; filter: none; opacity: 1; }
.btile--txt { font: 600 17px/1.1 var(--font-display); color: #1d3341; white-space: nowrap; }
.pmarq--brands { padding: 18px 0 24px; }
[data-theme="dark"] .btile { border-color: #fffefb; box-shadow: 5px 6px 0 0 rgba(224, 120, 42, .35); }
.plogos__h { font: 500 22px/1.2 var(--font-display); margin: 8px 0 16px; }
.plogos--brands { margin-bottom: 36px; }
.plogos--brands li > :is(a, div) { display: grid; justify-items: center; gap: 6px; color: inherit; text-decoration: none; }
.plogos--brands .btile { margin-bottom: 8px; box-shadow: 4px 5px 0 0 rgba(47, 106, 134, .22); }
.metrics { list-style: none; margin: 0 0 40px; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
.metrics li { display: grid; gap: 10px; align-content: start; padding: clamp(22px, 3vw, 34px); border-radius: 18px; background: var(--glass); border: 1.7px solid var(--ink); box-shadow: 6px 7px 0 0 rgba(47, 106, 134, .25); }
.metrics b { font: 400 clamp(48px, 6vw, 76px)/1 var(--font-display); background: linear-gradient(90deg, #2f6a86, #e0782a); -webkit-background-clip: text; background-clip: text; color: transparent; }
.metrics span { font-size: 17px; line-height: 1.4; color: var(--muted); }
.metrics__h { font: 500 20px/1.2 var(--font-display); margin: 0 0 4px; }
[data-theme="dark"] .metrics li { box-shadow: 6px 7px 0 0 rgba(224, 120, 42, .3); }
@media (max-width: 760px) { .metrics { grid-template-columns: 1fr; } }
.cs__nav { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 22px; }
.cs__nav a { display: grid; gap: 2px; padding: 10px 14px; border-radius: 12px; border: 1.7px solid var(--ink); background: var(--glass); box-shadow: 4px 5px 0 0 rgba(47, 106, 134, .22); color: var(--ink); text-decoration: none; transition: transform .15s cubic-bezier(.16, 1, .3, 1); }
.cs__nav a:hover { transform: translate(-1px, -2px); } .cs__nav b { font-size: 15px; } .cs__nav span { font-size: 13px; color: var(--muted); }
.cs__grid { display: grid; grid-template-columns: minmax(0, 300px) minmax(0, 1fr); gap: clamp(24px, 4vw, 56px); align-items: start; }
.cs__logo { display: grid; place-items: center; aspect-ratio: 4 / 3; padding: 22px; border-radius: 18px; background: #fffefb; border: 1.7px solid #1d3341; box-shadow: 6px 7px 0 0 rgba(47, 106, 134, .25); }
.cs__logo img { width: 100%; height: 100%; object-fit: contain; }
.cs__word { font: 500 30px/1.1 var(--font-display); color: #1d3341; text-align: center; }
[data-theme="dark"] .cs__logo { background: rgba(255, 255, 255, .06); border-color: #fffefb; box-shadow: 6px 7px 0 0 rgba(224, 120, 42, .3); } [data-theme="dark"] .cs__word { color: #f1f4ea; }
.cs__type { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin: 0 0 12px; font-size: 15px; color: var(--muted); }
.cs__chip { display: inline-block; padding: 4px 10px; border-radius: 10px; border: 1.7px solid var(--ink); background: var(--glass); color: var(--ink); font-weight: 600; box-shadow: 3px 4px 0 0 rgba(47, 106, 134, .22); }
.cs__chip--roi { color: #fff; border-color: transparent; background: linear-gradient(90deg, #235269, #b9541a); }
.cs__body h2 { margin: 0 0 6px; } .cs__body h3 { font: 500 clamp(22px, 2.4vw, 28px)/1.25 var(--font-display); margin: 0 0 12px; } .cs__body > p { max-width: 62ch; }
.cs__stats { list-style: none; padding: 0; margin: 18px 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 14px; }
.cs__stats li { display: grid; gap: 6px; padding: 16px 18px; border-radius: 14px; border: 1px solid var(--glass-line); background: var(--glass); }
.cs__stats b { font: 400 clamp(30px, 3.4vw, 42px)/1 var(--font-display); background: linear-gradient(90deg, #2f6a86, #e0782a); -webkit-background-clip: text; background-clip: text; color: transparent; }
.cs__stats span { font-size: 15px; color: var(--muted); }
.cs--roi .cs__stats li { border: 1.7px solid var(--ink); box-shadow: 5px 6px 0 0 rgba(224, 120, 42, .3); }
.cs__links { display: flex; flex-wrap: wrap; gap: 18px; } .cs .case__steps { margin: 14px 0; }
.cs + .cs .cs__grid { padding-top: clamp(28px, 4vw, 48px); border-top: 1px solid var(--glass-line); }
@media (max-width: 760px) { .cs__grid { grid-template-columns: 1fr; } .cs__logo { max-width: 320px; } }
/* 3D backdrop under the location and event icons (industries and the guest-journey pins), like keywestconcierge.com */
.ind { grid-template-columns: 58px 1fr; }
.ind__art { box-sizing: border-box; width: 56px; height: 56px; padding: 6px; opacity: 1; border: 1.7px solid #1d3341; border-radius: 12px; background: #fffefb; box-shadow: 4px 5px 0 0 rgba(47, 106, 134, .28); }
.ind__art > * { opacity: .75; } .ind__art .f.o { opacity: .4; }
[data-theme="dark"] .ind__art { filter: none; border-color: #fffefb; box-shadow: 4px 5px 0 0 rgba(224, 120, 42, .35); }
.inds--fill .ind__art { background: rgba(255, 255, 255, .12); border-color: rgba(255, 255, 255, .75); box-shadow: 4px 5px 0 0 rgba(0, 0, 0, .25); }
.inds--fill .ind__art > * { opacity: 1; }
.jr__pin { border: 1.7px solid #1d3341; box-shadow: 5px 6px 0 0 rgba(47, 106, 134, .3); }
[data-theme="dark"] .jr__pin { border-color: #fffefb; box-shadow: 5px 6px 0 0 rgba(224, 120, 42, .35); }
'''
for f in ('css/style.css', T + 'round-1223.css'):
    s = open(f, encoding='utf8').read()
    if '/* 1224c:' not in s: open(f, 'a', encoding='utf8', newline='\n').write(CSS)
print('ok')
