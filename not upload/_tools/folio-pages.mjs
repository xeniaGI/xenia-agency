// 12-24: the Portfolio dropdown. Websites stay on portfolio.html; these three pages show the rest of the work.
import { ARROW, OUT, cta, pageHead } from './parts.mjs';

// [file, width, height, caption]; files without a folder are in assets/work
const fig = ([f, w, h, cap]) => `
          <figure class="gal__item"><img src="${f.includes('/') ? f : 'assets/work/' + f}" alt="${cap}" width="${w}" height="${h}" loading="lazy" decoding="async"><figcaption>${cap}</figcaption></figure>`;
const group = (id, eyebrow, h2, items, more = '') => `
  <section class="section section--tight" id="${id}" aria-labelledby="${id}-h">
    <div class="wrap">
      <div class="section-head"><p class="eyebrow">${eyebrow}</p><h2 id="${id}-h">${h2}</h2></div>
      <div class="gal">${items.map(fig).join('')}
      </div>${more ? `\n      <a class="with__all" href="${more[0]}">${more[1]}${ARROW}</a>` : ''}
    </div>
  </section>`;
const sell = (t) => `<div class="btn-row"><a class="btn btn--primary btn--lg" href="index.html#book">${t}${ARROW}</a><a class="btn btn--line btn--lg" href="prices.html">See prices</a></div>`;
const page = (eyebrow, h1, lead, button, groups, band) => `<main id="main">
  ${pageHead(eyebrow, h1, lead, sell(button))}
${groups.join('\n')}

  ${cta(...band)}
</main>`;

export const multimedia = () => page('Portfolio · Multimedia', 'Drone, video, photos and murals.',
  'Footage and photos we shoot for hotels, restaurants and tours, and the walls we paint. All of it made to be used in your ads, your website and your social media.',
  'Book a shoot', [
    group('drone', 'Drone', 'Your place, from the sky.', [
      ['drone-fort.jpg', 960, 600, 'The Castillo in St. Augustine from above'],
      ['assets/hov/drone-bayfront.jpg', 942, 680, 'St. Augustine bayfront from above'],
      ['drone-clearwater.jpg', 960, 600, 'Clearwater Beach from above'],
    ]),
    group('video', 'Video and TV', 'Footage made for TV spots and ads.', [
      ['tv-sunset-tour.jpg', 960, 600, 'Sunset tour footage'],
      ['tv-bay-night.jpg', 960, 600, 'Matanzas Bay at night'],
      ['motion-pour.jpg', 960, 600, 'Cocktail pour, shot for video'],
    ], ['production.html', 'See production']),
    group('photo', 'Photography', 'Food, rooms and places, photographed to sell.', [
      ['assets/hov/photo-harrys.jpg', 1074, 716, 'Courtyard dining, St. Augustine'],
      ['photo-parkshore.jpg', 960, 600, 'Plated dinner, St. Pete'],
      ['photo-aviles-fish.jpg', 960, 600, 'Whole fish with roasted potatoes, plated for the camera'],
      ['stp-pier.jpg', 960, 600, 'The St. Pete Pier, photographed for the Guest Insiders St. Pete guide'],
    ]),
    group('murals', 'Murals and graffiti', 'Walls people stop to photograph.', [
      ['mural-bandit.jpg', 960, 600, 'Hello Saint Petersburg mural'],
      ['mural-brewing.jpg', 960, 600, 'Painted wall, St. Pete'],
    ], ['branding.html#multimedia', 'See multimedia services']),
  ], ['Put your business on camera.', 'You get a written plan and quote before anything starts.']);

export const print = () => page('Portfolio · Cards and guides', 'Cards, bar cards and guides.',
  'Printed pieces that end up in a guest’s hand: bar cards and concierge cards from the front desk, QR cards, postcards and brochures for hotel racks.',
  'Order your cards', [
    group('bar-cards', 'Bar cards', 'A free drink that brings in the whole table.', [
      ['card-half-shell.jpg', 700, 1214, 'Half Shell Raw Bar, Key West: buy one, get one free'],
      ['card-island-dogs.jpg', 700, 1214, 'Island Dogs Bar, Key West: buy one, get one free'],
    ], ['branding.html#print', 'See how the card works']),
    group('cards', 'Concierge and QR cards', 'Cards the concierge hands to guests.', [
      ['print-concierge-card.jpg', 960, 600, 'Concierge QR card'],
      ['gi-keywest-card.jpg', 1200, 777, 'A Key West Locals Guide QR card'],
      ['gi-find-you-card.jpg', 795, 511, 'A card with a Scan for the guide QR code'],
      ['gi-placed-card.jpg', 800, 540, 'Be placed where guests make decisions: hospitality network, hotel referrals, Historic Dining Guide'],
      ['gi-postcard-front.jpg', 1200, 776, 'Postcard front: Find places locals love, with a QR code'],
      ['gi-postcard-back.jpg', 1200, 776, 'Postcard back: what is inside and how to use it'],
    ]),
    group('brochures', 'Brochures', 'Brochures for hotel racks and front desks.', [
      ['emeralds-brochure.jpg', 1200, 800, 'The Emeralds International Key West brochure'],
      ['gi-coastal-brochure.jpg', 1200, 933, 'A Florida coastal advertising brochure laid out for print'],
      ['rack-coastal.jpg', 400, 933, 'Guest Insiders rack card'],
      ['hdg-cover.jpg', 1200, 929, 'The cover of the Historic Dining Guide'],
      ['hdg-inside.jpg', 1200, 927, 'Inside the Historic Dining Guide: the rooms, on the water, taverns and sweet stops'],
      ['print-hdg-back.jpg', 960, 600, 'Historic Dining Guide, back'],
    ], ['graphic-design.html', 'See graphic design']),
  ], ['Put your card in a guest’s hand.', 'You get a written plan and quote before anything starts.']);

