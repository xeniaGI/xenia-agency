# FCC footer logo (transparent, day + night) and the GIG phone slide, from the owner's 12-23 images
import sys
from PIL import Image
src = sys.argv[1]
im = Image.open(src + '/11.webp').convert('RGB')
px = im.load(); w, h = im.size
a = Image.new('L', im.size)
ap = a.load()
for y in range(h):
    for x in range(w):
        r, g, b = px[x, y]
        ap[x, y] = max(0, min(255, int((255 - min(r, g, b)) * 255 / 200)))
box = a.point(lambda v: 255 if v > 40 else 0).getbbox()
a = a.crop(box)
pad = 8
for name, col in (('fcc-logo.png', (12, 78, 100)), ('fcc-logo-light.png', (226, 236, 232))):
    out = Image.new('RGBA', (a.width + 2 * pad, a.height + 2 * pad), col + (0,))
    solid = Image.new('RGBA', a.size, col + (255,)); solid.putalpha(a)
    out.paste(solid, (pad, pad))
    out.thumbnail((900, 900), Image.LANCZOS)
    out.save('logo/' + name, optimize=True)
    print(name, out.size)
ph = Image.open(src + '/12.webp').convert('RGB')
ph.thumbnail((1280, 1280), Image.LANCZOS)
ph.save('assets/work/gig-phone.jpg', quality=86, optimize=True, progressive=True)
print('gig-phone.jpg', ph.size)
