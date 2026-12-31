// Page bodies for the new Xenia pages (2026-12-20). Copy follows the owner's brief; ROAS figures are labelled estimates.
import { ARROW, OUT, cta, pageHead, icon, show, roas, GUARANTEE, engineBand, HOTELS, btile, brandMarquee } from './parts.mjs';

const hov = (a, b) => `<span class="hov" aria-hidden="true"><img src="assets/hov/${a[0]}.jpg" alt="" loading="lazy" decoding="async"><img src="assets/hov/${b[0]}.jpg" alt="" loading="lazy" decoding="async"><span class="hov__cap"><i>${a[1]}</i><i>${b[1]}</i></span></span>`;
const sec = (id, eyebrow, h2, body, cls = '') => `<section class="section${cls ? ' ' + cls : ''}" id="${id}" aria-labelledby="${id}-h">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow">${eyebrow}</p>
        <h2 id="${id}-h">${h2}</h2>
      </div>
      ${body}
    </div>
  </section>`;

// the multi-prong story, shared by Advertising and Social media
export const multiProng = (id = 'multi') => sec(id, 'Our multi-prong approach', 'One message, many doors. <span class="muted">More places to be seen means more chances your dream customer finds you.</span>', `
      <div class="prongs">
        <div class="prong has-hov" tabindex="0">${hov(['tv-sunset-tour', 'Sunset tour footage'], ['tv-bay-night', 'Matanzas Bay at night'])}${icon('tv')}<b>TV ad</b><span>Reaches people at home while they plan where to go.</span></div>
        <div class="prong has-hov" tabindex="0">${hov(['gi-coastal-brochure', 'Florida Coastal brochure'], ['emeralds-brochure', 'Emeralds brochure ad'])}${icon('news')}<b>Newspaper and magazine</b><span>Puts you in the pages locals and visitors already trust.</span></div>
        <div class="prong has-hov" tabindex="0">${hov(['web-gi-global', 'guestinsiders.com'], ['web-gig', 'Guest Insiders Guide'])}${icon('web')}<b>Guest Insiders website</b><span>Our own city guide, read by visitors deciding what to do next.</span></div>
        <div class="prong has-hov" tabindex="0">${hov(['hdg-cover', 'Historic Dining Guide, cover'], ['hdg-inside', 'Historic Dining Guide, inside'])}${icon('key')}<b>Historic Dining Guide</b><span>Our own printed guide, placed in hotel rooms downtown.</span></div>
        <div class="prong has-hov" tabindex="0">${hov(['gi-postcard-front', 'Direct mail postcard'], ['gi-sta-street', 'St. Augustine street promo'])}${icon('megaphone')}<b>And more</b><span>YouTube and Facebook ads, direct mail, trolley tours and public relations.</span></div>
      </div>
      <div class="prong-why">
        <div><h3>Why it raises your ROAS</h3><p>One ad seen once is easy to forget. The same offer seen on TV, then in a magazine, then in a hotel-room guide and again on a phone feels familiar by the time someone is ready to buy, and familiar is what people choose. Every channel carries its own QR code or link, so we see which one brings people in and move your budget to the best performers. Less money is wasted, so each dollar returns more.</p></div>
        <div><h3>Local and international, from one team</h3><p>Our guides and placements meet visitors the moment they arrive in town, wherever they flew in from. Our online ads reach people while they're still planning, in other states and other countries. Local TV and print keep you in front of the people who live here. Few agencies own visitor media <em>and</em> run digital ads; we do both, so your dream customer sees you at home, on the way and on the street outside your door. <a href="partners.html">Meet our partners</a>.</p></div>
      </div>`);

const placements = `<ul class="places" aria-label="Where we place ads">
          <li class="is-key">Restaurant Times</li><li class="is-key">Historic Dining Guide</li>
          <li class="is-key">Room QR codes</li><li>Trolley tours</li>
          <li>Destination Florida</li><li>Travel Host</li>
          <li>Visit Florida</li><li>Hotel in-room TV</li>
          <li>Visitor center racks</li><li>Regional lifestyle magazines</li>
          <li>Airport displays</li><li>Local radio</li>
        </ul>`;

