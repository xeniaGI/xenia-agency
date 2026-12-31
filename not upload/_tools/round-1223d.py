# 12-23, late round: home order and promise, intro timing, ad places, Join us button,
# plain numbers, industry art + toggle, watersports and sunset charter plans.
import re, pathlib
R = pathlib.Path('.')

def sub(path, old, new, count=1):
    p = R / path; s = p.read_text(encoding='utf-8')
    n = s.count(old)
    assert n == count, f'{path}: expected {count} of {old[:70]!r}, found {n}'
    p.write_text(s.replace(old, new), encoding='utf-8')

# ---------- home page ----------
p = R / 'index.html'; s = p.read_text(encoding='utf-8')
# case study goes right under the "ancient Greek art" section
m = re.search(r'\n  <section class="section" id="emeralds".*?</section>\n', s, re.S); assert m
case = m.group(0); s = s.replace(case, '\n', 1)
old_band = '''  <section class="section section--tight" aria-label="Our promise">
    <div class="wrap"><p class="tagband">Your next customer is closer than you think.</p></div>
  </section>
'''
assert old_band in s
promise = '''  <section class="section" id="closer" aria-labelledby="closer-h">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow">Our promise</p>
        <h2 id="closer-h">Your next customer is closer than you think. <span class="muted">They're already in town, asking where to go.</span></h2>
        <p class="lead">Visitors land, check in and ask the front desk where to eat, what to do and where to shop. We put your name in that answer: on the concierge's desk, in the room guide, in search and in AI, so the customer down the street walks through your door.</p>
      </div>
    </div>
  </section>
'''
s = s.replace(old_band, case.lstrip('\n') + '\n' + promise, 1)
old_design = '''        <p class="tagline cta-grad">From concept to customer.</p>
        <p class="eyebrow">Design with us</p>'''
assert old_design in s
s = s.replace(old_design, '        <p class="eyebrow">From concept to customer:</p>', 1)
p.write_text(s, encoding='utf-8')

# ---------- advertising: places ----------
sub('_tools/pages.mjs', '''const placements = `<ul class="chips chips--list chips--places">
          <li>Trolley tours</li><li>Destination Florida</li><li>Restaurant Times</li><li>Travel Host</li><li>Visit Florida</li>
          <li>Hotel in-room TV</li><li>Visitor center racks</li><li>Regional lifestyle magazines</li><li>Airport displays</li><li>Local radio</li>
        </ul>`;''', '''const placements = `<ul class="places" aria-label="Where we place ads">
          <li class="is-key">Restaurant Times</li><li class="is-key">Historic Dining Guide</li>
          <li class="is-key">Room QR codes</li><li>Trolley tours</li>
          <li>Destination Florida</li><li>Travel Host</li>
          <li>Visit Florida</li><li>Hotel in-room TV</li>
          <li>Visitor center racks</li><li>Regional lifestyle magazines</li>
          <li>Airport displays</li><li>Local radio</li>
        </ul>`;''')

