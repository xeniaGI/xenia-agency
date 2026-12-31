# 12-27: new graphic design tiles from the owner's attachments, same "print floating on the tile" look as gd-1225b.py
# (transparent 900x900 WebP, rounded corners, soft shadow). Run from the site root.
import shutil
from PIL import Image, ImageFilter, ImageDraw

TMP = 'C:/Users/Admin/AppData/Local/Temp/claude/480a5e66efa2c729/e0730509-48c6-44ea-8b6f-398f54da2c03/images/'
SRC = 'not upload/_downloads/attach-1227/'
OUT = 'assets/work/gd/'
S = 900

# keep copies of the attachments with the other downloads
for a, b in [('37.png', 'mobile-guide-banner.png'), ('38.webp', 'nights-of-lights-post.webp'), ('39.webp', 'st-george-street.webp'),
             ('40.webp', 'dining-nightlife-shopping.webp'), ('41.webp', 'make-sure-they-find-you.webp')]:
    shutil.copyfile(TMP + a, SRC + b)

def mock(src, name, box=.76):
    im = Image.open(src).convert('RGB')
    sc = min(S * box / im.width, S * box / im.height)
    im = im.resize((round(im.width * sc), round(im.height * sc)), Image.LANCZOS)
    piece = Image.new('RGBA', im.size); piece.paste(im)
    m = Image.new('L', im.size, 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, im.width - 1, im.height - 1], 8, fill=255)
    piece.putalpha(m)
    canvas = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    x, y = (S - piece.width) // 2, (S - piece.height) // 2 - 6
    sh = Image.new('L', (S, S), 0); sh.paste(piece.getchannel('A').point(lambda a: a * .30), (x + 10, y + 22))
    sh = sh.filter(ImageFilter.GaussianBlur(22))
    shadow = Image.new('RGBA', (S, S), (20, 32, 40, 0)); shadow.putalpha(sh)
    canvas = Image.alpha_composite(canvas, shadow); canvas.alpha_composite(piece, (x, y))
    canvas.save(OUT + name + '.webp', quality=86, method=6)
    print(name, piece.size)

mock(SRC + 'st-george-street.webp', 'brochure-st-george', .80)
mock(SRC + 'dining-nightlife-shopping.webp', 'flyer-dining', .78)
mock(SRC + 'front-category-grid-win.png', 'rack-hotel-guest-guide', .80)
mock(SRC + 'make-sure-they-find-you.webp', 'ad-find-you', .80)
mock(SRC + 'mobile-guide-banner.png', 'ad-mobile-guide', .86)
mock(SRC + 'nights-of-lights-post.webp', 'social-nights-of-lights', .78)
