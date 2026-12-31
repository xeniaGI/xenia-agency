# Xenia site: handover notes

Static site for Xenia, an agency selling websites, branding and print cards, and YouTube and Facebook ads. No build step except the globe bundle. Open `index.html` straight from disk or serve the folder.

## Business facts the site relies on

- **Main action:** "Join us" (renamed from "Book a free call" on 2026-12-10, which the user found misleading). Every button links to `index.html#book`. The form goes to hello@guestinsiders.com.
- **Prices (standard rates, `prices.html`):**
  - Website design and build: $1,000–15,000, quote on request. About $1,000 for a small one-page or non-e-commerce site without extras; $10,000–15,000 for large e-commerce, construction or high-end animated sites with dozens or hundreds of pages.
  - Hosting and care: starts at $100 / month, up to $500.
  - Small branding set (business cards, flyers, brochures): $250–500. Larger branding projects: $1,000+. Print work is priced per client.
  - YouTube and Facebook ads: $12,000 for 6 months, or 3 × $4,000.
  - **ROAS guarantee:** if we can't beat the client's current return on ad spend, we refund our fee and keep running their ads for free.
- **Launch offers** for the first few clients exist but must **never** be listed on the site.

## Files

| File | What it is |
|---|---|
| `index.html` | Home page. Sections: hero `#top`, `#xenia` (the Greek meaning of the name), `#ai` (AI stats), `#design` ("Design with us" list), `#book` (form). |
| `xray.html` | "Xray" page in the header (2026-12-11), headline "How we make an ad.": a sample Xenia ad drawn in code, with no photos (GI mark, a dumbbell for the gym idea, "Train your brand.") comes apart as you scroll, in 5 steps: thumbnail test, best platform, design layers (Background, Logo, Dumbbell, Headline, Button; the dumbbell's plates also slide off the bar), printed Xenia cards in Palladium, then live and report. Pulled apart, the layers become glass sheets in the page's theme: dark ink on light, white ink on dark. Driven by `js/ads.js`; the headline letters and step text use anime.js v3.2.2 (`assets/vendor/anime.min.js`, MIT). Without JS or with reduced motion it is a plain list beside the finished ad. The ad mock-ups on `services.html`, home item 03 and every footer link here. |
| `services.html` | Inner page holding what used to be on the home page: service cards `#services`, `#websites`, `#ads`, `#process`. |
| `services.html`, `branding.html`, `prices.html`, `gi-prices.html`, `questions.html` | Inner pages: `body class="page"`, a `.page-head`, a `.cta-band` linking to `index.html#book`, and no globe or intro. |
| `css/style.css` | All styles. Colour tokens are on `:root`, the dark theme is `[data-theme="dark"]`, and the responsive rules sit near the end. |
| `js/site.js` | Theme toggle, nav and menu sheet, and form validation (guarded with `if (form)`). |
| `js/globe.js` | Source for the 3D globe. **Edit this file, then run `node .claude/build-globe.mjs`.** |
| `js/globe.bundle.js` | Generated: three.js r160, `globe.js` and the land mask as a data URI, in one plain script, so it works from file://. Don't edit it by hand. |
| `logo.svg` (tab icon, was favicon.svg), `logo/` | GI mark. `logo/` holds the PNGs (black, white, and each on a solid background, 2048×2186) and `gi-logo.svg`. |
| `assets/ads/` | Pexels photos for the fitness ads. |
| `assets/web/` | Pexels photos for the construction website mock-up. |
| `.claude/serve.mjs` | Local preview server on port 5173. |

**Nav:** Services, Branding, Prices, Questions, Xray, plus the "Join us" button and the theme toggle. Websites, Ads and How it works were removed from the nav on purpose; they live on `services.html`.

## Design rules the user has set

- **Logo:** the GI mark, in black and white only, in the nav at top left.
  - viewBox `0 0 100 108`, stroke 6.5, round caps.
  - Paths: `M8 30 L58 6`, `M46 15 V48`, `M50.5 32.4 A26 26 0 1 0 72 58 H55 V68`, `M10 100 L94 62`, `M24 104 L86 76`.
- **Intro:** the logo draws itself on every load and refresh. It's pure CSS (`draw`, `intro-mark`, `intro-out`).
  - Desktop: the draw takes about 2s, then a 1s fade.
  - Phones (under 760px): the draw takes about 0.7s (roughly 1s in total), then a 0.5s fade.
  - Hidden when reduced motion is on.
  - The hero `.enter` delays are tied to these timings, so change them together.
- **Globe:** desktop and tablet only. Under 760px it never loads, because phones must load very fast.
  - Scroll stops in `globe.js`:
    - Hero: right side.
    - `#xenia`: moves further right, once.
    - After that, it stays on the right (never centred, the user's choice on 2026-12-10) and shrinks a little at each section.
  - `fitHero()` measures the right edge of the hero text and places the globe after it. If space is short, it shrinks the globe, so the headline never overlaps it.
- **Hero:**
  - Headline: "Website + ads + cards = your best brand." The + and = are in the ocean colour and italic.
  - Tagline: "One team. One look. Everywhere you're seen." in Cinzel 600, spaced capitals. The user wanted gothic first, then asked for something more professional.
  - One button. Keep the hero uncluttered.
- **Nav background:** stays visible even at the top of the page, so the nav text never sits over the globe.
- **Dark mode:**
  - The toggle is at the top right and saves to `localStorage` as `xenia-theme`.
  - An inline script in `<head>` applies the saved theme before the page paints.
  - The theme carries across every page and open tab (2026-12-10): `site.js` follows changes from other tabs (`storage` event) and re-applies the theme after back/forward (`pageshow`). Opened from disk, it adds `?theme=dark|light` to links between pages, and the `<head>` script reads it, because some browsers keep storage separate for each file.
  - The mock-ups (browser, phone, cards, ads, swatches) keep light-theme colours in dark mode.
- **Mock-ups must look like real work, with real people in the photos, not grey placeholder templates.** All brands are fictional:
  - **Ads:** Halden Street Fitness, a fitness studio (coral avatar `#e2562f`, "First class free").
  - **Website panel:** Arden & Vale Builders, a commercial construction firm.
    - Styled after the user's reference, maman-corp.com: a full-bleed site photo, a white overlay nav, a bold sans headline on a solid accent block, and a dark stats tile.
    - The accent is amber `#f2a516`.
    - CSS classes: `.bsite*` and `.bsite-m*`.
- Don't crowd sections. When cutting copy, reuse the strong lines in headings instead.

## Home page content (2026-12-10)

- Taken from the other Claude-made version in `xenia-site/xenia-site/index.html` (inside this folder).
- **Greek hospitality:** "xenia (ZEN-ee-uh): the ancient Greek art of hospitality, welcoming every guest as if they were family."
- **AI stats**, with their sources line (count up on scroll in `site.js`):
  - 45% of consumers use AI tools like ChatGPT for local recommendations, up from 6% a year earlier (BrightLocal Local Consumer Review Survey 2026).
  - 83% of restaurants never appear in ChatGPT's recommendations, vs 14% missing on Google (Local Falcon AI Visibility Study 2026).
- **Voice:** collaborative, "design with us", not "we run your ads for you". Service card titles on `services.html` follow it too.
- A full backup of the site before these changes is in `xenia holdings backup 2026-12-10/` (inside this folder).

## Price packages (2026-12-11)

- Named for rare metals, cheapest first: **Palladium** = branding and print (includes printed cards, priced per client), **Adamantine** = websites, **Osmium** = YouTube and Facebook ads, styled deep reflective emerald with a slow light sweep. Prices are unchanged.
- The previous price page and the whole site before these changes are in `xenia holdings backup 2026-12-11 before ads page/`.

## Motion (2026-12-11)

- `site.js` makes sections rise in as they scroll into view (`.rv`). Anything already on screen at load is left alone, and the classes are removed once the element arrives, so hover effects still work. Inner page headings fade up on load (CSS). Primary buttons get a light sweep on hover. All of it is off with reduced motion.

## Publishing

- Upload only the site files: `*.html`, `css/`, `js/`, `assets/`, `logo/`, `logo.svg` (tab icon, was favicon.svg), `robots.txt`. Never upload the backup folders, `xenia-site/`, `sendoff.md` or `.claude/`.
- **Join us form uses Formspree, endpoint `https://formspree.io/f/xkjbrvqw` (connected 2026-12-13).** It sits in both `data-formspree` and `action` on `#book-form` in `index.html`; `action` is only used when JavaScript is off. Then `site.js` sends it from the page and shows a thank-you or an error in place. While the attribute is empty, the form falls back to `mailto:`. It includes a hidden `_subject` line and a `_gotcha` spam trap, and the ticked services are joined into one `need` field. The free plan allows 50 submissions a month.
- **Booking link (added 2026-12-13).** Paste a Cal.com or Calendly link (must start with `https://`) into `data-booking=""` on the same form. After a successful Formspree send, the thank-you then reads "Pick a time for your video call now:" with a **Pick a time** button that opens the link in a new tab. While it is empty, the old "we will reply by email with times" message shows. It only works with Formspree set, because the mailto fallback leaves the page.

## Lessons and gotchas

- Module scripts and `fetch` are blocked on file://. That's why the globe is a classic bundle with the mask inlined, and `site.js` loads with `defer`.
- On the ads page, never put `will-change: opacity` (or opacity below 1) on `.td-ad`: it flattens the 3D layers.
- Check that braces balance in `style.css` after any regex edit. One stray `@media {` once broke every rule after it.
- Unsplash's hotlinks returned 401. Pexels works: `https://images.pexels.com/photos/ID/pexels-photo-ID.jpeg?auto=compress&cs=tinysrgb&w=WIDTH`.
- The video ad's "Skip ad" button showed through the feed ad. It needs `.feed-ad { z-index: 2 }`.
- The page uses smooth scrolling. In test scripts, scroll with `scrollTo({top, behavior: 'instant'})`.
- The preview server often stops between sessions. Restart it with `node .claude/serve.mjs`, or use the browser pane's "xenia" launch config.
- **How to check changes:** test at 375 (phone), 800, 1024, 1440 and 1920 wide, in light and dark mode. Look for no horizontal scroll and no console errors.

## Load performance (last measured)

- **Phone:** about 14 KB gzipped before images. The page is interactive almost at once and readable at about 1.2s, after the intro.
- **Desktop:** the globe bundle is about 386 KB gzipped. The globe is ready at about 1s and the page is readable at about 3s, after the intro.

## Loose ends

- Unused code was removed on 2026-12-10. The removed CSS, the full stylesheet from before the cleanup, and the retired `make-pages.py` (never re-run it) are in `xenia holdings backup 2026-12-10/unused-code/`.
- If the user wants the tagline wording more formal, offer options. Only the font has been changed so far.

## Robots and crawler trap (added 2026-12-13)
- `robots.txt` welcomes every search engine and AI crawler (the 83% stat is about being found by AI, so never block GPTBot, ClaudeBot, PerplexityBot or Google-Extended). It disallows only `/private.html`. When the domain is live, add a `Sitemap:` line.
- `private.html` is the trap: `noindex`, with nothing visible linking to it. `index.html` has a hidden `.trap-link` just before the footer (`tabindex="-1"`, `aria-hidden`, `rel="nofollow"`, clipped to 1px, no pointer events). Only bots that ignore robots.txt reach it, so visits to it in the stats are bad bots. A static host cannot block them automatically.
- The Join us form has its own spam honeypot (`_gotcha`), which Formspree handles.

## Changes on 2026-12-13 (after the first Neocities upload)
- **Forced dark modes blocked.** All pages say `color-scheme: only light` (`only dark` in dark mode) plus `<meta name="darkreader-lock">`, so Chrome auto dark and Dark Reader stop repainting the light theme green.
- **Form fallback.** If the background send is blocked (host rules, blockers), `site.js` posts the form the plain way to Formspree, which shows its own thank-you page.
- **Xray smoothing.** `js/ads.js` measures layout once (and on resize), then glides the animation toward the scroll position at a steady pace (about 1.6 steps a second, faster for big jumps), however jerky the wheel or trackpad. Step 3 no longer uses 3D (`rotateX`, `preserve-3d`, `translateZ`): the ad is tilted with 2D rotate and squash, and layers slide straight up the screen, so no browser can flatten it. `will-change` was removed from the stage, because it made scaled text and charts blurry.
- **Xray step 2:** thicker bars on a 0–4× grid. **Step 4:** three cards (blue, cream, green) fan out, with print spec chips. **Step 5:** four figure tiles plus an SVG line chart of bookings per week that draws itself.
- **Xray CTA** button now goes to `prices.html#osmium` (the Osmium card has `id="osmium"`).
- **Home "Design with us":** only item 03 ends with "with us". 01 "A website that brings in bookings.", 02 "A logo and brands people remember."
- **Services:**
  - body class `page--services`, with eyebrows at 18px (40% bigger)
  - process section is now "Optimize every step of your funnel for growth.", with four funnel steps (Get found, Make them stay, Turn visits into bookings, Measure and improve), big serif blue numbers with no circles, and darker text
  - bottom CTA band removed
- **Services ads** are now a fictional café, Kalimera Coffee, drawn in code with no photos:
  - a 4-slide story video ad with fill bars
  - a 3-card swipe carousel
  - both driven by the `[data-slides="ms"]` slideshow script at the end of `site.js`, which pauses offscreen and stays still under reduced motion
  - The fitness photos moved to `xenia holdings backup 2026-12-10/unused-code/assets-ads/`, and `assets/ads/` is gone.
- **Blue section labels (`.eyebrow`), all pages:** 18px (40% bigger), Barlow Condensed 600 (a condensed gothic face, added to every page's Google Fonts link), all caps, letter-spaced, with a colon added by CSS (`.eyebrow::after`). Write the label text normally in the HTML, with no colon.
- **Xray step 4 (rebuilt):** two cards fan out:
  - a green business card: GI mark, "Design · Print · Ads", Xenia, the fictional "Maria Kostas · Founder", a 555 phone number and an email
  - a white picture card: a flat SVG of a building with two swaying palm trees and a sun, plus a decorative QR code (not scannable) with "Scan to book"
  - spec chips underneath
- **Xray reliability:**
  - `ads.js` re-measures whenever the page height changes (ResizeObserver on body).
  - If animation frames come more than 0.1s apart (power saving, a hidden window), it jumps straight to the scroll position. A 300ms timer after each scroll redraws even if frames stop completely.
- **Version stamps:** pages load `css/style.css`, `js/site.js` and `js/ads.js` with `?v=2026-12-14d`, so browsers fetch fresh copies after an upload. Change the stamp, for example to `?v=2026-12-20`, on every page whenever those files change.

## Changes on 2026-12-14
- **`gi-prices.html` (new):** the Guest Insiders price sheet. It is linked from the footer of every page ("Guest Insiders prices") and from a note under the price sheet on `prices.html`. It is in the top menu and the phone menu as "GI prices" (between Prices and Questions). Its buttons link to https://guestinsiders.com in a new tab.
  - 01 **Check-In** (web listing), $300–800, sunrise coral.
  - 02 **Keycard** (QR cards and branding materials in hotels), $500–1,000, ocean blue.
  - **The Suite** (Check-In + Keycard bundled), shown at the plain sum, $800–1,800, with a coral-to-blue border. No bundle discount is listed: add one if the owner sets it.
  - 03 **Chef's Kiss** (Historic Dining Guide, 18 restaurants and best spots), $1,200–1,800 per spot, subject to change with competition and demand, striking emerald. On hover or focus a wave of white star glitter runs left to right and top to bottom in about a second (`[data-glitter]` in `js/site.js`, `.glitter` in `css/style.css`). It does not run under reduced motion.
  - 04 **Constellation** (star on the live downtown map + printed map brochure in hotels), +$400 a month, midnight indigo with gold stars.
  - Card text keeps at least 4.5:1 contrast. The colours stay the same in light and dark mode.
- **Xray scroll backup:** `js/ads.js` also checks the scroll position 4 times a second while idle, because some browsers hold back scroll events (iOS momentum scrolling, power saving). Without scroll events the steps used to freeze, which matches the "step 3 is broken" reports. A loop counter stops two animation loops running at once.
- **Testing preview:** `.claude/launch.json` runs `python -m http.server 5173` for local testing. Never upload it.

## Changes on 2026-12-14 (later): Chef's Kiss and Constellation pages
- **`dining-guide.html` (Chef's Kiss):** the Historic Dining Guide, laid out like the Guest Insiders listing pages (insidersguideglobal.neocities.org: navy `#0f1826` cards `#16223a`, Playfair Display + DM Sans, coral `#d2524a`). The colours are the same in both themes. **Casa Reina (#11) is the featured listing**: a full-width card with a coral border, a quote, a short description (taken from the GI guide's own text) and Website and Directions buttons. The other 18 spots show only the number, section, name and address, with no description. There are filter chips for the brochure's sections. Above the listings are a pain-point section ("Too many seats. Not enough guests to fill them.") with an empty-seats drawing, and the four-ways section with the sideline arrow (the guide in hotel rooms, read by tens of thousands; Keycard QR cards; the web listing; a map star).
- **Carousels:** `assets/hdg/<id>-1..4.jpg` (960x600, cropped to 16:10, logos on a plain background). The photos come from the GI STA folder or the restaurant's own website (permission assumed, as in the GI rule). Swipe, arrows or dots (`[data-car]` in `site.js`). **Photo gaps:** Mimi's Famous Crepes has none (it shows a "Photos coming soon" tile). Cordova has 1 photo; The Ice Plant (3, from iceplantbar.com) and The Spanish Bakery had 1 photo each (the bakery now has 3, taken from spanishbakerycafe.com). Prohibition Kitchen, River & Fort, The Colonial Quarter and City Perks have 2. Their sites blocked downloads, or had no suitable photo without people's faces.
- **`constellation.html`:** a stylized SVG star map of downtown St. Augustine in midnight and gold. The Oldest House and Casa Reina are the big, always-labelled stars. The other advertisers' names show on hover or focus, and they are listed under the map. Raintree, Aunt Kate's and O'Steen's are edge arrows, because they are off the map. The page also has the watersports pain point and a three-ways rail.
- **Watersports example:** "Tidewyrm Tours" is **made up** (a nod to Sea Serpent Tours). The page never names a real company as wasting money on ads, and the page says it is an example. It is also on `gi-prices.html` for Check-In, Keycard and The Suite.
- **`gi-prices.html`:** the Chef's Kiss and Constellation cards are now links to the new pages (`.gi-more` stretches the link over the whole card). On hover or focus, a small black-and-white preview (`.gi-peek`) pops out above the card. There is no preview on touch screens.
- **Sideline arrow:** `[data-rail]` with `.ways__rail` and `.way` items. The arrow and the blue line follow the item nearest the middle of the screen (`site.js`).
- **Osmium (`prices.html`):** the light sweep is replaced by a star fall (`data-starfall`, 42 black and white stars that drift from the top left to the bottom right and fade). It is still under reduced motion.
- The upload folder has the new pages, `assets/hdg/`, `css/style.css` and `js/site.js`.

- **Footer contact (2026-12-14):** every page footer (not private.html) shows hello@guestinsiders.com and 904-347-5955 as mailto and tel links, under the footer lede. Stamp now 14d.

## 2026-12-20 update
- Site restructure: 7 service pages (seo, advertising, production, branding, social-media, graphic-design, web-design), portfolio, invoice (+ invoice-quickbooks backup). services.html retired to _retired/.
- Shared header/footer come from `_tools/parts.mjs`; new page bodies are in `_tools/pages.mjs`; `node _tools/build.mjs` regenerates them (old pages are backed up in _retired/backup-2026-12-20).
- Floral border (12-22): `js/borders.js`, portfolio only, one style, colour per project via data-palette. Portfolio slideshows use the [data-slides] script in site.js; screenshots in assets/portfolio (made by _tools/portfolio-shots.py).
- Stamp v=2026-12-20. Every command is logged in command-log.txt. Open items are at the top of "prompt 12-20.txt".