# ---------- advertising: watersports and sunset charter plan, after ad placement ----------
ADS = '''
  ${sec('watersports', 'For watersports and sunset charters', 'Your seats leave on time. <span class="muted">An ad plan built around the trip, the weather and the sunset.</span>', `
      <p class="lead wsp__lead">Most of your guests book within a day or two of arriving, many on the same day. You sell a set number of seats on a set clock, a storm can cancel the afternoon, and an empty seat on tonight's sunset sail can never be sold again. So we plan your ads around when visitors decide, not around the calendar month.</p>
      <ol class="wsp-plan">
        <li><p class="svc__n">Before the trip</p><h3>Reach the planners</h3><ul class="blist"><li>Google and Meta ads to people planning a trip to your city in the next 30 days</li><li>Your trips in our <a href="gi-prices.html">Guest Insiders</a> city guides</li><li>A page per trip, ranked for "things to do" searches</li></ul></li>
        <li><p class="svc__n">Once they're in town</p><h3>Be the answer at the desk</h3><ul class="blist"><li>Concierge Engine™ discount cards at hotel front desks</li><li>Room QR codes in hotel rooms</li><li>Rack cards, trolley tours and Restaurant Times</li><li>Phone ads shown only to visitors already in town</li></ul></li>
        <li><p class="svc__n">The day of the trip</p><h3>Fill tonight's boat</h3><ul class="blist"><li>Ads that run in the afternoon, before the sunset departures</li><li>Last-minute offers on trips with empty seats</li><li>Ads paused on rain-out days, so no budget is wasted</li></ul></li>
        <li><p class="svc__n">After the trip</p><h3>Turn trips into reviews</h3><ul class="blist"><li>Trip photos sent to every guest the same evening</li><li>Review requests that name the trip</li><li>Rebooking offers and referral codes for friends</li></ul></li>
      </ol>
      <div class="wsp-extra">
        <div><h3>Sunset charters</h3><p>You sell a moment, not a boat ride. We build ads around golden-hour photo and video, packages for proposals, anniversaries and birthdays, and private-charter campaigns for weddings and groups, the bookings worth the most.</p></div>
        <div><h3>The slow season</h3><p>When visitors thin out, we turn to locals: birthday and school groups, gift cards before the holidays, and "locals' night" offers that keep the crew busy until the season comes back.</p></div>
      </div>
      <div class="btn-row"><a class="btn btn--primary btn--lg" href="index.html#book">Plan your season${ARROW}</a><a class="btn btn--line btn--lg" href="web-design.html#watersports">See the website plan</a></div>`)}
'''
sub('_tools/pages.mjs', "        ], 'How ad placement works', 'blue')}\n      </div>`)}\n", "        ], 'How ad placement works', 'blue')}\n      </div>`)}\n" + ADS)

# ---------- web design: watersports section, after the B&B section ----------
WEB = '''
  <section class="section" id="watersports" aria-labelledby="watersports-h">
    <div class="wrap split wsp">
      <div class="split__text">
        <p class="eyebrow">For watersports and sunset charters</p>
        <h2 id="watersports-h">Sell every seat before the boat leaves. <span class="muted">A website built around departures, not rooms.</span></h2>
        <p class="lead wsp__lead">A restaurant can seat a guest tomorrow. An empty seat on tonight's sunset sail is gone for good. Your guests decide on the same day, on their phones, so your site has to work like a ticket counter.</p>
        <ul class="rows">
          <li><span class="rows__name">Live departures</span><p>Every trip and time with the seats left, linked to the booking system you already use, such as FareHarbor or Peek.</p></li>
          <li><span class="rows__name">Sunset timing</span><p>Sunset trip times move with the seasons on their own, so the site always sells tonight's real sunset.</p></li>
          <li><span class="rows__name">Book in a minute</span><p>One-tap checkout on a phone, waivers signed online, and the meeting point with a map pin and parking.</p></li>
          <li><span class="rows__name">Weather plan</span><p>A clear weather and rebooking policy on every trip, and a banner you switch on when a storm rolls in.</p></li>
          <li><span class="rows__name">Private charters</span><p>A request form for proposals, birthdays and groups, the trips worth the most.</p></li>
          <li><span class="rows__name">Be found</span><p>A page for each trip, set up for "sunset cruise near me", Google Maps and AI search. <a href="seo.html#seo-watersports">See SEO</a>.</p></li>
        </ul>
        <div class="btn-row"><a class="btn btn--primary btn--grad btn--lg" href="index.html#book">Plan your charter's website${ARROW}</a><a class="btn btn--line btn--lg" href="advertising.html#watersports">See the advertising plan</a></div>
      </div>
      <figure class="split__visual">
        <div class="browser" role="img" aria-label="Example website for a sunset charter, with tonight's departures and seats left">
          <div class="browser__bar"><i></i><i></i><i></i><span class="browser__url">coquinacoast.example</span></div>
          <div class="bnb__page">
            <div class="bnb__hero"><img src="assets/work/tv-sunset-tour.jpg" alt="" width="960" height="600" loading="lazy" decoding="async"><p><small>Sunset sails · St. Augustine</small><strong>Catch tonight's sunset.</strong></p></div>
            <div class="bnb__book wsp__book"><span><small>Date</small>Tonight</span><span><small>Sunset</small>7:38 pm</span><span><small>Guests</small>2 adults</span><em>Book now</em></div>
            <ul class="bnb__rooms wsp__trips"><li><b>Dolphin cruise</b>2:00 pm · <i>8 seats left</i></li><li><b>Sunset sail</b>6:50 pm · <i>3 seats left</i></li><li><b>Private charter</b>Pick your date</li></ul>
          </div>
        </div>
        <figcaption class="fine">Example design. Coquina Coast Charters is a made-up company.</figcaption>
      </figure>
    </div>
  </section>
'''
sub('_tools/pages.mjs', '''        <figcaption class="fine">Example design. Marigold House is a made-up inn.</figcaption>
      </figure>
    </div>
  </section>
''', '''        <figcaption class="fine">Example design. Marigold House is a made-up inn.</figcaption>
      </figure>
    </div>
  </section>
''' + WEB)