export const advertising = () => `<main id="main" class="is-slow">
  ${pageHead('Advertising', 'Get placed in local magazines!', 'Your ad in the publications, tours and guides visitors and locals already read, planned, designed and tracked by one team.', `
      <div class="btn-row"><a class="btn btn--primary btn--lg" href="#placement">See where we place ads${ARROW}</a></div>`)}

  ${engineBand('A two-for-one drink or a free starter, placed at the front desk by our concierge network. Guests bring it in the same night, and you pay for results you can count.')}

  <section class="section mag" aria-label="Featured publication">
    <div class="wrap mag__grid">
      <figure class="mag__cover">
        <div class="mag__pair">
          <img src="assets/work/rt-back-40-nachos.jpg" alt="Loaded nachos from Back 40 A1A, as featured in Restaurant Times" width="748" height="933" loading="lazy" decoding="async">
          <img src="assets/work/rt-beach-bagels.jpg" alt="Bagels and lox from Beach Bagels, as featured in Restaurant Times" width="750" height="869" loading="lazy" decoding="async">
        </div>
        <figcaption>Featured in Restaurant Times, St. Augustine</figcaption>
      </figure>
      <div class="mag__text">
        <p class="eyebrow">In print and on social</p>
        <h2>Your ad where people decide where to eat, stay and play.</h2>
        <p class="lead">We place your ad in local publications like Restaurant Times, then share it on social media so it keeps working after the issue is recycled.</p>
      </div>
    </div>
  </section>

  ${sec('pr', 'Public relations', 'Get talked about. <span class="muted">Press, pitches and events, plus our own media.</span>', `
      <div class="split split--even">
        <ul class="rows">
          <li><span class="rows__name">Press releases</span><p>News about your opening, award, menu or event, written and sent to local editors.</p></li>
          <li><span class="rows__name">Media pitching</span><p>We pitch your story to the reporters and writers who cover your kind of business.</p></li>
          <li><span class="rows__name">Events</span><p>Launches, tastings and community events planned to bring people and press through the door.</p></li>
          <li><span class="rows__name">Our own media</span><p>Features in our <a href="https://guestinsidersguide.com" target="_blank" rel="noopener">Guest Insiders Guide</a> and our <a href="dining-guide.html">Historic Dining Guide</a>.</p></li>
        </ul>
        ${show([
          { img: 'assets/work/gi-gsm-letter.jpg', piece: true, alt: 'A letter we wrote introducing the Guest Insiders program to hotel guest services managers', title: 'Write the story.', text: 'We find the news in your business and write the release.' },
          { img: 'assets/work/gi-gm-letter.jpg', piece: true, alt: 'Our one-page pitch to hotel general managers', title: 'Pitch it.', text: 'We send it to the editors and writers who cover you.' },
          { img: 'assets/work/local-magazines.jpg', alt: 'Covers of three local magazines: Jacksonville Magazine, The Restaurant Times and Loving Our Town Saint Augustine', title: 'Get covered.', text: 'Your story runs in local news, blogs and magazines.' },
          { img: 'assets/work/gig-phone.jpg', alt: 'The Guest Insiders Guide on a phone: Things to do, Food and drink, Tours and attractions, Beaches and water adventures', title: 'Feature it in our media.', text: 'We share it again in our own guides and on social.' },
        ], 'How public relations works')}
      </div>`)}

  ${sec('gig', 'Guest Insiders Guide · our media', 'A city guide visitors actually use. <span class="muted">We created it, so we can put you in it.</span>', `
      <div class="split split--even">
        <div class="ownmedia">
          <p class="lead">The <a href="https://guestinsidersguide.com" target="_blank" rel="noopener">Guest Insiders Guide</a> is our own insider guide to Florida and Southern cities, written by hospitality professionals and locals. Your business gets a listing online, QR cards in hotels and a place in front of visitors who are deciding where to go next.</p>
          <a class="with__all" href="gi-prices.html">See Guest Insiders prices${ARROW}</a>
        </div>
        ${show([
          { img: 'assets/portfolio/gig-2.jpg', alt: 'The Guest Insiders Guide St. Augustine site', title: 'Your listing.', text: 'Your photo, write-up and links in the city guide.' },
          { img: 'assets/work/gi-postcard-front.jpg', piece: true, alt: 'A Guest Insiders QR card: Find places locals love', title: 'Cards in hotels.', text: 'QR cards placed where guests pick them up.' },
          { img: 'assets/hdg/iceplant-1.jpg', alt: 'A restaurant building downtown', title: 'Guests walk in.', text: 'Visitors scan, read and come to your door.' },
        ], 'How the Guest Insiders Guide works')}
      </div>`)}

  ${sec('hdg', 'Historic Dining Guide · our media', 'In hotel rooms across downtown. <span class="muted">Read by tens of thousands of visitors deciding where to eat tonight.</span>', `
      <div class="split split--even">
        <div class="ownmedia">
          <p class="lead">The <a href="dining-guide.html">Historic Dining Guide</a> is our own printed guide to 18 restaurants and best spots in historic St. Augustine, placed in hotel rooms where guests plan their evening.</p>
          <a class="with__all" href="dining-guide.html">See the Historic Dining Guide${ARROW}</a>
        </div>
        ${show([
          { img: 'assets/work/hdg-cover.jpg', piece: true, alt: 'The cover of the Historic Dining Guide', title: 'In the room.', text: 'The guide waits in hotel rooms downtown.' },
          { img: 'assets/work/hdg-inside.jpg', piece: true, alt: 'Inside the Historic Dining Guide: the rooms, on the water, taverns and sweet stops', title: 'Chosen tonight.', text: 'Guests pick where to eat from its pages.' },
          { img: 'assets/hdg/raintree-1.jpg', alt: 'A restaurant in a historic house', title: 'Seats filled.', text: 'They walk to your door, guide in hand.' },
        ], 'How the Historic Dining Guide works')}
      </div>`)}

  ${sec('mail', 'Direct mail and postcards', 'Postcards that land in every mailbox. <span class="muted">18¢ per mailing, printing and postage included.</span>', `
      <div class="split split--even">
        <ul class="rows">
          <li><span class="rows__name">18¢ each</span><p>One price per mailing that covers design, printing and postage.</p></li>
          <li><span class="rows__name">10,000 minimum</span><p>The 18¢ price is for runs of 10,000 postcards or more, so the smallest run is $1,800. <b class="hl-quote">Any other quantity is priced by quote.</b></p></li>
          <li><span class="rows__name">Trackable</span><p>A QR code and offer on every card show how many people responded.</p></li>
        </ul>
        ${show([
          { img: 'assets/work/gi-postcard-front.jpg', piece: true, alt: 'Postcard front: Find places locals love, with a QR code', title: 'Design.', text: 'A postcard with one clear offer and a QR code.' },
          { img: 'assets/work/gi-postcard-back.jpg', piece: true, alt: 'Postcard back: what is inside and how to use it', title: 'Print.', text: 'We print the run, 10,000 cards or more.' },
          { img: 'assets/work/gi-keywest-card.jpg', piece: true, alt: 'A Key West Locals Guide QR card', title: 'Mail.', text: 'Cards land in the neighborhoods you choose.' },
          { img: 'assets/work/gi-find-you-card.jpg', piece: true, alt: 'A card with a Scan for the guide QR code', title: 'Track.', text: 'Scans and redemptions show what it brought in.' },
        ], 'How direct mail works', 'warm')}
      </div>`)}

  ${sec('placement', 'Ad placement', 'Your ad in the right places. <span class="muted">Publications, tours and social media.</span>', `
      <div class="split split--even">
        <div>${placements}</div>
        ${show([
          { img: 'assets/work/gi-placed-card.jpg', piece: true, alt: 'Be placed where guests make decisions: hospitality network, hotel referrals, Historic Dining Guide', title: 'Pick the outlets.', text: 'We match publications and tours to your customers.' },
          { img: 'assets/work/emeralds-cleaning.jpg', piece: true, alt: 'A holiday ad we designed for Emeralds International, Key West', title: 'Design the ad.', text: 'Sized and written for each outlet.' },
          { img: 'assets/work/emeralds-brochure.jpg', piece: true, alt: 'The Emeralds International Key West brochure', title: 'Place it.', text: 'In print, on tours and shared on social media.' },
          { img: 'assets/work/emeralds-gift.jpg', piece: true, alt: 'An Emeralds International holiday gift certificate', title: 'Measure it.', text: 'Coded certificates, QR codes and links show what works.' },
        ], 'How ad placement works', 'blue')}
      </div>`)}

  ${sec('watersports', 'For watersports and sunset charters', 'Your seats leave on time. <span class="muted">An ad plan built around the trip, the weather and the sunset.</span>', `
      <p class="lead wsp__lead">Most of your guests book within a day or two of arriving, many on the same day. You sell a set number of seats on a set clock, a storm can cancel the afternoon, and an empty seat on tonight's sunset sail can never be sold again. So we plan your ads around when visitors decide, not around the calendar month.</p>
      <ol class="wsp-plan">
        <li><p class="svc__n">Before the trip</p><h3>Reach the planners</h3><ul class="blist"><li>Google and Meta ads to people planning a trip to your city in the next 30 days</li><li>Your trips in our <a href="gi-prices.html">Guest Insiders</a> city guides</li><li>A page per trip, ranked for “things to do” searches</li></ul></li>
        <li><p class="svc__n">Once they're in town</p><h3>Be the answer at the desk</h3><ul class="blist"><li>Concierge Engine™ discount cards at hotel front desks</li><li>Room QR codes in hotel rooms</li><li>Rack cards, trolley tours and Restaurant Times</li><li>Phone ads shown only to visitors already in town</li></ul></li>
        <li><p class="svc__n">The day of the trip</p><h3>Fill tonight's boat</h3><ul class="blist"><li>Ads that run in the afternoon, before the sunset departures</li><li>Last-minute offers on trips with empty seats</li><li>Ads paused on rain-out days, so no budget is wasted</li></ul></li>
        <li><p class="svc__n">After the trip</p><h3>Turn trips into reviews</h3><ul class="blist"><li>Trip photos sent to every guest the same evening</li><li>Review requests that name the trip</li><li>Rebooking offers and referral codes for friends</li></ul></li>
      </ol>
      <div class="wsp-extra">
        <div><h3>Sunset charters</h3><p>You sell a moment, not a boat ride. We build ads around golden-hour photo and video, packages for proposals, anniversaries and birthdays, and private-charter campaigns for weddings and groups, the bookings worth the most.</p></div>
        <div><h3>The slow season</h3><p>When visitors thin out, we turn to locals: birthday and school groups, gift cards before the holidays, and “locals’ night” offers that keep the crew busy until the season comes back.</p></div>
      </div>
      <div class="btn-row"><a class="btn btn--primary btn--lg" href="index.html#book">Plan your season${ARROW}</a><a class="btn btn--line btn--lg" href="web-design.html#watersports">See the website plan</a></div>`)}

  ${sec('roas', 'Estimated ROAS', 'What each strategy can return. <span class="muted"><span class="ul-grad">Return on ad spend: dollars in for every dollar spent.</span></span>', `
      ${roas([
        ['Ad placement', 2, 4],
        ['Direct mail and postcards', 1.5, 3],
        ['Public relations', 2, 5, 'harder to track; counted from coded links and mentions'],
        ['Combined, multi-prong plan', 3, 6],
      ], 'Estimated ROAS ranges for planning', 8)}
      <p class="fine">Estimates for planning only. Your numbers depend on your offer, budget, season, reviews and how strong your website is. The Guest Insiders Guide and the Historic Dining Guide are our own media, so we report their results per listing instead of estimating them here.</p>`)}

  ${multiProng()}

  ${cta('Get seen everywhere your customers look.')}
</main>`.replaceAll('data-slides="3400"', 'data-slides="5400"');

export const socialMedia = (adsBlock) => `<main id="main">
  ${pageHead('Social media', 'Grow with us on YouTube and Facebook.', 'Ads written, cut, placed and measured to send people to your site and your door.')}

  ${adsBlock}

  ${sec('roas', 'Estimated ROAS by business', 'What YouTube and Facebook ads can return. <span class="muted">Estimates by type of business.</span>', `
      ${roas([
        ['Construction', 4, 8, 'big jobs, few needed'],
        ['Gym', 2, 4],
        ['Local restaurant', 2, 5],
        ['Clothing and boutique', 2.5, 4],
        ['Salon', 3, 6],
        ['Bar', 2, 4],
        ['Watersports', 3, 6, 'strongest in season'],
      ], 'Estimated ROAS ranges for planning', 8)}
      <p class="fine">Estimates for planning only, not results. Your numbers depend on your offer, budget, season, reviews and website.</p>`)}

  ${multiProng()}

  ${cta('Grow with us.', 'You approve every ad before it runs.')}
</main>`;

