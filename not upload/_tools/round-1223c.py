import re, io
from PIL import Image
rd=lambda p:open(p,encoding='utf-8',newline='').read()
def wr(p,s): open(p,'w',encoding='utf-8',newline='').write(s)
def sub(s,a,b,n=1):
    assert s.count(a)>=1,('missing',a[:80]); return s.replace(a,b) if n==0 else s.replace(a,b,n)
# logo: "AGENCY" centred under the name; the originals stay
for a,b in (('xenia-logo','xenia-agency'),('xenia-logo-light','xenia-agency-light')):
    im=Image.open(f'logo/{a}.png').convert('RGBA'); w,h=im.size
    strip=im.crop((0,258,w,h)); al=strip.getchannel('A'); cols=[x for x in range(w) if al.crop((x,0,x+1,strip.height)).getbbox()]
    gap=[(cols[i+1]-cols[i],cols[i+1]) for i in range(len(cols)-1)]; g,x0=max(gap); x1=cols[-1]+1; print(a,'gap',g,'AGENCY',x0,x1,'left',cols[0])
    word=im.crop((x0,258,x1,h)); im.paste((0,0,0,0),(0,258,w,h)); c=(cols[0]+x1)//2; im.paste(word,(c-(x1-x0)//2,258)); im.save(f'logo/{b}.png',optimize=True)

p='_tools/parts.mjs'; s=rd(p)
s=s.replace('Xenia Creative Agency','Xenia Agency').replace('logo/xenia-logo-light.png','logo/xenia-agency-light.png').replace('logo/xenia-logo.png','logo/xenia-agency.png').replace("2026-12-23i","2026-12-23j")
s=sub(s,'<a class="btn btn--primary btn--lg" href="index.html#book">Join us${ARROW}</a>\n    </div>\n  </section>`;','<a class="btn btn--primary btn--grad btn--lg" href="index.html#book">Join us${ARROW}</a>\n    </div>\n  </section>`;')
wr(p,s)

