import pathlib, shutil
def edit(f, pairs):
    p = pathlib.Path(f); s = p.read_text(encoding='utf-8')
    for a, b in pairs:
        if b in s and a not in s: continue
        assert s.count(a) == 1, (f, a[:80], s.count(a))
        s = s.replace(a, b)
    p.write_text(s, encoding='utf-8'); print('edited', f)

# ---- header, sheet and footer: Portfolio becomes a dropdown ----
edit('_tools/parts.mjs', [
  ("export const V = '2026-12-23r';", "export const V = '2026-12-24a';"),
  ("""export const PRICING = [""", """export const PORTFOLIO = [
  ['portfolio.html', 'Websites'],
  ['multimedia.html', 'Multimedia'],
  ['print.html', 'Cards and brochures'],
  ['other-work.html', 'More work'],
];
export const PRICING = ["""),
  ("""  const inPricing = PRICING.some(([h]) => h === page);""", """  const inPricing = PRICING.some(([h]) => h === page);
  const inPortfolio = PORTFOLIO.some(([h]) => h === page);"""),
  ("""      <a href="portfolio.html"${cur('portfolio.html', page)}>Portfolio</a>
      <div class="dd${inPricing""", """      <div class="dd${inPortfolio ? ' is-here' : ''}"><button class="dd__btn" type="button" aria-expanded="false" aria-controls="dd-portfolio">Portfolio${CHEV}</button>
        <div class="dd__menu" id="dd-portfolio">${ddLinks(PORTFOLIO, page)}</div></div>
      <div class="dd${inPricing"""),
  ("""      <a href="portfolio.html"${cur('portfolio.html', page)}>Portfolio</a>
      <p class="sheet__h">Pricing</p>""", """      <p class="sheet__h">Portfolio</p>
      <div class="sheet__group">${ddLinks(PORTFOLIO, page)}</div>
      <p class="sheet__h">Pricing</p>"""),
  ("""<a href="portfolio.html">Portfolio</a><a href="prices.html">Prices</a>""",
   """<a href="portfolio.html">Portfolio: websites</a><a href="multimedia.html">Multimedia</a><a href="print.html">Cards and brochures</a><a href="other-work.html">More work</a><a href="prices.html">Prices</a>"""),
])

# ---- hospitality: industry links; about page ----
edit('_tools/brief-pages.mjs', [
  ("'Be the plan guests make the night before.', 'trolley', 'gi-prices.html',", "'Be the plan guests make the night before.', 'trolley', 'constellation.html',"),
  ("'City guides, editorial and visitor campaigns.', 'map', 'gi-prices.html',", "'City guides, editorial and visitor campaigns.', 'map', 'dining-guide.html',"),
  ("""<ul class="nums">""", """<ul class="nums nums--framed">"""),
  ("""<li><img src="assets/work/emeralds-brochure.jpg" alt="Emeralds International brochure" loading="lazy" decoding="async"><p class="svc__n">Names you know</p>""",
   """<li><div class="trail__logos" role="img" aria-label="Logos of Ron Jon Surf Shop, Fury Watersports and Emeralds International">${[['ron-jon', 1000, 496], ['fury', 1000, 585], ['emeralds', 1168, 604]].map(([k, w, h]) => `<span><img class="plogo__day" src="assets/clients/${k}.png" alt="" width="${w}" height="${h}" loading="lazy" decoding="async"><img class="plogo__night" src="assets/clients/${k}-night.png" alt="" width="${w}" height="${h}" loading="lazy" decoding="async"></span>`).join('')}</div><p class="svc__n">Names you know</p>"""),
  ("""<blockquote class="abq"><p>Your business is personal to you. It should be personal to your marketing agency, too.</p></blockquote>""",
   """<blockquote class="abq"><p><span class="abq__your">Your</span> business is personal to you. It should be personal to your marketing agency, too.</p></blockquote>"""),
  ("""${head('how', 'How we work', 'Your outsourced marketing department.', 'One project or your whole marketing program: pick the level that fits.')}""",
   """${head('how', 'How we work', 'One point of contact. <span class="muted">A network of specialists.</span>', 'One project or your whole marketing program: pick the level that fits.')}"""),
  ("""${icon('chart', 'way-ico')}<h3>Monthly marketing management</h3>""", """${icon('bars', 'way-ico')}<h3>Monthly marketing management</h3>"""),
  ("""<div class="ways__note"><h3>One point of contact. A network of specialists.</h3><p>""", """<div class="ways__note"><p>"""),
])
edit('_tools/parts.mjs', [
  ("""  chart: '<path d="M5 35h30M9 35V24M17 35V16M25 35V20M33 35V8"/>',""",
   """  chart: '<path d="M5 35h30M9 35V24M17 35V16M25 35V20M33 35V8"/>',
  bars: '<path d="M5 34h30"/><rect x="8" y="21" width="5" height="10" rx="1.5"/><rect x="15.5" y="14" width="5" height="17" rx="1.5"/><rect x="23" y="18" width="5" height="13" rx="1.5"/><rect x="30.5" y="8" width="5" height="23" rx="1.5"/>',"""),
])

