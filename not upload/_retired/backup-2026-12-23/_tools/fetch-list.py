# Saves files from a [name, full URL] list into an empty folder (owner-requested downloads only)
import json, os, sys, time, urllib.request
out = sys.argv[2]; os.makedirs(out, exist_ok=True)
for name, url in json.load(open(sys.argv[1], encoding='utf8')):
    ext = os.path.splitext(url.split('?')[0])[1].lower()
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'})
    data = urllib.request.urlopen(req, timeout=30).read()
    open(os.path.join(out, name + ext), 'wb').write(data); print(name, ext, len(data)); time.sleep(0.3)
