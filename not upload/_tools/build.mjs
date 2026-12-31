// Rebuilds the Xenia site structure (2026-12-20): new service, pricing and portfolio pages,
// the shared header (dropdowns) and footer on every page, and the version stamp.
// Run from the site folder: node "not upload/_tools/build.mjs"   (safe to run again)
import fs from 'fs';
import { V, head, header, footer, scripts, ARROW, brandMarquee } from './parts.mjs';
import * as P from './pages.mjs';
import * as B from './brief-pages.mjs';
import { groupFaq } from './faq-cats.mjs';
import { stepIcons } from './steps-icons.mjs';
import { realFbAd } from './real-fb.mjs';
import * as L from './legal.mjs';
import * as F from './folio-pages.mjs';

const read = (f) => fs.readFileSync(f, 'utf8');
const write = (f, s) => { fs.writeFileSync(f, s); console.log('wrote', f); };

// ---- blocks carried over from the old services page (kept unchanged) ----
const RET = 'not upload/_retired';
if (fs.existsSync('services.html') && read('services.html').includes('<!-- WEBSITES -->')) fs.renameSync('services.html', RET + '/services.html');   // only the OLD page; the new overview (12-22) stays
const old = read(RET + '/services.html');
const block = (marker) => {
  const a = old.indexOf(marker);
  const b = old.indexOf('</section>', a) + '</section>'.length;
  if (a < 0) throw new Error('missing ' + marker);
  // the old services page numbered its sections (01 ·, 03 ·); the stand-alone pages drop the number
  return old.slice(a, b).replace(/(<p class="eyebrow">)0\d · /g, '$1');
};
const webBlock = block('<!-- WEBSITES -->');
const adsBlock = realFbAd(block('<!-- ADS -->'));
const processBlock = stepIcons(block('<!-- PROCESS -->'));

// ---- new pages ----
const page = (file, meta, body, { kind = 'xenia', bodyClass = 'page', js = [] } = {}) =>
  write(file, `${head(meta)}
<body class="${bodyClass}">
${header(file)}

${body}

${footer(file, kind)}

${scripts(js)}
</body>
</html>
`);