# ---- portfolio: "Your website here" first, no eyebrow; ASC without the Questions page; HDG home = Guest Insiders home ----
edit('_tools/pages.mjs', [
  ("""['https://www.allsaintscarpentry.com/gallery', 'Gallery'], ['https://www.allsaintscarpentry.com/faq', 'Questions']]""",
   """['https://www.allsaintscarpentry.com/gallery', 'Gallery']]"""),
  ("""pages: [['index.html', 'Home'], ['dining-guide.html', 'The guide']""", """pages: [['https://guestinsiders.com/', 'Guest Insiders home'], ['dining-guide.html', 'The guide']"""),
  ("""<a class="proj__shot${k ? '' : ' is-on'}" data-slide href="${url}"${p.local ? '' : ' target="_blank" rel="noopener"'} aria-label="${p.name}: ${label}${p.local ? '' : ' (opens in a new tab)'}">
              <span class="proj__bar"><i></i><i></i><i></i><em>${p.local ? 'xenia · ' + label.toLowerCase() : url.replace(/^https:\\/\\/(www\\.)?/, '').replace(/\\/$/, '')}</em></span>""",
   """<a class="proj__shot${k ? '' : ' is-on'}" data-slide href="${url}"${/^https?:/.test(url) ? ' target="_blank" rel="noopener"' : ''} aria-label="${p.name}: ${label}${/^https?:/.test(url) ? ' (opens in a new tab)' : ''}">
              <span class="proj__bar"><i></i><i></i><i></i><em>${/^https?:/.test(url) ? url.replace(/^https:\\/\\/(www\\.)?/, '').replace(/\\/$/, '') : 'xenia · ' + label.toLowerCase()}</em></span>"""),
  ("""    <div class="wrap folio">${projects.map((p, k) => `""", """    <div class="wrap folio">
      <article class="proj proj--next frame" id="yours" data-border="floral" data-palette="coral-reef">
        ${examples()}
        <div class="proj__text"><h2>Your website here.</h2><p>Here is what we could build for a builder, a restaurant and bar, or a local service business. Yours gets added to this page when it launches.</p><a class="btn btn--primary" href="index.html#book">Start yours${ARROW}</a></div>
      </article>${projects.map((p, k) => `"""),
  ("""      </article>`).join('')}
      <article class="proj proj--next frame" id="yours" data-border="floral" data-palette="coral-reef">
        ${examples()}
        <div class="proj__text"><p class="eyebrow">Next</p><h2>Your website here.</h2><p>Here is what we could build for a builder, a restaurant and bar, or a local service business. Yours gets added to this page when it launches.</p><a class="btn btn--primary" href="index.html#book">Start yours${ARROW}</a></div>
      </article>
    </div>""", """      </article>`).join('')}
    </div>"""),
  ("""${pageHead('Portfolio', 'Websites and projects we\\'ve made.',""", """${pageHead('Portfolio · Websites', 'Websites and projects we\\'ve made.',"""),
])
for a, b in (('gi-global-1.jpg', 'hdg-1.jpg'), ('gi-global-1-720.jpg', 'hdg-1-720.jpg')):
    shutil.copyfile('assets/portfolio/' + a, 'assets/portfolio/' + b); print('copied', a, '->', b)

# ---- new pages in the build ----
edit('_tools/build.mjs', [
  ("import * as L from './legal.mjs';", "import * as L from './legal.mjs';\nimport * as F from './folio-pages.mjs';"),
  ("""// 12-23f: legal pages""", """// 12-24: the rest of the portfolio
page('multimedia.html', { title: 'Multimedia portfolio | Xenia', desc: 'Drone footage, TV and video, food and place photography, and murals by Xenia Agency.' }, F.multimedia());
page('print.html', { title: 'Cards, bar cards and brochures | Xenia', desc: 'Bar cards, concierge and QR cards, postcards and brochures designed and printed by Xenia Agency.' }, F.print());
page('other-work.html', { title: 'More work | Xenia', desc: 'Menus, holiday ads, gift certificates, magazine features, hotel letters and guides by Xenia Agency.' }, F.other());
// 12-23f: legal pages"""),
])

