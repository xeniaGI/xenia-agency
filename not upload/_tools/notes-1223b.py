import json,re
P=r'C:/Users/Admin/.claude/projects/C--Users-Admin-Desktop-xenia-holdings/e0730509-48c6-44ea-8b6f-398f54da2c03.jsonl'
r1=''
for l in open(P,encoding='utf8'):
    try:o=json.loads(l)
    except Exception:continue
    if o.get('type')=='assistant':
        for x in o['message']['content']:
            if x.get('type')=='text' and '**Still need from you**' in x['text']: r1=x['text']
assert r1
r1=re.sub(r'\[([^\]]+)\]\([^)]+\)',r'\1',r1).replace('**','').replace('`','"')
r2='"Concierge Engine(TM)" stays as it is, so nothing on the site changed. I took that question off the list in the notes and added both of my responses there. The upload folder is still current.'
f='prompt 12-23.txt'; s=open(f,encoding='utf8').read()
a=s.index('1. Engine name:'); b=s.index('2. Agency name:'); s=s[:a]+s[b:]
i=s.index('CONCERNS'); q=s[:i]
for n in range(2,9): q=q.replace(f'\n{n}. ',f'\n{n-1}. ',1)
s=q+s[i:]
s=s.replace('NOTES FOR LATER\n','NOTES FOR LATER\n- Engine name confirmed 12-23: Concierge Engine(TM).\n',1)
line='='*68
k=s.index('MY RESPONSE 1 OF 2')
s=s[:k]+f'MY RESPONSE 1 OF 2 (12-23)\n\n{r1.strip()}\n\n{line}\n\nYOUR REPLY\n\nYes, keep it\n\n{line}\n\nMY RESPONSE 2 OF 2 (12-23)\n\n{r2}\n'
open(f,'w',encoding='utf8',newline='\r\n').write(s)