export const webDesign = (webBlock) => `<main id="main">
  ${pageHead('Web design', 'Websites that bring in bookings.', 'Designed, built and kept up to date, and ready to be found on Google and by AI search.', `
      <div class="btn-row"><a class="btn btn--primary btn--lg" href="invoice.html#web-costs">See the web design cost breakdown${ARROW}</a></div>`)}

  ${webBlock}

  <section class="section" id="bnb" aria-labelledby="bnb-h">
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
          <div class="browser__bar"><i></i><i></i><i></i><span class="browser__url">marigoldhouse.example</span></div>
          <div class="bnb__page">
            <div class="bnb__hero"><img src="assets/work/tv-bay-night.jpg" alt="" width="1200" height="750" loading="lazy" decoding="async"><p><small>Bed and breakfast · St. Augustine</small><strong>Stay by the bay.</strong></p></div>
            <div class="bnb__book"><span><small>Arrive</small>Mar 12</span><span><small>Leave</small>Mar 14</span><span><small>Guests</small>2 adults</span><em>Check rooms</em></div>
            <ul class="bnb__rooms"><li><b>Bay Room</b>King bed · balcony</li><li><b>Garden Room</b>Queen bed · courtyard</li><li><b>Lighthouse Suite</b>King bed · sitting room</li></ul>
          </div>
        </div>
        <figcaption class="fine">Example design. Marigold House is a made-up inn.</figcaption>
      </figure>
    </div>
  </section>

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
          <li><span class="rows__name">Be found</span><p>A page for each trip, set up for “sunset cruise near me”, Google Maps and AI search. <a href="seo.html#seo-watersports">See SEO</a>.</p></li>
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

  <section class="section" id="costs" aria-labelledby="costs-h">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow">What it costs</p>
        <h2 id="costs-h">Clear prices, piece by piece. <span class="muted">Hosting, design, your platform, SEO and your funnel.</span></h2>
      </div>
      <a class="with__all" href="invoice.html#web-costs">See the full web design cost breakdown${ARROW}</a>
    </div>
  </section>

  ${cta('Design your website with us.')}
</main>`;

export const production = (processBlock) => `<main id="main">
  ${pageHead('Production', 'TV spots, ads and print runs, produced for you.', 'From the shoot to the printer, we make the pieces your marketing runs on, and tune every step of your funnel.')}

  ${sec('make', 'What we produce', 'Made in-house. <span class="muted">One team from first idea to finished piece.</span>', `
      <div class="split split--even">
        <ul class="rows">
          <li><span class="rows__name">TV</span><p>Commercials written, shot and edited for local TV and streaming.</p></li>
          <li><span class="rows__name">Ads</span><p>Video and image ads cut to every platform's sizes, from YouTube to Facebook.</p></li>
          <li><span class="rows__name">Print runs</span><p>Cards, menus, flyers, postcards and guides, printed and delivered.</p></li>
        </ul>
        ${show([
          { img: 'assets/work/gi-coastal-brochure.jpg', piece: true, alt: 'A Florida coastal advertising brochure laid out for print', title: 'Plan.', text: 'Script, shot list and print specs agreed with you.' },
          { img: 'assets/work/stp-pier.jpg', alt: 'The St. Pete Pier, photographed for the Guest Insiders St. Pete guide', title: 'Shoot.', text: 'Video and photos on location.' },
          { img: 'assets/work/gi-moves-guests.jpg', piece: true, alt: 'Marketing that moves guests: a St. Augustine campaign graphic', title: 'Edit.', text: 'Cut, colour, sound and motion graphics.' },
          { img: 'assets/work/gi-hotel-guide.jpg', piece: true, alt: 'The printed Guest Insiders St. Augustine hotel guide', title: 'Deliver.', text: 'On air, online and off the press.' },
        ], 'How production works')}
      </div>`)}

  ${processBlock}

  <section class="section" id="xray" aria-labelledby="xray-h">
    <div class="wrap split split--even">
      <div class="split__text">
        <p class="eyebrow">Xray</p>
        <h2 id="xray-h">See how we make an ad. <span class="muted">One of our gym ads, taken apart layer by layer.</span></h2>
        <a class="btn btn--primary btn--lg" href="xray.html">See the full demo${ARROW}</a>
      </div>
      <a class="xprev" href="xray.html" aria-label="See the full Xray demo">
        <span class="xprev__layer xprev__layer--bg"><em>Background</em></span>
        <span class="xprev__layer xprev__layer--logo"><svg viewBox="0 0 100 108" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 30 L58 6"/><path d="M46 15 V48"/><path d="M50.5 32.4 A26 26 0 1 0 72 58 H55 V68"/><path d="M10 100 L94 62"/><path d="M24 104 L86 76"/></g></svg><em>Logo</em></span>
        <span class="xprev__layer xprev__layer--db"><svg viewBox="0 0 240 100" aria-hidden="true"><rect x="30" y="45" width="180" height="10" rx="5" fill="#cfd6d1"/><rect x="36" y="24" width="16" height="52" rx="4" fill="#1d2a22"/><rect x="54" y="12" width="18" height="76" rx="4" fill="#1d2a22"/><rect x="168" y="12" width="18" height="76" rx="4" fill="#1d2a22"/><rect x="188" y="24" width="16" height="52" rx="4" fill="#1d2a22"/></svg><em>Dumbbell</em></span>
        <span class="xprev__layer xprev__layer--text"><strong>Train your brand.</strong><em>Headline</em></span>
        <span class="xprev__layer xprev__layer--cta"><b>Join us</b><em>Button</em></span>
      </a>
    </div>
  </section>

  ${engineBand('We design and print the card, place it in hotels and count what comes back. The concierge signs each one, so you know who sent every guest.')}

  ${cta('Produce it with us.')}
</main>`;

export const branding = () => `<main id="main">
  ${pageHead('Branding', 'Logos, colours and materials people remember.', 'So customers see the same brand on your cards, your menus, your site and your ads, from the first sketch to files your printer can use.')}

  <section class="section" id="print" aria-labelledby="print-h">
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

  ${sec('materials', 'Materials', 'Printed pieces that match your brand. <span class="muted">Menus and print production.</span>', `
      <div class="mats">
        <article class="mat has-hov" tabindex="0">
          ${hov(['menu-kingfish-sushi', 'Sushi, St. Augustine'], ['menu-birch-vine', 'Birch & Vine, St. Pete'])}
          ${icon('doc', 'mat__ico')}
          <h3>Menus</h3>
          <p>Dine-in menus, drink lists, takeaway menus and table cards, laid out to be read fast and to point guests to the dishes you want to sell.</p>
        </article>
        <article class="mat has-hov" tabindex="0">
          ${hov(['print-hdg-back', 'Historic Dining Guide, back'], ['print-concierge-card', 'Concierge card'])}
          ${icon('printer', 'mat__ico')}
          <h3>Print production</h3>
          <p>We prepare the files and manage the print run: business cards, flyers, brochures, rack cards, signs and postcards, checked before they go to press.</p>
        </article>
      </div>`)}

  ${sec('multimedia', 'Multimedia', 'Your brand in motion, from the air and on the wall. <span class="muted">Drone, photography, motion graphics and graffiti.</span>', `
      <div class="media-grid">
        <div class="media has-hov" tabindex="0">${hov(['drone-clearwater', 'Clearwater Beach from above'], ['drone-bayfront', 'St. Augustine bayfront from above'])}${icon('drone', 'media__ico')}<h3>Drone</h3><p>Aerial video and photos of your venue, your view and your neighborhood.</p></div>
        <div class="media has-hov" tabindex="0">${hov(['photo-parkshore', 'Plated dinner, St. Pete'], ['photo-harrys', 'Courtyard dining, St. Augustine'])}${icon('camera', 'media__ico')}<h3>Photography</h3><p>Food, rooms, products and people, shot for your website, menus and ads.</p></div>
        <div class="media has-hov" tabindex="0">${hov(['motion-pour', 'Cocktail pour, shot for video'], ['gi-moves-guests', 'Guest Insiders promo'])}${icon('motion', 'media__ico')}<h3>Motion graphics</h3><p>Animated logos, titles and ads that move your brand on screen.</p></div>
        <div class="media has-hov" tabindex="0">${hov(['mural-bandit', 'Hello Saint Petersburg mural'], ['mural-brewing', 'Painted wall, St. Pete'])}${icon('spray', 'media__ico')}<h3>Graffiti</h3><p>Murals and painted signs that turn a wall into your best ad.</p></div>
      </div>
      <p class="ownnote">Our multimedia work also runs in the media we created: the <a href="https://guestinsidersguide.com" target="_blank" rel="noopener">Guest Insiders Guide</a> and the <a href="dining-guide.html">Historic Dining Guide</a>.</p>`)}

  ${cta('Design your brand with us.')}
</main>`;

