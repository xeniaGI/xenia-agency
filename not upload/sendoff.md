# Sendoff: Xenia Agency, Guest Insiders Guide and Florida Concierge Club

Written 2026-12-23, updated 2026-12-30 (stages 6 and 7). Part 1 tells how xenia-agency.com went from an idea to the site it is today. Part 2 is the growth plan for our three brands. (The old handover notes, with the rules, are archived in `_retired/sendoff-handover-2026-12-14.md`.)

---

## Part 1: From idea to today

### The idea
Cheri Clark has spent more than twenty years in hospitality marketing, starting in the Florida Keys. She built hotel card programs one concierge at a time for shops, tours and restaurants, including Ron Jon Surf Shop, Fury Watersports and Emeralds International. The plan was to put all of that under one roof as an agency, named after the ancient Greek idea of *xenia*: welcoming every guest like family.

The first brief was small: one page selling three things (websites, branding and printed cards, and YouTube and Facebook ads) with a single button to get in touch.

### Stage 1: a one-page agency site (around 2026-12-09 to 12-11)
- **Home page:**
  - A 3D globe that turns as you scroll. It runs on desktop only, so phones stay fast.
  - The headline "Website + ads + cards = your best brand." and the tagline "One team. One look. Everywhere you're seen."
  - A section on what the Greek word xenia means.
  - Two AI-search statistics: 45% of people now ask AI for local tips, and 83% of restaurants never come up there.
  - A "Design with us" list and a contact form.
- **Join us:** the button was first "Book a free call". It became "Join us" because the first wording read as a sales call.
- **Dark mode:** the choice carries across every page and tab.
- **Intro:** the logo draws itself on every load.
- **Xray page:** "How we make an ad". A sample ad comes apart layer by layer as you scroll, in five steps from the thumbnail test to the live report.
- **Services page:** made-up example brands (Kalimera Coffee and Arden & Vale Builders) show real-looking work without using real clients.

### Stage 2: prices, Guest Insiders and the first upload (12-13 to 12-14)
- **First upload:** the site went live on Neocities for the first time.
- **Xenia prices:** three packages named for rare metals.

  | Package | What it covers | Price |
  |---|---|---|
  | **Palladium** | Branding and print | $250–500, or $1,000+ for larger projects |
  | **Adamantine** | Websites | $1,000–15,000, plus hosting at $100–500 a month |
  | **Osmium** | Six months of YouTube and Facebook ads | $12,000, or 3 × $4,000, with the ROAS promise |

- **Guest Insiders prices:** a second price sheet.

  | Package | What it covers | Price |
  |---|---|---|
  | **Check-In** | A web listing | $300–800 |
  | **Keycard** | QR cards and branding in hotels | $500–1,000 |
  | **Suite** | Check-In and Keycard together | $800–1,800 |
  | **Chef's Kiss** | A spot in the Historic Dining Guide | $1,200–1,800 per spot |
  | **Constellation** | A star on the town map | an extra $300 a month |

- **Two new pages:**
  - `dining-guide.html`, the Historic Dining Guide online, with Casa Reina featured.
  - `constellation.html`, a gold star map of downtown St. Augustine.
- **Contact form:** it now sends through Formspree, and the footer shows the email address and phone number.

### Stage 3: a full agency site (12-20 to 12-22)
This was the biggest rebuild. It added the Guest Insiders and Florida Concierge Club side of the business to the site.
- **Services:** the single services page split into its own pages: SEO, Advertising, Production, Branding, Social media, Graphic design and Web design. They sit in a Services menu.
- **Pricing menu:**
  - Prices and Guest Insiders prices.
  - An invoice page for paying online. It has a GoDaddy Payments button and a QuickBooks backup page.
  - A web design cost breakdown: hosting, design fee, platform, SEO, landing pages and funnel map.
- **New pages:**
  - **Hospitality:** the guest journey, the industries we serve and the three brands.
  - **Partners:** 29 booking and property platforms, the Guest Insiders guides, the Florida Concierge Club and our long-term clients.
  - **About:** Cheri's story, from the Keys to St. Augustine.
  - **Portfolio:** live client sites in browser frames.
  - **Questions:** extended for every new service.
