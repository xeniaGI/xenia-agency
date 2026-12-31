def sub(p, prs):
    s = open(p, encoding='utf8').read()
    for a, b in prs:
        assert a in s, (p, a[:50]); s = s.replace(a, b)
    open(p, 'w', encoding='utf8', newline='').write(s)
sub('js/globe.js', [("transparent: true, depthWrite: false, toneMapped: false }));\n  nLabel.scale", "transparent: true, depthWrite: false, depthTest: false, toneMapped: false })); nLabel.renderOrder = 9;\n  nLabel.scale"),
  ("    const facing = nWorld.sub(nCentre).normalize().z;", "    nLift.copy(nWorld); nLift.y += 0.075 * tilt.scale.y; nLabel.position.copy(nemo.worldToLocal(nLift));\n    const facing = nWorld.sub(nCentre).normalize().z;"),
  ("nCentre = new THREE.Vector3();", "nCentre = new THREE.Vector3(), nLift = new THREE.Vector3();")])
for p in ('css/style.css', '_tools/round-1223.css'):
    sub(p, [('clamp(150px, 22vh, 230px)', 'clamp(200px, 30vh, 300px)'), ('.swatches--cards { position: static; justify-content: center; flex-wrap: wrap;', '.swatches--cards { position: static; display: grid; grid-template-columns: repeat(3, 1fr);'), ('.swatches--cards span { width: 82px; font-size: 12px; }', '.swatches--cards span { width: auto; font-size: 12px; }'), ('max-width: 560px; } .swatches', 'max-width: 330px; } .swatches')])
s = open('css/style.css', encoding='utf8').read().replace('@media (prefers-reduced-motion: reduce) { .td-x__l { transition: none; } }\n', ''); open('css/style.css', 'w', encoding='utf8', newline='').write(s)
sub('_tools/pages.mjs', [("allsaintscarpentry.com/catalog', 'Gallery'", "allsaintscarpentry.com/gallery', 'Gallery'"), ("allsaintscarpentry.com/about', 'About'", "allsaintscarpentry.com/faq', 'Questions'")])