// [title, text, [[image, what it is], ...]]  pieces float on the tile (assets/work/gd, made by gd-1225b.py and gd-1227.py)
// 12-27: tiles take any number of images; site.js cycles them while the tile is hovered or focused
const gdSamples = [
  ['Menus', 'Dine-in, drinks and takeaway.', [['gd/menu-casa-reina.webp', 'Dinner menu, Casa Reina'], ['menu-casa-reina.jpg', 'What it sells']]],
  ['Brochures', 'Tri-folds that tell your story.', [['gd/brochure-st-george.webp', 'Guest Insiders brochure, St. George Street'], ['gd/brochure-emeralds.webp', 'Emeralds International']]],
  ['Flyers', 'One event, one offer, one page.', [['gd/flyer-dining.webp', 'Dining, nightlife and shopping flyer'], ['gd/flyer-hotel-guide.webp', 'St. Augustine visitor flyer']]],
  ['Promotions', 'Coupons, bar cards and seasonal offers.', [['gd/promo-gift.webp', 'Holiday gift certificate'], ['gd/promo-postcard.webp', 'Guest Insiders postcard']]],
  ['Logos', 'Marks that hold up at any size.', null],
  ['Custom design', 'Murals, signs, packaging and more.', [['mural-bandit.jpg', 'Hello Saint Petersburg mural'], ['mural-brewing.jpg', 'Painted wall, St. Pete']]],
  ['Ads that convert', 'Built to be clicked and remembered.', [['gd/ad-find-you.webp', 'Guest Insiders ad for local businesses'], ['gd/ad-mobile-guide.webp', 'St. Augustine mobile guide banner'], ['gd/ad-emeralds.webp', 'Emeralds holiday ad']]],
  ['Social media posts', 'Posts people stop scrolling for.', [['gd/social-nights-of-lights.webp', 'Nights of Lights post, Guest Insiders Guide']]],
  ['Rack cards', 'For hotel lobbies and visitor centers.', [['gd/rack-hotel-guest-guide.webp', 'St. Augustine hotel guest guide'], ['gd/rack-coastal.webp', 'Guest Insiders rack card']]],
];
const gdLogo = (day, night, alt) => night
  ? `<span><img class="logo__img--day" src="${day}" alt="${alt}" loading="lazy"><img class="logo__img--night" src="${night}" alt="" loading="lazy"></span>`
  : `<span><img src="${day}" alt="${alt}" loading="lazy"></span>`;
const gdArt = ([t, , imgs]) => imgs ? `<div class="gd__art">${imgs.map(([f, c], k) => `<img src="assets/work/${f}" alt="${c}"${f.startsWith('gd/') ? ' class="is-piece"' : ''}${k ? ' aria-hidden="true"' : ''} loading="lazy" decoding="async">`).join('')}<span class="gd__cap">${imgs.map(([, c]) => `<i>${c}</i>`).join('')}</span></div>`
  : `<div class="gd__art gd__art--logos">${gdLogo('assets/work/gd/logo-history-illustrations.webp', '', 'History Illustrations logo')}${gdLogo('assets/work/gd/logo-all-saints-carpentry.webp', 'assets/work/gd/logo-all-saints-carpentry-night.webp', 'All Saints Carpentry logo')}${gdLogo('logo/gi-logo-black.png', 'logo/gi-logo-white.png', 'Guest Insiders logo')}${gdLogo('logo/gig-logo.png', 'logo/gig-logo-light.png', 'Guest Insiders Guide logo')}</div>`;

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
        <p>Menus, brochures, flyers, promotions, logos, custom design, ads, social media posts and rack cards, all in one brand look.</p>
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

const seoCats = [
  { id: 'watersports', name: 'Watersports', icon: 'target', kw: ['jet ski rental near me', 'sunset boat tour [city]', 'parasailing [city] prices', 'dolphin tour for kids'], ex: ['Google Business Profile with booking link and seasonal photos', 'A page per tour with price, length and meeting point', 'Reviews that mention the tour by name'], r: [3, 6] },
  { id: 'restaurants', name: 'Restaurants', icon: 'pin', kw: ['best seafood [city]', 'restaurants near [landmark]', 'brunch downtown [city]', 'romantic dinner [city]'], ex: ['Menu as real text, not a PDF', 'Restaurant schema with cuisine, area and reservations link', 'Listings that match on Google, Apple Maps and Yelp'], r: [2, 5] },
  { id: 'boutiques', name: 'Boutiques', icon: 'star', kw: ['boutique [city]', 'women\'s clothing store downtown [city]', 'unique gifts [city]', 'local jewelry [city]'], ex: ['Product and collection pages that load fast on phones', 'Google Business Profile posts for new arrivals', 'Backlinks from local shopping guides'], r: [2.5, 4] },
  { id: 'bars', name: 'Bars', icon: 'megaphone', kw: ['rooftop bar [city]', 'live music tonight [city]', 'happy hour near me', 'craft cocktails [city]'], ex: ['Event schema for live music and specials', 'Weekly Google posts for what\'s on tonight', 'Photos tagged with the drink and the view'], r: [2, 4] },
  { id: 'coffee', name: 'Coffee shops', icon: 'bolt', kw: ['coffee shop near me', 'best latte [city]', 'cafe with wifi [city]', 'breakfast near [landmark]'], ex: ['Opening times and menu kept the same everywhere', '“Near me” signals: address, map and neighborhood words', 'Review replies that mention what people ordered'], r: [2, 4] },
  { id: 'hotels', name: 'Hotels', icon: 'key', kw: ['boutique hotel [city]', 'hotel near [landmark]', 'pet friendly hotel [city]', 'historic inn [city]'], ex: ['Room pages with amenities in plain text', 'Hotel schema and a direct booking path', 'Backlinks from local guides and event pages'], r: [3, 6] },
];

const glossary = [
  ['SEO', 'Search engine optimization: making your site easy for Google and others to find, understand and rank.'],
  ['On-page SEO', 'The words, headings, titles and descriptions on each page, written around what customers search.'],
  ['Technical SEO', 'Speed, mobile layout, secure links, sitemaps and clean code, so search engines can read every page.'],
  ['Local SEO', 'Showing up in the map results and “near me” searches for your area.'],
  ['Google Business Profile', 'Your free listing on Google Maps and Search, with hours, photos, posts and reviews.'],
  ['Citations', 'Your name, address and phone listed the same way across directories, maps and guides.'],
  ['Backlinks', 'Links to your site from other websites. Links from trusted local sites count most.'],
  ['Keywords', 'The words and phrases people type or say when they look for what you sell.'],
  ['Schema markup', 'Hidden labels that tell search engines and AI what your page is: a restaurant, a tour, an event.'],
  ['Core Web Vitals', 'Google\'s measures of how fast and steady a page feels to a real visitor.'],
  ['SERP', 'Search engine results page: the list you see after you search.'],
  ['CTR', 'Click-through rate: how many people who see your result click it.'],
  ['AEO', 'Answer engine optimization: shaping your content so voice assistants and AI give it as the answer.'],
  ['GEO', 'Generative engine optimization: making sure AI tools like ChatGPT, Gemini and Perplexity find and recommend you.'],
];

