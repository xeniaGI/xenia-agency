# 12-23 round: one-off edits to the hand-kept pages (safe to run again)
import re, subprocess, json
rd = lambda p: open(p, encoding='utf8').read()
def wr(p, s): open(p, 'w', encoding='utf8', newline='').write(s); print('patched', p)
cover = subprocess.run(['node', '--input-type=module', '-e', "import('./_tools/hdg-art.mjs').then(m=>process.stdout.write(JSON.stringify([m.hdgCover('CLS'),m.hdgInside('CLS')])))"], capture_output=True, text=True, encoding='utf8')
COVER, INSIDE = json.loads(cover.stdout)
def art(s):
    for lab, new in (('cover side', COVER), ('inside: the rooms', INSIDE)):
        s = re.sub(r'<svg class="hdg-mini ([^"]*)"[^>]*aria-label="The Historic Dining Guide brochure, ' + re.escape(lab) + r'[\s\S]*?</svg>', lambda m: new.replace('CLS', m.group(1)), s)
    return s
ARROW = '<svg class="arrow" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 6h8M5.5 2.5 9 6l-3.5 3.5"/></svg>'

# ---- dining guide
s = art(rd('dining-guide.html'))
s = re.sub(r'\s*<article class="spot" data-sec="sweet" id="spot-18">\s*<div class="car"><div class="car__track"><div class="car__tile">[\s\S]*?</article>', '', s, count=1)
s = s.replace('id="spot-19"', 'id="spot-18"').replace('aria-label="Number 19 in the guide">19<', 'aria-label="Number 18 in the guide">18<')
s = s.replace('The featured listing and 18 spots, numbered as they are in the printed guide.', 'All 18 spots, numbered as they are in the printed guide, with Casa Reina as the featured listing.')
s = s.replace('<section class="section" aria-labelledby="pain-h">', '<section class="section section--drop" aria-labelledby="pain-h">')
assert 'Crepes' not in s; wr('dining-guide.html', s)
# ---- constellation
s = rd('constellation.html')
s = re.sub(r'\n[^\n]*aria-label="[^"]*Crepes"[^\n]*', '', s); s = re.sub(r'\n[^\n]*<li>[^<]*Crepes</li>', '', s)
assert 'Crepes' not in s; wr('constellation.html', s)

# ---- Guest Insiders prices: the heading, the story and the picture share one screen
s = art(rd('gi-prices.html')).replace('ad-real__', 'near-far__')
if 'page-head--gi' not in s:
    fig = re.search(r'<figure class="pain__art near-far"[\s\S]*?</figure>', s).group(0)
    copy = re.search(r'<h2 id="pain-h">[\s\S]*?<p class="pain__tag">[\s\S]*?</p>', s).group(0)
    a = s.index('<header class="page-head">'); b = s.index('</section>', a) + len('</section>')
    btn = re.search(r'<a class="btn btn--primary gi-site"[\s\S]*?</a>', s).group(0)
    s = s[:a] + f'''<header class="page-head page-head--gi">
    <div class="wrap pain">
      <div class="pain__copy">
        <p class="eyebrow">Guest Insiders price sheet</p>
        <h1>Guest Insiders prices.</h1>
        <p class="lead">Four ways to put your business in front of visitors, from a listing in the city guide to a star on the town map.</p>
        {copy}
        {btn}
      </div>
      {fig}
    </div>
  </header>''' + s[b:]
wr('gi-prices.html', s)

# ---- prices: coral on Palladium, steel, red and ore on Adamantine
CORAL = '''<svg class="price-art price-art--coral" viewBox="0 0 300 130" aria-hidden="true"><defs><linearGradient id="fc" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#c8432f"/><stop offset=".6" stop-color="#ff7a5c"/><stop offset="1" stop-color="#ffd9c4"/></linearGradient></defs>
          <g fill="none" stroke="url(#fc)" stroke-linecap="round" stroke-linejoin="round"><g stroke-width="9"><path d="M232 130C232 104 226 92 214 74M230 108C240 92 246 82 246 58"/><path d="M262 130C262 112 268 98 278 86M52 130C52 116 46 108 38 98"/></g><g stroke-width="6.5"><path d="M218 82C210 74 206 64 206 50M222 92C210 90 200 84 192 74M244 78C252 68 256 58 256 44M246 66C238 56 236 48 236 36M270 100C264 88 264 78 268 68M274 92C284 84 288 76 290 64"/><path d="M52 118C58 108 62 100 62 86M44 106C36 102 30 98 26 88M40 100C42 90 42 84 40 76"/></g><g stroke-width="4.5"><path d="M206 60C200 52 198 46 198 38M196 78C188 74 184 68 182 60M256 54C262 46 264 40 264 32M236 46C230 40 228 34 228 26M268 78C262 72 260 66 260 60M288 74C294 68 296 62 296 56M62 96C68 90 70 84 70 78M28 92C22 88 18 84 16 78"/></g></g>
          <g fill="#fff3ea"><circle cx="198" cy="37" r="2.6"/><circle cx="206" cy="49" r="2.8"/><circle cx="182" cy="59" r="2.6"/><circle cx="264" cy="31" r="2.6"/><circle cx="246" cy="57" r="3"/><circle cx="228" cy="25" r="2.6"/><circle cx="260" cy="59" r="2.4"/><circle cx="296" cy="55" r="2.4"/><circle cx="70" cy="77" r="2.6"/><circle cx="40" cy="75" r="2.8"/><circle cx="16" cy="77" r="2.4"/></g></svg>'''
