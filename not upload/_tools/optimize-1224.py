# Make the site's images smaller without changing how they look (owner asked 12-24).
# JPG/WebP: longest side capped at 1400px, re-saved at quality 82. PNG logos: capped at 600px wide, 256 colours.
# A file is only replaced when the new one is at least 5% smaller. Originals are in "_backup 2026-12-24 images".
import os
from PIL import Image
before = after = 0
for root in ('assets', 'logo'):
    for r, _, fs in os.walk(root):
        for f in fs:
            p = os.path.join(r, f); ext = f.lower().rsplit('.', 1)[-1]
            if ext not in ('jpg', 'jpeg', 'png', 'webp'): continue
            old = os.path.getsize(p); before += old
            im = Image.open(p); im.load()
            tmp = p + '.tmp'
            if ext in ('jpg', 'jpeg', 'webp'):
                im = im.convert('RGB')
                if max(im.size) > 1400: im.thumbnail((1400, 1400), Image.LANCZOS)
                if ext == 'webp': im.save(tmp, 'WEBP', quality=80, method=6)
                else: im.save(tmp, 'JPEG', quality=82, optimize=True, progressive=True)
            else:
                im = im.convert('RGBA')
                if im.width > 600: im = im.resize((600, round(im.height * 600 / im.width)), Image.LANCZOS)
                im.quantize(256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE).save(tmp, 'PNG', optimize=True)
            new = os.path.getsize(tmp)
            if new < old * 0.95: os.replace(tmp, p); after += new
            else: os.remove(tmp); after += old
print(f'images: {before/1e6:.1f} MB -> {after/1e6:.1f} MB')
