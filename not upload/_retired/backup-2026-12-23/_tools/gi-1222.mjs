// 12-22 changes to gi-prices.html: price cards move below "Ads that never come home",
// the ad illustration becomes real St. Augustine examples, and the Constellation card's stars twinkle.
import fs from 'node:fs';
const f = 'gi-prices.html';
let s = fs.readFileSync(f, 'utf8');
if (s.includes('class="ad-real"')) { console.log('already done'); process.exit(0); }

// 1. move the price section under the pain section
const a = s.indexOf('  <!-- GI PRICES');
const b = s.indexOf('  <!-- pain point');
const prices = s.slice(a, b);
s = s.slice(0, a) + s.slice(b);
const cta = s.indexOf('  <section class="cta-band"');
s = s.slice(0, cta) + prices + s.slice(cta);

// 2. real St. Augustine ad examples instead of the bare play icon
const fig = `<figure class="pain__art ad-real" aria-label="Two real St. Augustine ad examples: a video ad seen far away, and a Guest Insiders listing and Keycard seen in town">
        <div class="ad-real__video">
          <img src="assets/gi/sta-flagler-960.jpg" alt="" width="960" height="600" loading="lazy" decoding="async">
          <span class="ad-real__badge">Ad · Tidewyrm Tours</span>
          <span class="ad-real__skip">Skip ad ›</span>
          <span class="ad-real__play" aria-hidden="true"></span>
          <span class="ad-real__bar"><i></i></span>
          <span class="ad-real__where">Seen in Ohio, 900 miles away</span>
        </div>
        <div class="ad-real__row">
          <div class="ad-real__listing">
            <img src="assets/hdg/casareina-1.jpg" alt="" width="960" height="600" loading="lazy" decoding="async">
            <div><small>Check-In · On the water</small><b>Casa Reina</b><span>1 Anderson Cir. · Bayfront</span><em>Website</em></div>
          </div>
          <div class="ad-real__key">
            <small>Keycard · at the front desk</small>
            <b>Casa Reina</b>
            <span>Rooftop views over the Bridge of Lions</span>
            <svg viewBox="0 0 21 21" aria-hidden="true"><path d="M0 0h7v7H0zM14 0h7v7h-7zM0 14h7v7H0z" fill="currentColor"/><path d="M1 1h5v5H1zM15 1h5v5h-5zM1 15h5v5H1z" fill="#fff"/><path d="M2 2h3v3H2zM16 2h3v3h-3zM2 16h3v3H2zM9 0h2v2H9zM8 3h2v3H8zM11 4h2v2h-2zM9 8h3v2H9zM0 9h2v2H0zM3 8h3v2H3zM14 9h2v3h-2zM18 8h3v2h-3zM9 12h2v3H9zM12 13h3v2h-3zM16 14h2v2h-2zM19 13h2v3h-2zM9 17h3v2H9zM13 18h2v3h-2zM16 18h4v2h-4z" fill="currentColor"/></svg>
          </div>
        </div>
        <div class="pain__stat"><div class="is-bad"><b>Far away</b>Most people who see the video ad</div><div class="is-good"><b>Next door</b>Hotel guests who see your listing and card</div></div>
        <figcaption class="ad-real__credit">Casa Reina is our featured Historic Dining Guide listing. Tidewyrm Tours is made up. Photo of Flagler College: Michael J. Vega, <a href="https://unsplash.com/photos/a-large-building-with-a-clock-tower-next-to-a-lush-green-park-xqOrdrdlByI" target="_blank" rel="noopener">Unsplash</a>.</figcaption>
      </figure>`;
s = s.replace(/<figure class="pain__art"[\s\S]*?<\/figure>/, fig);
s = s.replace('<p class="pain__tag">Tidewyrm Tours is a made-up example, not a client.</p>', '<p class="pain__tag">Tidewyrm Tours is a made-up example, not a client. Our prices are below.</p>');

// 3. twinkling stars on the Constellation card (20-75% opacity, slow, out of step)
const stars = [[8, 14, 3, 0], [22, 62, 2, 1.7], [38, 8, 2.5, 3.1], [55, 40, 2, .9], [71, 18, 3, 2.4], [86, 52, 2.5, 4.2], [93, 10, 2, 1.2], [14, 88, 2.5, 3.6], [47, 78, 2, .4], [64, 92, 3, 2.9], [80, 76, 2, 5], [30, 36, 2, 4.6]];
const sky = `<span class="gi-sky" aria-hidden="true">${stars.map(([x, y, r, d]) => `<i style="left:${x}%;top:${y}%;--r:${r}px;--d:-${d}s"></i>`).join('')}</span>`;
s = s.replace('<section class="price-card gi-card gi-card--constellation" aria-labelledby="g4">', '$&\n        ' + sky);

fs.writeFileSync(f, s);
console.log('ok');
