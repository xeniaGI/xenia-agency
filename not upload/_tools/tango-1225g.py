# 12-25g: Tango Mango logo (owner-supplied banner, white script on an orange-gold gradient).
# Lifts the white lettering off the gradient: transparent background, rust-orange lettering by day, cream at night.
import numpy as np
from PIL import Image
src = Image.open('not upload/_downloads/owner-1225/tango-mango.png').convert('RGB')
a = np.asarray(src).astype(float)
dark = a.max(2) < 40
rows = ~(dark.mean(1) > .5)                      # drop the black rule at the bottom
a = a[rows]
blue = a[..., 2]
bgb = np.median(blue, axis=1, keepdims=True)     # background blue level per row
alpha = np.clip((blue - bgb - 18) / np.maximum(235 - bgb, 1), 0, 1) * np.clip((a.min(2) - 120) / 80, 0, 1)
h, w = alpha.shape
x = np.linspace(0, 1, w)[None, :, None]
day = (1 - x) * np.array([160, 58, 28]) + x * np.array([205, 112, 24])
night = np.broadcast_to(np.array([246, 240, 226], float), (h, w, 3))
for name, col in [('tango-mango', day), ('tango-mango-night', night)]:
    img = Image.fromarray(np.dstack([np.broadcast_to(col, (h, w, 3)), alpha * 255]).astype(np.uint8), 'RGBA')
    img = img.crop(img.getchannel('A').point(lambda v: 255 if v > 30 else 0).getbbox())
    img = img.resize((img.width * 3, img.height * 3), Image.LANCZOS)
    img.save(f'assets/clients/{name}.png', optimize=True)
    print(name, img.size)