- **Advertising page:** placement in real local media. Restaurant Times photos, the Historic Dining Guide, direct mail, the ad-place list and an estimated ROAS chart by strategy.
- **Behind the scenes:**
  - The pages are now built by small generator scripts in `_tools`.
  - A link checker runs after every build.
  - Every command is written to `command-log.txt`.
  - Dated backups are kept inside the folder.

### Stage 4: the brand settles (12-23)
- **Name and logo:** the agency is now **Xenia Agency**, with a new logo ("AGENCY" centred under the name). The intro types both lines in together.
- **Concierge Engine™** is the name of the discount-card system. A restaurant's card is handed out by a hotel concierge, who writes their name on the back. At the end of the month the business knows which concierge to reward.
- **Real proof on every page:**
  - The Emeralds International case study: zero customers from airport cards, then more than 100 first-time customers from one hand-made key-card promotion. It now sits near the top of the home page.
  - Real Key West bar cards on the Branding page.
  - A real, scannable QR code for Casa Reina.
  - Local magazine covers on the Advertising page.
- **The house style:**
  - A blue-to-orange gradient on every page.
  - One size for all the small blue headers.
  - Bold current-tab styling in the menu.
  - Package art: coral for Palladium, a steel-and-red ore cluster for Adamantine, falling stars for Osmium.
- **Hospitality:**
  - The guest journey is drawn as a map route with pins.
  - Twelve industries, each with its own two-color icon and a switch to color the cards instead.
  - A bed and breakfast section on Web design.
  - A watersports and sunset charter plan on both Web design and Advertising, because those businesses sell timed seats that can't be sold again once the boat leaves.
- **Partners:** all 29 platform logos link to their websites, with versions that show in dark mode.
- **Historic Dining Guide:** down to 18 spots, with Mimi's removed everywhere. Constellation is now an extra $300 a month.

### Stage 5: proof and partners (12-24)
- A new **Case studies** page (Portfolio dropdown and footer), one section per client, each with its type of business: Diamonds International (jewelry), Ron Jon Surf Shop (surf retail), Emeralds International (jewelry), Key West Concierge under Fury (watersports and concierge), All Saints Carpentry (construction, with the return-on-investment example: a website under $1,000 that landed two $50,000 jobs), History Illustrations (art and history publishing) and Tango Mango (restaurant group). The websites page now links to it.
- "Cards and brochures" is now **Cards and guides**.
- Fury is now shown as **Key West Concierge, under Fury**, with the Key West Concierge logo (About, Partners, case studies).
- **Home:** a "Metrics that matter" band in the middle (in business since 2002, 10-year average client retention with Ron Jon and Diamonds, 25+ years of leadership experience) and a carousel of the brands we work with.
- **Partners:** a second carousel running the other way with our client, Key West and hotel logos, and a "Hotel brands and Key West partners" list next to the stay platforms: Key West Concierge, Key West Survivor, Courtyard by Marriott (Key West), Marriott, Hyatt, Hilton, Hilton Garden Inn, Embassy Suites, Holiday Inn, Best Western, IHG, Hampton and the Renaissance St. Augustine Historic Downtown Hotel. The Key West Quest art is the Key West Concierge logo.
- The industry icons and guest-journey pins got a 3D backdrop (solid border and offset shadow) in the Key West Concierge style.
- Logos under 500px were upscaled for the carousels. All reference sites are listed in `not upload/references.txt`; the Black Dog logos are kept for reference only in `not upload/BD logos`.

### Stage 6: polish, speed and care (12-25)
- **Header:**
  - The menu tabs show from 901px wide up (they used to need 1081px).
  - On wide screens the header keeps growing with the screen: at 2400px wide the logo is 82px tall and the links are 27px.
  - On small screens the link strip scrolls sideways.
- **Carousels:**
  - The partner and brand carousels no longer jump at the end of each loop.
  - The skipping is gone too. It came from 116 full-size logos being shrunk on every frame; they are now small transparent copies with day and night versions.
  - They pause while the mouse is on them.
