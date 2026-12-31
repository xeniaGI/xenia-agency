# Shrink the two oversized Key West logos (owner asked 12-24); originals kept in the 12-24 backup
import os
from PIL import Image
for f in ['bagatelle.png', 'key-lime-bike-tours.png']:
    p = 'kw logo/' + f
    im = Image.open(p).convert('RGB')
    im.thumbnail((800, 800), Image.LANCZOS)
    im.save(p, optimize=True)
    if os.path.getsize(p) > 1_000_000:
        im.quantize(256, method=Image.Quantize.MEDIANCUT).save(p, optimize=True)
    print(f, im.size, os.path.getsize(p) // 1024, 'KB')
