# Saves Restaurant Times logos + 2 portrait photos (owner asked, 2026-12-22) into _downloads/restaurant-times (raw files, untouched)
import json, os, sys, time, urllib.request
BASE = 'https://www.therestauranttimes.com/uploads/2/6/6/9/26695178/'
out = sys.argv[2]; os.makedirs(out, exist_ok=True)
for name, path in json.load(open(sys.argv[1], encoding='utf8')):
    ext = os.path.splitext(path)[1].lower()
    req = urllib.request.Request(BASE + path, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'})
    data = urllib.request.urlopen(req, timeout=30).read()
    open(os.path.join(out, name + ext), 'wb').write(data)
    print(name, len(data)); time.sleep(0.3)
