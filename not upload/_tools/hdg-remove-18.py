# 12-23: takes listing 18 (crepes) out of the brochure's inside and renumbers City Perks from 19 to 18, on the page and the map.
from PIL import Image, ImageDraw
import glob
R = '_retired/hdg-with-old-listing/'
im = Image.open(R + 'brochure-inside.webp').convert('RGB')
badge = im.crop((1102, 222, 1132, 252)).copy()              # the red "18"
perks = im.crop((1093, 342, 1590, 462)).copy()              # City Perks block
bg = im.getpixel((1300, 212))
d = ImageDraw.Draw(im)
d.rectangle((1094, 214, 1592, 466), fill=bg)
im.paste(perks, (1093, 262)); d.rectangle((1100, 262, 1134, 292), fill=bg); im.paste(badge, (1102, 262 + 0))
# map: pin 18's spot goes back to street, pin 1 becomes whole, pin 19 becomes 18
pin18 = im.crop((1375, 749, 1399, 771)).copy()
street = im.crop((1370, 712 - 0, 1402, 723)).copy()         # clean road between Hypolita and pin 17
one = im.crop((1375, 766, 1399, 788)).copy()
S = 6
def pin(cx, cy, src=None, txt=None):
    r = 10.4
    big = Image.new('RGBA', (30 * S, 30 * S), (0, 0, 0, 0)); g = ImageDraw.Draw(big); c = 15 * S
    g.ellipse((c - r * S, c - r * S, c + r * S, c + r * S), fill=(247, 240, 236, 255)); q = 9.4
    g.ellipse((c - q * S, c - q * S, c + q * S, c + q * S), fill=(203, 65, 66, 255))
    from PIL import ImageFont
    f = ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf', int(12.2 * S)); g.text((c, c), txt, font=f, fill='white', anchor='mm')
    s = big.resize((30, 30), Image.LANCZOS); im.paste(s, (round(cx - 15), round(cy - 15)), s)
row = im.crop((1374, 826, 1404, 838))                        # road with no lettering, below pin 4
for y in (747, 757): im.paste(im.crop((1374, 828, 1396, 838)), (1374, y))
im.paste(im.crop((1374, 828, 1396, 834)), (1374, 766))
pin(1386.8, 734, txt='17'); pin(1386.8, 775.5, txt='1'); pin(1386.8, 616.4, txt='18')
im.save('assets/hdg/brochure-inside.webp', quality=90, method=6)
for f in ('assets/work/hdg-inside.jpg', 'assets/hov/hdg-inside.jpg'):
    w, h = Image.open(f).size; im.resize((w, h), Image.LANCZOS).save(f, quality=86, optimize=True, progressive=True); print(f, w, h)
im.crop((1080, 0, 1600, 900)).save(r'C:/Users/Admin/AppData/Local/Temp/claude/s/882557731733/scratchpad/z2.png')
# real menu example, from the restaurant's own published menu
m = Image.open(glob.glob(r'C:/Users/Admin/.claude/projects/C--Users-Admin-Desktop-xenia-holdings/*/tool-results/*sc6m6r.jpg')[0]).convert('RGB')
m.crop((361, 70, 1187, 904)).save('assets/work/menu-print-casa-reina.jpg', quality=90)
