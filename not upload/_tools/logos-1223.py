# 12-23: client logos (Ron Jon, Fury, Emeralds), a dark-mode version of every partner and client logo, and the Key West set.
import os, glob, re, shutil
import numpy as np
from PIL import Image, ImageFilter, ImageChops
from collections import deque
O = '_downloads/owner-1223/'

def flood(cand):
    """pixels of `cand` connected to the image edge"""
    h, w = cand.shape; seen = np.zeros((h, w), bool); q = deque()
    for y in range(h):
        for x in (0, w - 1):
            if cand[y, x] and not seen[y, x]: seen[y, x] = 1; q.append((y, x))
    for x in range(w):
        for y in (0, h - 1):
            if cand[y, x] and not seen[y, x]: seen[y, x] = 1; q.append((y, x))
    while q:
        y, x = q.popleft()
        for ny, nx in ((y+1, x), (y-1, x), (y, x+1), (y, x-1)):
            if 0 <= ny < h and 0 <= nx < w and cand[ny, nx] and not seen[ny, nx]: seen[ny, nx] = 1; q.append((ny, nx))
    return seen

def unwhite(im, everywhere=False, hi=250):
    """white background -> real transparency (soft shadows and edges un-mixed from white)"""
    a = np.array(im.convert('RGB')).astype(float)
    m = 255 - a.min(-1)                               # how much ink
    m = np.where(m < 5, 0, m)
    region = np.ones(m.shape, bool) if everywhere else flood(m < hi)
    al = np.where(region, m / 255, 1.0)
    # inside flooded area only near-white and grey pixels fade; strong colours stay solid
    sat = a.max(-1) - a.min(-1)
    solid = region & (sat > 90)
    al[solid] = 1
    A = al[..., None]
    rgb = np.where(A > .01, (a - 255 * (1 - A)) / np.maximum(A, .01), a)
    return Image.fromarray(np.dstack([np.clip(rgb, 0, 255), al * 255]).astype(np.uint8), 'RGBA')

def trim(im, pad=0):
    b = im.getchannel('A').point(lambda v: 255 if v > 10 else 0).getbbox()
    return im.crop(b) if b else im

def night(im, keep=None):
    """readable on dark green: dark ink becomes light, keeping its hue; bright colours are left alone"""
    a = np.array(im.convert('RGBA')).astype(float); rgb = a[..., :3] / 255
    mx, mn = rgb.max(-1), rgb.min(-1); L = (mx + mn) / 2
    lum = rgb @ np.array([.2126, .7152, .0722]); lin = np.where(rgb <= .04, rgb / 12.92, ((rgb + .055) / 1.055) ** 2.4) @ np.array([.2126, .7152, .0722])
    sat = mx - mn
    dark = np.clip((.26 - lin) / .10, 0, 1)            # 1 = too dark to read, 0 = fine
    grey = np.clip((.30 - sat) / .15, 0, 1)            # greys and near-blacks go to paper white
    paper = np.array([.96, .97, .93])
    hue = rgb / np.maximum(mx, .02)[..., None]         # same hue at full brightness
    tint = hue * .55 + .42                             # lifted colour
    to = paper * grey[..., None] + np.clip(tint, 0, 1) * (1 - grey[..., None])
    if keep is not None: dark = dark * (1 - keep)
    out = rgb * (1 - dark[..., None]) + to * dark[..., None]
    return Image.fromarray(np.dstack([np.clip(out, 0, 1) * 255, a[..., 3]]).astype(np.uint8), 'RGBA')

def save(im, path, w=None):
    if w and im.width > w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    os.makedirs(os.path.dirname(path), exist_ok=True); im.save(path, optimize=True); print(path, im.size)

# ---------- client logos ----------
oth, kw = 'restaurant logos/other/', 'kw logo/'
for n, name in ((4, 'ron-jon-surf-shop'), (5, 'fury-key-west'), (6, 'emeralds-international')):
    im = Image.open(f'{O}{n}.webp'); im = im.convert('RGBA' if n == 4 else 'RGB')
    save(im, f'{oth}{name}-original.png'); save(im, f'{kw}{name}-original.png')

