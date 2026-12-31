# 12-24f: Best Western, IHG, Renaissance (brand + St. Augustine) logos; Key West Quest art is the Key West Concierge logo.
import os, shutil
from PIL import Image, ImageChops, ImageFilter
SRC = 'C:/Users/Admin/AppData/Local/Temp/claude/480a5e66efa2c729/e0730509-48c6-44ea-8b6f-398f54da2c03/images/'
OUT = 'assets/partners/brands/'
def trim(im):
    rgba = im.convert('RGBA'); bg = Image.new('RGBA', rgba.size, rgba.getpixel((0, 0)))
    box = ImageChops.difference(rgba, bg).convert('L').point(lambda v: 255 if v > 18 else 0).getbbox()
    if not box: return rgba
    pad = int(max(box[2] - box[0], box[3] - box[1]) * 0.04)
    return rgba.crop((max(0, box[0] - pad), max(0, box[1] - pad), min(rgba.width, box[2] + pad), min(rgba.height, box[3] + pad)))
def finish(im, out):
    if min(im.size) < 500 and max(im.size) < 900:
        f = min(max(500 / min(im.size), 2.0), 900 / max(im.size))
        im = im.resize((round(im.width * f), round(im.height * f)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.6, 70, 2))
    if im.width > 900: im = im.resize((900, round(im.height * 900 / im.width)), Image.LANCZOS)
    im.save(out, optimize=True); print(out, im.size, os.path.getsize(out) // 1024, 'KB')
for name, f, keep in [('best-western', '27.webp', False), ('ihg', '28.jpg', False), ('renaissance', '29.jpg', False), ('renaissance-st-augustine', '30.jpg', True)]:
    im = Image.open(SRC + f); im.load()
    finish(im.convert('RGBA') if keep else trim(im), OUT + name + '.png')
# Key West Concierge = the Key West Quest art (keeps its own dark square, works day and night)
os.makedirs('not upload/_retired/kwc-built-logo', exist_ok=True)
for n in ('key-west-concierge.png', 'key-west-concierge-night.png'):
    p = 'assets/clients/' + n
    if os.path.exists(p): shutil.move(p, 'not upload/_retired/kwc-built-logo/' + n)
p = OUT + 'key-west-concierge.png'
if os.path.exists(p): shutil.move(p, 'not upload/_retired/kwc-built-logo/brands-key-west-concierge.png')
shutil.move(OUT + 'key-west-quest.png', p)
im = Image.open(p); print('kwc', im.size)
im.save('assets/clients/key-west-concierge.png', optimize=True); im.save('assets/clients/key-west-concierge-night.png', optimize=True)