# ---- questions page ----
SPLIT = ' You can split a payment into at most 3 payments over 3 months. The first 3 months of a membership or plan are paid up front, so they can’t be split.'
edit('questions.html', [
  ("""    <div class="wrap">
      <p class="eyebrow">Questions</p>
      <h1>Questions clients ask first.</h1>
      <p class="lead">Short answers""", """    <div class="wrap">
      <h1>Questions clients ask first.</h1>
      <p class="lead qa-lead">Short answers"""),
  ("""enter the amount you're paying today along with your invoice number. <a href="invoice.html#card">See the card portal</a>.</p>""",
   """enter the amount you're paying today along with your invoice number.""" + SPLIT + """ <a href="invoice.html#card">See the card portal</a>.</p>"""),
  ("""<p>The ROAS figures on our pages are estimates for planning. Our ROAS promise comes with the <a href="prices.html#osmium">Osmium package</a>. <a href="advertising.html#roas">See estimated ROAS</a>.</p>""",
   """<p>The ROAS figures on our pages are estimates for planning. Every campaign we run is optimized for ROAS: we test the ads, measure what each one brings back and move your budget to the ones that return the most. Our ROAS promise comes with the <a href="prices.html#osmium">Osmium package</a>, on <a href="terms.html#roas">these terms</a>. <a href="advertising.html#roas">See estimated ROAS</a>.</p>"""),
  ("""<p>YouTube and Facebook ads, made, placed and measured. <a href="social-media.html">See social media</a>.</p>""",
   """<p>YouTube, Facebook and more. The platforms keep changing, so we go where your customers are. We make, place and measure the ads, and optimize them for ROAS. <a href="social-media.html">See social media</a>.</p>"""),
  ("""<p>Our own media: an insider city guide online and a printed dining guide in hotel rooms. <a href="advertising.html#gig">See our media</a> or the <a href="dining-guide.html">Historic Dining Guide</a>.</p></details>""",
   """<p>Our own media. The Guest Insiders Guide is an insider city guide online. The Historic Dining Guide is a printed, curated guide to the best local restaurants and spots in each city. <a href="advertising.html#gig">See our media</a> or the <a href="dining-guide.html">Historic Dining Guide</a>.</p></details>
            <details class="faq-q" id="q-who-hands-out-the-historic-dining-guide"><summary>Who hands out the Historic Dining Guide?<span class="faq-q__chev" aria-hidden="true"></span></summary><p>Mainly the hotel front desk and the concierge. They hand it to guests as a targeted, curated local guide for their city, right when the guest asks where to eat. It can also sit in hotel rooms and Airbnbs. <a href="dining-guide.html">See the guide</a>.</p></details>"""),
])
edit('_tools/build.mjs', [
  ("""['Which social media ads do you run?', 'YouTube and Facebook ads, made, placed and measured. <a href="social-media.html">See social media</a>.'],""",
   """['Which social media ads do you run?', 'YouTube, Facebook and more. The platforms keep changing, so we go where your customers are. We make, place and measure the ads, and optimize them for ROAS. <a href="social-media.html">See social media</a>.'],"""),
])
edit('_tools/legal.mjs', [
  ("""          <li><b>A yearly plan</b> can be set up case by case.</li>""", """          <li><b>A yearly plan</b> can be set up case by case.</li>
          <li><b>Split payments</b> can be at most 3 payments over 3 months. The first 3 months of a membership or plan are paid up front and can’t be split.</li>"""),
])