ORE = '''<svg class="price-art price-art--ore" viewBox="0 0 200 170" aria-hidden="true">
          <g stroke="#1a1012" stroke-width="1.2" stroke-linejoin="round">
            <path d="M118 128L96 44L112 14L132 40L140 124Z" fill="#8d99a3"/><path d="M112 14L132 40L140 124L122 60Z" fill="#c9d2d9"/><path d="M96 44L112 14L122 60L118 128Z" fill="#5f6b75"/>
            <path d="M146 130L140 56L156 32L174 58L170 130Z" fill="#b3222b"/><path d="M156 32L174 58L170 130L158 66Z" fill="#ef5a55"/><path d="M140 56L156 32L158 66L146 130Z" fill="#7a1219"/>
            <path d="M92 132L70 82L80 62L98 78L112 130Z" fill="#a51d27"/><path d="M80 62L98 78L112 130L88 92Z" fill="#e2474a"/><path d="M70 82L80 62L88 92L92 132Z" fill="#6b0f17"/>
            <path d="M170 134L180 90L192 78L198 98L190 136Z" fill="#7b8790"/><path d="M192 78L198 98L190 136L186 100Z" fill="#d5dde3"/>
            <path d="M60 138L54 114L64 102L78 112L84 138Z" fill="#6d7983"/><path d="M64 102L78 112L84 138L68 118Z" fill="#b8c3cb"/>
            <path d="M44 142L62 126L92 120L126 118L164 122L196 128L200 146L176 160L120 166L66 160Z" fill="#30363c"/><path d="M62 126L92 120L104 138L78 148Z" fill="#4c555d"/><path d="M126 118L164 122L152 142L118 138Z" fill="#59636c"/><path d="M104 138L118 138L152 142L132 158L96 156Z" fill="#3d454c"/><path d="M164 122L196 128L186 146L152 142Z" fill="#454e56"/>
          </g>
          <g fill="#ff7a70"><circle cx="86" cy="142" r="2"/><circle cx="140" cy="150" r="2.2"/><circle cx="170" cy="138" r="1.8"/><circle cx="112" cy="148" r="1.6"/></g><path d="M112 22v8M108 26h8M158 42v6M155 45h6" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/></svg>'''
s = rd('prices.html'); s = re.sub(r'\s*<svg class="price-art[\s\S]*?</svg>', '', s)
s = s.replace('<section class="price-card price-card--palladium" aria-labelledby="p1">', '<section class="price-card price-card--palladium" aria-labelledby="p1">\n        ' + CORAL)
s = s.replace('<section class="price-card price-card--adamantine" aria-labelledby="p2">', '<section class="price-card price-card--adamantine" aria-labelledby="p2">\n        ' + ORE)
wr('prices.html', s)