p='_tools/pages.mjs'; s=rd(p)
s=s.replace('Xenia Creative Agency','Xenia Agency').replace('logo/xenia-logo-light.png','logo/xenia-agency-light.png').replace('logo/xenia-logo.png','logo/xenia-agency.png')
# advertising
s=re.sub(r'<li class="chips__exp">([^<]*?) \(exp\)</li>',r'<li>\1</li>',s)
s=s.replace('<ul class="chips chips--list">\n          <li>Trolley','<ul class="chips chips--list chips--places">\n          <li>Trolley')
s=re.sub(r'\n\s*<p class="fine">A sample list while our placement.*?</p>','',s)
a=s.index('export const advertising'); b=s.index('export const socialMedia'); ad=s[a:b]
band=re.search(r"\n  \$\{engineBand\(.*?\)\}\n",ad)[0]
ad=ad.replace(band,'')
ad=sub(ad,'  <section class="section mag"',band.strip('\n')+'\n\n  <section class="section mag"')
ad=sub(ad,"img: 'assets/work/hdg-inside.jpg', piece: true, alt: 'Inside the Historic Dining Guide: restaurants, their stories and a street map', title: 'Get covered.'","img: 'assets/work/local-magazines.jpg', alt: 'Covers of three local magazines: Jacksonville Magazine, The Restaurant Times and Loving Our Town Saint Augustine', title: 'Get covered.'")
ad=sub(ad,'Any other quantity is priced by quote.','<b class="hl-quote">Any other quantity is priced by quote.</b>')
ad=sub(ad,'Return on ad spend: dollars in for every dollar spent.','<span class="ul-grad">Return on ad spend: dollars in for every dollar spent.</span>')
ad=sub(ad,'`<main id="main">','`<main id="main" class="is-slow">')
ad=ad.rstrip(); assert ad.endswith('</main>`;') or print(ad[-200:])
ad=re.sub(r'</main>`;',"</main>`.replaceAll('data-slides=\"3400\"', 'data-slides=\"5400\"');",ad,1)+'\n\n'
s=s[:a]+ad+s[b:]
# partners: every platform links to its own site
sites=dict(l.split() for l in '''airbnb https://www.airbnb.com/
anytime-booking https://anytimebooking.eu/
avantio https://www.avantio.com/
beds24 https://beds24.com/
cloudbeds https://www.cloudbeds.com/
escapia https://www.escapia.com/
guesty https://www.guesty.com/
homhero https://homhero.com.au/
hospitable https://hospitable.com/
host-tools https://hosttools.com/
hostaway https://www.hostaway.com/
hosteeva https://www.hosteeva.com/
hostex https://hostex.io/
hosthub https://hosthub.com/
hostify https://hostify.com/
lodgify https://www.lodgify.com/
mews https://www.mews.com/
octorate https://www.octorate.com/
ownerrez https://www.ownerrez.com/
rent-manager https://www.rentmanager.com/
rentlio https://rentl.io/
smily https://www.smily.com/
stayntouch https://www.stayntouch.com/
streamline https://www.streamlinevrs.com/
supercontrol https://www.supercontrol.co.uk/
tokeet https://www.tokeet.com/
track https://trackhospitality.com/
uplisting https://www.uplisting.io/
zeevou https://zeevou.com/'''.split('\n')); assert len(sites)==29
s=sub(s,'const plogo = (','const PSITE = {\n'+''.join(f"  '{k}': '{v}',\n" for k,v in sites.items())+'};\nconst plogo = (')
s=sub(s,'<li>${plogo(p)}<b>${p[0]}</b><span>${p[2]}</span></li>','<li><a href="${PSITE[p[1]]}" target="_blank" rel="noopener">${plogo(p)}<b>${p[0]}</b><span>${p[2]}</span></a></li>')
s=sub(s,'''${clogo('emeralds', 'Emeralds International')}<p class="svc__n">''','''<a href="https://emeraldsinternational.com/" target="_blank" rel="noopener" aria-label="Emeralds International website">${clogo('emeralds', 'Emeralds International')}</a><p class="svc__n">''')
s=sub(s,'Read the case study${ARROW}</a></article>','Read the case study${ARROW}</a><a class="tp__link" href="https://emeraldsinternational.com/" target="_blank" rel="noopener">emeraldsinternational.com${OUT}</a></article>')
# web design: bed and breakfasts
bnb='''  <section class="section" id="bnb" aria-labelledby="bnb-h">
    <div class="wrap split split--flip bnb">
      <div class="split__text">
        <p class="eyebrow">For bed and breakfasts</p>
        <h2 id="bnb-h">Fill your rooms with direct bookings. <span class="muted">Your inn, your guests, your own website.</span></h2>
        <ul class="rows">
          <li><span class="rows__name">Book direct</span><p>Guests check dates and reserve on your site, connected to the <a href="partners.html#logos">booking platform</a> you already run.</p></li>
          <li><span class="rows__name">Every room</span><p>A page for each room, with its photos, bed, view and what breakfast looks like.</p></li>
          <li><span class="rows__name">Local guide</span><p>Where to eat and what to do nearby, from our <a href="gi-prices.html">Guest Insiders</a> city guides, so guests picture the whole stay.</p></li>
          <li><span class="rows__name">Be found</span><p>Set up for Google, Google Maps and AI search, for travelers looking for a place with character. <a href="seo.html">See SEO</a>.</p></li>
        </ul>
        <a class="btn btn--primary btn--grad btn--lg" href="index.html#book">Plan your inn’s website${ARROW}</a>
      </div>
      <figure class="split__visual">
        <div class="browser" role="img" aria-label="Example website for a bed and breakfast, with a booking bar and three rooms">
          <div class="browser__bar"><i></i><i></i><i></i><span class="browser__url">marigoldhouseinn.com</span></div>
          <div class="bnb__page">
            <div class="bnb__hero"><img src="assets/work/bnb-bayfront.jpg" alt="" width="1200" height="750" loading="lazy" decoding="async"><p><small>Bed and breakfast · St. Augustine</small><strong>Wake up to the bay.</strong></p></div>
            <div class="bnb__book"><span><small>Arrive</small>Fri, Mar 12</span><span><small>Leave</small>Sun, Mar 14</span><span><small>Guests</small>2 adults</span><em>Check rooms</em></div>
            <ul class="bnb__rooms"><li><b>Bay Room</b>King bed · balcony</li><li><b>Garden Room</b>Queen bed · courtyard</li><li><b>Lighthouse Suite</b>King bed · sitting room</li></ul>
          </div>
        </div>
        <figcaption class="fine">Example design. Marigold House is a made-up inn.</figcaption>
      </figure>
    </div>
  </section>

'''
s=sub(s,'  ${webBlock}\n\n','  ${webBlock}\n\n'+bnb)
wr(p,s)