CSS = """
/* 1224a: hospitality goal cards (plain, twinkling gradient flash on hover) */
.fillx__list button { isolation: isolate; overflow: hidden; color: var(--ink); background: var(--surface, rgba(255,255,255,.7)); border: 1px solid var(--line, rgba(21,36,27,.16)); opacity: 1; transition: transform .25s cubic-bezier(.16,1,.3,1), color .2s, box-shadow .25s, border-color .2s; }
.fillx__list button::before { content: ""; position: absolute; inset: 0; z-index: -1; background: linear-gradient(110deg, #235269, #2f8072, #b9541a, #c99a3a, #235269); background-size: 300% 100%; opacity: 0; transition: opacity .25s; }
.fillx__list button::after { content: ""; position: absolute; inset: 0; z-index: -1; background: linear-gradient(110deg, transparent 35%, rgba(255,255,255,.4) 50%, transparent 65%); transform: translateX(-120%); pointer-events: none; }
.fillx__list button:is(:hover, :focus-visible) { color: #fff; border-color: transparent; }
.fillx__list button:is(:hover, :focus-visible)::before { opacity: 1; animation: fill-twinkle 2.4s linear infinite; }
.fillx__list button:is(:hover, :focus-visible)::after { transform: translateX(120%); transition: transform .8s cubic-bezier(.16,1,.3,1); }
.fillx__list button[aria-selected="true"] { box-shadow: 0 18px 34px -24px rgba(21,36,27,.6), 0 0 0 2px var(--bg), 0 0 0 4px #b9541a; }
@keyframes fill-twinkle { 0% { background-position: 0% 50%; filter: brightness(1); } 25% { filter: brightness(1.18); } 50% { background-position: 100% 50%; filter: brightness(1); } 75% { filter: brightness(1.18); } 100% { background-position: 0% 50%; filter: brightness(1); } }
[data-theme="dark"] .fillx__list button { background: rgba(255,255,255,.05); border-color: rgba(255,255,255,.14); }
@media (prefers-reduced-motion: reduce) { .fillx__list button:is(:hover, :focus-visible)::before { animation: none; } .fillx__list button::after { display: none; } }

/* 1224a: about page numbers in a frame, left-aligned figures */
.nums--framed { padding: clamp(18px, 3vw, 32px); border: 1px solid var(--line, rgba(21,36,27,.16)); border-radius: 18px; background: var(--surface, rgba(255,255,255,.5)); box-shadow: 0 24px 50px -40px rgba(21,36,27,.6); }
.nums--framed b { text-align: left; }
.nums--framed i { box-shadow: 0 0 0 1px rgba(21,36,27,.1); }
[data-theme="dark"] .nums--framed { background: rgba(255,255,255,.04); border-color: rgba(255,255,255,.14); }

/* 1224a: Names you know, three client logos */
.trail__logos { height: 210px; margin-bottom: 50px; border-radius: 16px; display: grid; grid-template-columns: repeat(3, 1fr); align-items: center; gap: 14px; padding: 18px; background: var(--surface, #fff); border: 1px solid var(--line, rgba(21,36,27,.14)); box-shadow: 0 26px 50px -34px rgba(21,36,27,.8); }
.trail__logos span { display: grid; place-items: center; }
.trail__logos img { max-width: 100%; max-height: 92px; width: auto; height: auto; object-fit: contain; }
[data-theme="dark"] .trail__logos { background: rgba(255,255,255,.05); border-color: rgba(255,255,255,.14); }
@media (max-width: 900px) { .trail__logos { margin-bottom: 18px; } }

/* 1224a: the personal quote, centered in a fancy frame; only "Your" carries the gradient */
.abq { margin: 56px auto 0; max-width: 820px; text-align: center; color: var(--ink); background: none; border: 1px solid rgba(136,113,90,.55); border-radius: 4px; outline: 1px solid rgba(136,113,90,.35); outline-offset: 7px; padding: clamp(30px, 4vw, 48px) clamp(24px, 5vw, 64px); position: relative; }
.abq::before, .abq::after { content: "❖"; position: absolute; left: 50%; transform: translateX(-50%); padding: 0 12px; background: var(--bg); color: #b9541a; font-size: 18px; line-height: 1; }
.abq::before { top: -10px; } .abq::after { bottom: -10px; }
.abq p { margin: 0 auto; max-width: 30ch; }
.abq__your { background: linear-gradient(90deg, #235269, #b9541a); -webkit-background-clip: text; background-clip: text; color: transparent; font-weight: 600; }
[data-theme="dark"] .abq__your { background-image: linear-gradient(90deg, #7fb6d0, #f0a066); }
.ways__note p { margin: 0; }

/* 1224a: questions page lead */
.qa-lead { font-size: clamp(20px, 2vw, 25px); color: var(--ink); text-decoration: underline; text-underline-offset: 6px; text-decoration-thickness: 1px; }

/* 1224a: portfolio galleries */
.gal { columns: 3 280px; column-gap: 18px; }
.gal__item { break-inside: avoid; margin: 0 0 18px; border-radius: 14px; overflow: hidden; background: var(--surface, #fff); border: 1px solid var(--line, rgba(21,36,27,.12)); box-shadow: 0 22px 44px -36px rgba(21,36,27,.7); transition: transform .2s cubic-bezier(.16,1,.3,1), box-shadow .2s; }
.gal__item:hover { transform: translateY(-3px); box-shadow: 0 28px 50px -34px rgba(21,36,27,.75); }
.gal__item img { display: block; width: 100%; height: auto; }
.gal__item figcaption { padding: 12px 14px 14px; font-size: 15px; line-height: 1.4; }
[data-theme="dark"] .gal__item { background: rgba(255,255,255,.04); border-color: rgba(255,255,255,.12); }
.gal + .with__all { display: inline-flex; margin-top: 6px; }
"""
for f in ('css/style.css', '_tools/round-1223.css'):
    p = pathlib.Path(f); s = p.read_text(encoding='utf-8')
    if '1224a:' not in s: p.write_text(s.rstrip() + '\n' + CSS, encoding='utf-8'); print('css', f)
