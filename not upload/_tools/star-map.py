# 12-23: the Constellation map on a real USGS aerial photo (public domain), graded to night, with stars at each address
from PIL import Image, ImageFilter, ImageEnhance
import numpy as np, re, html
OX, OY, K = 130, 76, .7
im = Image.open('_downloads/star-map/aerial.jpg').convert('RGB').crop((int(OX * 2.4), int(OY * 2.4), int(OX * 2.4) + 1680, int(OY * 2.4) + 1109))
im = im.filter(ImageFilter.UnsharpMask(1.6, 70, 2)); a = np.asarray(im).astype(float) / 255
L = a @ [.3, .59, .11]; L = np.clip((L - .2) / .62, 0, 1) ** 1.15
stops = np.array([[8, 12, 34], [30, 42, 92], [92, 104, 168], [232, 226, 250]]) / 255; p = L * 3; i = np.clip(p.astype(int), 0, 2); f = (p - i)[..., None]
night = stops[i] * (1 - f) + stops[i + 1] * f
water = (a[..., 1] > a[..., 0] + .035) & (np.abs(a[..., 1] - a[..., 2]) < .1) & (L < .5)
wm = np.asarray(Image.fromarray((water * 255).astype('uint8')).filter(ImageFilter.MedianFilter(9)).filter(ImageFilter.GaussianBlur(5))).astype(float)[..., None] / 255
out = night * .74 + a * .26 * np.array([1.05, .98, .95]); out = out * (1 - wm * .8) + (np.array([13, 30, 74]) / 255 + (a - a.mean()) * .5) * wm * .8
Y, X = np.mgrid[0:1, 0:1]; h, w = L.shape; yy, xx = np.mgrid[0:h, 0:w]; v = 1 - .34 * np.clip((((xx / w - .42) / .75) ** 2 + ((yy / h - .5) / .7) ** 2), 0, 1)
Image.fromarray((np.clip(out * v[..., None], 0, 1) * 255).astype('uint8')).save('assets/hdg/star-map-night.webp', quality=80, method=6)
import os; print(os.path.getsize('assets/hdg/star-map-night.webp'))
D = 'M0-10 2.9-4 9.5-3.1 4.7 1.5 5.9 9.5 0 5-5.9 9.5-4.7 1.5-9.5-3.1-2.9-4Z'
S = [('City Perks Coffee Co.', 382, 57, 'e'), ('Milltop Tavern', 383, 76, 'e'), ('The Colonial Quarter', 388, 101, 'e'), ('The Spanish Bakery', 396, 122, 's'), ('Columbia Restaurant', 400, 223, 's'), ('Prohibition Kitchen', 411, 258, 's'), ('Collage Restaurant', 362, 231, 'e'),
     ('Cordova Chophouse', 386, 397, 's'), ('Café Alcazar', 350, 426, 'e'), ('The Ice Plant', 122, 571, 's'), ('River & Fort', 490, 176, 's'), ('Meehan’s Irish Pub', 491, 196, 's'), ('Tini Martini', 491, 216, 's'), ('Harry’s Seafood', 494, 283, 's'), ('Casa Reina', 499, 325, 's', 1), ('The Oldest House', 545, 612, 's', 1)]
def star(k, t):
    n, x, y, an, *big = t; s, dx = (1.7, 22) if big else (.86, 14)
    return f'  <g class="cs-star{" cs-star--big" if big else ""}" transform="translate({x} {y})" tabindex="0" role="img" aria-label="{html.escape(n)}" style="--d:-{k * .47 % 3.4:.2f}s"><circle r="13"/><path transform="scale({s})" d="{D}"/><text x="{dx if an == "s" else -dx}" y="{21 if n.startswith("Columbia") else 5}" text-anchor="{"start" if an == "s" else "end"}">{html.escape(n)}</text></g>'
links = 'M382 57L383 76L388 101L396 122L362 231L400 223L411 258L386 397L350 426L122 571M490 176L491 196L491 216L494 283L499 325L545 612M411 258L494 283'
lab = lambda x, y, t, r=0, c='cs-label', a='middle': f'<text class="{c}" transform="translate({x} {y}){f" rotate({r})" if r else ""}" text-anchor="{a}">{t}</text>'
svg = f'''<svg viewBox="0 0 1000 660" role="group" aria-label="Aerial map of downtown St. Augustine at night with a gold star at each advertiser">
  <image href="assets/hdg/star-map-night.webp" width="1000" height="660" preserveAspectRatio="xMidYMid slice"/>
  <path class="cs-link" d="{links}"/>
  {lab(480, 20, 'Castillo de San Marcos', c='cs-place')}{lab(255, 352, 'Flagler College', c='cs-place')}{lab(690, 150, 'Matanzas Bay', c='cs-place')}{lab(720, 330, 'Bridge of Lions', c='cs-place')}{lab(620, 465, 'City marina', c='cs-place')}{lab(430, 351, 'The Plaza', c='cs-place')}{lab(920, 250, 'Davis Shores', c='cs-place')}{lab(372, 26, '↑ Raintree · Aunt Kate’s', c='cs-off', a='end')}{lab(984, 452, 'O’Steen’s →', c='cs-off', a='end')}
  {lab(190, 414, 'King St', -8)}{lab(330, 150, 'Cordova St', 82)}{lab(440, 560, 'St. George St', 78)}{lab(150, 262, 'Orange St to the City Gate' if 0 else 'Saragossa St')}{lab(118, 480, 'Riberia St', 88)}{lab(583, 545, 'Avenida Menendez', 74)}
{chr(10).join(star(k, t) for k, t in enumerate(S))}
</svg>'''
s = open('constellation.html', encoding='utf8').read(); i = s.index('<figure class="cmap">'); j = s.index('</figure>', i)
s = s[:i] + '<figure class="cmap">\n        ' + svg + '\n        <figcaption><span>Each star sits at the business’s street address.</span><span>Aerial photo: USGS, The National Map</span></figcaption>\n      ' + s[j:]
open('constellation.html', 'w', encoding='utf8', newline='').write(s)
