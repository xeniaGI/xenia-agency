# 12-25e: carousel logos.
# Every brand logo gets a truly transparent background (background colour connected to the edge is
# removed with colour-to-alpha, so edges stay smooth), plus a night version for dark mode.
# All carousel logos are saved small (sized for the carousel, 2x for sharp screens) as WebP, so the
# moving strip no longer shrinks 116 full-size images every frame.  Output: assets/partners/m/
import os
import numpy as np
from PIL import Image
from scipy import ndimage

B = 'assets/partners/brands/'
OUT = 'assets/partners/m/'; os.makedirs(OUT, exist_ok=True)
H_BRAND, H_PLAT = 104, 64          # pixel heights (2x of 52px / 32px display)
CREAM = np.array([244, 240, 228], float)

def color_to_alpha(rgb, bg):
    """GIMP-style colour-to-alpha against one background colour. rgb: HxWx3 float 0-255."""
    bg = np.array(bg, float)
    hi = np.where(rgb > bg, (rgb - bg) / np.maximum(255 - bg, 1), 0)
    lo = np.where(rgb < bg, (bg - rgb) / np.maximum(bg, 1), 0)
    a = np.clip(np.max(np.maximum(hi, lo), axis=2), 0, 1)
    with np.errstate(divide='ignore', invalid='ignore'):
        col = np.where(a[..., None] > 0, (rgb - bg) / a[..., None] + bg, 0)
    return np.clip(col, 0, 255), a

def cut(src, tol=48, keep_inside=None):
    """Remove the background colour that touches the image edge."""
    im = np.asarray(Image.open(src).convert('RGBA')).astype(float)
    rgb, a0 = im[..., :3], im[..., 3] / 255
    edge = np.concatenate([rgb[0], rgb[-1], rgb[:, 0], rgb[:, -1]])
    bg = np.median(edge, axis=0)
    near = np.linalg.norm(rgb - bg, axis=2) < tol
    lab, _ = ndimage.label(near)
    ids = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]])); ids = ids[ids > 0]
    region = np.isin(lab, ids)
    if keep_inside is not None: region &= ~keep_inside(rgb.shape)
    zone = ndimage.binary_dilation(region, iterations=3)          # soft edge band
    col, a = color_to_alpha(rgb, bg)
    out_a = np.where(region, 0, np.where(zone, a, 1.0)) * a0
    out_rgb = np.where(zone[..., None] & ~region[..., None], col, rgb)
    out = np.dstack([out_rgb, out_a * 255]).astype(np.uint8)
    img = Image.fromarray(out, 'RGBA')
    return img.crop(img.getchannel('A').point(lambda v: 255 if v > 24 else 0).getbbox())

def night(img, lum_max=105, top=0.0):
    """Dark ink -> cream, keeps alpha. Bright brand colours (red, green) stay. top: only below this fraction of the height."""
    a = np.asarray(img).astype(float); rgb = a[..., :3]
    lum = rgb @ [.299, .587, .114]
    sat = (rgb.max(2) - rgb.min(2)) / np.maximum(rgb.max(2), 1)
    m = (lum < lum_max) & ~((sat > .5) & (lum > 62)) & (a[..., 3] > 0)
    m[: int(m.shape[0] * top)] = False
    rgb[m] = CREAM
    return Image.fromarray(np.dstack([rgb, a[..., 3]]).astype(np.uint8), 'RGBA')

def invert_ink(img):
    """White ink -> dark ink (for logos that were white on black)."""
    a = np.asarray(img).astype(float); rgb = a[..., :3]
    m = (rgb.min(2) > 150) & (a[..., 3] > 0)
    rgb[m] = [29, 33, 36]
    return Image.fromarray(np.dstack([rgb, a[..., 3]]).astype(np.uint8), 'RGBA')

def save(img, name, h):
    img = img.copy()
    if img.height > h: img = img.resize((max(1, round(img.width * h / img.height)), h), Image.LANCZOS)
    if img.width > h * 4: img = img.resize((h * 4, max(1, round(img.height * h * 4 / img.width))), Image.LANCZOS)
    img.save(OUT + name + '.webp', quality=90, method=6)

def load(src):
    img = Image.open(src).convert('RGBA')
    return img.crop(img.getchannel('A').point(lambda v: 255 if v > 24 else 0).getbbox())

# ---- brand logos ----
# (id, how to get a transparent image, night treatment)
solid_bg = {'diamonds-international', 'ihg', 'renaissance', 'key-west-concierge', 'key-west-survivor', 'renaissance-st-augustine'}
badges = {'key-west-concierge', 'key-west-survivor', 'history-illustrations', 'ron-jon'}   # full-colour art: same in both modes
for f in sorted(os.listdir(B)):
    n = f[:-4]
    if n == 'history-illustrations': day = load('assets/work/gd/logo-history-illustrations.webp')
    elif n == 'all-saints-carpentry': day = load('assets/work/gd/logo-all-saints-carpentry.webp')
    elif n in solid_bg: day = cut(B + f)
    else: day = load(B + f)
    if n == 'ron-jon':                              # the badge is see-through inside: give it its white fill back
        A = np.asarray(day.getchannel('A')) > 128
        hole = ndimage.binary_fill_holes(A) & ~A
        bg = Image.new('RGBA', day.size, (0, 0, 0, 0)); bg.paste((255, 255, 255, 255), mask=Image.fromarray((ndimage.binary_dilation(hole, iterations=2) * 255).astype(np.uint8)))
        day = Image.alpha_composite(bg, day)
    if n == 'renaissance-st-augustine':            # white on black -> transparent; dark ink by day, white at night
        save(invert_ink(day), n, H_BRAND); save(day, n + '-night', H_BRAND); continue
    save(day, n, H_BRAND)
    if n == 'all-saints-carpentry': save(load('assets/work/gd/logo-all-saints-carpentry-night.webp'), n + '-night', H_BRAND)
    elif n in badges: save(day, n + '-night', H_BRAND)
    else: save(night(day, top=.5 if n == 'renaissance' else 0), n + '-night', H_BRAND)

# ---- stay platform logos (already transparent): small copies, day version grey like before ----
P = 'assets/partners/'
for f in sorted(os.listdir(P)):
    if not f.endswith('.png'): continue
    n = f[:-4]; img = load(P + f)
    if not n.endswith('-night'):
        g = img.convert('LA').convert('RGBA'); g.putalpha(img.getchannel('A')); img = g
    save(img, 'p-' + n, H_PLAT)

tot = sum(os.path.getsize(OUT + x) for x in os.listdir(OUT))
print(len(os.listdir(OUT)), 'files', tot // 1024, 'KB')
