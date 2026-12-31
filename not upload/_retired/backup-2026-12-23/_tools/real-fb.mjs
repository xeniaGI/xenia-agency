// 12-22: the sample café ad on the social media page uses real coffee photos (from our St. Pete and
// St. Augustine Guest Insiders sites) instead of drawn icons.
const ph = (k, cls) => `<img class="${cls}" src="assets/work/${k}.jpg" alt="" width="960" height="600" decoding="async">`;   // no lazy loading: hidden slides never count as on screen
export function realFbAd(html) {
  const swaps = [
    ['<span class="kc-sun"></span>', ph('fb-shop', 'kc-photo')],
    ['<svg class="kc-glass"><use href="#kc-glass"/></svg><span class="kc-txt"><small>Freddo espresso</small><strong>Shaken to order.<br>Ready in two minutes.</strong></span>',
     ph('fb-latte', 'kc-photo') + '<span class="kc-txt"><small>Flat white</small><strong>Poured to order.<br>Ready in two minutes.</strong></span>'],
    ['<svg class="kc-card__art kc-card__art--glass"><use href="#kc-glass"/></svg><span class="kc-card__name">Freddo espresso</span>',
     ph('fb-cups', 'kc-card__photo') + '<span class="kc-card__name">Flat white</span>'],
    ['<svg class="kc-card__art kc-card__art--pastry"><use href="#kc-pastry"/></svg><span class="kc-card__name">Bougatsa, warm</span><span class="kc-card__price">$5</span>',
     ph('fb-affogato', 'kc-card__photo') + '<span class="kc-card__name">Affogato</span><span class="kc-card__price">$6</span>'],
    ['<div class="kc-slide kc-slide--offer" data-slide>', '<div class="kc-slide kc-slide--offer" data-slide>' + ph('fb-affogato', 'kc-photo')],
    ['<div class="kc-slide kc-slide--end" data-slide>', '<div class="kc-slide kc-slide--end" data-slide>' + ph('fb-cafe-front', 'kc-photo')],
    ['<div class="kc-card kc-card--coral" data-slide>', '<div class="kc-card kc-card--coral" data-slide>' + ph('fb-latte', 'kc-card__photo')],
  ];
  for (const [a, b] of swaps) {
    if (!html.includes(a)) throw new Error('real-fb: missing ' + a.slice(0, 60));
    html = html.replace(a, b);
  }
  return html;
}
