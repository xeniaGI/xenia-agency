# Copies the portfolio screenshots (taken in the browser pane) into assets/portfolio,
# cropped to 16:10 and saved as web-sized JPEGs. Usage: python -I _tools/portfolio-shots.py <screenshot folder>
import sys, glob, os
from PIL import Image
src = sys.argv[1]
shots = {
  'history': ['zepzhg', 'o4ydiq', '88jg1i'],
  'carpentry': ['9athte', 'pheqgo', 'keyw23'],
  'gig': ['jp3zhv', 'e31ykp', 'qtf29c'],
  'gi-global': ['96yjle', '8g10py', 'dmeuhh'],
  'hdg': ['41w7v4', 'zwhu25', '9frdnh'],
}
os.makedirs('assets/portfolio', exist_ok=True)
for site, ids in shots.items():
    for n, k in enumerate(ids, 1):
        f = glob.glob(os.path.join(src, '*-' + k + '.jpg'))[0]
        im = Image.open(f).convert('RGB')
        w, h = im.size
        im = im.crop((0, 0, w, min(h, round(w * 10 / 16))))
        for width, suffix in ((1280, ''), (720, '-720')):
            out = im.resize((width, round(width * 10 / 16)), Image.LANCZOS)
            out.save(f'assets/portfolio/{site}-{n}{suffix}.jpg', quality=82, optimize=True, progressive=True)
        print(site, n, w, h)