export const other = () => page('Portfolio · More work', 'Menus, ads, letters and more.',
  'Everything else we make: menus, holiday ads and gift certificates, features in local magazines, and the letters and guides that open hotel doors.',
  'Start a project', [
    group('menus', 'Menus', 'Menus that sell the dish.', [
      ['menu-print-casa-reina.jpg', 826, 834, 'Dinner menu, Casa Reina'],
      ['menu-birch-vine.jpg', 960, 600, 'Birch & Vine, St. Pete'],
    ]),
    group('ads', 'Ads and promotions', 'Holiday ads, gift certificates and magazine features.', [
      ['emeralds-cleaning.jpg', 1200, 600, 'A holiday ad we designed for Emeralds International, Key West'],
      ['emeralds-gift.jpg', 1200, 600, 'An Emeralds International holiday gift certificate'],
      ['gi-moves-guests.jpg', 1200, 1200, 'Marketing that moves guests: a St. Augustine campaign graphic'],
      ['gi-sta-street.jpg', 1200, 686, 'Guest Insiders street promotion in St. Augustine'],
      ['rt-back-40-nachos.jpg', 748, 933, 'Loaded nachos from Back 40 A1A, as featured in Restaurant Times'],
      ['rt-beach-bagels.jpg', 750, 869, 'Bagels and lox from Beach Bagels, as featured in Restaurant Times'],
      ['local-magazines.jpg', 1440, 990, 'Covers of three local magazines: Jacksonville Magazine, The Restaurant Times and Loving Our Town Saint Augustine'],
    ], ['advertising.html', 'See advertising']),
    group('letters', 'Letters and guides', 'The pieces that open hotel doors.', [
      ['gi-gsm-letter.jpg', 927, 1200, 'A letter we wrote introducing the Guest Insiders program to hotel guest services managers'],
      ['gi-gm-letter.jpg', 927, 1200, 'Our one-page pitch to hotel general managers'],
      ['gi-hotel-guide.jpg', 927, 1200, 'The printed Guest Insiders St. Augustine hotel guide'],
      ['more-trolley.jpg', 960, 600, 'Old Town Trolley Tours at the St. Augustine visitor center'],
    ], ['hospitality.html', 'See hospitality marketing']),
  ], ['Make the next one with us.', 'You get a written plan and quote before anything starts.']);


// 12-24c: case studies, one section per client, each with its type of business
const CASES = [
  { id: 'diamonds', name: 'Diamonds International', type: 'Jewelry', where: 'Key West', logo: 'assets/clients/diamonds-international.png', night: true,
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
      ['The result', '<b>More than 100 first-time customers</b> from the first promotion. Doors full. All they had to do was make the sale.']], },
  { id: 'kwc', name: 'Key West Concierge', sub: 'under Fury', type: 'Watersports and concierge', where: 'Key West', logo: 'assets/clients/key-west-concierge.png', night: true, site: 'https://www.keywestconcierge.com/',
    h: '20+ years of steady promotion.', text: 'Hotel card distribution and routine marketing, year after year, for Key West Concierge, the main concierge hiring branch of Fury.',
    stats: [['20+ yrs', 'Hotel cards and routine marketing']] },
  { id: 'carpentry', name: 'All Saints Carpentry', type: 'Construction', where: 'St. Augustine', logo: 'assets/clients/all-saints-carpentry.png', night: true, site: 'https://www.allsaintscarpentry.com/', roi: true,
    h: 'A website under $1,000. Two $50,000 jobs.', text: 'We updated their website for less than $1,000, and it brought them two $50,000 construction jobs. Those jobs are sales, not profit, so we measure the site against what a new customer usually costs them to win, mostly through word of mouth. For the website alone, that is roughly a 5 to 10 times gross return.',
    stats: [['Under $1k', 'What the updated website cost'], ['2 × $50k', 'New construction jobs it brought in'], ['5–10×', 'Gross return, for the website alone']],
    more: ['portfolio.html#carpentry', 'See the website'] },
  { id: 'history', name: 'History Illustrations', type: 'Art and history publishing', where: 'Florida', logo: 'assets/clients/history-illustrations.png', site: 'https://www.historyillustrations.com/',
    h: 'An updated website for illustrated Florida history.', text: 'We updated their website: illustrated booklets on Florida history, sold in Florida museums, historic attractions and gift shops, with wholesale ordering and art licensing.',
    more: ['portfolio.html#history', 'See the website'] },
  { id: 'tango-mango', name: 'Tango Mango', sub: 'restaurant group', type: 'Restaurant group', where: 'Florida', logo: 'assets/clients/tango-mango.png', night: true,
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
        <p class="cs__type"><span class="cs__chip">${c.type} · ${c.where}</span>${c.roi ? ' <span class="cs__chip cs__chip--roi">Return on investment</span>' : ''}</p>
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
  ${pageHead('Portfolio · Case studies', 'Real clients. Real results.', 'Jewelers, surf shops, watersports, builders, artists and restaurants: what we made for each, and what it brought in.')}
${CASES.map(caseSec).join('\n')}

  <section class="section section--tight"><div class="wrap"><p class="fine">Results from individual clients and promotions; yours depend on your offer, market and season. Earlier work was delivered through Guest Insiders, now handled by Xenia.</p></div></section>

  ${cta('Be our next case study.')}
</main>`;
