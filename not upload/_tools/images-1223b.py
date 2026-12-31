from PIL import Image, ImageDraw, ImageFilter
D='_downloads/round-1223b/'
im=Image.open(D+'embassy-orlando.jpg').convert('RGB'); w,h=im.size; print(w,h)
cw=int(w*.86); ch=int(cw*.625); x=int(w*.06); y=0
im.crop((x,y,x+cw,min(h,y+ch))).resize((1280,800),Image.LANCZOS).save('assets/work/hotel-embassy-suites.jpg',quality=86)
im.crop((x,y,x+cw,min(h,y+ch))).resize((1280,800),Image.LANCZOS).save('assets/hov/hotel-embassy-suites.jpg',quality=86)
W,H=1440,990
bg=Image.new('RGB',(W,H)); p=bg.load()
for j in range(H):
    for i in range(W):
        t=(i/W+j/H)/2; a,b=(47,106,134),(224,120,42); p[i,j]=tuple(int((a[k]*(1-t)+b[k]*t)*.62) for k in range(3))
def put(n,cx,cy,hh,ang):
    c=Image.open(D+n).convert('RGBA'); c=c.resize((int(c.width*hh/c.height),hh),Image.LANCZOS)
    s=Image.new('RGBA',(c.width+120,c.height+120)); s.paste((0,0,0,150),(60,75,60+c.width,75+c.height)); s=s.filter(ImageFilter.GaussianBlur(20)); s.paste(c,(60,60)); s=s.rotate(ang,Image.BICUBIC,expand=True)
    bg.paste(s,(cx-s.width//2,cy-s.height//2),s)
put('mag-jacksonville.jpg',285,430,690,6); put('mag-loving-our-town.jpg',1155,430,690,-6); put('mag-restaurant-times.jpg',720,425,770,0)
bg.save('assets/work/local-magazines.jpg',quality=87)
a=Image.open('assets/work/hotel-embassy-suites.jpg'); s=Image.new('RGB',(1500,520)); s.paste(a.resize((740,462)),(0,0)); s.paste(bg.resize((740,508)),(755,0)); s.save('_downloads/round-1223b/sheet.jpg')
