# 12-25b: calmer graphic design panels + transparent logos.
# 1) Design pieces shown as a print floating on the tile (transparent WebP with a soft shadow), not a full-bleed crop.
# 2) Logos panel: History Illustrations, All Saints Carpentry with backgrounds removed (+ night versions).
# 3) Footer Guest Insiders Guide logo: 2x, plus a night version with cream lettering.
import os
from PIL import Image, ImageFilter, ImageDraw, ImageOps

W = 'assets/work/'
OUT = 'assets/work/gd/'; os.makedirs(OUT, exist_ok=True)
S = 900  # tile size

def mock(src, name, box=.74, tilt=0):
    im = Image.open(W + src).convert('RGB')
    sc = min(S * box / im.width, S * box / im.height)
    im = im.resize((round(im.width * sc), round(im.height * sc)), Image.LANCZOS)
    piece = Image.new('RGBA', im.size); piece.paste(im)
    m = Image.new('L', im.size, 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, im.width - 1, im.height - 1], 8, fill=255)
    piece.putalpha(m)
    if tilt: piece = piece.rotate(tilt, Image.BICUBIC, expand=True)
    canvas = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    x, y = (S - piece.width) // 2, (S - piece.height) // 2 - 6
    sh = Image.new('L', (S, S), 0); sh.paste(piece.getchannel('A').point(lambda a: a * .30), (x + 10, y + 22))
    sh = sh.filter(ImageFilter.GaussianBlur(22))
    shadow = Image.new('RGBA', (S, S), (20, 32, 40, 0)); shadow.putalpha(sh)
    canvas = Image.alpha_composite(canvas, shadow); canvas.alpha_composite(piece, (x, y))
    canvas.save(OUT + name + '.webp', quality=84, method=6)

for src, name, box, tilt in [
    ('menu-print-casa-reina.jpg', 'menu-casa-reina', .72, 0),
    ('gi-coastal-brochure.jpg', 'brochure-gi', .76, 0), ('emeralds-brochure.jpg', 'brochure-emeralds', .78, 0),
    ('gi-placed-card.jpg', 'flyer-placed', .76, 0), ('gi-hotel-guide.jpg', 'flyer-hotel-guide', .72, 0),
    ('emeralds-gift.jpg', 'promo-gift', .78, 0), ('gi-postcard-front.jpg', 'promo-postcard', .78, 0),
    ('gi-sta-street.jpg', 'ad-sta-street', .78, 0), ('emeralds-cleaning.jpg', 'ad-emeralds', .78, 0),
    ('card-island-dogs.jpg', 'rack-island-dogs', .74, 0), ('rack-coastal.jpg', 'rack-coastal', .74, 0),
]:
    mock(src, name, box, tilt)

LOGO = 'assets/work/gd/logo-'
def lum(p): return .299 * p[0] + .587 * p[1] + .114 * p[2]

# History Illustrations: clear the black outside the stamp edge (flood from the corners)
hi = Image.open('assets/partners/brands/history-illustrations.png').convert('RGBA')
key = hi.convert('RGB').point(lambda v: 255 if v < 60 else 0).convert('L')
mask = Image.new('L', hi.size, 0); px = key.load()
from collections import deque
seen = mask.load(); q = deque([(0, 0), (hi.width - 1, 0), (0, hi.height - 1), (hi.width - 1, hi.height - 1)])
dark = hi.convert('RGB').load()
while q:
    x, y = q.popleft()
    if x < 0 or y < 0 or x >= hi.width or y >= hi.height or seen[x, y]: continue
    if max(dark[x, y]) > 70: continue
    if 270 <= x <= 520 and 740 <= y <= 790: continue  # keep the copyright line
    seen[x, y] = 255; q.extend([(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)])
alpha = ImageOps.invert(mask.filter(ImageFilter.MaxFilter(3))).filter(ImageFilter.GaussianBlur(.8))
hi.putalpha(alpha); hi = hi.crop(hi.getbbox()); hi.thumbnail((640, 640), Image.LANCZOS); hi.save(LOGO + 'history-illustrations.webp', quality=90, method=6)

# All Saints Carpentry: keep drill + lettering, drop the parchment
asc = Image.open('assets/partners/brands/all-saints-carpentry.png').convert('RGB').crop((130, 160, 780, 770))
a = Image.new('L', asc.size); ap = a.load(); cp = asc.load()
for y in range(asc.height):
    for x in range(asc.width):
        r, g, b = cp[x, y]; L = lum((r, g, b))
        beige = r >= g >= b - 4 and r - b < 80
        ap[x, y] = 255 if not beige else max(0, min(255, round((205 - L) * 255 / 60)))
asc = asc.convert('RGBA'); asc.putalpha(a); asc = asc.crop(a.point(lambda v: 255 if v > 40 else 0).getbbox())
asc.thumbnail((640, 640), Image.LANCZOS); asc.save(LOGO + 'all-saints-carpentry.webp', quality=90, method=6)
# night: dark lettering -> cream (lettering sits in the lower part)
n = asc.copy(); npx = n.load(); top = int(n.height * .52)
for y in range(top, n.height):
    for x in range(n.width):
        r, g, b, al = npx[x, y]
        if al and lum((r, g, b)) < 110 and max(r, g, b) - min(r, g, b) < 60: npx[x, y] = (242, 236, 222, al)
n.save(LOGO + 'all-saints-carpentry-night.webp', quality=90, method=6)

# Guest Insiders Guide (footer): 2x and a night version with cream lettering
g = Image.open('not upload/backup 2026-12-25b (before design panels)/logo/gig-logo.png').convert('RGBA')
g2 = g.resize((g.width * 2, g.height * 2), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.2, 60, 2))
g2.save('logo/gig-logo.png', optimize=True)
gn = g2.copy(); p = gn.load()
for y in range(gn.height):
    for x in range(int(gn.width * .40), gn.width):
        r, gg, b, al = p[x, y]
        if al and lum((r, gg, b)) < 175 and gg >= r - 6 and gg - b < 45: p[x, y] = (244, 240, 226, al)
gn.save('logo/gig-logo-light.png', optimize=True)
for f in sorted(os.listdir(OUT)): print(f, os.path.getsize(OUT + f) // 1024, 'KB')
