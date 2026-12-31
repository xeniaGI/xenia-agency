# 12-25h: two real Emeralds International photos (their own website) cropped 4:3 for the home case study
from PIL import Image
src = 'not upload/_downloads/emeralds-1225h/'
for name, out in [('ShopBagBannerweb.jpg', 'emeralds-store'), ('manuel-workbench.jpg', 'emeralds-workbench')]:
    im = Image.open(src + name).convert('RGB')
    w, h = im.size; cw = round(h * 4 / 3)
    if cw > w: cw = w; h2 = round(w * 3 / 4); im = im.crop((0, (h - h2) // 2, w, (h - h2) // 2 + h2))
    else: im = im.crop(((w - cw) // 2, 0, (w - cw) // 2 + cw, h))
    im = im.resize((960, 720), Image.LANCZOS)
    im.save(f'assets/work/{out}.webp', 'WEBP', quality=82, method=6)
    print(out, im.size)