# ---------- hospitality ----------
B = '_tools/brief-pages.mjs'
s = (R / B).read_text(encoding='utf-8')
s2 = re.sub(r'\n      <p class="fine">Hotel photo: .*?cropped\.</p>', '', s, count=1, flags=re.S); assert s2 != s; s = s2
OLD_IND = s[s.index('const INDUSTRIES = ['):s.index('];', s.index('const INDUSTRIES = ['))+2]
NEW_IND = r'''// each industry: its own two muted colors (about 25% darker than the bold version)
const INDUSTRIES = [
  ['Hotels, resorts and inns', 'Fill rooms and feed your guests local tips.', 'hotel', 'partners.html', '#2b4a8a', '#b8665a'],
  ['Bed and breakfasts', 'Direct bookings and a guide for every room.', 'bnb', 'web-design.html#bnb', '#7a3f2c', '#4e6b34'],
  ['Vacation rentals', 'Works with the platforms you already run.', 'rental', 'partners.html#logos', '#1f6b67', '#a8823f'],
  ['Restaurants, cafés and bars', 'Discount cards, menus and the dining guide.', 'dining', 'dining-guide.html', '#7a2535', '#6b6e2f'],
  ['Attractions and museums', 'Placement in guides, trolleys and lobbies.', 'museum', 'advertising.html#placement', '#583d6c', '#a47826'],
  ['Tours and sightseeing', 'Be the plan guests make the night before.', 'trolley', 'gi-prices.html', '#2f5a3b', '#9e4d24'],
  ['Watersports and charters', 'Fill every seat, all the way to sunset.', 'sail', 'web-design.html#watersports', '#1e5a80', '#2f8072'],
  ['Retail and specialty stores', 'Turn foot traffic into first-time buyers.', 'bag', 'seo.html#seo-boutiques', '#6a2f58', '#a3862b'],
  ['Jewelry and luxury retail', 'See how 100+ new customers walked in.', 'gem', 'index.html#emeralds', '#1f6a4b', '#a2812c'],
  ['Spas and wellness', 'Offers guests can book from their room.', 'lotus', 'branding.html#print', '#557353', '#76669a'],
  ['Entertainment venues', 'Video and social ads that fill the calendar.', 'ticket', 'social-media.html', '#8a2b2b', '#353a6e'],
  ['Destinations and tourism groups', 'City guides, editorial and visitor campaigns.', 'map', 'gi-prices.html', '#243f63', '#ad5c3a'],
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
const art = (k) => `<svg class="ind__art" viewBox="0 0 48 48" aria-hidden="true">${ART[k]}</svg>`;'''
s = s.replace(OLD_IND, NEW_IND, 1)
old_ul = '''      <ul class="inds">${INDUSTRIES.map(([t, d, ic, href]) => `<li><a class="ind" href="${href}">${icon(ic, 'ind__ico')}<b>${t}</b><span>${d}</span>${ARROW}</a></li>`).join('')}</ul>'''
assert old_ul in s
s = s.replace(old_ul, '''      <div class="inds__bar"><button type="button" class="btn btn--line inds__toggle" data-inds-toggle aria-pressed="false">Color the cards instead</button></div>
      <ul class="inds" data-inds>${INDUSTRIES.map(([t, d, ic, href, c1, c2]) => `<li><a class="ind" href="${href}" style="--c1:${c1};--c2:${c2}">${art(ic)}<b>${t}</b><span>${d}</span>${ARROW}</a></li>`).join('')}</ul>''', 1)
