# Checks each platform's website address: status, final address and page title
import re, urllib.request, concurrent.futures as cf
S='''Airbnb https://www.airbnb.com/
Anytime https://anytimebooking.eu/
Avantio https://www.avantio.com/
Beds24 https://beds24.com/
Cloudbeds https://www.cloudbeds.com/
Escapia https://www.escapia.com/
Guesty https://www.guesty.com/
Homhero https://homhero.com.au/
Hospitable https://hospitable.com/
HostTools https://hosttools.com/
Hostaway https://www.hostaway.com/
Hosteeva https://www.hosteeva.com/
Hostex https://hostex.io/
Hosthub https://www.hosthub.com/
Hostify https://hostify.com/
Lodgify https://www.lodgify.com/
Mews https://www.mews.com/
Octorate https://octorate.com/
OwnerRez https://www.ownerrez.com/
RentManager https://www.rentmanager.com/
Rentlio https://rentl.io/
Smily https://smily.com/
Stayntouch https://www.stayntouch.com/
Streamline https://www.streamlinevrs.com/
SuperControl https://supercontrol.co.uk/
Tokeet https://www.tokeet.com/
Track https://trackhospitality.com/
Trackhs https://www.trackhs.com/
Uplisting https://www.uplisting.io/
Zeevou https://zeevou.com/
Emeralds https://emeraldsinternational.com/'''
def go(l):
    n,u=l.split()
    try:
        r=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}),timeout=25)
        t=re.search(rb'<title[^>]*>(.*?)</title>',r.read(400000),re.S|re.I)
        return f'{n} {r.status} {r.url} | {t[1].decode("utf8","replace").strip()[:80] if t else ""}'
    except Exception as e: return f'{n} FAIL {u} {str(e)[:80]}'
with cf.ThreadPoolExecutor(6) as p: print(*p.map(go,S.split('\n')),sep='\n')
