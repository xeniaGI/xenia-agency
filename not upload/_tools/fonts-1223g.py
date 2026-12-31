# Download the site's Google Fonts (owner approved 12-23) and serve them from our own folder.
# Keeps only the latin and latin-ext subsets. Writes fonts/*.woff2 and css/fonts.css.
import re, urllib.request, pathlib, hashlib
URL = ('https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400..600;1,8..60,400'
       '&family=Libre+Franklin:wght@400..600&family=Barlow+Condensed:wght@500;600'
       '&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&family=Playfair+Display:ital,wght@0,700;1,600'
       '&family=Cinzel:wght@500..700&display=swap')
UA = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'}
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=30).read()
css = get(URL).decode('utf-8')
blocks = re.findall(r'/\* ([\w-]+) \*/\s*(@font-face \{.*?\})', css, re.S)
out_dir = pathlib.Path('fonts'); out_dir.mkdir(exist_ok=True)
keep, seen = [], {}
for subset, block in blocks:
    if subset not in ('latin', 'latin-ext'): continue
    url = re.search(r'url\((https://fonts\.gstatic\.com/[^)]+\.woff2)\)', block).group(1)
    assert url.startswith('https://fonts.gstatic.com/')
    if url not in seen:
        fam = re.search(r"font-family: '([^']+)'", block).group(1).lower().replace(' ', '-')
        name = f"{fam}-{subset}-{hashlib.sha1(url.encode()).hexdigest()[:8]}.woff2"
        data = get(url)
        assert data[:4] == b'wOF2', url
        (out_dir / name).write_bytes(data); seen[url] = name
    keep.append(f'/* {subset} */\n' + block.replace(url, '../fonts/' + seen[url]))
pathlib.Path('css/fonts.css').write_text('/* Fonts served from our own folder (Google Fonts, SIL Open Font License), 2026-12-23 */\n' + '\n'.join(keep) + '\n', encoding='utf-8')
print(len(seen), 'files,', sum((out_dir / n).stat().st_size for n in seen.values()) // 1024, 'KB;', len(keep), 'font-face rules')
