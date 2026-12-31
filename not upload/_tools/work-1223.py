# 12-23: bar card scans squared up, card-back details, carpentry 2x2, graphic design samples
from PIL import Image, ImageDraw, ImageFilter
import os
def quad(src, tl, tr, br, bl, out, size=(700, 1214), r=0):
    im = Image.open(src).convert('RGB').transform(size, Image.QUAD, (*tl, *bl, *br, *tr), Image.BICUBIC)
    im.save(out, quality=88, optimize=True, progressive=True); return im
O = '_downloads/owner-1223/'
a = quad(O + '8.webp', (147, 189), (915, 189), (908, 1519), (142, 1519), 'assets/work/card-half-shell.jpg')
b = quad(O + '9.webp', (233, 309), (931, 304), (931, 1533), (231, 1533), 'assets/work/card-island-dogs.jpg')
for im, pts in ((a, [(30, 30), (350, 100), (350, 830), (350, 920), (350, 980), (560, 420)]), (b, [(40, 600), (330, 200), (350, 850)])):
    q = im.quantize(9).convert('RGB').getcolors(1000000); print(sorted([(n, '#%02x%02x%02x' % c) for n, c in q], reverse=True))
# carpentry gallery, 2 x 2
W, H, g = 1280, 800, 12
S = Image.new('RGB', (W, H), '#fdfdf8')
for i, n in enumerate(('g73', 'g80', 'g79', 'g99')):
    im = Image.open(f'_downloads/carpentry/{n}.jpg').convert('RGB'); w, h = (W - g * 3) // 2, (H - g * 3) // 2
    k = max(w / im.width, h / im.height); im = im.resize((round(im.width * k) + 1, round(im.height * k) + 1), Image.LANCZOS)
    x, y = (im.width - w) // 2, (im.height - h) // 2; S.paste(im.crop((x, y, x + w, y + h)), (g + i % 2 * (w + g), g + i // 2 * (h + g)))
def shot(im, name):
    for w, s in ((1280, ''), (720, '-720')): im.resize((w, round(w * 10 / 16)), Image.LANCZOS).save(f'assets/portfolio/{name}{s}.jpg', quality=84, optimize=True, progressive=True)
shot(S, 'carpentry-2')
# the printed Historic Dining Guide, on a table-green ground
c = Image.open('assets/hdg/brochure-cover.webp').convert('RGB'); T = Image.new('RGB', (1280, 800), '#17302a')
k = min(1120 / c.width, 720 / c.height); c = c.resize((round(c.width * k), round(c.height * k)), Image.LANCZOS)
sh = Image.new('L', T.size, 0); x, y = (1280 - c.width) // 2, (800 - c.height) // 2; ImageDraw.Draw(sh).rectangle((x + 6, y + 16, x + c.width - 6, y + c.height + 14), fill=170)
T.paste('#081410', (0, 0), sh.filter(ImageFilter.GaussianBlur(18))); T.paste(c, (x, y)); shot(T, 'hdg-2')
# rack card: one panel of the Florida Coastal brochure
r = Image.open('assets/work/gi-coastal-brochure.jpg').convert('RGB'); w = r.width // 3; r.crop((r.width - w, 0, r.width, r.height)).save('assets/work/rack-coastal.jpg', quality=88)
print('brochure', Image.open('assets/hdg/brochure-cover.webp').size, r.size)