- **Graphic design:** the samples float on one calm tile color, and the Logos tile shows History Illustrations, All Saints Carpentry and both Guest Insiders marks.
- **Case studies:**
  - Each case shows its type of business and place ("Jewelry · Key West").
  - The All Saints Carpentry return is now stated honestly: about 5–10× gross for the website alone. The $50,000 jobs are new customers, not profit.
  - Tango Mango has its real logo.
  - The Emeralds case on the home page has their logo and two real photos from their website.
- **Removed:**
  - The "100+" box under the Emeralds case.
  - Point Nemo from the globe (only the island stays).
  - The leftover "01 ·" and "03 ·" section numbers.
- **Trademark:** "Historic Dining Guide™" carries the ™ in all 65 mentions, added automatically on every build.
- **Quality checks:**
  - A review against the Vercel web interface guidelines covered forms, interactions, animation, layout and content.
  - Changes made:
    - Every image has its size set, so pages don't jump while loading.
    - The main fonts load first.
    - Quotes are curly.
    - Spacing is safe on iPhones with a notch.
    - Ctrl+Enter sends the contact form.
  - The legal questions for the lawyers' review are collected in `legal.txt`.

### Stage 7: white pages, real logos and new work (12-27)
- **Light mode is white**, not green-tinted, on every page: background, header, menu, footer, panels and the browser bar. Dark mode is unchanged.
- **Logos instead of names:**
  - Xenia Agency, Guest Insiders Guide and Florida Concierge Club appear as their logos in the three-brand cards (home, About, Hospitality) and on the Partners cards.
  - The Guest Insiders Guide logo is the new one from guestinsidersguide.com.
- **Slideshows:** the progress bar and the picture now share one timer. Pausing (mouse over it) freezes both, and the picture changes the moment the bar fills.
- **Graphic design:**
  - Now nine tiles, three across on computers.
  - A new **Social media posts** tile shows the Nights of Lights post.
  - New first pieces:
    - Brochures: the St. George Street brochure.
    - Flyers: the Dining, Nightlife and Shopping flyer.
    - Ads: "Make Sure They Find You" and the St. Augustine Mobile Guide banner, alongside Emeralds.
    - Rack cards: the St. Augustine hotel guest guide.
  - Each tile now shows one picture at a time while you hover. The flyers tile used to stack them.
- **Home page on phones:** the gaps between sections are half what they were, and headings fade in faster so they are never pale while being read. Text size stays the same.
- **Hospitality:** a new **Marketing consulting and strategy** section ("Start with a plan"). It covers six parts of a plan (review, guest and market strategy, hotel and concierge strategy, offers, calendar and budget, ongoing advice) and states "A $995.00 value", included in the service agreement or sold on its own for the client's team to carry out. It ends with a Book a consultation button in the house gradient.

