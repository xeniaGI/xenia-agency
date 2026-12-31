import pathlib, re
def edit(f, pairs):
    p = pathlib.Path(f); s = p.read_text(encoding='utf-8')
    for a, b in pairs:
        if b in s and a not in s: continue          # already done
        assert s.count(a) == 1, (f, a[:70], s.count(a))
        s = s.replace(a, b)
    p.write_text(s, encoding='utf-8'); print('edited', f)

OUT = '<svg class="arrow" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3M4 3h5v5"/></svg>'
ARR = '<svg class="arrow" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 6h8M5.5 2.5 9 6l-3.5 3.5"/></svg>'

# ---- shared header and footer ----
edit('_tools/parts.mjs', [
  ("export const V = '2026-12-23o';", "export const V = '2026-12-23p';"),
  ("""  ['services.html', 'All services'],
  ['seo.html', 'SEO'],
  ['advertising.html', 'Advertising'],""", """  ['services.html', 'All services'],
  ['advertising.html', 'Advertising'],"""),
  ("""  ['web-design.html', 'Web design'],
];""", """  ['web-design.html', 'Web design'],
  ['seo.html', 'SEO'],
];"""),
  # main nav: Services, Hospitality, Partners, Portfolio, Pricing, About, Questions
  ("""        <div class="dd__menu" id="dd-services">${ddLinks(SERVICES, page)}</div></div>
      <div class="dd${inPricing ? ' is-here' : ''}"><button class="dd__btn" type="button" aria-expanded="false" aria-controls="dd-pricing">Pricing${CHEV}</button>
        <div class="dd__menu" id="dd-pricing">${ddLinks(PRICING, page)}</div></div>
      <a href="hospitality.html"${cur('hospitality.html', page)}>Hospitality</a>
      <a href="portfolio.html"${cur('portfolio.html', page)}>Portfolio</a>
      <a href="partners.html"${cur('partners.html', page)}>Partners</a>
      <a href="about.html\"""", """        <div class="dd__menu" id="dd-services">${ddLinks(SERVICES, page)}</div></div>
      <a href="hospitality.html"${cur('hospitality.html', page)}>Hospitality</a>
      <a href="partners.html"${cur('partners.html', page)}>Partners</a>
      <a href="portfolio.html"${cur('portfolio.html', page)}>Portfolio</a>
      <div class="dd${inPricing ? ' is-here' : ''}"><button class="dd__btn" type="button" aria-expanded="false" aria-controls="dd-pricing">Pricing${CHEV}</button>
        <div class="dd__menu" id="dd-pricing">${ddLinks(PRICING, page)}</div></div>
      <a href="about.html\""""),
  ("""      <div class="sheet__group">${ddLinks(SERVICES, page)}</div>
      <p class="sheet__h">Pricing</p>
      <div class="sheet__group">${ddLinks(PRICING, page)}</div>
      <a href="hospitality.html"${cur('hospitality.html', page)}>Hospitality marketing</a>
      <a href="portfolio.html"${cur('portfolio.html', page)}>Portfolio</a>
      <a href="partners.html"${cur('partners.html', page)}>Partners</a>
""", """      <div class="sheet__group">${ddLinks(SERVICES, page)}</div>
      <a href="hospitality.html"${cur('hospitality.html', page)}>Hospitality marketing</a>
      <a href="partners.html"${cur('partners.html', page)}>Partners</a>
      <a href="portfolio.html"${cur('portfolio.html', page)}>Portfolio</a>
      <p class="sheet__h">Pricing</p>
      <div class="sheet__group">${ddLinks(PRICING, page)}</div>
"""),
  ("""<div><h3>Studio</h3><a href="prices.html">Prices</a><a href="gi-prices.html">Guest Insiders prices</a><a href="invoice.html">Pay your invoice</a><a href="portfolio.html">Portfolio</a><a href="hospitality.html">Hospitality</a><a href="partners.html">Partners</a><a href="about.html">About</a>""",
   """<div><h3>Studio</h3><a href="hospitality.html">Hospitality</a><a href="partners.html">Partners</a><a href="portfolio.html">Portfolio</a><a href="prices.html">Prices</a><a href="gi-prices.html">Guest Insiders prices</a><a href="invoice.html">Pay your invoice</a><a href="about.html">About</a>"""),
  ("""<div class="footer__fine"><span>&copy; 2026 Xenia Agency</span>${globe}</div>""",
   """<div class="footer__fine"><span>&copy; 2026 Xenia Agency</span><nav class="footer__law" aria-label="Legal"><a href="privacy.html">Privacy</a><a href="terms.html">Terms</a><a href="accessibility.html">Accessibility</a></nav>${globe}</div>"""),
  ("""alt="Guest Insiders Guide" loading="lazy"></a>
      </div>""", """alt="Guest Insiders Guide" loading="lazy"></a>
        <a class="footer__logo footer__logo--fcc" href="partners.html#three" aria-label="Florida Concierge Club"><img class="logo__img--day" src="logo/fcc-logo.png" width="900" height="300" alt="Florida Concierge Club" loading="lazy"><img class="logo__img--night" src="logo/fcc-logo-light.png" width="900" height="300" alt="Florida Concierge Club" loading="lazy"></a>
      </div>"""),
  ("""<b>Our ROAS promise:</b> “We will beat your current ROAS or we return the fee.”</p>""",
   """<b>Our ROAS promise:</b> “We will beat your current ROAS or we return the fee.” <a href="terms.html#roas">Terms apply</a>.</p>"""),
])

