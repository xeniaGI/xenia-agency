# Owner asked 12-24: Black Dog "Bucket-list brands" logos -> "not upload/BD logos" (reference only),
# Key West Concierge logo parts (compass rose + wordmark font) -> "not upload/_downloads/kwc".
import urllib.request, os, sys
UA = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}
BD = 'https://www.blackdogadvertising.com/wp-content/uploads/'
bd = ['2023/10/Whaley-House.png','2023/10/APM.png','2023/10/Arlington.png','2023/10/Bintelli.png','2023/10/BTP.png','2023/10/HTA.png',
      '2026/04/Frost-Science-Logo-Green-300x137.png','2023/10/Ghosts-Grave.png','2023/10/Mallory-Square.png','2023/10/OTT.png','2023/10/PWM.png',
      '2023/10/SDS.png','2023/10/Truman-LWH.png','2023/10/Yankee-Freedom-DT.png','2025/08/Old-Savannah-Distillery-HP-Logo.png',
      '2025/08/Savannah-Pirates-Museum-Color-Logo.png','2025/08/Sing-Out-Loud-Color-Logo.png','2025/08/Southernmost-House-Color-Logo.png',
      '2026/04/Primary-Logo-Original-300x300.png','2023/10/CTT-1.png','2023/10/El-Meson-de-Pepe.png','2023/10/Fury.png',
      '2025/08/Amazing-mirror-maze-Color-Logo.png','2025/09/Key-West-Cooking-School.png','2025/08/Magic-Saloon-HP-Logo.png',
      '2025/08/Nights-of-Lights-Color-Logo.png','2026/04/Copy-of-Moco_Logo_Pink@2x-300x225.png']
jobs = [(BD + p, 'not upload/BD logos/' + p.split('/')[-1]) for p in bd]
K = 'https://www.keywestconcierge.com/static/site/'
jobs += [(K + 'img/compass-rose.svg', 'not upload/_downloads/kwc/compass-rose.svg'),
         (K + 'fonts/caprasimo-latin-400-normal.woff2', 'not upload/_downloads/kwc/caprasimo.woff2')]
for url, out in jobs:
    os.makedirs(os.path.dirname(out), exist_ok=True)
    try:
        data = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30).read()
        open(out, 'wb').write(data); print(len(data) // 1024, 'KB', out)
    except Exception as e:
        print('FAIL', url, e)