page('seo.html', { title: 'SEO | Xenia', desc: 'Search engine optimization, web optimization and AI search for watersports, restaurants, boutiques, bars, coffee shops and hotels.' }, P.seo());
page('advertising.html', { title: 'Advertising | Xenia', desc: 'Get placed in local magazines: ad placement, public relations, direct mail and our own Guest Insiders Guide and Historic Dining Guide.' }, P.advertising());
page('production.html', { title: 'Production | Xenia', desc: 'TV spots, ads and print runs produced in-house, and every step of your funnel tuned for growth.' }, P.production(processBlock));
page('branding.html', { title: 'Branding | Xenia', desc: 'Logos, colours, menus, print production and multimedia: drone, photography, motion graphics and graffiti.' }, P.branding());
page('social-media.html', { title: 'Social media | Xenia', desc: 'YouTube and Facebook ads made, placed and measured, with estimated ROAS by type of business.' }, P.socialMedia(adsBlock), { bodyClass: 'page page--services' });
page('graphic-design.html', { title: 'Graphic design | Xenia', desc: 'Menus, brochures, flyers, promotions, logos, custom design, ads that convert, social media posts and rack cards.' }, P.graphicDesign());
page('web-design.html', { title: 'Web design | Xenia', desc: 'Websites designed, built and kept up to date, ready for Google and AI search.' }, P.webDesign(webBlock), { bodyClass: 'page page--services' });
page('services.html', { title: 'Services | Xenia', desc: 'Marketing strategy, branding, websites, SEO and AI search, social media, advertising, content, print, direct mail, email, PR and hospitality marketing.' }, B.services());
page('hospitality.html', { title: 'Hospitality and tourism marketing | Xenia', desc: 'Marketing that moves guests: reach visitors before they arrive, during their stay and after they leave. 20+ years of hospitality marketing in St. Augustine, Florida.' }, B.hospitality());
page('about.html', { title: 'About | Xenia', desc: 'Xenia was founded by Cheri Clark, with more than 20 years of hospitality marketing in Florida. Xenia, Guest Insiders Guide and Florida Concierge Club.' }, B.about());
page('partners.html', { title: 'Partners | Xenia', desc: 'Our integration partners, Guest Insiders city guides and the Florida Concierge Club: three prongs for happier guests.' }, P.partners());
page('portfolio.html', { title: 'Portfolio | Xenia', desc: 'Websites and projects by Xenia: History Illustrations, All Saints Carpentry, the Guest Insiders Guide and more.' }, P.portfolio(), { js: ['js/borders.js'] });
page('invoice.html', { title: 'Pay your invoice | Xenia', desc: 'Pay your Xenia invoice online, and see what goes into a website price.' }, P.invoice('godaddy'));
// 12-24: the rest of the portfolio
page('multimedia.html', { title: 'Multimedia portfolio | Xenia', desc: 'Drone footage, TV and video, food and place photography, and murals by Xenia Agency.' }, F.multimedia());
page('case-studies.html', { title: 'Case studies | Xenia', desc: 'Xenia case studies: Diamonds International, Ron Jon Surf Shop, Emeralds International, Key West Concierge, All Saints Carpentry, History Illustrations and Tango Mango.' }, F.cases());
page('print.html', { title: 'Cards and guides | Xenia', desc: 'Bar cards, concierge and QR cards, postcards, brochures and guides designed and printed by Xenia Agency.' }, F.print());
page('other-work.html', { title: 'More work | Xenia', desc: 'Menus, holiday ads, gift certificates, magazine features, hotel letters and guides by Xenia Agency.' }, F.other());
// 12-23f: legal pages, linked from every footer
page('privacy.html', { title: 'Privacy policy | Xenia', desc: 'What the Xenia Agency website collects, why, and what you can ask us to do with it.' }, L.privacy());
page('terms.html', { title: 'Terms of use | Xenia', desc: 'The terms for using the Xenia Agency website, and what our prices, estimates and ROAS promise mean.' }, L.terms());
page('accessibility.html', { title: 'Accessibility | Xenia', desc: 'How the Xenia Agency website works for people who use screen readers, keyboards or zoom, and how to get help.' }, L.accessibility());
// backup page for later: QuickBooks instead of GoDaddy Payments. Not linked anywhere and not indexed.
page('invoice-quickbooks.html', { title: 'Pay your invoice | Xenia', desc: 'Pay your Xenia invoice online with QuickBooks.', noindex: true }, P.invoice('quickbooks'));

