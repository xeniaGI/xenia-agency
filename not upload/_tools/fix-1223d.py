p='_tools/star-map.py'; s=open(p,encoding='utf8').read()
a="{lab(920, 250, 'Davis Shores', c='cs-place')}"
assert a in s
s=s.replace(a,a+"{lab(372, 26, '↑ Raintree · Aunt Kate’s', c='cs-off', a='end')}{lab(984, 452, 'O’Steen’s →', c='cs-off', a='end')}")
open(p,'w',encoding='utf8',newline='').write(s)
for p in ('css/style.css','_tools/round-1223.css'):
    s=open(p,encoding='utf8').read().rstrip()+"\n.cs-off { font: 600 12.5px var(--font-body, sans-serif); fill: #ffe7a3; paint-order: stroke; stroke: rgba(8, 12, 34, .85); stroke-width: 3px; }\n"
    open(p,'w',encoding='utf8',newline='').write(s)
p='_tools/report-1223.txt'; s=open(p,encoding='utf8').read()
b="are outside the photo, so they are only in the list below the map."; assert b in s
s=s.replace(b,"are outside the photo, so arrows at the edge point to them."); open(p,'w',encoding='utf8',newline='').write(s)
