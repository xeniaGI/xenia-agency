# 12-25h: Adamantine art as crystal clusters rising from the bottom edge, spread like the Palladium coral
import re, sys
G = ('#5f6b75', '#c9d2d9')   # steel: dark face, light face
R = ('#7a1219', '#ef5a55')   # red
M = ('#3d454c', '#8d99a3')   # dark steel
# (centre x, base width, height, lean, colours) back to front
C = [
 (30, 26, 58, -14, G), (78, 24, 50, 12, M), (14, 20, 34, -10, R), (58, 34, 98, -4, R), (98, 18, 30, 10, R), (40, 22, 70, 8, G),
 (204, 22, 44, -12, R), (282, 24, 60, 12, M), (232, 26, 78, -8, G), (256, 36, 108, 3, R), (296, 18, 34, 8, R), (276, 22, 70, 12, G), (186, 16, 26, -6, M),
 (130, 18, 24, -8, G), (154, 20, 32, 6, R), (114, 14, 18, -4, M), (172, 14, 20, 8, G),
]
B = 131
out = []
for cx, w, h, t, (dk, lt) in C:
    bl, br = cx - w / 2, cx + w / 2
    sy = B - h * .78
    ax, ay = cx + t, B - h
    mx = cx + t * .25
    f = lambda *p: ' '.join(f'{x:.1f} {y:.1f}' for x, y in p)
    out.append(f'<path d="M{f((bl,B),(bl+t*.78,sy),(ax,ay),(mx,B))}Z" fill="{dk}"/><path d="M{f((mx,B),(ax,ay),(br+t*.78,sy),(br,B))}Z" fill="{lt}"/>')
ground = '<path d="M0 131C20 122 44 120 70 123C96 126 112 124 150 125C188 126 206 121 232 122C262 123 282 121 300 124V131Z" fill="#30363c"/>'
spark = '<path d="M54 30v8M50 34h8M258 22v8M254 26h8M150 96v6M147 99h6" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>'
svg = ('<svg class="price-art price-art--ore" viewBox="0 0 300 130" aria-hidden="true"><g stroke="#1a1012" stroke-width="1.1" stroke-linejoin="round">'
       + ''.join(out) + '</g>' + ground + '<g fill="#ff7a70"><circle cx="34" cy="127" r="1.8"/><circle cx="120" cy="127" r="1.6"/><circle cx="182" cy="127" r="1.8"/><circle cx="246" cy="127" r="2"/></g>' + spark + '</svg>')
p = 'prices.html'
s = open(p, encoding='utf-8').read()
s2, n = re.subn(r'<svg class="price-art price-art--ore".*?</svg>', svg, s, flags=re.S)
assert n == 1
open(p, 'w', encoding='utf-8').write(s2)
print('ore replaced', len(svg))
