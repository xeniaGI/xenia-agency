import re, urllib.request, urllib.parse, os
UA={'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}
get=lambda u:urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=60)
out='_downloads/round-1223b/'
def save(n,u):
    d=get(u).read(); open(out+n,'wb').write(d); print(n,len(d),u[:140])
f='Embassy Suites by Hilton Orlando International Drive Convention Center - exterior view.jpg'
try: save('embassy-orlando.jpg','https://commons.wikimedia.org/wiki/Special:FilePath/'+urllib.parse.quote(f)+'?width=1920')
except Exception as e: print(e)
for n,u in [('mag-restaurant-times.jpg','https://issuu.com/restauranttimesstaugustine/docs/the_restaurant_times_st._augustine_spring-fall_202'),('mag-loving-our-town.jpg','https://issuu.com/lovingourtownsaintaugustine/docs/lot8dec_2024finallr'),('mag-old-city-life.jpg','https://issuu.com/castawaymedia/docs/dec_2018_ebook'),('mag-guest.jpg','https://issuu.com/castawaymedia/docs/guest_2019_for_web'),('mag-jacksonville.jpg','https://issuu.com/jacksonvillemagazine/docs/jm_01-0225_web')]:
    try:
        h=get(u).read().decode('utf8','replace')
        m=re.search(r'https://image\.isu\.pub/[^"\\ ]+?/jpg/page_1(?:_thumb_large)?\.jpg',h)
        save(n,re.sub(r'page_1.*','page_1.jpg',m[0])) if m else print(n,'none',re.findall(r'og:image" content="([^"]+)',h)[:1])
    except Exception as e: print(n,e)