export const seo = () => `<main id="main">
  ${pageHead('SEO', 'Be the answer when customers search.', 'Search engine optimization for Google, maps and AI search, planned around your kind of business and your town.', `
      <div class="btn-row"><a class="btn btn--primary btn--lg" href="#by-business">See SEO by business${ARROW}</a></div>`)}

  ${sec('web-opt', 'Web optimization', 'A faster, clearer site ranks higher. <span class="muted">And turns more visits into bookings.</span>', `
      <div class="split split--even">
        <ul class="rows">
          <li><span class="rows__name">Speed</span><p>Lighter images and code so pages open fast on a phone signal.</p></li>
          <li><span class="rows__name">Structure</span><p>One topic per page, clear headings and links that guide people and search engines.</p></li>
          <li><span class="rows__name">Conversion</span><p>Buttons, forms and booking links placed where visitors decide.</p></li>
        </ul>
        ${show([
          { img: 'assets/portfolio/gig-2.jpg', alt: 'The Guest Insiders Guide St. Augustine home page', title: 'Audit.', text: 'We check your site, your listings and your competitors.' },
          { img: 'assets/portfolio/gig-1.jpg', alt: 'Guest Insiders Guide: Where the locals would send you, with a city search', title: 'Plan keywords.', text: 'The searches your customers actually make.' },
          { img: 'assets/portfolio/hdg-3.jpg', alt: 'Restaurant pages in the Historic Dining Guide site', title: 'Optimize.', text: 'Speed, pages, schema and listings fixed.' },
          { img: 'assets/portfolio/gi-global-2.jpg', alt: 'The Guest Insiders St. Pete guide', title: 'Report.', text: 'Rankings, calls and bookings, every month.' },
        ], 'How SEO works')}
      </div>`)}

  ${sec('ai-search', 'AI search', 'Customers are asking AI where to go. <span class="muted">We make sure the answer is you.</span>', `
      <div class="split split--even">
        <ul class="rows">
          <li><span class="rows__name">GEO</span><p>Clear facts about what you offer, so ChatGPT, Gemini and Perplexity can find and trust you.</p></li>
          <li><span class="rows__name">AEO</span><p>Short answers to the questions people ask, written so assistants read them out.</p></li>
          <li><span class="rows__name">Consistency</span><p>The same name, address and details everywhere, so AI tools don't mix you up.</p></li>
        </ul>
        ${show([
          { img: 'assets/hdg/colonial-1.jpg', alt: 'Evening under the oaks in the Colonial Quarter, St. Augustine', title: 'Ask.', text: '“Where should we eat tonight near the fort?”' },
          { img: 'assets/portfolio/gig-3.jpg', alt: 'Guest Insiders: the world’s best experiences, with a search box', title: 'Search.', text: 'The AI reads sites, maps and reviews.' },
          { img: 'assets/hdg/columbia-1.jpg', alt: 'Columbia Restaurant, St. Augustine', title: 'Answer.', text: 'Your business is the one it recommends.' },
        ], 'How AI search finds you', 'blue')}
      </div>`)}

  <section class="section" id="by-business" aria-labelledby="by-business-h">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow">SEO by business</p>
        <h2 id="by-business-h">Every kind of business is searched differently. <span class="muted">Keywords, examples and estimated ROAS.</span></h2>
      </div>
      <div class="seo-cats">${seoCats.map((c) => `
        <article class="seo-cat" id="seo-${c.id}">
          <h3>${icon(c.icon, 'seo-cat__ico')}${c.name}</h3>
          <div class="seo-cat__cols">
            <div><h4>Keyword examples</h4><ul class="kw">${c.kw.map((k) => `<li>${k}</li>`).join('')}</ul></div>
            <div><h4>SEO examples</h4><ul class="ticks">${c.ex.map((k) => `<li>${k}</li>`).join('')}</ul></div>
            <div class="seo-cat__roas"><h4>Estimated ROAS</h4><b>${c.r[0]}–${c.r[1]}×</b><small>planning estimate</small></div>
          </div>
        </article>`).join('')}
      </div>
      <p class="fine">ROAS figures are estimates for planning, not results. SEO pricing is personal: it depends on where you want backlinks and how strong your advertising plan is, so we set it with you on the first or second call. <a href="invoice.html#web-costs">See the web design cost breakdown</a>.</p>
    </div>
  </section>

  ${sec('terms', 'SEO terms', 'The full terminology, in plain words.', `
      <dl class="gloss">${glossary.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>`)}

  ${cta('Get found with us.')}
</main>`;

const projects = [
  { id: 'history', name: 'History Illustrations', host: 'historyillustrations.com', palette: 'terracotta', kind: 'Website',
    text: 'Illustrated booklets on Florida history, sold in Florida museums, historic attractions and gift shops, with art and illustration licensing.',
    pages: [['https://www.historyillustrations.com/', 'Home'], ['https://www.historyillustrations.com/about', 'About'], ['https://www.historyillustrations.com/wholesale', 'Wholesale']] },
  { id: 'carpentry', name: 'All Saints Carpentry', host: 'allsaintscarpentry.com', palette: 'sandstone', kind: 'Website',
    text: 'Carpentry and home renovation in St. Augustine: renovations, custom carpentry, trim, kitchens and baths.',
    pages: [['https://www.allsaintscarpentry.com/', 'Home'], ['https://www.allsaintscarpentry.com/gallery', 'Gallery']] },
  { id: 'gig', name: 'Guest Insiders Guide', host: 'guestinsidersguide.com', palette: 'emerald', kind: 'Our media',
    text: 'Our insider city guides for Florida and Southern cities, curated by hospitality professionals and locals.',
    pages: [['https://guestinsidersguide.com/', 'Home'], ['https://guestinsidersguide.com/st-augustine.html', 'St. Augustine guide'], ['https://guestinsidersguide.com/experiences.html', 'Experiences']] },
  { id: 'gi-global', name: 'Guest Insiders Global', host: 'guestinsiders.neocities.org', palette: 'navy-orange', kind: 'Our media',
    text: 'Guest Insiders city editions with local listings for visitors and concierges, each city in its own colours.',
    pages: [['https://guestinsiders.neocities.org/', 'Home'], ['https://guestinsiders.neocities.org/stpete/', 'St. Pete'], ['https://guestinsiders.neocities.org/neworleans/', 'New Orleans']] },
  { id: 'hdg', name: 'Historic Dining Guide', host: 'Historic Dining Guide', palette: 'gold-leaf', kind: 'Our media', local: true,
    text: 'Our printed guide to 18 restaurants and best spots in historic St. Augustine, and its page on this site.',
    pages: [['https://guestinsiders.com/', 'Guest Insiders home'], ['dining-guide.html', 'The guide'], ['dining-guide.html#guide', 'The restaurants']] },
];

// three screenshots per site, cycling in a browser frame; each one opens the page it shows
const shots = (p) => `<div class="proj__art" data-slides="4200">
          <div class="proj__stage">${p.pages.map(([url, label], k) => `
            <a class="proj__shot${k ? '' : ' is-on'}" data-slide href="${url}"${/^https?:/.test(url) ? ' target="_blank" rel="noopener"' : ''} aria-label="${p.name}: ${label}${/^https?:/.test(url) ? ' (opens in a new tab)' : ''}">
              <span class="proj__bar"><i></i><i></i><i></i><em>${/^https?:/.test(url) ? url.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '') : 'xenia · ' + label.toLowerCase()}</em></span>
              <img src="assets/portfolio/${p.id}-${k + 1}.jpg" srcset="assets/portfolio/${p.id}-${k + 1}-720.jpg 720w, assets/portfolio/${p.id}-${k + 1}.jpg 1280w" sizes="(max-width: 860px) 92vw, 600px" width="1280" height="800" alt="${p.name}, ${label} page"${k ? ' loading="lazy"' : ''}>
            </a>`).join('')}
          </div>
          <div class="proj__dots" aria-hidden="true">${p.pages.map(([, label]) => `<span><i data-dot></i>${label}</span>`).join('')}</div>
        </div>`;

