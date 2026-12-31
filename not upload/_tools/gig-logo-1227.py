# New Guest Insiders Guide logo (from guestinsidersguide.com/images/gig-logo.png, white background)
# -> logo/gig-logo.png (transparent) and logo/gig-logo-light.png (lettering turned cream for dark mode).
# Run from the site root: python -I "not upload/_tools/gig-logo-1227.py"
from PIL import Image

SRC = 'not upload/_downloads/gi-1227/gig-logo.png'
im = Image.open(SRC).convert('RGB')
W, H = im.size
src = im.load()
day = Image.new('RGBA', (W, H)); d = day.load()
night = Image.new('RGBA', (W, H)); n = night.load()
CREAM = (238, 241, 230)

for y in range(H):
    for x in range(W):
        r, g, b = src[x, y]
        lo, hi = min(r, g, b), max(r, g, b)
        sat = hi - lo
        # alpha: white and near-white become transparent; colored or dark pixels stay solid
        if sat < 40:
            a = max(0.0, min(1.0, (252 - lo) / 60))
        else:
            a = max(0.0, min(1.0, (252 - lo) / 30 + sat / 120))
        if a <= 0:
            d[x, y] = (0, 0, 0, 0); n[x, y] = (0, 0, 0, 0); continue
        # take the white back out of the edge pixels so they don't leave a halo
        cr, cg, cb = (max(0, min(255, round((c - 255 * (1 - a)) / a))) for c in (r, g, b))
        A = round(a * 255)
        d[x, y] = (cr, cg, cb, A)
        # lettering is dark teal (blue about equal to green); the palm is green with almost no blue, the key is gold
        lettering = x >= 185 and cb >= 0.6 * cg and cr <= cg + 10 and max(cr, cg, cb) < 150
        n[x, y] = (*CREAM, A) if lettering else (cr, cg, cb, A)

day.save('logo/gig-logo.png', optimize=True)
night.save('logo/gig-logo-light.png', optimize=True)
print('wrote logo/gig-logo.png and logo/gig-logo-light.png', W, H)