p='_tools/brief-pages.mjs'; s=rd(p)
s=sub(s,"'star', 'web-design.html'],","'star', 'web-design.html#bnb'],")
s=sub(s,"'Exclusive guest offers'], 'print-concierge-card'","'Exclusive guest offers'], 'hotel-embassy-suites'")
a=s.index('      <div class="jr">${JOURNEY'); b=s.index('    </div>\n  </section>',a)
s=s[:a]+'''      <div class="journey" data-route>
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
      <p class="fine">Hotel photo: <a href="https://commons.wikimedia.org/wiki/File:Embassy_Suites_by_Hilton_Orlando_International_Drive_Convention_Center_-_exterior_view.jpg" target="_blank" rel="noopener">Nielsoncaetanosalmeron</a>, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>, cropped.</p>
'''+s[b:]
wr(p,s)

# home page taglines + Emeralds link, hand-kept pages: coloured Join us
s=rd('index.html')
if 'class="tagband"' not in s:
    i=s.index('  <!-- AI: why the site has to be built'); 
    s=s[:i]+'''  <section class="section section--tight" aria-label="Our promise">
    <div class="wrap"><p class="tagband">Your next customer is closer than you think.</p></div>
  </section>

'''+s[i:]
    s=sub(s,'<p class="eyebrow">Design with us</p>','<p class="tagline cta-grad">From concept to customer.</p>\n        <p class="eyebrow">Design with us</p>')
    s=sub(s,'<a href="partners.html#clients">See our clients</a>','<a href="https://emeraldsinternational.com/" target="_blank" rel="noopener">Visit Emeralds International</a> or <a href="partners.html#clients">see our clients</a>')
wr('index.html',s)
import glob
for f in glob.glob('*.html'):
    s=rd(f); t=re.sub(r'(<h2 id="cta-h">.*?</h2>\s*)<a class="btn btn--primary btn--lg"',r'\1<a class="btn btn--primary btn--grad btn--lg"',s,flags=re.S)
    if t!=s: wr(f,t); print('cta',f)
w=Image.open('assets/hov/drone-bayfront.jpg').convert('RGB'); print(w.size); w.save('assets/work/bnb-bayfront.jpg',quality=86)