// "Your website here": three example sites drawn in HTML (made-up businesses, not clients)
const examples = () => `<div class="proj__art" data-slides="4200">
          <div class="proj__stage" role="group" aria-label="Example websites: a builder, a restaurant and bar, and a pressure washing company">
            <div class="proj__shot is-on" data-slide>
              <span class="proj__bar"><i></i><i></i><i></i><em>ardenvalebuild.com</em></span>
              <div class="mk mk--build" aria-hidden="true">
                <div class="mk-b__hero">
                  <img src="assets/web/build-crew.jpg" alt="" width="1120" height="840" loading="lazy" decoding="async">
                  <div class="mk__nav"><span class="mk-b__logo"><i>AV</i>Arden &amp; Vale<small>Builders</small></span><span class="mk__links"><span>Projects</span><span>Services</span><span>About</span></span><em>Get a quote</em></div>
                  <div class="mk-b__panel"><small>Commercial builders since 2004</small><strong>We build spaces that work as hard as you do.</strong></div>
                </div>
                <div class="mk-b__strip">
                  <span><img src="assets/web/build-frame.jpg" alt="" width="480" height="320" loading="lazy" decoding="async"><b>Harbor Point offices</b></span>
                  <span><img src="assets/web/build-roof.jpg" alt="" width="480" height="320" loading="lazy" decoding="async"><b>Mill Road clinic</b></span>
                  <span class="mk-b__stat"><b>320+</b>projects delivered on schedule</span>
                </div>
              </div>
            </div>
            <div class="proj__shot" data-slide>
              <span class="proj__bar"><i></i><i></i><i></i><em>frostworksbar.com</em></span>
              <div class="mk mk--bar" aria-hidden="true">
                <div class="mk__nav"><span class="mk-r__logo">Frost Works<small>bar · kitchen</small></span><span class="mk__links"><span>Menu</span><span>Cocktails</span><span>Events</span></span><em>Book a table</em></div>
                <div class="mk-r__hero">
                  <div class="mk-r__text"><small>In a 1920s ice house</small><strong>Cold drinks,<br>warm room.</strong><p>House cocktails, a wood-fired kitchen and live music on the weekends.</p><span class="mk-r__btns"><em>See the menu</em><i>Private events</i></span></div>
                  <svg class="mk-r__art" viewBox="0 0 240 170">
                    <rect x="14" y="40" width="212" height="130" fill="#7a3b2a"/><path d="M14 40h212v8H14z" fill="#5e2c1f"/>
                    <path d="M14 58h212M14 76h212M14 94h212M14 112h212M14 130h212M14 148h212" stroke="#6a3123" stroke-width="1"/>
                    <rect x="62" y="14" width="116" height="30" rx="2" fill="#0f2621" stroke="#c9a45c" stroke-width="1.5"/>
                    <text x="120" y="34" text-anchor="middle" fill="#c9a45c" font-family="Georgia, serif" font-size="10.5" letter-spacing="2.2">FROST WORKS</text>
                    <g fill="#f3c977"><rect x="30" y="62" width="40" height="70" rx="20" ry="20"/><rect x="100" y="62" width="40" height="70" rx="20" ry="20"/><rect x="170" y="62" width="40" height="70" rx="20" ry="20"/></g>
                    <g stroke="#5e2c1f" stroke-width="2.4"><path d="M50 62v70M30 92h40M30 112h40M120 62v70M100 92h40M100 112h40M190 62v70M170 92h40M170 112h40"/></g>
                    <rect x="0" y="150" width="240" height="20" fill="#0f2621"/>
                    <g fill="#c9a45c"><circle cx="40" cy="146" r="3"/><circle cx="90" cy="146" r="3"/><circle cx="150" cy="146" r="3"/><circle cx="200" cy="146" r="3"/></g>
                  </svg>
                </div>
                <div class="mk-r__strip"><span><b>Tonight</b>Live jazz on the patio</span><span><b>Happy hour</b>Every weekday, 4 to 6</span><span><b>Kitchen</b>Smoked fish dip, flatbreads</span></div>
              </div>
            </div>
            <div class="proj__shot" data-slide>
              <span class="proj__bar"><i></i><i></i><i></i><em>brightsidewash.com</em></span>
              <div class="mk mk--wash" aria-hidden="true">
                <div class="mk__nav"><span class="mk-w__logo"><i></i>Brightside<small>Pressure washing</small></span><span class="mk__links"><span>Services</span><span>Our work</span><span>Areas</span></span><em>Free quote</em></div>
                <div class="mk-w__hero">
                  <div class="mk-w__text"><small>Driveways · Roofs · Decks · Homes</small><strong>Like new again, in an afternoon.</strong><span class="mk-w__ticks"><span>Licensed and insured</span><span>Quote within 24 hours</span></span><em>Get my free quote</em></div>
                  <div class="mk-w__ba"><span class="mk-w__dirty"><b>Before</b></span><span class="mk-w__clean"><b>After</b></span><span class="mk-w__handle"></span></div>
                </div>
                <div class="mk-w__strip"><span><i>◆</i>Driveways</span><span><i>◆</i>Roof soft wash</span><span><i>◆</i>Decks and fences</span><span><i>◆</i>House wash</span></div>
              </div>
            </div>
          </div>
          <div class="proj__dots" aria-hidden="true"><span><i data-dot></i>Construction</span><span><i data-dot></i>Restaurant &amp; bar</span><span><i data-dot></i>Local service</span></div>
        </div>`;

export const portfolio = () => `<main id="main">
  ${pageHead('Portfolio · Websites', 'Websites and projects we\'ve made.', 'Every site and project by our team, from Florida history to fine carpentry and our own city guides. New work is added as it launches.')}

  <section class="section" aria-label="Projects">
    <div class="wrap folio">
      <article class="proj proj--next frame" id="yours" data-border="floral" data-palette="coral-reef">
        ${examples()}
        <div class="proj__text"><h2>Your website here.</h2><p>Here is what we could build for a builder, a restaurant and bar, or a local service business. Yours gets added to this page when it launches.</p><a class="btn btn--primary" href="index.html#book">Start yours${ARROW}</a></div>
      </article>${projects.map((p, k) => `
      <article class="proj frame" id="${p.id}" data-border="floral" data-palette="${p.palette}">
        ${shots(p)}
        <div class="proj__text">
          <p class="eyebrow">${String(k + 1).padStart(2, '0')} · ${p.kind}</p>
          <h2>${p.name}</h2>
          <p>${p.text}</p>
          <a class="btn btn--primary" href="${p.pages[0][0]}"${p.local ? '' : ' target="_blank" rel="noopener"'}>${p.local ? 'See the guide' + ARROW : 'Visit ' + p.host + OUT}</a>
        </div>
      </article>`).join('')}
    </div>
  </section>

  <section class="section section--tight" id="cases" aria-labelledby="cases-h">
    <div class="wrap folio-note">
      <p class="eyebrow">Case studies</p>
      <h2 id="cases-h">Seven clients, real results. <span class="muted">Like a website under $1,000 that landed two $50,000 jobs.</span></h2>
      <a class="with__all" href="case-studies.html">Read the case studies${ARROW}</a>
    </div>
  </section>

  ${cta('Build the next one with us.')}
</main>`;

