// Pages from the owner's 12-22 Xenia briefing: Services overview, Hospitality & tourism, About.
import { ARROW, cta, pageHead } from './parts.mjs';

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
    ['Brochures and rack cards', 'Restaurant menus', 'Postcards and flyers', 'Business cards', 'Gift certificates', 'Promotional and referral cards', 'Printed guides and publications', 'Banners and signage', 'QR code materials', 'Hotel and visitor distribution', 'Printing and fulfillment'], [['graphic-design.html', 'Graphic design']]],
  ['mail', 'Direct mail', 'Put your business into the hands of residents, neighborhoods and targeted businesses.',
    ['Residential direct mail', 'Every Door Direct Mail (EDDM)', 'Targeted mailing lists', 'Business-to-business mailers', 'New resident campaigns', 'Promotional postcards', 'Seasonal offers', 'Design, printing and mailing', 'QR codes and response tracking'], [['advertising.html#mail', 'Direct mail']]],
  ['email', 'Email marketing and retention', 'Stay connected with customers and give new ones a reason to return.',
    ['Email marketing strategy', 'Branded newsletters', 'Promotional campaigns', 'Automated welcome emails', 'Seasonal promotions', 'Digital coupons', 'Loyalty campaigns', 'Database management', 'Email performance reporting'], [['index.html#book', 'Ask about email marketing']]],
  ['pr', 'Public relations and community', 'Build awareness and reputation through stories, local connections and community involvement.',
    ['Press releases', 'Media outreach', 'Editorial features', 'Grand openings', 'Event promotion', 'Community partnerships', 'Influencer outreach', 'Product launches', 'Sponsorships', 'Business introductions'], [['advertising.html#pr', 'Public relations']]],
  ['hospitality', 'Hospitality and tourism marketing', 'Our specialty. We reach visitors before they arrive, during their stay and while they decide where to spend.',
    ['Hotel and concierge marketing', 'Guest referral programs', 'Destination marketing', 'Attraction and tour promotion', 'Restaurant marketing', 'Guest incentives and offers', 'Digital and printed visitor guides', 'In-room and front desk marketing', 'Familiarization tours', 'Seasonal tourism campaigns', 'Guest Insiders Guide advertising'], [['hospitality.html', 'Hospitality marketing']]],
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
  ['During their stay', 'Reach guests through the people and places they ask for local tips.', ['Hotel and concierge relationships', 'Front desk marketing', 'Digital concierge guides', 'Printed visitor guides', 'Guest referral cards', 'QR marketing', 'Exclusive guest offers'], 'print-concierge-card', 'advertising.html#gig'],
  ['When they’re ready to spend', 'Make it easy to reserve, buy a ticket or walk through your door.', ['Mobile-friendly menus', 'Digital coupons', 'Online reservations', 'Ticketing integration', 'Targeted promotions', 'Trackable guest incentives'], 'photo-harrys', 'web-design.html'],
  ['After their visit', 'Turn great experiences into reviews, repeat visits and referrals.', ['Follow-up email campaigns', 'Review requests', 'Loyalty programs', 'Return visitor incentives', 'Referral campaigns'], 'tv-sunset-tour', 'social-media.html'],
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

  <section class="section" id="journey" aria-labelledby="journey-h">
    <div class="wrap">
      ${head('journey', 'The guest journey', 'Reach guests throughout their trip.')}
      <div class="jr">${JOURNEY.map(([t, lead, items, img, href], k) => `
        <article class="jr__card">
          <img src="assets/hov/${img}.jpg" alt="" loading="lazy" decoding="async">
          <p class="svc__n">${String(k + 1).padStart(2, '0')}</p>
          <h3>${t}</h3>
          <p>${lead}</p>
          ${ul(items)}
          <a class="tp__link" href="${href}">Learn more${ARROW}</a>
        </article>`).join('')}
      </div>
    </div>
  </section>

  <section class="section" id="industries" aria-labelledby="industries-h">
    <div class="wrap">
      ${head('industries', 'We know hospitality', 'Industries we serve.')}
      ${ul(['Hotels, resorts and independent inns', 'Bed and breakfasts', 'Vacation rental companies', 'Restaurants, cafés and bars', 'Attractions and museums', 'Tours and sightseeing', 'Watersports and outdoor adventures', 'Retail and specialty stores', 'Jewelry and luxury retail', 'Spas and wellness', 'Entertainment venues', 'Destination and tourism organizations'], 'chips chips--list')}
    </div>
  </section>

  <section class="section" id="three-brands" aria-labelledby="three-brands-h">
    <div class="wrap">
      ${head('three-brands', 'Your three-brand advantage', 'Three brands. One mission.', 'Creative marketing, visitor engagement and hospitality relationships, working together to bring you more customers.')}
      ${BRANDS()}
    </div>
  </section>

  <section class="section fill" aria-labelledby="fill-h">
    <div class="wrap">
      <h2 id="fill-h">What would you like to fill?</h2>
      <ul class="fill__list"><li>More tables on Tuesday nights?</li><li>More seats on your sunset cruise?</li><li>More rooms in the shoulder season?</li><li>More visitors through your doors?</li><li>More appointments on your calendar?</li></ul>
      <p class="lead">Tell us what you want to accomplish, and we’ll build a campaign around it.</p>
    </div>
  </section>

  ${cta('Schedule a complimentary consultation.', 'We know hospitality. We know marketing.')}
