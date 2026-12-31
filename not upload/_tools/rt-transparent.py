# Restaurant logos -> transparent PNGs. Flood-fills the background from the edges (so whites inside a logo stay),
# with a soft anti-aliased edge, then trims to the logo. Logos on a non-light background are cut out by their edge colour.
import os, sys
from PIL import Image, ImageFilter, ImageChops
import numpy as np
from collections import deque
src, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
report = []
for f in sorted(os.listdir(src)):
    if f.startswith('_'): continue
    im = Image.open(os.path.join(src, f)); im.seek(0)
    rgba = im.convert('RGBA'); a0 = np.array(rgba)
    rgb = a0[..., :3].astype(int); h, w = rgb.shape[:2]
    if (a0[..., 3] < 250).mean() > 0.05:   # already transparent
        res = rgba; note = 'already transparent'
    else:
        inner = np.concatenate([rgb[3], rgb[-4], rgb[:, 3], rgb[:, -4]])
        outer = np.concatenate([rgb[0], rgb[-1], rgb[:, 0], rgb[:, -1]])
        if np.median(outer, axis=0).mean() < 200 and np.median(inner, axis=0).mean() > 200:  # thin frame around a white logo
            a0 = a0[3:-3, 3:-3].copy(); rgb = a0[..., :3].astype(int); h, w = rgb.shape[:2]
        edge = np.concatenate([rgb[0], rgb[-1], rgb[:, 0], rgb[:, -1]])
        bg = np.median(edge, axis=0)
        corners = np.array([rgb[0, 0], rgb[0, -1], rgb[-1, 0], rgb[-1, -1]])
        if corners.min() > 225: bg = corners.mean(axis=0)   # white corners: logo shape touches the edges
        d = np.sqrt(((rgb - bg) ** 2).sum(-1))
        lo, hi = 18, 60
        cand = d < hi
        seen = np.zeros((h, w), bool); q = deque()
        for y in range(h):
            for x in (0, w - 1):
                if cand[y, x] and not seen[y, x]: seen[y, x] = True; q.append((y, x))
        for x in range(w):
            for y in (0, h - 1):
                if cand[y, x] and not seen[y, x]: seen[y, x] = True; q.append((y, x))
        while q:
            y, x = q.popleft()
            for ny, nx in ((y+1,x),(y-1,x),(y,x+1),(y,x-1)):
                if 0 <= ny < h and 0 <= nx < w and cand[ny, nx] and not seen[ny, nx]:
                    seen[ny, nx] = True; q.append((ny, nx))
        alpha = np.full((h, w), 255.0)
        ramp = np.clip((d - lo) / (hi - lo), 0, 1) * 255
        alpha[seen] = ramp[seen]
        # un-mix the background colour from soft edge pixels
        af = (alpha / 255)[..., None]
        fg = np.where(af > 0.02, (rgb - bg * (1 - af)) / np.maximum(af, 0.02), rgb)
        a0[..., :3] = np.clip(fg, 0, 255).astype(np.uint8); a0[..., 3] = alpha.astype(np.uint8)
        res = Image.fromarray(a0, 'RGBA')
        light = bg.mean() > 200
        note = ('white bg removed' if light else f'coloured bg {tuple(int(v) for v in bg)} removed') + f', {seen.mean()*100:.0f}% cleared'
    bbox = res.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()
    if bbox: res = res.crop(bbox)
    name = os.path.splitext(f)[0] + '.png'
    res.save(os.path.join(out, name), optimize=True)
    report.append(f'{name}: {res.size[0]}x{res.size[1]}, {note}')
open(os.path.join(out, '_report.txt'), 'w', encoding='utf8').write('\n'.join(report) + '\n')
print('\n'.join(report))
