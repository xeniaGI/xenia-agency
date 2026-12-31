# Real QR code (version 2, level M, byte mode) as an inline SVG path. Prints nothing but checks; edits gi-prices.html.
import re
URL = b"https://casareinastaug.com"
assert len(URL) == 26
N = 25
EXP=[0]*512; LOG=[0]*256; x=1
for i in range(255):
    EXP[i]=x; LOG[x]=i; x<<=1
    if x&256: x^=0x11d
for i in range(255,512): EXP[i]=EXP[i-255]
mul=lambda a,b: 0 if not a or not b else EXP[LOG[a]+LOG[b]]
bits="0100"+format(len(URL),"08b")+"".join(format(b,"08b") for b in URL)
bits+="0"*min(4,224-len(bits)); bits+="0"*(-len(bits)%8)
data=[int(bits[i:i+8],2) for i in range(0,len(bits),8)]
pad=[0xEC,0x11]; k=0
while len(data)<28: data.append(pad[k%2]); k+=1
g=[1]
for i in range(16):
    n=[0]*(len(g)+1)
    for j,c in enumerate(g): n[j]^=c; n[j+1]^=mul(c,EXP[i])
    g=n
rem=data+[0]*16
for i in range(28):
    c=rem[i]
    for j,gc in enumerate(g): rem[i+j]^=mul(gc,c)
code=data+rem[28:]
stream="".join(format(c,"08b") for c in code)+"0"*7
M=[[None]*N for _ in range(N)]
def finder(r,c):
    for y in range(-1,8):
        for x in range(-1,8):
            if 0<=r+y<N and 0<=c+x<N:
                M[r+y][c+x]=int(0<=y<=6 and 0<=x<=6 and (y in(0,6) or x in(0,6) or (2<=y<=4 and 2<=x<=4)))
finder(0,0); finder(0,N-7); finder(N-7,0)
for y in range(-2,3):
    for x in range(-2,3): M[18+y][18+x]=int(max(abs(x),abs(y))!=1)
for i in range(8,N-8): M[6][i]=M[i][6]=int(i%2==0)
F1=[(8,0),(8,1),(8,2),(8,3),(8,4),(8,5),(8,7),(8,8),(7,8),(5,8),(4,8),(3,8),(2,8),(1,8),(0,8)]
F2=[(N-1-i,8) for i in range(7)]+[(8,N-8+i) for i in range(8)]
for r,c in F1+F2: M[r][c]=0
M[N-8][8]=1
free=[]
c=N-1; up=True
while c>0:
    if c==6: c-=1
    for r in (range(N-1,-1,-1) if up else range(N)):
        for cc in (c,c-1):
            if M[r][cc] is None: free.append((r,cc))
    up=not up; c-=2
assert len(free)==len(stream)==359
MASK=[lambda r,c:(r+c)%2==0,lambda r,c:r%2==0,lambda r,c:c%3==0,lambda r,c:(r+c)%3==0,lambda r,c:(r//2+c//3)%2==0,
      lambda r,c:r*c%2+r*c%3==0,lambda r,c:(r*c%2+r*c%3)%2==0,lambda r,c:((r+c)%2+r*c%3)%2==0]
def fmt(m):
    d=(0b00<<3)|m; v=d<<10
    for i in range(14,9,-1):
        if v>>i&1: v^=0x537<<(i-10)
    return format(((d<<10)|v)^0x5412,"015b")
assert fmt(0)=="101010000010010"   # published value for M, mask 0
def build(m):
    G=[r[:] for r in M]
    for (r,c),b in zip(free,stream): G[r][c]=int(b)^int(MASK[m](r,c))
    for F in (F1,F2):
        for (r,c),b in zip(F,fmt(m)): G[r][c]=int(b)
    return G
def score(G):
    s=0
    for L in G+[list(t) for t in zip(*G)]:
        t="".join(map(str,L))
        s+=sum(len(m[0])-2 for m in re.finditer(r"0{5,}|1{5,}",t))
        s+=40*sum(t[i:i+11] in("10111010000","00001011101") for i in range(N-10))
    s+=3*sum(G[r][c]==G[r+1][c]==G[r][c+1]==G[r+1][c+1] for r in range(N-1) for c in range(N-1))
    return s+10*int(abs(sum(map(sum,G))*100/N/N-50)//5)
m=min(range(8),key=lambda m:score(build(m))); G=build(m)
# read it back: unmask, check the error-correction syndromes, decode the text
back="".join(str(G[r][c]^int(MASK[m](r,c))) for r,c in free)
cw=[int(back[i*8:i*8+8],2) for i in range(44)]
for i in range(16):
    s=0
    for v in cw: s=mul(s,EXP[i])^v
    assert s==0
b="".join(format(v,"08b") for v in cw)
print("mask",m,"reads back as",bytes(int(b[12+8*i:20+8*i],2) for i in range(int(b[4:12],2))).decode())
d=""
for r in range(N):
    for t in re.finditer("1+","".join(map(str,G[r]))): d+=f"M{t.start()} {r}h{len(t[0])}v1h-{len(t[0])}z"
svg=f'<svg class="near-far__qr" viewBox="-3 -3 31 31" shape-rendering="crispEdges" aria-hidden="true"><path fill="#fff" d="M-3-3h31v31h-31z"/><path fill="#111" d="{d}"/></svg>'
p="gi-prices.html"; h=open(p,encoding="utf-8",newline="").read()
h,n=re.subn(r'(<span>Rooftop views over the Bridge of Lions</span>\s*)<svg.*?</svg>',lambda k:k[1]+svg,h,flags=re.S); assert n==1
h=h.replace('<h2 id="g12">The Suite</h2>','<h2 id="g12">Suite</h2>').replace("bundled as The Suite","bundled as Suite")
open(p,"w",encoding="utf-8",newline="").write(h)
p="constellation.html"; h=open(p,encoding="utf-8",newline="").read()
open(p,"w",encoding="utf-8",newline="").write(h.replace("Keycard, The Suite or","Keycard, Suite or"))