### Where it stands today
- **Pages:** 29 (including the legal pages, Case studies and the two invoice pages), plus `robots.txt` and `sitemap.xml`. Every page has a single address set for Google, and the link check finds 0 broken links.
- **Uploading:** you upload from the main `xenia holdings` folder, which now holds only website files. Tools, notes, logs and backups live in `not upload`, which is now on the Desktop.
- **Still open:**
  - GoDaddy Payments details.
  - A menu sample that we designed ourselves (the Menus tile still shows Casa Reina's own menu).
  - Cheri's photo for About.
  - The Florida Concierge Club website (the logo is done and in the footer).
  - Google and Meta partner badges.
  - A logo for Hampton (shown as a name until it arrives).
  - Details for the Tango Mango and Diamonds International case studies (Tango Mango's logo is in).
  - A reprint of the printed Historic Dining Guide (Mimi's is still in it, and the map has a "Ctty Gate" typo).
  - The lawyers' review of the whole site before publication.

---

## Part 2: Growth strategy for all three brands

### How the three fit together
Each brand owns one part of the same customer's path. Together they feed each other:

| Brand | What it owns | What it sells | What it feeds the others |
|---|---|---|---|
| **Florida Concierge Club (FCC)** | The relationships: hotel concierges and front desks | Memberships, events, the Concierge Engine™ card program | Trust and distribution. Every member business is a warm lead for Guest Insiders and Xenia |
| **Guest Insiders Guide (GIG)** | The audience: visitors already in town | Listings, hotel QR cards, the Historic Dining Guide, the star map | Proof. Tracked scans and redemptions show a business it works, which sells Xenia's bigger work |
| **Xenia Agency** | The craft: websites, branding, ads | Palladium, Adamantine, Osmium, monthly management | Quality and income. Better brands make better listings and cards, and the agency pays for growth |

**The flywheel:**
1. A business joins FCC.
2. Its card goes out through the concierges.
3. It lists on Guest Insiders.
4. The scans prove it works.
5. It hires Xenia for its website and ads.
6. More success stories bring in more members.

The plan below is built to turn that wheel faster.

### Shared groundwork (first 90 days)
1. **One customer list for all three brands.** Every business, hotel and concierge goes in one CRM (even a shared spreadsheet to start), tagged by brand, city and stage. The same person shouldn't get three separate sales calls.
2. **Track everything.** Every card, QR code and listing gets its own code, and each business gets a one-page monthly report: scans, redemptions, clicks and calls. This report is the most important sales tool we have.
3. **One new case study every quarter.** Emeralds is the model: before, what we made, the result. Next, write up Ron Jon and Fury Watersports (20+ years each) and the first Historic Dining Guide restaurants.
4. **Fix the leaks:**
   - Give Guest Insiders its own Formspree form, or move to a paid plan. Both sites now share one 50-message-a-month limit.
   - Turn on GoDaddy Payments so clients can pay online.
   - Launch the FCC site.
5. **City order.**
   - St. Augustine is home and the proof city.
   - Next come St. Pete and Clearwater, where the Guest Insiders editions are already live.
   - Then Key West, where the client history is.
   - Savannah and New Orleans follow once one city runs without day-to-day help.

### Florida Concierge Club: own the front desk
**Goal:** be the group that every concierge in town belongs to, and that every tourism business wants to be known by.

- **Two sides, two prices:**
  - Concierges and front-desk staff join free. They are the supply, and they get education, discounts and invitations.
  - Businesses pay dues, like a local attractions association. They get introductions, member events, Concierge Engine™ card distribution and a place in the member directory.
  - Set the dues as tiers: a basic membership, then a featured tier with more card distribution and event spots.
- **Win the concierges first:**
  - Monthly mixers hosted at member restaurants.
  - Familiarization visits: concierges try the tour, the meal or the spa, so they recommend it from experience.
  - A short "FCC certified concierge" course on local knowledge.
  - A thank-you program run through the name on the back of each card.
- **Revenue streams:**
  - Annual dues.
  - Event sponsorships.
  - A card-program fee (setup plus printing).
  - Over time, a share of tracked redemptions.
- **Content:** a monthly members' email with new offers, the "what guests asked us this month" trends from concierges, and spotlights on member businesses.
- **Milestones to aim for:**
  - **First 6 months:** a founding group in St. Augustine, with most downtown and beach hotels' concierges enrolled and the first 20–30 paying businesses. The FCC site and logo go live.
  - **Months 6–12:** a second chapter in St. Pete or Clearwater, using the same playbook.
  - **Year 2:** Key West, and a yearly FCC awards night, sold as a sponsored event, where concierges vote for the best local spots.
- **What to measure:**
  - Concierges enrolled.
  - Hotels covered.
  - Cards handed out and redeemed each month.
  - Business renewal rate (aim above 80%).

### Guest Insiders Guide: own the visitor's attention
**Goal:** when a visitor wonders where to go, the answer they find, in their room, at the desk, on their phone and in AI search, is a Guest Insiders guide.

- **Sell the ladder:**
  - Check-In, the listing, gets a business in.
  - Keycard puts its cards in hotels.
  - The Suite bundles both.
  - Chef's Kiss and Constellation are the premium tiers.
  - Every renewal is a chance to move a business one step up.
- **Make the Historic Dining Guide the flagship:**
  - Sell all 18 spots each edition. At $1,200–1,800 a spot, a full edition brings in about $21,600–32,400.
  - Hold a waiting list for when spots open up.
  - Reprint the guide (without Mimi's, and with the "Ctty Gate" typo fixed).
- **One printed guide per city:** copy the Historic Dining Guide format for St. Pete, Clearwater and Key West (a dining guide or a things-to-do guide), each with a set number of spots.
- **Constellation as recurring income:** every star on the map is an extra $300 a month. Offer it at every renewal; ten stars is $3,000 a month recurring.
- **Room QR in every partner hotel:** the room card is the cheapest way to reach visitors. Make it a condition of FCC hotel partnerships, so the guide reaches every room.
- **Be found by search and AI:**
  - Each guide page and listing is written to answer the questions visitors ask ("best rooftop bar in St. Augustine").
  - Keep every business's details identical everywhere.
  - Add new seasonal pages: holidays, festivals, Nights of Lights.
- **Seasons:**
  - Push listings and Keycard before each busy season.
  - In the slow season, sell to locals and run "locals' favorites" features.
- **What to measure:**
  - Listings per city.
  - Guide visits and QR scans.
  - Hotel rooms reached.
  - Dining Guide spots sold per edition.
  - Constellation stars.
  - Renewal rate.

### Xenia Agency: turn proof into bigger projects
**Goal:** be the hospitality and tourism agency in Northeast Florida, and the one Guest Insiders and FCC members hire first.

- **The upgrade path:**
  1. Marketing consulting and strategy: the review and plan, a $995.00 value, included in the service agreement or sold on its own. It shows each client what to buy next.
  2. Palladium: cards and print, the easy first project.
  3. Adamantine: the website.
  4. Osmium: six months of ads with the ROAS promise.
  5. Monthly management.

  Every Guest Insiders and FCC member is a warm lead, and the monthly scan report shows them what to fix next.
- **Lead with specialties:**
  - Hospitality, bed and breakfasts, restaurants, and watersports and sunset charters each get their own web and ad plans already on the site.
  - A specialist message wins more often than "we do everything".
  - Add plans for attractions and spas next.
- **Grow monthly income:**
  - Hosting and care ($100–500 a month) on every site we build.
  - Monthly marketing management for clients who want an outsourced marketing department.
  - Aim for monthly income to cover fixed costs within the first year, so new projects are growth, not survival.
- **Use the ROAS promise as the headline offer** for Osmium ("We will beat your current ROAS or we return the fee"). Back it with the tracking from the shared groundwork, so the numbers are never in doubt.
- **Credibility:**
  - Earn Google and Meta partner status and add the badges to the footer.
  - Keep the portfolio fresh, with one new live site each quarter.
  - Publish the case studies.
  - Restart the Insights blog when there's time: one practical post a month for owners, such as "how to get your restaurant into ChatGPT's answers".
- **Referrals:**
  - Give concierges and existing clients a simple referral reward.
  - Ask every happy client for a review and an introduction.
- **What to measure:**
  - Leads by source (FCC, Guest Insiders, referral, search).
  - The share of Guest Insiders and FCC members who buy a Xenia service.
  - Average project size.
  - Monthly recurring income.
  - Client ROAS against the promise.

### The 12-month roadmap

| Quarter | FCC | Guest Insiders | Xenia |
|---|---|---|---|
| **Q1** | Launch the site and logo, set dues, enroll the St. Augustine concierges, first mixer | Reprint the Dining Guide, open the next edition's spots, separate the contact form | GoDaddy Payments on, the first monthly scan reports, the Ron Jon and Fury case studies |
| **Q2** | First 20–30 paying businesses, fam visits, members' email | Room QR in every partner hotel, sell Constellation stars, prepare busy-season listings | Specialty campaigns for watersports and charters, bed and breakfasts and restaurants; apply for Google and Meta partner status |
| **Q3** | Start a second chapter (St. Pete or Clearwater) | A printed guide for the second city, seasonal search pages | Hosting and management on every new site, a new portfolio piece |
| **Q4** | The FCC awards night, sold as a sponsored event, and renewals | Full Dining Guide edition sold with a waiting list, Key West planning | Year-end ROAS results published, a plan and budget for year 2 |

### Risks to watch
- **Seasons.** Tourism slows in the off-season, so sell locals' offers and lock in yearly packages before the slow months.
- **Relying on a few concierges.** If one well-connected concierge leaves, cards stop moving. Spread the program across many hotels and keep the thank-you program steady.
- **Promises we can't measure.** The ROAS promise and the scan reports are only as strong as the tracking. Set up the codes before any campaign starts.
- **Doing everything at once.** Finish one city before opening the next. A playbook that works in St. Augustine is worth more than three half-started cities.