# ---- Xray
s = rd('xray.html').replace('js/ads.js', 'js/xray.js')
FLOW = '''<!-- step 2: where the test budget went and what came back -->
          <div class="td-flow" data-k="flow">
            <svg viewBox="0 0 640 589" role="img" aria-label="Sample test: 600 dollars split evenly. YouTube brings back 1,020 dollars at 3.4 times, Facebook 720 dollars at 2.4 times">
              <defs><linearGradient id="fl-a" x1="0" x2="1"><stop offset="0" stop-color="#ff6b57"/><stop offset=".48" stop-color="#ffb14a"/><stop offset="1" stop-color="#25c7a5"/></linearGradient><linearGradient id="fl-b" x1="0" x2="1"><stop offset="0" stop-color="#ff6b57"/><stop offset=".48" stop-color="#ffb14a"/><stop offset="1" stop-color="#3d8fd1"/></linearGradient></defs>
              <rect width="640" height="589" rx="24" fill="#0c1a2b"/><rect x=".75" y=".75" width="638.5" height="587.5" rx="23.5" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="1.5"/>
              <text x="36" y="50" class="fl-t">Where the money comes back</text><text x="604" y="49" text-anchor="end" class="fl-s">Sample test</text>
              <g class="fl-run">
                <path d="M50 232C180 232 180 172 298 172V220C180 220 180 280 50 280Z" fill="url(#fl-a)" fill-opacity=".9"/><path d="M50 280C180 280 180 352 298 352V400C180 400 180 328 50 328Z" fill="url(#fl-b)" fill-opacity=".9"/>
                <path d="M312 172C450 172 450 96 590 96V259C450 259 450 220 312 220Z" fill="url(#fl-a)" fill-opacity=".9"/><path d="M312 352C450 352 450 305 590 305V420C450 420 450 400 312 400Z" fill="url(#fl-b)" fill-opacity=".9"/>
                <g fill="#fff"><rect x="298" y="170" width="14" height="52" rx="3"/><rect x="298" y="350" width="14" height="52" rx="3"/><rect x="590" y="94" width="14" height="167" rx="3"/><rect x="590" y="303" width="14" height="119" rx="3"/></g>
                <g text-anchor="middle"><text x="305" y="132" class="fl-m">YouTube</text><text x="305" y="156" class="fl-l">$300 in</text><text x="305" y="430" class="fl-m">Facebook</text><text x="305" y="454" class="fl-l">$300 in</text></g>
                <g text-anchor="end"><text x="576" y="172" class="fl-b fl-d">$1,020 back</text><text x="576" y="200" class="fl-l fl-d">3.4× · $9.80 a booking</text><text x="576" y="360" class="fl-b fl-d">$720 back</text><text x="576" y="388" class="fl-l fl-d">2.4× · $14.20 a booking</text></g>
              </g>
              <rect x="36" y="230" width="14" height="100" rx="3" fill="#fff"/><text x="36" y="188" class="fl-m">You test with</text><text x="36" y="216" class="fl-b">$600</text>
              <rect x="36" y="482" width="568" height="76" rx="14" fill="#fff" fill-opacity=".07" stroke="#25c7a5" stroke-width="1.5"/><circle cx="66" cy="520" r="11" fill="#25c7a5"/><path d="M61 520l4 4 7-8" fill="none" stroke="#0c1a2b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
              <text x="90" y="514" class="fl-m">YouTube wins this test.</text><text x="90" y="539" class="fl-l">The next $600 goes where it brings back 3.4×.</text>
            </svg>
          </div>

          '''
if 'td-flow' not in s:
    a = s.index('<!-- step 2: cost per booking'); b = s.index('<!-- step 4: printed cards'); s = s[:a] + FLOW + s[b:]
for v in ('$600', '4,820', '61', '3.4×'): s = re.sub(r'(<div(?: class="is-up")?><span>[A-Z][a-z]+</span>)<b>' + re.escape(v) + '</b>', r'\1<b data-land="' + v + '">' + v + '</b>', s)
s = s.replace('In photo editing software we add new design elements where the ad needs them: the background, the logo, the dumbbell, the headline and the button.', 'Keep scrolling and the ad comes apart: the button, the headline, the dumbbell, the logo and the background, each made as its own layer.')
s = s.replace('js/ads.js drives it', 'js/xray.js drives it')
wr('xray.html', s)

# ---- home: typed Xenia intro, Florida Concierge Club wording
from PIL import Image
import numpy as np
im = np.array(Image.open('logo/xenia-logo.png'))[..., 3] > 60
s = rd('index.html')
s = re.sub(r'<div class="intro" aria-hidden="true">[\s\S]*?</div>(?:</div>)?(?=\s*\n)', '<div class="intro" aria-hidden="true"><span class="intro__logo"><i class="intro__sub"></i><i class="intro__word"></i><b class="intro__c1"></b><b class="intro__c2"></b></span></div>', s, count=1)
s = s.replace('<p>Relationships with hospitality professionals through industry networking, educational experiences, business introductions and promotional opportunities.</p>', '<p>A paid membership, like a local attractions association, connecting local businesses with hotel concierges through our Concierge Engine™: networking, education, introductions, promotions and discount cards handed to guests.</p>')
wr('index.html', s)
print('components', im.shape)
