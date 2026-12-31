import pathlib
p = pathlib.Path('prompt 12-23.txt')
msg = '''[two images attached: Florida Concierge Club logo; Guest Insiders Guide phone mockup]
advertising goes first under the services dropdown, not seo, move seo to the bottom ,

* heres the logo for footer,
* slide 4 in slideshow 1 under press releases in advertising replace it with the second image the phone
* under 3 brands one mission, link to guestinsidersguide.com instead of prices 
* put at the top of gi prices "see the guide" and also link to the website 
* under florida concierge club take out the paid membership like logo attactions association text, start with connecting local business , insteaf of our partners put join the club and a link ,
* more case studies under portfolio make a note,
* services then hospitality , partners , portfolio, pricing last before about then questions is the new order of the pages on header left to right , 

* make a list of top 10 things websites or online business get sued for and fix them on the website then responnd with questions'''
done = '''Done (1223f): services dropdown Advertising first, SEO last; nav Services, Hospitality, Partners, Portfolio, Pricing, About, Questions; FCC logo in footer (day/night: logo/fcc-logo*.png, links partners.html#three); ads PR slide 4 = assets/work/gig-phone.jpg; three brands GI -> guestinsidersguide.com "See the guide", FCC text starts "Connecting local businesses", "Join the club" -> index.html#book; GI prices "See the guide" button at top; portfolio "More case studies are on the way" section (#cases). Legal: privacy.html, terms.html, accessibility.html (footer links), form consent note, ROAS "Terms apply", case study results note, "Platforms we work with" + no-endorsement note, slideshows pause on hover/focus. List in "legal-review 12-23.md". Backup: _backup 2026-12-23 final.'''
p.write_text(p.read_text(encoding='utf-8').rstrip() + '\n\n---\n' + msg + '\n\n' + done + '\n', encoding='utf-8')
