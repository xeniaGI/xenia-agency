import pathlib, re
def edit(f, pairs):
    p = pathlib.Path(f); s = p.read_text(encoding='utf-8')
    for a, b in pairs:
        if b in s and a not in s: continue
        assert s.count(a) == 1, (f, a[:70], s.count(a))
        s = s.replace(a, b)
    p.write_text(s, encoding='utf-8'); print('edited', f)

# ---- fonts from our own folder ----
edit('_tools/parts.mjs', [
  ("export const V = '2026-12-23q';", "export const V = '2026-12-23r';"),
  ('''<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400..600;1,8..60,400&family=Libre+Franklin:wght@400..600&family=Barlow+Condensed:wght@500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/style.css?v=${V}">''', '''<link rel="stylesheet" href="css/fonts.css?v=${V}">
<link rel="stylesheet" href="css/style.css?v=${V}">'''),
])
n = 0
for f in pathlib.Path('.').glob('*.html'):
    s = f.read_text(encoding='utf-8')
    t = re.sub(r'<link rel="preconnect" href="https://fonts\.(googleapis|gstatic)\.com"( crossorigin)?>\n', '', s)
    t = re.sub(r'<link href="https://fonts\.googleapis\.com/css2\?[^"]*" rel="stylesheet">', '<link rel="stylesheet" href="css/fonts.css?v=2026-12-23r">', t)
    if t != s: f.write_text(t, encoding='utf-8'); n += 1
print('font links swapped in', n, 'pages')

# ---- price pages: how billing works, and the ROAS promise fine print ----
BILL = 'Plans start with 3 months paid up front, then run month to month for as long as you choose to renew. A yearly plan can be set up case by case. Print runs for as long as the run you book. <a href="terms.html#billing">How billing works</a>.'
edit('prices.html', [
  ('<p class="price-note">Standard rates. Print work is priced per client, and your exact price is in the written quote you get after the free call, before any work starts.</p>',
   '<p class="price-note">Standard rates. Print work is priced per client, and your exact price is in the written quote you get after the free call, before any work starts.</p>\n      <p class="price-note">' + BILL + '</p>'),
  ('“We will beat your current ROAS or we return the fee.” <a href="terms.html#roas">Terms apply</a>.</p>',
   '“We will beat your current ROAS or we return the fee.” <small class="promise__fine">Same kind of ads you run now, current ROAS up to 6× online or 3× in print, measured from your ads dashboard. <a href="terms.html#roas">Terms apply</a>.</small></p>'),
])
edit('_tools/build.mjs', [
  ('“We will beat your current ROAS or we return the fee.” <a href="terms.html#roas">Terms apply</a>.</p>',
   '“We will beat your current ROAS or we return the fee.” <small class="promise__fine">Same kind of ads you run now, current ROAS up to 6× online or 3× in print, measured from your ads dashboard. <a href="terms.html#roas">Terms apply</a>.</small></p>'),
])
edit('_tools/parts.mjs', [
  ('“We will beat your current ROAS or we return the fee.” <a href="terms.html#roas">Terms apply</a>.</p>',
   '“We will beat your current ROAS or we return the fee.” <small class="promise__fine">Same kind of ads you run now, current ROAS up to 6× online or 3× in print, measured from your ads dashboard. <a href="terms.html#roas">Terms apply</a>.</small></p>'),
])
edit('gi-prices.html', [
  ('your exact price is in the written quote you get before any work starts. See the city guides',
   'your exact price is in the written quote you get before any work starts. ' + BILL + ' See the city guides'),
])

# ---- terms and privacy ----
edit('_tools/legal.mjs', [
  ("""  ['estimates', 'Estimates and results',""", """  ['billing', 'How billing works', `<ul>
          <li><b>Print</b> is priced per client. Your term is the length of the print run you book with us.</li>
          <li><b>The downtown star map, Guest Insiders website listings and every other plan</b> start with a minimum of 3 months, paid up front. After that they run month to month: renew each month for as long as you want, or stop.</li>
          <li><b>A yearly plan</b> can be set up case by case.</li>
          <li>Your written quote and agreement set out the exact price and term before any work starts.</li>
        </ul>`],
  ['estimates', 'Estimates and results',"""),
  ("""  ['roas', 'Our ROAS promise', `<p>“We will beat your current ROAS or we return the fee” applies to the Osmium package only. How your current ROAS is measured, the period it is compared over and which fee is returned are written into your Osmium agreement before the campaign starts.</p>`],""",
   """  ['roas', 'Our ROAS promise', `<p>“We will beat your current ROAS or we return the fee” applies to the Osmium package only, on these conditions:</p>
        <ul>
          <li><b>Like for like.</b> It covers the same kind of ads you already run. If you run YouTube ads, we run YouTube ads and beat them with our own strategy. If you don't already run a kind of ad, like newspaper ads, the promise doesn't cover it.</li>
          <li><b>Measured from your ads dashboard.</b> Your current ROAS is read from your ads dashboard over the life of the campaign you are running now. Ours is measured the same way over the life of our campaign. Both sides show proof from the dashboards.</li>
          <li><b>Up to a ceiling.</b> The promise covers a current ROAS of up to 6× for online ads, like YouTube and Facebook, and up to 3× for physical ads, like newspapers, magazines and direct mail. If your current ROAS is already above that, the promise doesn't apply.</li>
          <li>Which fee is returned is written into your Osmium agreement before the campaign starts.</li>
        </ul>`],"""),
  ("""          <li><b>Google Fonts</b> supplies the typefaces. Your browser asks Google for them, so Google receives your IP address.</li>
""", ""),
  ("""<li><b>What we don't collect.</b> No cookies, no analytics, no advertising pixels, no chat or screen-recording tools, and no card details.""",
   """<li><b>What we don't collect.</b> No cookies, no analytics, no advertising pixels, no chat or screen-recording tools, and no card details. Our typefaces are stored on our own site, so loading a page sends nothing to Google or any other font service."""),
])

CSS = """
/* 1223g: ROAS promise fine print */
.promise__fine { display: block; margin-top: 6px; font-size: 13px; line-height: 1.45; opacity: .8; font-weight: 400; }
.promise__fine a { color: inherit; text-decoration: underline; text-underline-offset: 3px; }
"""
for f in ('css/style.css', '_tools/round-1223.css'):
    p = pathlib.Path(f); s = p.read_text(encoding='utf-8')
    if '1223g:' not in s: p.write_text(s.rstrip() + '\n' + CSS, encoding='utf-8'); print('css', f)