// payment: 'godaddy' (live page, link pending) or 'quickbooks' (backup page, not linked)
export const invoice = (pay = 'godaddy') => {
  const prov = pay === 'quickbooks' ? 'QuickBooks' : 'GoDaddy Payments';
  const hosts = ['Neocities', 'Netlify', 'Cloudflare Pages', 'WordPress', 'Squarespace', 'Wix', 'GoDaddy'];
  return `<main id="main">
  ${pageHead('Pricing', 'Pay your invoice online.', `Pay securely by card or bank transfer through ${prov}. Have your invoice number ready.`)}

  <section class="section" id="pay" aria-labelledby="pay-h">
    <div class="wrap">
      <div class="pay">
        <div>
          <h2 id="pay-h">Pay with ${prov}.</h2>
          <ol class="pay__steps">
            <li>Find the invoice number on the invoice we emailed you.</li>
            <li>Press the button and enter the amount and invoice number.</li>
            <li>You get a receipt by email as soon as it's paid.</li>
          </ol>
        </div>
        <div class="pay__box">
          <!-- PAYMENT LINK: paste the ${prov} payment link into href and remove aria-disabled and the "is-off" class -->
          <a class="btn btn--primary btn--lg is-off" href="#pay" aria-disabled="true">Pay with ${prov}${ARROW}</a>
          <p class="fine">Online payment opens soon. Until then, pay using the link in your invoice email, or call <a href="tel:+19043475955">904-347-5955</a>.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="card" aria-labelledby="card-h">
    <div class="wrap">
      <div class="card-pay">
        <div class="card-pay__head">
          <p class="eyebrow">Credit card portal</p>
          <h2 id="card-h">Pay by credit or debit card.</h2>
          <p>We take Visa, Mastercard, American Express and Discover, plus Apple Pay and Google Pay on devices that support them. Card payments go through the ${prov} secure checkout, so your card details never touch our website.</p>
          <ul class="card-pay__brands" aria-label="Cards we accept"><li>Visa</li><li>Mastercard</li><li>American Express</li><li>Discover</li><li>Apple Pay</li><li>Google Pay</li></ul>
          <!-- CARD PORTAL LINK: paste the ${prov} card checkout link into href and remove aria-disabled and the "is-off" class -->
          <a class="btn btn--primary btn--lg is-off" href="#card" aria-disabled="true">Open the card portal${ARROW}</a>
          <p class="fine">The card portal opens soon. Until then, use the pay link in your invoice email.</p>
        </div>
        <ol class="card-pay__steps">
          <li><b>Open the card portal.</b><span>The button takes you to the ${prov} checkout page, a secure page run by ${prov}.</span></li>
          <li><b>Enter your invoice number and amount.</b><span>Both are on the invoice we emailed you, so we can match your payment to your project.</span></li>
          <li><b>Enter your card, or tap Apple Pay or Google Pay.</b><span>Your card number goes straight to ${prov}, encrypted. We never see or store it.</span></li>
          <li><b>Get your receipt.</b><span>${prov} emails your receipt right away, and we mark the invoice paid.</span></li>
        </ol>
      </div>
      <p class="card-pay__note">Paying a deposit or splitting an invoice? Enter the amount you're paying today. A question about a charge? Email <a href="mailto:hello@guestinsiders.com">hello@guestinsiders.com</a> or call <a href="tel:+19043475955">904-347-5955</a>.</p>
    </div>
  </section>

  <section class="section" id="osmium-promise" aria-labelledby="osmium-promise-h">
    <div class="wrap">
      <div class="osmium-note">
        <p class="eyebrow">Osmium · YouTube and Facebook ads</p>
        <h2 id="osmium-promise-h">Paying for Osmium? <span class="muted">Your six-month ad program comes with our ROAS promise.</span></h2>
        <p class="promise"><b>Our ROAS promise:</b> “We will beat your current ROAS or we return the fee.”</p>
        <a class="with__all" href="prices.html#osmium">See the Osmium package${ARROW}</a>
      </div>
    </div>
  </section>

  <section class="section" id="web-costs" aria-labelledby="web-costs-h">
    <div class="wrap">
      <div class="costs">
        <div class="section-head">
          <p class="eyebrow">Web design costs</p>
          <h2 id="web-costs-h">What goes into your website price. <span class="muted">Every site is quoted for you; these are the starting points.</span></h2>
        </div>
        <dl class="cost">
          <div class="cost__row">
            <dt><b>Hosting, including your domain</b><span>Domain prices vary by name and registrar, such as Namecheap or GoDaddy, and premium hosting keeps your site fast and secure. Most domains cost about the same unless the name is already taken.</span></dt>
            <dd>From $250 / year<small>Inquire for a quote</small></dd>
          </div>
          <div class="cost__row">
            <dt><b>Design fee</b><span>Depends on how complex and how large your site is: how many pages, how they're organized, and whether you want animation or custom video.</span>
              <ul class="cost__sub">
                <li><b>First page or landing page:</b> $500</li>
                <li><b>Each additional page:</b> $95 (our $100 page rate, less 5%)</li>
                <li><b>Landing pages</b> are included in the design fee.</li>
              </ul></dt>
            <dd>From $500<small>Quoted from there</small></dd>
          </div>
          <div class="cost__row">
            <dt><b>Choose your host</b><span>We build on the platform that suits you.</span>
              <ul class="hosts">${hosts.map((h) => `<li>${h}</li>`).join('')}</ul>
              <ul class="hosts hosts--shop"><li>Shopify</li><li>Square</li></ul>
              <span>Shopify and Square depend on the plan you choose. Inquire for a quote.</span>
              <details class="cost__more"><summary>See Shopify and Square pricing</summary><p>Hosting on Shopify or Square starts at <b>$1,000 a year</b>. Hosting usually runs at least $120 a month without a retainer, so this is our holiday rate, a saving on the usual $1,440 a year.</p></details></dt>
            <dd>Depends on the plan<small>Shopify and Square from $1,000 / year</small></dd>
          </div>
          <div class="cost__row">
            <dt><b>SEO</b><span>Very personal: it depends on where you want backlinks (we can place you on several local websites) and how strong your advertising plan is. We set it with you on the first or second call. <a href="seo.html">See SEO</a>.</span></dt>
            <dd>Variable</dd>
          </div>
          <div class="cost__row">
            <dt><b>Funnel map</b><span>If your business is ready for a funnel, we map it with you on the sales call as part of your business plan, so we never charge twice for the same work.</span></dt>
            <dd>Included<small>No extra charge</small></dd>
          </div>
          <div class="cost__row">
            <dt><b>See our designs</b><span>Websites and projects we've made.</span></dt>
            <dd><a class="btn btn--primary" href="portfolio.html">Portfolio${ARROW}</a></dd>
          </div>
        </dl>
      </div>
    </div>
  </section>

  ${cta('Have a question about your invoice?', 'Call 904-347-5955 or send us a message.')}
</main>`;
};

// Partners (2026-12-22): integration partners, plus the three prongs (stay tools, Guest Insiders, Florida Concierge Club)
const PARTNERS = [
  ['Airbnb', 'airbnb', 'Booking channel'], ['Anytime Booking', 'anytime-booking', 'Booking management'], ['Avantio', 'avantio', 'Property management'],
  ['Beds24', 'beds24', 'Property management'], ['Cloudbeds', 'cloudbeds', 'Hotel platform'], ['Escapia', 'escapia', 'Vacation rental software'],
  ['Guesty', 'guesty', 'Property management', 'svg'], ['Homhero', 'homhero', 'Channel connections'], ['Hospitable', 'hospitable', 'Rental management'],
  ['Host Tools', 'host-tools', 'Rental management'], ['Hostaway', 'hostaway', 'Rental operations'], ['Hosteeva', 'hosteeva', 'Property management'],
  ['Hostex', 'hostex', 'Rental platform'], ['Hosthub', 'hosthub', 'Channel manager'], ['Hostify', 'hostify', 'Property management'],
  ['Lodgify', 'lodgify', 'Bookings and websites'], ['Mews', 'mews', 'Hotel PMS'], ['Octorate', 'octorate', 'Distribution and pricing'],
  ['OwnerRez', 'ownerrez', 'Property management'], ['Rent Manager', 'rent-manager', 'Property management'], ['Rentlio', 'rentlio', 'Hotel and rental PMS'],
  ['Smily', 'smily', 'Owner and manager services'], ['Stayntouch', 'stayntouch', 'Hotel PMS'], ['Streamline', 'streamline', 'Enterprise rentals', 'svg'],
  ['SuperControl', 'supercontrol', 'Booking management'], ['Tokeet', 'tokeet', 'Property management'], ['Track', 'track', 'Rental back office'],
  ['Uplisting', 'uplisting', 'Rental management'], ['Zeevou', 'zeevou', 'PMS and direct booking'],
];
const PSITE = {
  'airbnb': 'https://www.airbnb.com/',
  'anytime-booking': 'https://anytimebooking.eu/',
  'avantio': 'https://www.avantio.com/',
  'beds24': 'https://beds24.com/',
  'cloudbeds': 'https://www.cloudbeds.com/',
  'escapia': 'https://www.escapia.com/',
  'guesty': 'https://www.guesty.com/',
  'homhero': 'https://homhero.com.au/',
  'hospitable': 'https://hospitable.com/',
  'host-tools': 'https://hosttools.com/',
  'hostaway': 'https://www.hostaway.com/',
  'hosteeva': 'https://www.hosteeva.com/',
  'hostex': 'https://hostex.io/',
  'hosthub': 'https://hosthub.com/',
  'hostify': 'https://hostify.com/',
  'lodgify': 'https://www.lodgify.com/',
  'mews': 'https://www.mews.com/',
  'octorate': 'https://www.octorate.com/',
  'ownerrez': 'https://www.ownerrez.com/',
  'rent-manager': 'https://www.rentmanager.com/',
  'rentlio': 'https://rentl.io/',
  'smily': 'https://www.smily.com/',
  'stayntouch': 'https://www.stayntouch.com/',
  'streamline': 'https://www.streamlinevrs.com/',
  'supercontrol': 'https://www.supercontrol.co.uk/',
  'tokeet': 'https://www.tokeet.com/',
  'track': 'https://trackhospitality.com/',
  'uplisting': 'https://www.uplisting.io/',
  'zeevou': 'https://zeevou.com/',
};
const pimg = (id, ext, night) => ext === 'svg' ? `assets/partners/${id}${night}.svg` : `assets/partners/m/p-${id}${night}.webp`;
const plogo = ([name, id, , ext = 'png']) => `<span class="plogo"><img class="plogo__day" src="${pimg(id, ext, '')}" alt="${name}" loading="lazy" decoding="async"><img class="plogo__night" src="${pimg(id, ext, '-night')}" alt="${name}" loading="lazy" decoding="async"></span>`;
const clogo = (id, name) => `<div class="clogo"><img class="plogo__day" src="assets/clients/${id}.png" alt="${name} logo" loading="lazy" decoding="async"><img class="plogo__night" src="assets/clients/${id}-night.png" alt="${name} logo" loading="lazy" decoding="async"></div>`;
const slides = (items) => `<div class="tp__show" data-slides="3200">${items.map(([src, cap], k) => `
            <figure class="tp__slide${k ? '' : ' is-on'}" data-slide><img src="assets/hov/${src}.jpg" alt=""${k ? ' loading="lazy"' : ''} decoding="async"><figcaption>${cap}</figcaption></figure>`).join('')}
            <div class="tp__dots" aria-hidden="true">${items.map(() => '<i data-dot></i>').join('')}</div>
          </div>`;
