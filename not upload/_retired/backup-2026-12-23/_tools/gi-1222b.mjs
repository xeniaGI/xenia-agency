// 12-22 round 5: Chef's Kiss gets the Osmium starfall in holiday red, its preview becomes a minimal
// Historic Dining Guide (the owner's real brochure), the Constellation preview becomes a clean coloured map,
// and the Chef's Kiss page shows the minimal guide. Guarded: safe to re-run.
import fs from 'fs';
import { hdgCover, hdgInside, constellationMap } from './hdg-art.mjs';
let g = fs.readFileSync('gi-prices.html', 'utf8');
if (!g.includes('hdg-mini')) {
  g = g.replace('gi-card--kiss" data-glitter', 'gi-card--kiss" data-starfall');
  const peeks = [...g.matchAll(/<span class="gi-peek" aria-hidden="true">([\s\S]*?)<\/span>/g)];
  // first peek is Chef's Kiss, second is Constellation
  g = g.replace(peeks[0][0], `<span class="gi-peek gi-peek--hdg" aria-hidden="true">${hdgCover()}<small>The Historic Dining Guide</small></span>`);
  g = g.replace(peeks[1][0], `<span class="gi-peek" aria-hidden="true">${constellationMap()}<small>The downtown star map</small></span>`);
  fs.writeFileSync('gi-prices.html', g); console.log('gi-prices patched', peeks.length);
}
let d = fs.readFileSync('dining-guide.html', 'utf8');
if (!d.includes('hdg-mini')) {
  // Way 01: the line drawing becomes the minimal guide
  d = d.replace(/(<li class="way">\s*<div class="way__art" aria-hidden="true">)<svg viewBox="0 0 200 130"><rect x="22" y="14"[\s\S]*?<\/svg>/, `$1${hdgCover('hdg-mini--way')}`);
  // the page head shows the guide, cover over inside
  d = d.replace('<header class="page-head">\n    <div class="wrap">', '<header class="page-head page-head--hdg">\n    <div class="wrap">\n      <figure class="hdg-fold" aria-label="The Historic Dining Guide, cover and inside">' + hdgInside('hdg-fold__in') + hdgCover('hdg-fold__cover') + '<figcaption>The Historic Dining Guide, cover and inside</figcaption></figure>');
  fs.writeFileSync('dining-guide.html', d); console.log('dining-guide patched', d.includes('hdg-mini--way'), d.includes('hdg-fold'));
}
