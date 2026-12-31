# writes the typed-logo intro (letter edges measured from logo/xenia-logo.png)
import numpy as np
lab = np.load(r'C:/Users/Admin/AppData/Local/Temp/claude/s/882557731733/scratchpad/lab.npy'); H, W = 315, 720
P = lambda pts: 'polygon(' + ', '.join(f'{x / W * 100:.2f}% {y / H * 100:.2f}%' for x, y in pts) + ')'
edge = []
for x in range(241, 353, 8):
    e = np.where(lab[:, x] == 4)[0]; w = np.where((lab[:, x] == 1) & (np.arange(lab.shape[0]) > 150))[0]
    edge.append((x, ((e.max() if len(e) else 230) + (w.min() if len(w) else 246)) / 2))
print(edge)
X = [(0, 0), (292, 0), (292, 62), (240, 84), (239, edge[0][1])] + edge + [(356, 262), (0, 262)]
full = lambda r: [(0, 0), (r, 0), (r, 262), (0, 262)]
words = [X, full(367), full(518), full(570), full(720)]; caretx = [262, 376, 522, 584, 722]
subs = [115, 158, 198, 244, 281, 307, 353, 391, 457, 501, 540, 584, 631, 673]
def frames(name, vals, prop):
    n = len(vals); o = f'@keyframes {name} {{ 0% {{ {prop}: {vals[0]}; }}'
    for k, v in enumerate(vals[1:], 1): o += f' {k / (n - 1) * 100:.2f}% {{ {prop}: {v}; }}'
    return o + ' }\n'
none = 'inset(0 100% 0 0)'
css = '''
/* 12-23: the intro types the Xenia logo: "Creative Agency" first, then the name, in the same time as the old mark */
.intro__logo { position: relative; display: block; width: clamp(230px, 34vw, 430px); aspect-ratio: 720 / 315; animation: intro-mark 1s var(--ease) 2s forwards; }
.intro__logo i { position: absolute; inset: 0; background: url(../logo/xenia-logo.png) 0 0 / 100% 100% no-repeat; clip-path: inset(0 100% 0 0); }
[data-theme="dark"] .intro__logo i { background-image: url(../logo/xenia-logo-light.png); }
.intro__logo b { position: absolute; width: 2px; background: var(--ocean); opacity: 0; }
.intro__c1 { top: 84.4%; height: 9.6%; left: 12%; } .intro__c2 { top: 9%; height: 66%; left: 3%; }
.intro__sub { animation: type-sub .82s step-end .12s both; } .intro__c1 { animation: type-c1 .82s step-end .12s both, caret-on .9s step-end .12s; }
.intro__word { animation: type-word .8s step-end 1.02s both; } .intro__c2 { animation: type-c2 .8s step-end 1.02s both, caret-on .95s step-end 1.02s; }
@keyframes caret-on { 0% { opacity: 1; } 100% { opacity: 0; } }
@media (max-width: 759px) {
  .intro__logo { animation: intro-mark .5s var(--ease) .68s forwards; }
  .intro__sub { animation: type-sub .28s step-end .03s both; } .intro__c1 { animation: type-c1 .28s step-end .03s both, caret-on .3s step-end .03s; }
  .intro__word { animation: type-word .28s step-end .33s both; } .intro__c2 { animation: type-c2 .28s step-end .33s both, caret-on .32s step-end .33s; }
}
'''
top = 262 / H * 100
css += frames('type-sub', [none] + [f'inset({top:.2f}% {100 - (x + 3) / W * 100:.2f}% 0 0)' for x in subs], 'clip-path')
css += frames('type-c1', ['12%'] + [f'{(x + 9) / W * 100:.2f}%' for x in subs], 'left')
css += frames('type-word', [none] + [P(p) for p in words], 'clip-path')
css += frames('type-c2', ['3%'] + [f'{x / W * 100:.2f}%' for x in caretx], 'left')
open('_tools/intro-1223.css', 'w', encoding='utf8').write(css)