// ---- existing pages: new header and footer, new version stamp ----
const swapChrome = (s, file, kind) => {
  s = s.replace(/<header class="nav" id="nav">[\s\S]*?<\/header>/, header(file));
  s = s.replace(/<footer class="footer">[\s\S]*?<\/footer>/, footer(file, kind));
  s = s.replace(/\?v=2026-12-\d\d[a-z]?/g, '?v=' + V);
  return s;
};
const addScript = (s, src) => s.includes(src) ? s : s.replace(/<script src="js\/site\.js/, `<script src="${src}?v=${V}" defer></script>\n<script src="js/site.js`);

const existing = { 'index.html': 'xenia', 'prices.html': 'xenia', 'gi-prices.html': 'gi', 'questions.html': 'xenia', 'xray.html': 'xenia', 'dining-guide.html': 'gi', 'constellation.html': 'gi' };
for (const [file, kind] of Object.entries(existing)) {
  let s = swapChrome(read(file), file, kind);

  if (file === 'index.html') {
    // 12-25h: the Emeralds case shows their logo and two real photos of the store
    s = s.replace(/<img class="case__img" src="assets\/hov\/emeralds-brochure\.jpg"[^>]*>/, `<div class="case__media"><div class="case__logo"><img class="plogo__day" src="assets/clients/emeralds.png" alt="Emeralds International logo" loading="lazy" decoding="async"><img class="plogo__night" src="assets/clients/emeralds-night.png" alt="Emeralds International logo" loading="lazy" decoding="async"></div><div class="case__photos"><img src="assets/work/emeralds-store.webp" alt="An Emeralds International shopping bag outside the store in Key West" width="960" height="720" loading="lazy" decoding="async"><img src="assets/work/emeralds-workbench.webp" alt="The jeweler\'s workbench inside Emeralds International" width="960" height="720" loading="lazy" decoding="async"></div></div>`);
    // 12-24c: the brand carousel in the metrics band comes from BRANDS in parts.mjs
    s = s.replace(/<!--brands-->[\s\S]*?<!--\/brands-->/, `<!--brands-->${brandMarquee()}<!--/brands-->`);
    // 12-22 briefing: search title and description, the agency pitch and the three brands
    s = s.replace(/<title>[^<]*<\/title>/, '<title>Xenia | Full-Service Marketing and Hospitality Advertising | St. Augustine, FL</title>')
      .replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="Xenia offers web design, branding, digital advertising, social media, print production and hospitality marketing in St. Augustine, Florida.">');
    if (!s.includes('id="emeralds"')) s = s.replace('  <section class="section" id="ai"', `  <section class="section" id="emeralds" aria-labelledby="emeralds-h">
    <div class="wrap case">
      <div class="section-head">
        <p class="eyebrow">Case study · Emeralds International, Key West</p>
        <h2 id="emeralds-h">We put the cards in your hand. <span class="muted">All you have to do is play them.</span></h2>
      </div>
      <div class="case__grid">
        <img class="case__img" src="assets/hov/emeralds-brochure.jpg" alt="Emeralds International brochure ad" loading="lazy" decoding="async">
        <dl class="case__steps">
          <div><dt>The challenge</dt><dd>On Duval Street, foot traffic can be all a business needs, until a recession hits. For a jewelry shop, relying on walk-ins alone can be a fatal mistake.</dd></div>
          <div><dt>Before us</dt><dd>A 10%-off card, placed at the back of the international airport while it was under construction. Thousands printed. Zero customers.</dd></div>
          <div><dt>What we made</dt><dd>New cards, each with its own key, made by hand by the thousands. Bring the card into Emeralds that month, use the key, and get a 1 in 3 chance to win a replica Mel Fisher coin.</dd></div>
          <div><dt>The result</dt><dd><b>More than 100 first-time customers</b> from the first promotion. Doors full. All they had to do was make the sale.</dd></div>
        </dl>
      </div>
      <p class="fine">Work delivered through Guest Insiders, now handled by Xenia. <a href="partners.html#clients">See our clients</a>.</p>
    </div>
  </section>

  <section class="section" id="ai"`);
    if (!s.includes('id="agency"')) s = s.replace('  <section class="section" id="ai"', `  <section class="section" id="agency" aria-labelledby="agency-h">
    <div class="wrap agency">
      <div class="section-head">
        <p class="eyebrow">Creative marketing, meaningful connections</p>
        <h2 id="agency-h">Big ideas. Personal service. <span class="muted">One agency.</span></h2>
      </div>
      <div class="agency__text">
        <p class="lead">Your business, our expertise.</p>
        <p>You focus on your business and your guests. We bring strategy, creativity, advertising and design under one roof, and coordinate every detail from concept to completion, backed by more than two decades of hospitality marketing.</p>
        <p><b>Think of us as your outsourced marketing department.</b></p>
        <div class="btn-row"><a class="btn btn--primary" href="services.html">Explore our services${ARROW}</a><a class="btn btn--line" href="hospitality.html">Hospitality marketing</a></div>
      </div>
    </div>
  </section>

  <section class="section" id="brands" aria-labelledby="brands-h">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow">Three brands, one mission</p>
        <h2 id="brands-h">Your three-brand advantage.</h2>
      </div>
      ${B.BRANDS()}
    </div>
  </section>

  <section class="section" id="ai"`);
    s = s.replace('href="services.html#websites"><span class="with__n">01', 'href="web-design.html"><span class="with__n">01')
      .replace('href="xray.html"><span class="with__n">03', 'href="social-media.html"><span class="with__n">03');
    s = s.replace(/<a class="with__all" href="services\.html">See everything we make[\s\S]*?<\/a>/,
      `<ul class="chips chips--links" aria-label="Our services">${[['seo.html', 'SEO'], ['advertising.html', 'Advertising'], ['production.html', 'Production'], ['branding.html', 'Branding'], ['social-media.html', 'Social media'], ['graphic-design.html', 'Graphic design'], ['web-design.html', 'Web design']].map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul>`);
    // contact form, Meerkat-style band: big heading, one column, flat fields
    s = s.replace(/<div class="section-head">\s*<p class="eyebrow">Join us<\/p>[\s\S]*?<\/div>\s*<!-- FORMSPREE/,
      `<div class="book__head">
        <h2 id="book-h">Join us</h2>
        <p class="book__sub">Schedule a personalized consulting call.</p>
        <p class="book__lead">Tell us what you need and we&rsquo;ll reply by email, or <span class="book__cal" data-cal>schedule on our calendar</span>.</p>
      </div>
      <!-- FORMSPREE`);
    s = s.replace(/<label class="check"><input type="checkbox" name="need" value="Website">[\s\S]*?<p class="field__error" id="f-need-err"/,
      ['Web design', 'SEO', 'Advertising', 'Social media', 'Branding', 'Graphic design', 'Production', 'Ad design', 'Hospitality marketing', 'Guest Insiders Guide'].map((n) => `<label class="check"><input type="checkbox" name="need" value="${n}"><span>${n}</span></label>`).join('\n          ') + '\n          <p class="field__error" id="f-need-err"');
  }

  if (file === 'prices.html' && !s.includes('invoice.html#web-costs')) {
    s = s.replace('<p class="price-note">Advertising in a Guest Insiders city guide?',
      `<p class="price-note">Building a website? <a href="invoice.html#web-costs">See the web design cost breakdown</a>: hosting, design fee, platform, SEO and funnel.</p>\n      <p class="price-note">Advertising in a Guest Insiders city guide?`);
  }

  // 12-22: the Osmium card carries the ROAS promise (the invoice page is the only other place it appears)
  if (file === 'prices.html' && !s.includes('Our ROAS promise')) {
    s = s.replace(/<p class="price-guarantee">[\s\S]*?<\/p>/, '<p class="price-guarantee"><b>Our ROAS promise.</b> “We will beat your current ROAS or we return the fee.” <small class="promise__fine">Same kind of ads you run now, current ROAS up to 6× online or 3× in print, measured from your ads dashboard. <a href="terms.html#roas">Terms apply</a>.</small></p>');
  }

  // 12-22: borders only on the portfolio. Take the old frame and its script off the GI price sheet.
  if (file === 'gi-prices.html' && s.includes('data-bid="gi-prices"')) {
    s = s.replace(/\n    <div class="frame frame--gi"[^>]*>/, '');
    const open = s.indexOf('<section class="section" aria-label="Guest Insiders price sheet">');
    const close = s.indexOf('\n    </div>\n    </div>\n  </section>', open);
    if (close > 0) s = s.slice(0, close) + s.slice(close + '\n    </div>'.length);
    s = s.replace(/<script src="js\/borders\.js[^"]*" defer><\/script>\n/, '');
  }

  if (file === 'questions.html' && !s.includes('data-new-faq')) {
    const faqs = [
      ['What does SEO cost?', 'It\'s personal: it depends on where you want backlinks and how strong your advertising plan is, so we set it with you on the first or second call. <a href="seo.html">See SEO</a>.'],
      ['Are your ROAS numbers guaranteed?', 'The ROAS figures on our pages are estimates for planning. Our ROAS promise comes with the <a href="prices.html#osmium">Osmium package</a>. <a href="advertising.html#roas">See estimated ROAS</a>.'],
      ['How does direct mail work?', 'Postcards cost 18¢ per mailing, printing and postage included, for runs of 10,000 or more. Any other quantity is priced by quote. <a href="advertising.html#mail">See direct mail</a>.'],
      ['Where can you place my ad?', 'In local publications, on trolley tours and on social media. <a href="advertising.html#placement">See ad placement</a>.'],
      ['What are the Guest Insiders Guide and the Historic Dining Guide?', 'Our own media: an insider city guide online and a printed dining guide in hotel rooms. <a href="advertising.html#gig">See our media</a> or the <a href="dining-guide.html">Historic Dining Guide</a>.'],
      ['Do you make TV commercials?', 'Yes. We produce TV spots, ads and print runs in-house. <a href="production.html">See production</a>.'],
      ['Do you shoot drone video and photos?', 'Yes, along with motion graphics and graffiti murals. <a href="branding.html#multimedia">See multimedia</a>.'],
      ['What can you design for print?', 'Menus, brochures, flyers, promotions, logos, rack cards, custom design and ads that convert. <a href="graphic-design.html">See graphic design</a>.'],
      ['Which social media ads do you run?', 'YouTube, Facebook and more. The platforms keep changing, so we go where your customers are. We make, place and measure the ads, and optimize them for ROAS. <a href="social-media.html">See social media</a>.'],
      ['How much does a website cost?', 'Design starts at $500 for the first page and $95 for each page after it, and hosting with your domain starts at $250 a year. <a href="invoice.html#web-costs">See the web design cost breakdown</a>.'],
      ['How do I pay my invoice?', 'Online, from our <a href="invoice.html">Pay your invoice</a> page.'],
      ['Can I see your work?', 'Yes, every site and project is on our <a href="portfolio.html">portfolio</a>.'],
    ];
    s = s.replace(/(<div class="faq">[\s\S]*?)(\n      <\/div>\n    <\/div>\n  <\/section>)/, (m, a, b) => a + '\n' + faqs.map(([q, ans]) => `        <div class="faq__item" data-new-faq><h3>${q}</h3><p>${ans}</p></div>`).join('\n') + b);
  }

  // 12-23: the concierge discount card engine
  if (file === 'questions.html' && !s.includes('Concierge Engine')) s = s.replace(/(<div class="faq__item" data-new-faq><h3>What can you design for print\?)/, '<div class="faq__item" data-new-faq><h3>How does the concierge discount card engine work?</h3><p>We design and print your discount card and place it in hotels. The concierge writes their name on the back and hands it to a guest. At the end of the month you count the cards and see who sent you business. <a href="branding.html#print">See the cards</a>.</p></div>\n        $1');

  if (file === 'questions.html') s = groupFaq(s);

  write(file, s);
}

// any leftover links to anchors of the old (retired) services page; services.html itself is the new overview (12-22)
for (const f of fs.readdirSync('.').filter((f) => f.endsWith('.html'))) {
  const s = read(f);
  if (/services\.html#(websites|ads|print|process|cards)\b/.test(s)) console.log('WARNING: services.html still linked in', f);
}

// 12-22: the site lives at xenia-agency.com. Canonical + og:url on every public page, and a sitemap.
const SITE = 'https://xenia-agency.com/';
const hidden = ['private.html', 'invoice-quickbooks.html'];
const pub = fs.readdirSync('.').filter((f) => f.endsWith('.html') && !hidden.includes(f) && !read(f).includes('name="robots" content="noindex"'));
for (const f of pub) {
  let s = read(f);
  const url = SITE + (f === 'index.html' ? '' : f);
  s = s.replace(/\n<link rel="canonical"[^>]*>|\n<meta property="og:url"[^>]*>/g, '');
  s = s.replace(/(<meta name="description"[^>]*>)/, `$1\n<link rel="canonical" href="${url}">\n<meta property="og:url" content="${url}">`);
  fs.writeFileSync(f, s);
}
fs.writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pub.map((f) => `  <url><loc>${SITE + (f === 'index.html' ? '' : f)}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log('canonical + sitemap:', pub.length, 'pages');

// 12-25i: width/height on images and font preloads (needs Python with Pillow)
import { execFileSync } from 'node:child_process';
console.log(execFileSync('python', ['-I', 'not upload/_tools/post-1225i.py'], { encoding: 'utf8' }).trim());
