import re, pathlib
p = pathlib.Path('index.html'); s = p.read_text(encoding='utf-8')
def cut(sid):
    global s
    m = re.search(r'\n(  <!--[^\n]*-->\n)?  <section class="section[^"]*" id="%s".*?</section>\n' % sid, s, re.S)
    assert m, sid
    s = s[:m.start()] + s[m.end():]
    return m.group(0).replace(m.group(1) or '\0', '')
xenia, emer, closer, agency, brands, ai, design = [cut(x) for x in ['xenia','emeralds','closer','agency','brands','ai','design']]
# closer goes on top of the case study, in one section, without its eyebrow
head = re.search(r'      <div class="section-head">.*?</div>\n', closer, re.S).group(0)
head = head.replace('        <p class="eyebrow">Our promise</p>\n', '').replace('section-head"', 'section-head closer"')
emer = emer.replace('aria-labelledby="emeralds-h"', 'aria-labelledby="closer-h"').replace('    <div class="wrap case">\n', '    <div class="wrap case">\n' + head, 1)
s = s.replace('\n  <section class="section book" id="book"', '\n' + xenia + agency + brands + design + ai + emer + '\n  <section class="section book" id="book"', 1)
s = re.sub(r'\n{3,}', '\n\n', s)
p.write_text(s, encoding='utf-8')
print(re.findall(r'<section[^>]*id="([^"]+)"', s))
