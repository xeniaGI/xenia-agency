// Xenia floral border (2026-12-22), drawn after the owner's hand-inked sketch:
// flowering vines in two opposite corners (top right and bottom left), with brush-stroke leaves and dots.
// Used on the portfolio only. Any element with data-border gets the frame; data-palette picks the colours.
(function (root) {
  'use strict';

  // vine = the curling stems, petal = flower colour, accent = leaves, dots and flower centres
  var PALETTES = {
    terracotta: { vine: '#b5643f', petal: '#f0b44c', accent: '#8f3b22' },
    sandstone: { vine: '#a07a4e', petal: '#e6c48f', accent: '#7a5634' },
    emerald: { vine: '#1f3a2a', petal: '#e2b04a', accent: '#a8842c', dark: { vine: '#9cc6a8' } },
    'navy-orange': { vine: '#14304d', petal: '#f2a36b', accent: '#e0782a', dark: { vine: '#8fb3d9' } },
    'gold-leaf': { vine: '#a8842c', petal: '#f3dc8e', accent: '#7a5a14', dark: { accent: '#e7c66b' } },
    'coral-reef': { vine: '#d2524a', petal: '#f6c35b', accent: '#b03a33' }
  };

  var BOX = 320;   // the corner art is drawn in a 320-unit box from the top-left corner
  function n(v) { return Math.round(v * 10) / 10; }
  function pt(cx, cy, r, a) { return n(cx + r * Math.cos(a)) + ' ' + n(cy + r * Math.sin(a)); }
  // five rounded petals
  function flower(cx, cy, r, rot) {
    var d = '';
    for (var k = 0; k < 5; k++) {
      var a = rot + k * Math.PI * 2 / 5;
      d += 'M' + cx + ' ' + cy + 'C' + pt(cx, cy, r * 0.62, a - 0.78) + ' ' + pt(cx, cy, r * 1.08, a - 0.4) + ' ' + pt(cx, cy, r, a) +
        'C' + pt(cx, cy, r * 1.08, a + 0.4) + ' ' + pt(cx, cy, r * 0.62, a + 0.78) + ' ' + cx + ' ' + cy + 'Z';
    }
    return d;
  }
  function veins(cx, cy, r, rot) {
    var d = '';
    for (var k = 0; k < 5; k++) { var a = rot + k * Math.PI * 2 / 5; d += 'M' + cx + ' ' + cy + 'L' + pt(cx, cy, r * 0.55, a); }
    return d;
  }
  // a pointed brush-stroke leaf from (x, y), len long, pointing at angle a
  function leaf(x, y, len, a) {
    var w = len * 0.3, mx = x + Math.cos(a) * len / 2, my = y + Math.sin(a) * len / 2, px = -Math.sin(a) * w, py = Math.cos(a) * w;
    var tx = x + Math.cos(a) * len, ty = y + Math.sin(a) * len;
    return 'M' + n(x) + ' ' + n(y) + 'Q' + n(mx + px) + ' ' + n(my + py) + ' ' + n(tx) + ' ' + n(ty) + 'Q' + n(mx - px) + ' ' + n(my - py) + ' ' + n(x) + ' ' + n(y) + 'Z';
  }
  // mirror along the corner's diagonal (top edge <-> left edge)
  function swap(path) { return path.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, '$2 $1'); }

  var TOP = {
    vine: 'M58 30C100 6 130 44 170 28C205 14 230 30 262 22C290 15 306 34 294 47C284 56 269 47 275 39' +
      'M170 28C176 52 200 58 211 47C219 39 209 30 202 36M110 22C118 6 136 2 147 10',
    leaves: [[96, 25, 28, -0.6], [236, 27, 24, 0.25], [190, 50, 19, 0.9], [138, 38, 16, 2.4]],
    dots: [[278, 60, 2.6], [287, 67, 2], [262, 9, 2.3], [251, 5, 1.8], [121, 45, 2.2], [129, 51, 1.7], [214, 64, 2.4], [223, 69, 1.8], [303, 24, 1.8]]
  };
  var ART = {
    vine: TOP.vine + swap(TOP.vine),
    leaves: TOP.leaves.map(function (l) { return leaf(l[0], l[1], l[2], l[3]); }).join('') +
      TOP.leaves.map(function (l) { return leaf(l[1], l[0], l[2], Math.PI / 2 - l[3]); }).join(''),
    dots: TOP.dots.concat(TOP.dots.map(function (d) { return [d[1], d[0], d[2]]; })),
    flowers: [[50, 50, 36, -0.35], [150, 25, 15, 0.4], [25, 150, 15, 1.1]]
  };

  function svgFor(paletteId, w, h, darkMode) {
    var p = PALETTES[paletteId] || PALETTES.terracotta;
    var c = { vine: p.vine, petal: p.petal, accent: p.accent };
    if (darkMode && p.dark) for (var k in p.dark) c[k] = p.dark[k];
    var s = Math.max(0.3, Math.min(1, w / (BOX * 3.4), h / (BOX * 1.45)));
    var flowers = ART.flowers.map(function (f) { return flower(f[0], f[1], f[2], f[3]); }).join('');
    var centres = ART.flowers.map(function (f) { return '<circle cx="' + f[0] + '" cy="' + f[1] + '" r="' + n(f[2] * 0.2) + '"/>'; }).join('');
    var lines = ART.flowers.map(function (f) { return veins(f[0], f[1], f[2], f[3]); }).join('');
    var dots = ART.dots.map(function (d) { return '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="' + d[2] + '"/>'; }).join('');
    var art =
      '<path d="' + ART.vine + '" stroke="' + c.vine + '" stroke-width="4.2"/>' +
      '<path d="' + ART.vine + '" stroke="' + c.petal + '" stroke-width="1.3" opacity=".85"/>' +
      '<g fill="' + c.accent + '" stroke="none"><path d="' + ART.leaves + '"/>' + dots + '</g>' +
      '<path d="' + flowers + '" fill="' + c.petal + '" stroke="' + c.accent + '" stroke-width="1.4"/>' +
      '<path d="' + lines + '" stroke="' + c.accent + '" stroke-width="1.2" opacity=".7"/>' +
      '<g fill="' + c.accent + '" stroke="none">' + centres + '</g>';
    // top right (mirrored) and bottom left (mirrored), like the sketch
    var g = function (t) { return '<g transform="' + t + ' scale(' + s + ')">' + art + '</g>'; };
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      g('translate(' + w + ' 0) scale(-1 1)') + g('translate(0 ' + h + ') scale(1 -1)') + '</svg>';
  }

  var api = { PALETTES: PALETTES, svgFor: svgFor };
  root.XeniaBorders = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (typeof document === 'undefined') return;

  var frames = [].slice.call(document.querySelectorAll('[data-border]'));
  if (!frames.length) return;
  var dark = function () { return document.documentElement.dataset.theme === 'dark'; };
  function draw(el) {
    var w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight);
    if (w && h) el._xb.innerHTML = svgFor(el.dataset.palette, w, h, dark());
  }
  var ro = 'ResizeObserver' in window ? new ResizeObserver(function (list) { list.forEach(function (r) { draw(r.target); }); }) : null;
  frames.forEach(function (el) {
    el.classList.add('xb');
    el._xb = document.createElement('span');
    el._xb.className = 'xb__art';
    el.insertBefore(el._xb, el.firstChild);
    draw(el);
    if (ro) ro.observe(el); else addEventListener('resize', function () { draw(el); });
  });
  new MutationObserver(function () { frames.forEach(draw); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
})(typeof window !== 'undefined' ? window : globalThis);
