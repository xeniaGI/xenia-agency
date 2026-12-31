import pathlib
p = pathlib.Path('prompt 12-23.txt')
msg = '''1. for printing its a by client basis, the length of what they want to print will run will be how long they want to print it with  us, otherwise, the constelation, GI website listing, all others its minimum 3 months paid upfront, then monthly if they want to renew for a year we can do case by base , 
2. clients roas is measured by their ads dashboard over the lifespan of whatever campaign they are currently running, we would need proof either way, and i should update the fine print to say no higher than 6x roas or whatever a decent rate is for yotube ads and it would be lowered for physical ads like newspapers dont have higher returns than physical and assuming they dont run newspaper ads already the roas gurantee doesnt count in that case it only counts for in kind ads so if they run youtube we run youtube better from our recursive strategy
3. i have more than a written ok, we get paid each month by them to adverstise and they love our websites , dont ask about this again its not your place 
4. had no idea about a foward issue, download those instead 

5. join the club will go to the FCC website ,'''
done = '''Done (1223g): fonts downloaded to fonts/ (18 woff2, latin + latin-ext) and served from css/fonts.css; no Google font links left. Terms: "How billing works" (#billing) and ROAS conditions (like for like, ads dashboard over the campaign life, proof both sides, ceiling 6x online / 3x print). Billing line on prices and GI prices; ROAS fine print under the promise. Privacy policy no longer lists Google Fonts. Join the club waits for the FCC web address.'''
p.write_text(p.read_text(encoding='utf-8').rstrip() + '\n\n---\n' + msg + '\n\n' + done + '\n', encoding='utf-8')
r = pathlib.Path('legal-review 12-23.md'); s = r.read_text(encoding='utf-8')
s = s.replace('Formspree form, Neocities logs, Google Fonts, GoDaddy Payments, no cookies or trackers.', 'Formspree form, Neocities logs, GoDaddy Payments, no cookies or trackers. Fonts are now served from our own folder, so no visitor data goes to Google.')
s = s.replace('Fonts are Google Fonts (open license).', 'Fonts are Google Fonts (SIL Open Font License), now served from our own folder. Client logos: confirmed by the owner (paying clients).')
s = s.replace(' Needs confirming: written OK from the clients whose logos are shown.', '')
s = s.replace('The ROAS promise now links to its terms (terms.html#roas: Osmium only, conditions written into the agreement).', 'The ROAS promise has fine print and terms (terms.html#roas): Osmium only, same kind of ads only, measured from the ads dashboard over the campaign life with proof both sides, ceiling 6x online and 3x print.')
s = s.replace('The terms say price, billing and cancellation are set in the written quote. Open question: monthly cancellation terms for the packages, the +$300 star and FCC membership.', 'Terms #billing and the price pages: 3 months paid up front, then month to month for as long as the client renews; yearly case by case; print runs for the booked run.')
r.write_text(s, encoding='utf-8')