ron = trim(Image.open(O + '4.webp').convert('RGBA'))
save(ron, 'assets/clients/ron-jon.png', 1000)
# dark: the sign keeps its white face; a paper line goes around the black frame, and the loose (R) turns light
r = ron.resize((1000, round(ron.height * 1000 / ron.width)), Image.LANCZOS)
pad = Image.new('RGBA', (r.width + 24, r.height + 24)); pad.paste(r, (12, 12))
arr = np.array(pad); arr[:, :, 3] = arr[:, :, 3]
solid = Image.fromarray(((~flood(arr[..., 3] < 128)) * 255).astype(np.uint8))
face = np.array(solid)
base = np.zeros(arr.shape, np.uint8); base[..., :3] = 255; base[..., 3] = face
ringm = solid.filter(ImageFilter.MaxFilter(11)).filter(ImageFilter.GaussianBlur(1))
ring = Image.new('RGBA', pad.size, (246, 244, 234, 255)); ring.putalpha(ringm)
nightron = Image.alpha_composite(Image.alpha_composite(ring, Image.fromarray(base, 'RGBA')), pad)
save(nightron, 'assets/clients/ron-jon-night.png')

fury = Image.open(O + '5.webp').convert('RGB').crop((0, 0, 2000, 1240))      # without "Key West"
f = trim(unwhite(fury))
save(f, oth + 'fury-water-adventures-no-key-west.png'); save(f, 'assets/clients/fury.png', 1000)
fa = np.array(f); keep = np.zeros(fa.shape[:2]); cut = int(fa.shape[0] * .835); keep[:cut] = 1      # only the wording under the oval changes
save(night(f, keep), 'assets/clients/fury-night.png', 1000)

em = Image.open(O + '6.webp').convert('RGB').crop((612, 60, 1224, 392))
em = em.resize((em.width * 2, em.height * 2), Image.LANCZOS)
e = unwhite(em, everywhere=True)
# the leopard keeps its white coat in dark mode
ink = Image.fromarray(((255 - np.array(em.convert('L'))) > 26).astype(np.uint8) * 255)
box = (478, 24, 826, 276)
mask = Image.new('L', em.size, 0); part = ink.crop(box).filter(ImageFilter.MaxFilter(19)).filter(ImageFilter.MinFilter(19))
pm = np.array(part) > 0; pm = ~flood(~pm); pm[186:, :34] = 0; pm[172:, 306:] = 0; mask.paste(Image.fromarray((pm * 255).astype(np.uint8)), box[:2])
mask = mask.filter(ImageFilter.GaussianBlur(1.2))
k = np.array(mask) / 255.
n = night(e, k); coat = em.convert('RGBA'); coat.putalpha(mask)
nn = Image.alpha_composite(n, coat)
b = e.getchannel('A').point(lambda v: 255 if v > 10 else 0).getbbox()
save(e.crop(b), 'assets/clients/emeralds.png'); save(nn.crop(b), 'assets/clients/emeralds-night.png')
save(e.crop(b), oth + 'emeralds-international-logo-only.png')

# ---------- 29 partner logos: dark-mode copies ----------
for p in sorted(glob.glob('assets/partners/*.png')):
    if p.endswith('-night.png'): continue
    save(night(Image.open(p)), p[:-4] + '-night.png')
s = open('assets/partners/guesty.svg').read().replace('#071542', '#f3f5ee'); open('assets/partners/guesty-night.svg', 'w').write(s)
s = open('assets/partners/streamline.svg').read().replace('#15445a', '#9fd3ea'); open('assets/partners/streamline-night.svg', 'w').write(s)

# ---------- Key West Bar Card partners, all as PNG ----------
photos = {'bruschetta-francesca', 'key-west-cuban-coffee', 'pho-kojin'}
for p in sorted(glob.glob('_downloads/kw-logos/*')):
    n = os.path.splitext(os.path.basename(p))[0]; im = Image.open(p)
    im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB')
    d = kw + ('photos (no logo on the site)/' if n in photos else '')
    os.makedirs(d, exist_ok=True); im.save(d + n + '.png', optimize=True)
print(len(os.listdir(kw)))
