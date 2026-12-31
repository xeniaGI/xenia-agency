# 12-24: brand logos for the carousels -> assets/partners/brands/*.png
# Trims empty margins, upscales anything under 500px with Lanczos + light sharpening, caps width at 900.
import os, math
from PIL import Image, ImageChops, ImageFilter, ImageDraw, ImageFont
SRC = 'C:/Users/Admin/AppData/Local/Temp/claude/480a5e66efa2c729/e0730509-48c6-44ea-8b6f-398f54da2c03/images/'
OUT = 'assets/partners/brands/'; os.makedirs(OUT, exist_ok=True)
SURV = 'C:/Users/Admin/.claude/projects/C--Users-Admin-Desktop-xenia-holdings/e0730509-48c6-44ea-8b6f-398f54da2c03/tool-results/image-490787b00d6bf1f19dea8203244e78e91a4ade8894dadf4c764f12b476e7cb0a.png'
items = {'embassy-suites': SRC + '13.webp', 'hilton-garden-inn': SRC + '14.webp', 'history-illustrations': SRC + '15.png',
         'key-west-quest': SRC + '16.png', 'marriott': SRC + '18.png', 'hilton': SRC + '19.png', 'courtyard': SRC + '20.png',
         'hyatt': SRC + '21.png', 'holiday-inn': SRC + '22.png', 'diamonds-international': SRC + '24.png',
         'all-saints-carpentry': SRC + '26.webp', 'key-west-survivor': SURV,
         'ron-jon': 'assets/clients/ron-jon.png', 'emeralds': 'assets/clients/emeralds.png'}

def trim(im):
    rgba = im.convert('RGBA'); bg = Image.new('RGBA', rgba.size, rgba.getpixel((0, 0)))
    diff = ImageChops.difference(rgba, bg).convert('L').point(lambda v: 255 if v > 18 else 0)
    box = diff.getbbox()
    if not box: return rgba
    pad = int(max(box[2] - box[0], box[3] - box[1]) * 0.04)
    return rgba.crop((max(0, box[0] - pad), max(0, box[1] - pad), min(rgba.width, box[2] + pad), min(rgba.height, box[3] + pad)))

def finish(im, name):
    if min(im.size) < 500 and max(im.size) < 900:
        f = max(500 / min(im.size), 1.0); f = min(f, 900 / max(im.size)) if max(im.size) * f > 900 else f
        f = max(f, 2.0) if max(im.size) < 450 else f
        im = im.resize((round(im.width * f), round(im.height * f)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.6, 70, 2))
    if im.width > 900: im = im.resize((900, round(im.height * 900 / im.width)), Image.LANCZOS)
    im.save(OUT + name + '.png', optimize=True); print(name, im.size, os.path.getsize(OUT + name + '.png') // 1024, 'KB')

for name, path in items.items():
    im = Image.open(path); im.load()
    # logos on a solid colored square keep their background; logos on white/transparent get trimmed
    finish(trim(im) if name not in ('key-west-quest', 'history-illustrations', 'key-west-survivor') else im.convert('RGBA'), name)

# Key West Concierge: compass rose from keywestconcierge.com (drawn from its SVG geometry) + wordmark in its Caprasimo font
S = 6  # draw big, then shrink for clean edges
W, H = 1500 * S // 2, 300 * S // 2
img = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(img)
cx, cy, sc = 150 * S // 2, 150 * S // 2, 2.6 * S / 2
P = lambda x, y, rot: (cx + ((x - 50) * math.cos(rot) - (y - 50) * math.sin(rot)) * sc, cy + ((x - 50) * math.sin(rot) + (y - 50) * math.cos(rot)) * sc)
d.ellipse([cx - 33 * sc, cy - 33 * sc, cx + 33 * sc, cy + 33 * sc], fill='#FFFEFB', outline='#24214F', width=round(1.6 * sc))
for k in range(0, 360, 6):
    a = math.radians(k); d.ellipse([cx + 28.5 * sc * math.cos(a) - .6 * sc, cy + 28.5 * sc * math.sin(a) - .6 * sc, cx + 28.5 * sc * math.cos(a) + .6 * sc, cy + 28.5 * sc * math.sin(a) + .6 * sc], fill='#8E97D8')
for deg in (45, 135, 225, 315):
    r = math.radians(deg); d.polygon([P(50, 21, r), P(55.5, 44.5, r), P(50, 50, r)], fill='#F6921E'); d.polygon([P(50, 21, r), P(44.5, 44.5, r), P(50, 50, r)], fill='#FFC56B')
for deg, (a, b) in ((0, ('#0B6F7C', '#2CC4C9')), (90, ('#0B6F7C', '#2CC4C9')), (180, ('#E8456B', '#FF8FA6')), (270, ('#0B6F7C', '#2CC4C9'))):
    r = math.radians(deg); d.polygon([P(50, 2, r), P(57, 43, r), P(50, 50, r)], fill=a); d.polygon([P(50, 2, r), P(43, 43, r), P(50, 50, r)], fill=b)
d.ellipse([cx - 5.2 * sc, cy - 5.2 * sc, cx + 5.2 * sc, cy + 5.2 * sc], fill='#24214F'); d.ellipse([cx - 2.2 * sc, cy - 2.2 * sc, cx + 2.2 * sc, cy + 2.2 * sc], fill='#FFC56B')
try: big = ImageFont.truetype('not upload/_downloads/kwc/caprasimo.woff2', 100 * S // 2); print('font: Caprasimo')
except Exception as e: big = ImageFont.truetype('C:/Windows/Fonts/georgiab.ttf', 100 * S // 2); print('font fallback', e)
small = ImageFont.truetype('C:/Windows/Fonts/seguisb.ttf', 50 * S // 2)
x0 = 300 * S // 2
d.text((x0, 150 * S // 2), 'Key West ', font=big, fill='#24214F', anchor='ls')
d.text((x0 + d.textlength('Key West ', font=big), 150 * S // 2), 'Concierge', font=big, fill='#0B6F7C', anchor='ls')
d.text((x0 + 4 * S, 228 * S // 2), 'A Key West travel guide', font=small, fill='#55528A', anchor='ls')
img = img.crop(img.getbbox()); img = img.resize((img.width // (S // 2) * 0 + round(img.width / S * 2 / 1.6), round(img.height / S * 2 / 1.6)), Image.LANCZOS)
finish(img, 'key-west-concierge')
# night version for the About and Partners logo spots (light text)
night = img.copy(); px = night.load()
for y in range(night.height):
    for x in range(night.width):
        r, g, b, a = px[x, y]
        if a and x > night.height * 1.05:
            if abs(r - 0x24) < 40 and abs(g - 0x21) < 40 and abs(b - 0x4F) < 50: px[x, y] = (255, 255, 255, a)
            elif abs(r - 0x0B) < 40 and abs(g - 0x6F) < 40 and abs(b - 0x7C) < 40: px[x, y] = (0x2C, 0xC4, 0xC9, a)
            elif abs(r - 0x55) < 40 and abs(g - 0x52) < 40 and abs(b - 0x8A) < 40: px[x, y] = (0xC9, 0xC6, 0xF0, a)
night.save('assets/clients/key-west-concierge-night.png', optimize=True); img.save('assets/clients/key-west-concierge.png', optimize=True)
print('kwc', img.size)
