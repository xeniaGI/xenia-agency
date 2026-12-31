// 12-24: the Portfolio dropdown. Websites stay on portfolio.html; these three pages show the rest of the work.
import { ARROW, cta, pageHead } from './parts.mjs';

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

export const print = () => page('Portfolio · Print', 'Cards, bar cards and brochures.',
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
