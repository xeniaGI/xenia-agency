# Makes the header and footer logo files from the owner's logo images (2026-12-20).
# Run: python -I _tools/logos.py <xenia.png> <gig.png>
import sys
from PIL import Image

xenia_src, gig_src = sys.argv[1], sys.argv[2]

def knock_out_white(im, soft=40):
    """White background -> transparent, with soft edges so the letters stay smooth."""
    im = im.convert("RGBA")
    px = im.load()
    w, h = im.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            d = 255 - min(r, g, b)          # how far from white
            if d < 8:
                px[x, y] = (r, g, b, 0)
            elif d < soft:
                px[x, y] = (r, g, b, int(a * (d - 8) / (soft - 8)))
    return im.crop(im.getbbox())

def recolor_dark(im, rgb):
    """Dark (low-light) ink -> given colour; gold star and other bright colours stay."""
    im = im.copy()
    px = im.load()
    w, h = im.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a and max(r, g, b) < 110:
                px[x, y] = (*rgb, a)
    return im

x = knock_out_white(Image.open(xenia_src))
x.thumbnail((720, 720), Image.LANCZOS)
x.save("logo/xenia-logo.png", optimize=True)
recolor_dark(x, (238, 241, 230)).save("logo/xenia-logo-light.png", optimize=True)

g = knock_out_white(Image.open(gig_src))
g.thumbnail((420, 420), Image.LANCZOS)
g.save("logo/gig-logo.png", optimize=True)
recolor_dark(g, (238, 241, 230)).save("logo/gig-logo-light.png", optimize=True)

for f in ["xenia-logo", "xenia-logo-light", "gig-logo", "gig-logo-light"]:
    im = Image.open(f"logo/{f}.png")
    print(f, im.size)
