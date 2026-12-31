import pathlib, shutil
def edit(f, pairs):
    p = pathlib.Path(f); s = p.read_text(encoding='utf-8')
    for a, b in pairs:
        if b in s and a not in s: continue
        assert s.count(a) == 1, (f, a[:80], s.count(a))
        s = s.replace(a, b)
    p.write_text(s, encoding='utf-8'); print('edited', f)
edit('_tools/brief-pages.mjs', [
  ("img: 'gi-sta-street', alt: 'Guest Insiders street promotion in St. Augustine'", "img: 'fb-cafe-front', alt: 'A café storefront with its doors open on a St. Augustine street'"),
  ("img: 'emeralds-brochure', alt: 'Emeralds International brochure'", "img: 'emeralds-cleaning', alt: 'Emeralds International holiday jewelry cleaning offer'"),
])
edit('_tools/parts.mjs', [("export const V = '2026-12-24a';", "export const V = '2026-12-24b';")])
for f in ('fb-cafe-front', 'emeralds-cleaning'):
    shutil.copyfile(f'assets/work/{f}.jpg', f'assets/hov/{f}.jpg'); print('copied', f)
CSS = """
/* 1224b: goal cards flash once on hover, then hold a still gradient */
.fillx__list button:is(:hover, :focus-visible)::before { animation: fill-flash .9s cubic-bezier(.16,1,.3,1) 1 both; background-size: 100% 100%; background-image: linear-gradient(90deg, #235269, #b9541a); }
@keyframes fill-flash { 0% { opacity: 0; filter: brightness(1.45) saturate(1.3); } 35% { opacity: 1; filter: brightness(1.3) saturate(1.2); } 100% { opacity: 1; filter: none; } }
@media (prefers-reduced-motion: reduce) { .fillx__list button:is(:hover, :focus-visible)::before { animation: none; opacity: 1; } }
"""
for f in ('css/style.css', '_tools/round-1223.css'):
    p = pathlib.Path(f); s = p.read_text(encoding='utf-8')
    if '1224b:' not in s: p.write_text(s.rstrip() + '\n' + CSS, encoding='utf-8'); print('css', f)