# ---- three brands (generated pages + the hand-kept home page) ----
GI_OLD = 'href="gi-prices.html">Guest Insiders prices${ARROW}</a></article>'
edit('_tools/brief-pages.mjs', [
  (GI_OLD, 'href="https://guestinsidersguide.com" target="_blank" rel="noopener">See the guide${OUT}</a></article>'),
  ('<p>A paid membership, like a local attractions association, connecting local businesses', '<p>Connecting local businesses'),
  ('href="partners.html">Our partners${ARROW}</a></article>', 'href="index.html#book">Join the club${ARROW}</a></article>'),
])
s = pathlib.Path('_tools/brief-pages.mjs').read_text(encoding='utf-8')
if not re.search(r'import \{[^}]*\bOUT\b', s):
    s = re.sub(r"import \{([^}]*)\} from './parts.mjs';", lambda m: "import {" + m.group(1).rstrip() + ", OUT } from './parts.mjs';", s, 1)
    pathlib.Path('_tools/brief-pages.mjs').write_text(s, encoding='utf-8'); print('OUT imported')
edit('index.html', [
  ('href="gi-prices.html">Guest Insiders prices' + ARR + '</a></article>', 'href="https://guestinsidersguide.com" target="_blank" rel="noopener">See the guide' + OUT + '</a></article>'),
  ('<p>A paid membership, like a local attractions association, connecting local businesses', '<p>Connecting local businesses'),
  ('href="partners.html">Our partners' + ARR + '</a></article>', 'href="index.html#book">Join the club' + ARR + '</a></article>'),
  ('<p class="fine">Work delivered through Guest Insiders, now handled by Xenia. <a href="https://emeraldsinternational.com/"',
   '<p class="fine">Results from one client and one promotion; yours depend on your offer and season. Work delivered through Guest Insiders, now handled by Xenia. <a href="https://emeraldsinternational.com/"'),
  ('          <p class="form__status" role="status" aria-live="polite" hidden></p></div>',
   '          <p class="form__status" role="status" aria-live="polite" hidden></p>\n          <p class="form__legal">We use your details only to reply and set up your call. No texts and no mailing list unless you ask. See our <a href="privacy.html">privacy policy</a>.</p></div>'),
])

# ---- advertising slide 4, partners wording, portfolio note ----
edit('_tools/pages.mjs', [
  ("""{ img: 'assets/work/gi-sta-street.jpg', piece: true, alt: 'A Guest Insiders Guide St. Augustine promotion: Find places locals love', title: 'Feature it in our media.'""",
   """{ img: 'assets/work/gig-phone.jpg', alt: 'The Guest Insiders Guide on a phone: Things to do, Food and drink, Tours and attractions, Beaches and water adventures', title: 'Feature it in our media.'"""),
  ("${sec('logos', 'Integration partners',", "${sec('logos', 'Platforms we work with',"),
  ('<p class="plogos__cta">Logos belong to their owners. Want your platform listed?',
   '<p class="plogos__cta">Names and logos belong to their owners and show the platforms we work with, not an endorsement. Want your platform listed?'),
  ("""    </div>
  </section>

  ${cta('Build the next one with us.')}""", """    </div>
  </section>

  <section class="section section--tight" id="cases" aria-labelledby="cases-h">
    <div class="wrap folio-note">
      <p class="eyebrow">Case studies</p>
      <h2 id="cases-h">More case studies are on the way. <span class="muted">Start with Emeralds International in Key West.</span></h2>
      <a class="with__all" href="index.html#emeralds">Read the Emeralds case study${ARROW}</a>
    </div>
  </section>

  ${cta('Build the next one with us.')}"""),
])