css='''
/* ===== 12-23, evening round ===== */
/* every small blue header: one size (25px, 22px on phones) */
:root { --blue-h: 25px; } @media (max-width: 759px) { :root { --blue-h: 22px; } }
.eyebrow, .svc__n, .tp__n, .case__steps dt, .way__n, .seo-cat h4, .roas figcaption, .sheet__h { font-size: var(--blue-h); line-height: 1.15; }
.eyebrow { margin-bottom: 14px; }
.gi-card .card__num { font-size: 20px; font-weight: 700; line-height: 1.25; letter-spacing: 0; color: var(--ink); }

/* the house gradient, on every page: closing band, Join us button, underlines */
.cta-band__inner { border-top: 0; position: relative; } .cta-band__inner::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 5px; border-radius: 5px; background: linear-gradient(90deg, #2f6a86, #e0782a); }
.wrap.cta-band__inner::before { left: var(--gut, 0); }
.btn.btn--grad, .btn.btn--grad:hover { color: #fff; background: linear-gradient(90deg, #235269, #b9541a); box-shadow: 0 14px 28px -14px rgba(185, 84, 26, .8); } .btn.btn--grad:hover { filter: brightness(1.1); }
.ul-grad { background: linear-gradient(90deg, #2f6a86, #e0782a) 0 100% / 100% 4px no-repeat; padding-bottom: 5px; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
.hl-quote { font-weight: 700; color: #a9480f; background: linear-gradient(90deg, #2f6a86, #e0782a) 0 100% / 100% 3px no-repeat; padding-bottom: 3px; -webkit-box-decoration-break: clone; box-decoration-break: clone; } [data-theme="dark"] .hl-quote { color: #ffab6b; }

/* home: the two taglines */
.tagband { margin: 0; padding: clamp(30px, 5vw, 64px) clamp(22px, 5vw, 72px); border-radius: 22px; color: #fff; background: linear-gradient(90deg, #235269, #b9541a); font: 400 clamp(32px, 4.8vw, 68px)/1.08 var(--font-display); letter-spacing: -.02em; text-wrap: balance; }
.tagline { width: fit-content; margin: 0 0 22px; font: 400 clamp(32px, 4vw, 56px)/1.1 var(--font-display); letter-spacing: -.02em; text-shadow: none; padding-bottom: 4px; }

/* hospitality: the guest journey as a route on a map */
.journey { --g: clamp(130px, 14vw, 200px); position: relative; }
.journey__map { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
.journey__list { position: relative; list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; column-gap: var(--g); row-gap: 20px; align-items: start; }
.journey .jr__card { position: relative; padding: 14px 24px 24px; }
.journey .jr__card:nth-child(1) { grid-area: 1 / 1 / span 2; } .journey .jr__card:nth-child(2) { grid-area: 2 / 2 / span 2; } .journey .jr__card:nth-child(3) { grid-area: 3 / 1 / span 2; } .journey .jr__card:nth-child(4) { grid-area: 4 / 2 / span 2; }
.journey .jr__card img { aspect-ratio: 16 / 9; } .journey .jr__card h3 { font-size: 27px; } .journey .blist { columns: 2; }
.jr__pin { position: absolute; z-index: 2; top: 84px; width: 54px; height: 54px; border-radius: 50% 50% 50% 0; rotate: -45deg; display: grid; place-items: center; background: linear-gradient(90deg, #235269, #b9541a); box-shadow: 0 0 0 5px var(--bg), 0 18px 26px -10px rgba(21, 36, 27, .7); }
.jr__pin b { rotate: 45deg; color: #fff; font: 600 25px/1 var(--font-display); }
.jr__card:nth-child(odd) .jr__pin { right: calc(var(--g) * -.34 - 27px); } .jr__card:nth-child(even) .jr__pin { left: calc(var(--g) * -.34 - 27px); }
@media (max-width: 900px) { .journey__list { display: block; padding-left: 62px; } .journey .jr__card + .jr__card { margin-top: 28px; } .journey .jr__card .jr__pin { left: -58px; right: auto; top: 40px; width: 44px; height: 44px; } .jr__pin b { font-size: 21px; } }
@media (max-width: 560px) { .journey .blist { columns: 1; } .journey .jr__card { padding: 12px 16px 20px; } }

/* web design: bed and breakfasts */
.bnb .btn { margin-top: 26px; } .bnb figure { margin: 0; } .bnb figcaption { margin-top: 14px; }
.bnb__page { color: #15241b; } .bnb__hero { position: relative; aspect-ratio: 16 / 9.4; } .bnb__hero img { width: 100%; height: 100%; object-fit: cover; display: block; }
.bnb__hero::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(8, 20, 28, .05) 30%, rgba(8, 20, 28, .72)); }
.bnb__hero p { position: absolute; z-index: 1; left: 24px; bottom: 44px; margin: 0; color: #fff; } .bnb__hero small { display: block; font: 600 13px/1.2 var(--font-text); } .bnb__hero strong { display: block; margin-top: 6px; font: 400 clamp(26px, 2.7vw, 40px)/1.05 var(--font-display); }
.bnb__book { position: relative; z-index: 2; margin: -28px 18px 0; display: grid; grid-template-columns: 1fr 1fr 1fr auto; background: #fff; border-radius: 12px; box-shadow: 0 20px 36px -20px rgba(8, 20, 28, .6); overflow: hidden; font: 500 14px/1.3 var(--font-text); }
.bnb__book span { padding: 11px 14px; border-right: 1px solid rgba(21, 36, 27, .12); } .bnb__book small { display: block; font-size: 12px; color: #5b6b61; } .bnb__book em { display: grid; place-items: center; padding: 0 16px; font-style: normal; font-weight: 600; color: #fff; background: linear-gradient(90deg, #235269, #b9541a); }
.bnb__rooms { list-style: none; margin: 0; padding: 18px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; } .bnb__rooms li { padding: 14px; border-radius: 10px; background: #eef1e6; font: 400 13px/1.4 var(--font-text); color: #4c5b52; } .bnb__rooms b { display: block; font: 500 17px/1.25 var(--font-display); color: #15241b; }
@media (max-width: 560px) { .bnb__book { grid-template-columns: 1fr 1fr; } .bnb__book span { border-bottom: 1px solid rgba(21, 36, 27, .12); } .bnb__book em { min-height: 44px; } .bnb__rooms { grid-template-columns: 1fr; } }

/* partners: big numbers, four steps in a zigzag, tiles that link out */
.tp-flow li { padding: 26px 22px 24px; overflow: hidden; } .tp-flow li::after { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 6px; background: linear-gradient(90deg, #2f6a86, #e0782a); }
.tp-flow li::before { width: fit-content; font: 500 84px/1 var(--font-display); letter-spacing: -.03em; background: linear-gradient(90deg, #2f6a86, #e0782a); -webkit-background-clip: text; background-clip: text; color: transparent; }
@media (min-width: 760px) { .tp-flow { padding-bottom: 90px; } .tp-flow li:nth-child(even) { transform: translateY(90px); } }
.plogos li { padding: 0; } .plogos li a { display: grid; justify-items: center; align-content: start; gap: 6px; height: 100%; padding: 22px 14px 16px; border-radius: inherit; color: inherit; text-decoration: none; }
.brands3 article > a:has(.clogo) { display: block; } .brands3 .tp__link + .tp__link { margin-top: 10px; }

/* advertising: places we run ads, full-width ROAS chart, slower slides */
.chips--places { gap: 24px 12px; padding: 6px 0 20px; } .chips--list.chips--places li { padding: 13px 20px; border: 0; color: #fff; font-size: 17px; font-weight: 600; background: #235269; box-shadow: 0 14px 24px -16px rgba(21, 36, 27, .8); }
.chips--places li:nth-child(even) { transform: translateY(14px); } .chips--list.chips--places li:nth-child(5n + 2) { background: #b9541a; } .chips--list.chips--places li:nth-child(5n + 3) { background: #1f5a45; } .chips--list.chips--places li:nth-child(5n + 4) { background: #8c4526; } .chips--list.chips--places li:nth-child(5n) { background: #4b5560; }
.roas { max-width: none; padding: 30px clamp(20px, 3vw, 44px); } .roas li { padding: 18px 0; } .roas__name { font-size: 21px; } .roas b { font-size: 21px; } .roas small { font-size: 15px; } .roas__bar { height: 18px; }
@media (min-width: 760px) { .roas li { grid-template-columns: 17rem minmax(0, 1fr) 6rem; } }
.is-slow .has-hov:is(:hover, :focus-visible, :focus-within) :is(.hov img + img, .hov__cap i) { animation-duration: 8s; }
'''
for f in ('css/style.css','_tools/round-1223.css'): wr(f,rd(f)+css)
js='''
// ---------- the guest journey: a dashed route drawn through the numbered pins, like a road on a map ----------
(() => {
  const box = document.querySelector('[data-route]');
  if (!box) return;
  const svg = box.querySelector('svg'), pins = [...box.querySelectorAll('.jr__pin')];
  const draw = () => {
    const o = box.getBoundingClientRect(), wide = innerWidth > 900;
    const p = pins.map((el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2 - o.left, r.top + r.height / 2 - o.top]; });
    let d = `M${p[0]}`;
    for (let k = 1; k < p.length; k++) {
      const [x0, y0] = p[k - 1], [x1, y1] = p[k], h = y1 - y0, s = wide ? (x1 - x0) * 2.4 : (k % 2 ? 34 : -34);
      d += `C${x0 + s} ${y0 + h * .3} ${x1 - s} ${y0 + h * .7} ${x1} ${y1}`;
    }
    svg.innerHTML = `<defs><linearGradient id="rt" gradientUnits="userSpaceOnUse" x1="0" y1="${p[0][1]}" x2="0" y2="${p[p.length - 1][1]}"><stop offset="0" stop-color="#2f6a86"/><stop offset="1" stop-color="#e0782a"/></linearGradient><mask id="rm" maskUnits="userSpaceOnUse" x="0" y="0" width="${o.width}" height="${o.height}"><path class="rt-go" pathLength="1" d="${d}" fill="none" stroke="#fff" stroke-width="24"/></mask></defs><path d="${d}" fill="none" stroke="url(#rt)" stroke-width="7" stroke-linecap="round" stroke-dasharray="15 15" mask="url(#rm)"/>`;
  };
  draw();
  addEventListener('load', draw);
  new ResizeObserver(draw).observe(box);
  new IntersectionObserver(([e], io) => { if (e.isIntersecting) { box.classList.add('is-drawn'); io.disconnect(); } }, { threshold: .12 }).observe(box);
})();
'''
s=rd('js/site.js'); wr('js/site.js',s+js)
extra='.rt-go { stroke-dasharray: 1; stroke-dashoffset: 1; } .is-drawn .rt-go { stroke-dashoffset: 0; transition: stroke-dashoffset 3s cubic-bezier(.65, 0, .35, 1); } @media (prefers-reduced-motion: reduce) { .rt-go { stroke-dashoffset: 0; transition: none !important; } }\n'
for f in ('css/style.css','_tools/round-1223.css'): wr(f,rd(f)+extra)