</main>`;

export const BRANDS = () => `<div class="brands3">
        <article><p class="svc__n">Xenia</p><h3>The creative and marketing agency</h3><p>We build the strategy, create the advertising and run your campaigns.</p><a class="tp__link" href="services.html">Our services${ARROW}</a></article>
        <article><p class="svc__n">Guest Insiders Guide</p><h3>The guest discovery platform</h3><p>Digital guides, printed publications and guest promotions that connect visitors with local restaurants, attractions, shops and experiences.</p><a class="tp__link" href="gi-prices.html">Guest Insiders prices${ARROW}</a></article>
        <article><p class="svc__n">Florida Concierge Club</p><h3>The hospitality connection</h3><p>A paid membership, like a local attractions association, connecting local businesses with hotel concierges through our Hotel Concierge Engine™: networking, education, business introductions and promotions.</p><a class="tp__link" href="partners.html">Our partners${ARROW}</a></article>
      </div>`;

export const about = () => `<main id="main">
  ${pageHead('About Xenia', 'Hospitality is in our name.', 'Xenia comes from the ancient Greek tradition of hospitality: the bond between a host and a guest. It’s how we approach our work, our clients and the businesses we represent.')}

  <section class="section" id="story" aria-labelledby="story-h">
    <div class="wrap about">
      ${head('story', 'Our story', 'Two decades of hospitality marketing, one personal agency.')}
      <div class="about__text">
        <p>Founded by Cheri Clark, Xenia brings together more than 20 years of hospitality marketing, creative advertising and relationship building.</p>
        <p>From the Florida Keys to Florida’s Historic Coast, Cheri has worked with national brands, independent businesses, retailers, restaurants, museums and tourism operators. Today Xenia brings that experience to businesses that want a more personal, coordinated approach to marketing.</p>
        <p>We get to know our clients, understand their challenges and become an extension of their team. Your business is personal to you. It should be personal to your marketing agency, too.</p>
        <p class="about__base">Based in St. Augustine, Florida.</p>
      </div>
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
      ${head('how', 'How we work', 'Your outsourced marketing department.', 'One project or your whole marketing program: pick the level that fits.')}
      <div class="ways">
        <article><h3>Project-based</h3><p>Individual design and marketing projects.</p>${ul(['Website design', 'Logo and branding', 'Brochures and menus', 'Advertising creative', 'One-time campaigns'])}</article>
        <article><h3>Monthly marketing management</h3><p>Ongoing marketing support.</p>${ul(['Social media management', 'Email campaigns', 'Website updates', 'Seasonal promotions', 'Monthly reporting'])}</article>
        <article><h3>Full-service partnership</h3><p>Complete marketing coordination.</p>${ul(['Annual marketing strategy', 'Advertising budget management', 'Media planning and buying', 'Creative and production management', 'Hospitality relationship marketing'])}</article>
      </div>
      <div class="ways__note"><h3>One point of contact. A network of specialists.</h3><p>We bring in the creative, technical and production professionals your project needs, while you keep one person to talk to. See <a href="prices.html">prices</a>, our <a href="portfolio.html">work</a> or our <a href="partners.html">partners</a>.</p></div>
    </div>
  </section>

  ${cta('Big ideas. Personal service. One agency.', 'Let’s talk about your business.')}
</main>`;
