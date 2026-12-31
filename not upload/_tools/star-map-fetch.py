# owner-requested (12-23): public-domain USGS aerial photo of downtown St. Augustine, and address points from the US Census geocoder
import json, math, os, time, urllib.request, urllib.parse
out = '_downloads/star-map'; os.makedirs(out, exist_ok=True)
R = 6378137.0
def m(lon, lat): return R * math.radians(lon), R * math.log(math.tan(math.pi / 4 + math.radians(lat) / 2))
x0, y0 = m(-81.3245, 29.8845); y1 = m(0, 29.9005)[1]; w = (y1 - y0) * 1000 / 660; x1 = x0 + w
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'}), timeout=60).read()
u = 'https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/export?' + urllib.parse.urlencode({'bbox': f'{x0},{y0},{x1},{y1}', 'bboxSR': 3857, 'imageSR': 3857, 'size': '2400,1584', 'format': 'jpg', 'f': 'image'})
d = get(u); open(out + '/aerial.jpg', 'wb').write(d); print('aerial', len(d), d[:4])
A = ['15 St George St', '19 St George St', '35 St George St', '42 St George St', '98 St George St', '119 St George St', '60 Hypolita St', '25 Granada St', '95 Cordova St', '110 Riberia St', '20 Avenida Menendez', '24 Avenida Menendez', '46 Avenida Menendez', '12 Avenida Menendez', '14 Saint Francis St', '1 Anderson Cir', '102 San Marco Ave', '1 Castillo Dr', '74 King St', '48 King St']
res = {'box': [x0, y0, x1, y1]}
for a in A:
    j = json.loads(get('https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?' + urllib.parse.urlencode({'address': a + ', St Augustine, FL 32084', 'benchmark': 'Public_AR_Current', 'format': 'json'})))
    mm = j['result']['addressMatches']
    if mm:
        c = mm[0]['coordinates']; X, Y = m(c['x'], c['y']); res[a] = [round((X - x0) / (x1 - x0) * 1000, 1), round((y1 - Y) / (y1 - y0) * 660, 1)]
    print(a, res.get(a), mm[0]['matchedAddress'] if mm else None); time.sleep(.2)
json.dump(res, open(out + '/points.json', 'w'), indent=1)
