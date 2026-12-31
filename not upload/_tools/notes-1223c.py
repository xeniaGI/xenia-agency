import re
p='prompt 12-23.txt'; s=open(p,encoding='utf-8',newline='').read()
a=s.index('UNRESOLVED QUESTIONS'); b=s.index('CONCERNS')
s=s[:a]+'''UNRESOLVED QUESTIONS (updated 12-23, evening)
1. GoDaddy Payments: you will get back to this. Needed: which are switched on (Amex, Discover, Apple Pay, Google Pay) and the payment link.
2. Menu sample on Graphic design: it is Casa Reina's own published menu, not our work. Do you have one we made?
3. Photo of Cheri for the About page: you said you'll send one.

ANSWERED 12-23
- Agency name: Xenia Agency. Text and logo changed (logo/xenia-agency.png and -light.png; the "Creative Agency" originals are still in the logo folder).
- Footer email: stays info@xenia-branding.com.
- Taglines: both on the home page.
- Emeralds: https://emeraldsinternational.com/, linked on Partners and the home page case study.

'''+s[b:]
s=s.replace('CONCERNS\n','''CONCERNS
- Magazine covers on Advertising (public relations, slide 3) are real issues: Jacksonville Magazine Jan/Feb 2025, The Restaurant Times Spring-Fall 2025, Loving Our Town Dec 2024. Swap in newer ones or issues we were in: assets/work/local-magazines.jpg.
- The hotel photo is the Embassy Suites on International Drive, Orlando (free license, credit under the journey), not the St. Augustine one.
- The portfolio picture of our own home page still shows the old "Creative Agency" logo.
''',1)
s=s.rstrip()+'''

FOLLOW-UP (12-23, evening)
"1. xenia agency
2. no
3. home page
4. https://emeraldsinternational.com/
5. not relevant yet will get back to that

Hospitality page: make a BNB section on the web design page and have the bnb header link there, stagger the guest journey and draw a line inbetween it with the red gradient like a map (hence journey), during their stay image should be a picture of embassy suites hotel from the street or similar large hotel,

partners page: have each of the 29 platform logos link to thier website, under why it works, make the numbers bigger and stagger the 4 sections in a zigzag shape, add the gradient red green it should be in atleast one place on every page to solidy our style,

under ad placement in ads, remove exp and expansion text, assume all text on there weve already expanded into, stagger them slightly, add some color make every slideshow on ads page slower by about 2 seconds each slide, slide 3 under get talked about show pictures of local magazines not HDG, underline "any other quantitiy is priced by quote and color it , make the estimated roas graph fit to size , underline return on ad spend dollars in for every dollar spent with the red gradient (on the underline not the text) , the blue text above what each strategy (estimated roas in blue) is still small, i told you to get all the blue subtext headers and make them readable , 40% bigger to all ones that havent increased in size yet, and then when you have that if any of them are different size equalize them , put concierge engine banner at the top of advertising , join us buton at the bottom of every page can be colored"
Done: all of it. Blue headers are 25px everywhere (were 18px), 22px on phones. One setting controls them: --blue-h in css/style.css.
'''
open(p,'w',encoding='utf-8',newline='').write(s)