(R / B).write_text(s, encoding='utf-8')

# ---------- intro: new logo ----------
CSS = r'''
/* ===== 12-23, late round ===== */
/* intro: the new Xenia Agency logo; the name and AGENCY type in together, at the same rate */
.intro__logo i { background-image: url(../logo/xenia-agency.png); }
[data-theme="dark"] .intro__logo i { background-image: url(../logo/xenia-agency-light.png); }
.intro__word { animation: type-word2 1.5s steps(12, end) .15s both; } .intro__c2 { animation: type-c2b 1.5s steps(12, end) .15s both, caret-on 1.6s step-end .15s; }
.intro__sub { animation: type-sub2 1.5s steps(12, end) .15s both; } .intro__c1 { left: 35.8%; animation: type-c1b 1.5s steps(12, end) .15s both, caret-on 1.6s step-end .15s; }
@keyframes type-word2 { from { clip-path: inset(0 97.1% 16.83% 0); } to { clip-path: inset(0 0 16.83% 0); } }
@keyframes type-sub2 { from { clip-path: inset(83.17% 64.2% 0 0); } to { clip-path: inset(83.17% 29.9% 0 0); } }
@keyframes type-c2b { from { left: 2.9%; } to { left: 100.2%; } }
@keyframes type-c1b { from { left: 35.8%; } to { left: 70.2%; } }
@media (max-width: 759px) {
  .intro__word, .intro__sub { animation-duration: .55s; animation-delay: .05s; }
  .intro__c1, .intro__c2 { animation-duration: .55s, .6s; animation-delay: .05s, .05s; }
}

/* home: the promise and the design header are plain section heads now */
#closer .section-head { margin-bottom: 0; }

/* ad places: two neat columns, the right column set half a row lower; gradient on our three */
.places { list-style: none; margin: 0; padding: 0 0 30px; display: grid; grid-template-columns: 1fr 1fr; gap: 12px 14px; }
.places li { display: grid; place-items: center; min-height: 52px; padding: 10px 16px; border-radius: 999px; text-align: center; font: 600 16px/1.25 var(--font-text); color: var(--ink); background: var(--glass); border: 1px solid var(--glass-line); }
.places li:nth-child(even) { transform: translateY(30px); }
.places li.is-key { border-color: transparent; background: linear-gradient(90deg, rgba(35, 82, 105, .5), rgba(185, 84, 26, .5)) border-box; }
@media (max-width: 400px) { .places li { font-size: 15px; padding: 8px 10px; } }

/* Join us and other gradient buttons: no border showing the gradient's far end, softer colors */
.btn.btn--grad, .btn.btn--grad:hover { border-color: transparent; background: linear-gradient(90deg, rgba(35, 82, 105, .5), rgba(185, 84, 26, .5)) border-box; color: var(--ink); box-shadow: 0 12px 24px -16px rgba(21, 36, 27, .55); filter: none; }
.btn.btn--grad:hover { background: linear-gradient(90deg, rgba(35, 82, 105, .62), rgba(185, 84, 26, .62)) border-box; }

/* plain numbers: partners "Why it works" and the hospitality guest journey */
.tp-flow li::before { background: none; -webkit-background-clip: border-box; background-clip: border-box; color: var(--ink); }
.jr__pin { background: var(--ink); } .jr__pin b { color: var(--bg); }

/* industries: detailed two-color art at 65%; colors stay put on hover, the card still grows */
.ind { grid-template-columns: 52px 1fr; }
.ind__art { grid-row: 1 / 3; width: 48px; height: 48px; opacity: .65; }
.ind__art .s, .ind__art .t { fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.ind__art .s { stroke: var(--c1); } .ind__art .t { stroke: var(--c2); } .ind__art .f { fill: var(--c2); } .ind__art .k { fill: var(--c1); } .ind__art .f.o { opacity: .45; }
[data-theme="dark"] .ind__art { filter: brightness(1.7) saturate(.9); }
.ind:is(:hover, :focus-visible) { border-color: var(--glass-line); }
.inds__bar { display: flex; justify-content: flex-end; margin: -12px 0 18px; }
.inds__toggle { min-height: 44px; }
/* toggle: the card takes the two colors, the art goes white */
.inds--fill .ind { color: #fff; border-color: transparent; background: linear-gradient(135deg, var(--c1) 0%, var(--c1) 45%, var(--c2) 150%); }
.inds--fill .ind span { color: rgba(255, 255, 255, .86); }
.inds--fill .ind__art { --c1: #fff; --c2: rgba(255, 255, 255, .8); opacity: .9; filter: none; }
.inds--fill .ind:is(:hover, :focus-visible) { border-color: transparent; }
@media (max-width: 560px) { .inds__bar { justify-content: flex-start; margin-top: 0; } }

/* watersports and sunset charters */
.wsp__lead { max-width: 760px; }
.wsp-plan { list-style: none; margin: 30px 0 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px; }
.wsp-plan > li { padding: 24px 22px; border-radius: 16px; background: var(--glass); box-shadow: 0 0 0 1px var(--glass-line), 0 30px 60px -44px rgba(21, 36, 27, .5); }
.wsp-plan h3 { margin: 8px 0 10px; font-size: 23px; } .wsp-plan .blist { columns: 1; margin: 0; }
.wsp-extra { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; margin-top: 30px; }
.wsp-extra h3 { margin: 0 0 8px; } .wsp-extra p { margin: 0; }
.wsp__trips i { font-style: normal; font-weight: 600; color: #9e4d24; }
@media (max-width: 1080px) { .wsp-plan { grid-template-columns: 1fr 1fr; } }
@media (max-width: 640px) { .wsp-plan, .wsp-extra { grid-template-columns: 1fr; } }
'''
for f in ('css/style.css', '_tools/round-1223.css'):
    with open(R / f, 'a', encoding='utf-8') as h: h.write(CSS)

JS = r'''
/* 12-23: industries toggle: color the icons, or color the cards */
(() => {
  const list = document.querySelector('[data-inds]'), btn = document.querySelector('[data-inds-toggle]');
  if (!list || !btn) return;
  const set = (on) => { list.classList.toggle('inds--fill', on); btn.setAttribute('aria-pressed', on); btn.textContent = on ? 'Color the icons instead' : 'Color the cards instead'; try { localStorage.setItem('xenia-inds', on ? 'fill' : 'icons'); } catch (e) {} };
  let saved = null; try { saved = localStorage.getItem('xenia-inds'); } catch (e) {}
  if (saved === 'fill') set(true);
  btn.addEventListener('click', () => set(!list.classList.contains('inds--fill')));
})();
'''
with open(R / 'js/site.js', 'a', encoding='utf-8') as h: h.write(JS)
sub('_tools/parts.mjs', "'2026-12-23l'", "'2026-12-23m'")
print('done')