# ---- GI prices: "See the guide" at the top ----
edit('gi-prices.html', [
  ('<div class="pain__copy">\n        <p class="eyebrow">Guest Insiders price sheet</p>',
   '<div class="pain__copy">\n        <a class="btn btn--line gi-top" href="https://guestinsidersguide.com" target="_blank" rel="noopener">See the guide' + OUT + '</a>\n        <p class="eyebrow">Guest Insiders price sheet</p>'),
])

# ---- prices: ROAS promise terms ----
edit('prices.html', [
  ('<p class="price-guarantee"><b>Our ROAS promise.</b> “We will beat your current ROAS or we return the fee.”</p>',
   '<p class="price-guarantee"><b>Our ROAS promise.</b> “We will beat your current ROAS or we return the fee.” <a href="terms.html#roas">Terms apply</a>.</p>'),
])
edit('_tools/build.mjs', [
  ("""'<p class="price-guarantee"><b>Our ROAS promise.</b> “We will beat your current ROAS or we return the fee.”</p>'""",
   """'<p class="price-guarantee"><b>Our ROAS promise.</b> “We will beat your current ROAS or we return the fee.” <a href="terms.html#roas">Terms apply</a>.</p>'"""),
  ("import { realFbAd } from './real-fb.mjs';", "import { realFbAd } from './real-fb.mjs';\nimport * as L from './legal.mjs';"),
  ("""// backup page for later""", """// 12-23f: legal pages, linked from every footer
page('privacy.html', { title: 'Privacy policy | Xenia', desc: 'What the Xenia Agency website collects, why, and what you can ask us to do with it.' }, L.privacy());
page('terms.html', { title: 'Terms of use | Xenia', desc: 'The terms for using the Xenia Agency website, and what our prices, estimates and ROAS promise mean.' }, L.terms());
page('accessibility.html', { title: 'Accessibility | Xenia', desc: 'How the Xenia Agency website works for people who use screen readers, keyboards or zoom, and how to get help.' }, L.accessibility());
// backup page for later"""),
])

# ---- slideshows pause while pointed at or focused (WCAG 2.2.2) ----
edit('js/site.js', [
  ("""    let i = 0, timer = 0, seen = false;""", """    let i = 0, timer = 0, seen = false, held = false;"""),
  ("""if (!still && seen) timer = setInterval(() => show(i + 1), ms); };""", """if (!still && seen && !held) timer = setInterval(() => show(i + 1), ms); };"""),
  ("""    new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) show(i); run(); }, { threshold: .3 }).observe(box);""",
   """    new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) show(i); run(); }, { threshold: .3 }).observe(box);
    // pause while pointed at or focused, so nobody has to chase a moving slide
    const hold = (on) => () => { held = on; run(); };
    box.addEventListener('mouseenter', hold(true)); box.addEventListener('mouseleave', hold(false));
    box.addEventListener('focusin', hold(true)); box.addEventListener('focusout', (e) => { if (!box.contains(e.relatedTarget)) hold(false)(); });"""),
])

CSS = """
/* 1223f: legal links, FCC footer logo, GI top button, portfolio note, form consent, legal pages */
.footer__law { display: inline-flex; flex-wrap: wrap; gap: 4px 16px; }
.footer__law a { color: inherit; text-decoration: underline; text-underline-offset: 3px; min-height: 24px; display: inline-flex; align-items: center; }
.footer__logo--fcc img { height: 40px; }
.gi-top { margin-bottom: 22px; }
.folio-note { max-width: 760px; }
.folio-note h2 { margin-bottom: 18px; }
.form__legal { margin: 14px 0 0; font-size: 14px; color: var(--muted, inherit); max-width: 560px; }
.form__legal a { color: inherit; text-decoration: underline; text-underline-offset: 3px; }
.legal { max-width: 760px; }
.legal__date { font-size: 14px; opacity: .75; margin: 0 0 28px; }
.legal__part { margin: 0 0 34px; }
.legal__part h2 { font-size: clamp(22px, 2.4vw, 28px); margin: 0 0 12px; }
.legal__part ul { margin: 0; padding-left: 1.2em; display: grid; gap: 8px; }
.legal__part p { margin: 0 0 10px; }
@media (max-width: 759px) { .footer__logo--fcc img { height: 34px; } }
"""
for f in ('css/style.css', '_tools/round-1223.css'):
    p = pathlib.Path(f); s = p.read_text(encoding='utf-8')
    if '1223f:' not in s: p.write_text(s.rstrip() + '\n' + CSS, encoding='utf-8'); print('css', f)
