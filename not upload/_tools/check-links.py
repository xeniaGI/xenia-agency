import re,glob,os
bad=set(); pages=glob.glob('*.html')
for p in pages:
    s=open(p,encoding='utf8').read()
    refs=re.findall(r'(?:src|href|poster)="([^"]+)"',s)+[u.split()[0] for x in re.findall(r'srcset="([^"]+)"',s) for u in x.split(',') if u.strip()]
    for r in refs:
        if re.match(r'(https?:|mailto:|tel:|data:|sms:|//)',r): continue
        f,_,h=r.partition('#'); f=f.split('?')[0].lstrip('/')
        t=f or p
        if not os.path.exists(t) and not os.path.exists(t+'.html') and not (t.endswith('/') and os.path.exists(t+'index.html')): bad.add((p,r)); continue
        if h and t.endswith('.html') and f'id="{h}"' not in open(t,encoding='utf8').read(): bad.add((p,r+' (anchor)'))
for b in sorted(bad): print(b)
print(len(pages),'pages,',len(bad),'broken')
for p in pages:
    s=open(p,encoding='utf8').read()
    for w in ('Mimi','crepe','$400','made up','19 spots','19 restaurants'):
        if re.search(re.escape(w),s,re.I): print('found',w,'in',p)
