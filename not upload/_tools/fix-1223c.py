for p in ('css/style.css','_tools/round-1223.css'):
    s=open(p,encoding='utf8').read()
    for a,b in ((".td-card--biz { left: 0; top: 0; z-index: 2; transform: translate(30%, 36%); } .td-card--pic { right: 0; bottom: 19%; transform: translate(-30%, -36%); }",
                 ".td-print .td-card--biz { left: 0; top: 0; z-index: 2; transform: translate(28%, 36%); } .td-print .td-card--pic { right: 0; bottom: 14%; transform: translate(-28%, -36%); }"),
                (".td-print .td-card { inset: auto; width: 62%;", ".td-print .td-card { inset: auto; width: 66%;"),
                ("{ .cmap { overflow-x: auto; }", "{ .cmap { overflow-x: auto; margin-inline: 0; }")):
        assert a in s,(p,a[:40]); s=s.replace(a,b)
    open(p,'w',encoding='utf8',newline='').write(s)
p='js/site.js'; s=open(p,encoding='utf8').read()
s=s.rstrip()+"\n\n// the star map is wider than a phone screen: open it on downtown, where the stars are, not on the left edge\n(() => { const m = document.querySelector('.cmap'); if (m) m.scrollLeft = m.scrollWidth * .43 - m.clientWidth / 2; })();\n"
open(p,'w',encoding='utf8',newline='').write(s)
