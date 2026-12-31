# 12-25i, runs after build.mjs: (1) width/height on every local <img> that lacks them, so space is reserved
# before the image loads (no layout shift); CSS still sets the shown size. (2) preload the two main text fonts.
import re, glob, os
from PIL import Image
SIZES = {}
def size(src):
    p = src.split('?')[0]
    if p not in SIZES:
        try:
            with Image.open(p) as im: SIZES[p] = im.size
        except Exception: SIZES[p] = None
    return SIZES[p]
PRE = ('<link rel="preload" href="fonts/libre-franklin-latin-b843e8bc.woff2" as="font" type="font/woff2" crossorigin>\n'
       '<link rel="preload" href="fonts/source-serif-4-latin-167ee9c3.woff2" as="font" type="font/woff2" crossorigin>\n')
def blogo(day, night, w, h, alt):
    return (f'<img class="logo__img--day" src="{day}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async">'
            f'<img class="logo__img--night" src="{night}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async">')
XEN = blogo('logo/xenia-agency.png', 'logo/xenia-agency-light.png', 720, 315, 'Xenia Agency')
GIG = blogo('logo/gig-logo.png', 'logo/gig-logo-light.png', 438, 272, 'Guest Insiders Guide')
FCC = blogo('logo/fcc-logo.png', 'logo/fcc-logo-light.png', 900, 300, 'Florida Concierge Club')
FCC_URL = 'https://flconciergeclub.com'
OUT_SVG = '<svg class="arrow" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3M4 3h5v5"/></svg>'
BRAND_LOGOS = [
    ('<p class="svc__n">Xenia</p>', f'<p class="svc__n brand-logo">{XEN}</p>'),
    ('<p class="svc__n">Guest Insiders Guide</p>', f'<p class="svc__n brand-logo">{GIG}</p>'),
    ('<p class="svc__n">Florida Concierge Club</p>', f'<p class="svc__n brand-logo">{FCC}</p>'),
    ('<h3>Guest Insiders</h3>', f'<h3 class="brand-logo">{GIG.replace("Guest Insiders Guide", "Guest Insiders")}</h3>'),
    ('<h3>Florida Concierge Club</h3>', f'<h3 class="brand-logo">{FCC}</h3>'),
]
added = 0
for f in sorted(glob.glob('*.html')):
    s = open(f, encoding='utf-8').read()
    def fix(m):
        global added
        t = m.group(0)
        if re.search(r'\swidth=', t) and re.search(r'\sheight=', t): return t
        src = re.search(r'\ssrc="([^"]+)"', t)
        if not src or src.group(1).startswith(('http', 'data:')) or src.group(1).endswith('.svg'): return t
        wh = size(src.group(1))
        if not wh: return t
        t2 = re.sub(r'\s(width|height)="[^"]*"', '', t)
        added += 1
        return t2[:4] + f' width="{wh[0]}" height="{wh[1]}"' + t2[4:]
    s2 = re.sub(r'<img\b[^>]*>', fix, s)
    if 'rel="preload" href="fonts/' not in s2:
        s2 = re.sub(r'(<link rel="stylesheet" href="css/fonts\.css[^>]*>\n)', lambda m: PRE + m.group(1), s2, count=1)
    # owner, 2026-12-25: every mention of the Historic Dining Guide carries the trademark sign
    s2 = re.sub(r'(Historic Dining Guide)(?!™|&trade;|&#8482;)', r'\1™', s2, flags=re.I)
    # owner, 2026-12-27: where Xenia, Guest Insiders or the Florida Concierge Club stand as a name label, show the logo
    s2 = s2.replace('<meta name="theme-color" content="#eef1e4">', '<meta name="theme-color" content="#ffffff">')
    for old, new in BRAND_LOGOS:
        s2 = s2.replace(old, new)
    # owner, 2026-12-30: every Join the club link and every FCC logo goes to the club's site
    s2 = s2.replace('class="footer__logo footer__logo--fcc" href="partners.html#three"', f'class="footer__logo footer__logo--fcc" href="{FCC_URL}" target="_blank" rel="noopener"')
    s2 = re.sub(r'<a class="tp__link" href="[^"]*">Join the club<svg class="arrow"[^>]*><path d="[^"]*"/></svg></a>',
                f'<a class="tp__link" href="{FCC_URL}" target="_blank" rel="noopener">Join the club{OUT_SVG}</a>', s2)
    s2 = re.sub(r'(<(p|h3) class="(?:svc__n )?brand-logo">)(<img class="logo__img--day" src="logo/fcc-logo\.png"[^>]*><img [^>]*>)(</\2>)',
                lambda m: f'{m.group(1)}<a class="brand-link" href="{FCC_URL}" target="_blank" rel="noopener">{m.group(3)}</a>{m.group(4)}', s2)
    s2 = s2.replace('rel="noopener">See the guide<svg', 'rel="noopener">Visit the guide<svg')
    if s2 != s: open(f, 'w', encoding='utf-8').write(s2)
print('img sizes added:', added)