const logoShow = () => {
  const groups = [PARTNERS.slice(0, 6), PARTNERS.slice(6, 12), PARTNERS.slice(12, 18)];
  return `<div class="tp__show tp__show--logos" data-slides="3200">${groups.map((g, k) => `
            <div class="tp__slide tp__logos${k ? '' : ' is-on'}" data-slide>${g.map(plogo).join('')}</div>`).join('')}
            <div class="tp__dots" aria-hidden="true">${groups.map(() => '<i data-dot></i>').join('')}</div>
          </div>`;
};

export const partners = () => `<main id="main">
  ${pageHead('Partners', 'Our partners', 'The booking and property platforms our hosts and hotels already run, our Guest Insiders city guides, and the Florida Concierge Club. Three prongs, one goal: a guest who loves their stay and tells people about it.')}

  <div class="pmarq" aria-hidden="true"><div class="pmarq__track">${[...PARTNERS, ...PARTNERS].map((p) => plogo(p).replaceAll(' loading="lazy"', '')).join('')}</div></div>
  ${brandMarquee(true)}

  ${sec('three', 'Our three-prong approach', 'Before they arrive, when they arrive, and every day of the stay. <span class="muted">Each prong covers a moment the others can’t.</span>', `
      <div class="tp">
        <article class="tp__card">
          ${logoShow()}
          <p class="tp__n">01</p>
          <h3>Stay platforms</h3>
          <p>Hosts and hotels run their bookings on the platforms below. We plan around the tools you already use, so local tips and offers reach guests in the messages and stay details they already get, with no new system for your team to learn.</p>
          <a class="tp__link" href="#logos">See all ${PARTNERS.length} partners${ARROW}</a>
        </article>
        <article class="tp__card">
          ${slides([['web-gi-global', 'guestinsiders.com'], ['web-gig', 'Guest Insiders Guide'], ['gi-sta-street', 'St. Augustine street promo']])}
          <p class="tp__n">02</p>
          <h3>Guest Insiders</h3>
          <p>Our own city guides for St. Augustine, St. Pete, Clearwater and more, online and in print. Guests find where to eat, drink and explore from people who live here, and the places they visit are the businesses we advertise.</p>
          <a class="tp__link" href="gi-prices.html">Guest Insiders prices${ARROW}</a>
        </article>
        <article class="tp__card">
          ${slides([['print-concierge-card', 'Concierge QR card'], ['hdg-cover', 'Historic Dining Guide'], ['gi-moves-guests', 'Marketing that moves guests']])}
          <p class="tp__n">03</p>
          <h3>Florida Concierge Club</h3>
          <p>The hospitality connection: a paid membership, like a local attractions association, that connects local businesses with hotel concierges through our Concierge Engine™. Members get networking, education, introductions and promotions, so the people guests ask for tips know your business.</p>
          <a class="tp__link" href="hospitality.html">Hospitality marketing${ARROW}</a>
        </article>
      </div>`)}

  ${sec('satisfaction', 'Why it works', 'Happier guests, better reviews, more bookings.', `
      <ol class="tp-flow">
        <li><b>Before the trip</b><span>The stay platforms carry the booking. Our ads on <a href="social-media.html">YouTube and Facebook</a> and the <a href="portfolio.html">Guest Insiders website</a> help guests plan.</span></li>
        <li><b>On arrival</b><span>A Concierge Club desk or host hands over the <a href="dining-guide.html">Historic Dining Guide</a>, a <a href="branding.html#print">discount card</a> from a local restaurant and a QR card to the online guide.</span></li>
        <li><b>During the stay</b><span>Guests eat, shop and book tours at places we vouch for. Each QR code and link is tracked, so <a href="xray.html">we see what works</a>.</span></li>
        <li><b>After they leave</b><span>A great stay turns into reviews and return visits for the host, and new customers for the businesses in our guides.</span></li>
      </ol>`)}

  ${sec('clients', 'Clients', 'Long-term clients, proven results.', `
      <div class="brands3 brands3--clients">
        <article><a href="https://emeraldsinternational.com/" target="_blank" rel="noopener" aria-label="Emeralds International website">${clogo('emeralds', 'Emeralds International')}</a><p class="svc__n">Emeralds International · Key West</p><h3>Zero customers to 100+ new ones</h3><p>Their airport discount cards brought in no one. Our hand-made key cards and a Mel Fisher coin giveaway brought more than 100 first-time customers from one promotion.</p><a class="tp__link" href="case-studies.html#emeralds">Read the case study${ARROW}</a><a class="tp__link" href="https://emeraldsinternational.com/" target="_blank" rel="noopener">emeraldsinternational.com${OUT}</a></article>
        <article>${clogo('ron-jon', 'Ron Jon Surf Shop')}<p class="svc__n">Ron Jon Surf Shop</p><h3>20+ years of hotel marketing</h3><p>We have placed their cards in hotels and run their everyday marketing for more than two decades.</p><a class="tp__link" href="hospitality.html">Hospitality marketing${ARROW}</a></article>
        <article><a href="https://www.keywestconcierge.com/" target="_blank" rel="noopener" aria-label="Key West Concierge website">${clogo('key-west-concierge', 'Key West Concierge')}</a><p class="svc__n">Key West Concierge · under Fury</p><h3>20+ years of steady promotion</h3><p>Hotel card distribution and routine marketing, year after year, for Key West Concierge, the main concierge hiring branch of Fury.</p><a class="tp__link" href="case-studies.html#kwc">Read the case study${ARROW}</a><a class="tp__link" href="https://www.keywestconcierge.com/" target="_blank" rel="noopener">keywestconcierge.com${OUT}</a></article>
      </div>
      <a class="with__all" href="case-studies.html">See all case studies${ARROW}</a>
      <p class="fine">Work delivered through Guest Insiders, now handled by Xenia under our holding company’s policy.</p>`)}

  ${sec('logos', 'Who we work with', `Hotels, Key West partners and ${PARTNERS.length} stay platforms. <span class="muted">One guest experience.</span>`, `
      <h3 class="plogos__h">Hotel brands and Key West partners</h3>
      <ul class="plogos plogos--brands">${HOTELS.map((b) => `
        <li>${b[3] ? `<a href="${b[3]}" target="_blank" rel="noopener">` : '<div>'}${btile(b, b[0] ? b[1] : '')}<b>${b[1]}</b><span>${b[2]}</span>${b[3] ? '</a>' : '</div>'}</li>`).join('')}
      </ul>
      <h3 class="plogos__h">Stay platforms</h3>
      <ul class="plogos">${PARTNERS.map((p) => `
        <li><a href="${PSITE[p[1]]}" target="_blank" rel="noopener">${plogo(p)}<b>${p[0]}</b><span>${p[2]}</span></a></li>`).join('')}
      </ul>
      <p class="plogos__cta">Names and logos belong to their owners and show the platforms we work with, not an endorsement. Want your platform listed? <a href="index.html#book">Get in touch</a>.</p>
      <p class="tp-more">More from Xenia: <a href="advertising.html">Advertising</a> · <a href="social-media.html">Social media</a> · <a href="gi-prices.html">Guest Insiders prices</a> · <a href="dining-guide.html">Historic Dining Guide</a> · <a href="portfolio.html">Portfolio</a> · <a href="questions.html">Questions</a></p>`)}

  ${cta('Put your business in front of every guest.')}
</main>`;
