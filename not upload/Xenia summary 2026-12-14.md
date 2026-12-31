# Xenia site: summary (2026-12-14)

The short version of `sendoff.md` (in this folder). Read that file for the full detail.

## What it is
- Xenia: design, branding and ads agency. Websites, branding and print cards, and YouTube and Facebook ads.
- A static site (HTML, CSS, JS). It needs no build step, except for the globe. It is hosted on Neocities.
- Site folder: `Desktop\xenia holdings`. Ready-to-upload copy: `xenia upload 2026-12-14` (inside this folder).

## Pages
| Page | What's on it |
|---|---|
| `index.html` | Home: globe, hero "Website + ads + cards = your best brand.", Greek hospitality (xenia), AI stats (45% / 83%), "Design with us" list, Join us form |
| `services.html` | Services, Kalimera Coffee ad slideshows, "Optimize every step of your funnel for growth" (4 steps) |
| `branding.html` | Branding and print |
| `prices.html` | Xenia packages: Palladium, Adamantine, Osmium |
| `gi-prices.html` ("GI prices" in the menu) | Guest Insiders packages: Check-In, Keycard, The Suite, Chef's Kiss, Constellation |
| `questions.html` | Questions |
| `xray.html` | "How we make an ad": a sample ad comes apart in 5 steps as you scroll |
| `private.html` | Trap for bad crawlers (hidden, noindex) |

## Prices
**Xenia**
- **Palladium** (branding and print): small set $250–500; larger projects $1,000+; printed cards priced per client.
- **Adamantine** (websites): $1,000–15,000 to build, quote on request (about $1,000 for a small one-page or non-e-commerce site; $10,000–15,000 for large e-commerce, construction or high-end animated sites); hosting $100–500 a month.
- **Osmium** (ads, emerald): $12,000 for 6 months, or 3 × $4,000, plus the ROAS guarantee.
- Never list the launch offers.

**Guest Insiders** (`gi-prices.html`, links to guestinsiders.com)
- 01 **Check-In** (web listing): $300–800, coral.
- 02 **Keycard** (QR cards and branding in hotels): $500–1,000, blue.
- **The Suite** (Check-In + Keycard bundled): $800–1,800, the plain sum with no discount set.
- 03 **Chef's Kiss** (Historic Dining Guide, 18 spots): $1,200–1,800 per spot, can change with demand. Emerald, with white star glitter on hover.
- 04 **Constellation** (a star on the live town map + a printed map brochure in hotels): +$400 a month, midnight with gold stars.

## Forms and email
- The Join us form sends through Formspree (`https://formspree.io/f/xkjbrvqw`) to hello@guestinsiders.com. If that fails, it falls back to a plain post.
- The Guest Insiders sites use the same Formspree form (added 2026-12-14). That means one shared limit of 50 messages a month on the free plan.
- **Mail not arriving?** guestinsiders.com mail runs on Microsoft 365 (through GoDaddy). Check these:
  - the Formspree Submissions tab
  - the Junk folder
  - quarantine at security.microsoft.com/quarantine
  - add formspree.io to Safe senders
- The booking link is optional: paste a Cal.com or Calendly link into `data-booking=""` on the form in `index.html`.

## Design rules
- GI logo mark: black and white only. It draws itself on every load.
- Globe: right side, desktop only. It never loads under 760px wide.
- Dark mode: the toggle is at the top right and the choice carries across pages and tabs. Mock-ups keep their light colours. Chrome auto dark and Dark Reader are blocked.
- Blue labels: Barlow Condensed, all caps, 18px, with a colon added automatically.
- The voice is "design with us", collaborative.
- Mock-up brands are made up (Kalimera Coffee, Arden & Vale Builders, Maria Kostas).

## Xray
- Steps:
  1. Thumbnails.
  2. Best platform (graph).
  3. Design layers come apart.
  4. Business card + picture card with a building, palms and QR code.
  5. Live + report chart.
- It's smoothed to a steady pace. It also checks the scroll position 4 times a second, so it never freezes when a browser holds back scroll events. That was the likely "step 3 broken" bug.
- Its button goes to `prices.html#osmium`.

## Uploading to Neocities
1. Upload everything inside `xenia upload 2026-12-14`, keeping its folders.
2. Delete the old `favicon.svg` on Neocities.
3. Never upload the upload folder itself as a folder, the backups, `xenia-site`, `sendoff.md`, this summary, `.claude` or `.globe`.
4. Files load with version stamps (`?v=2026-12-14d`). Change the stamp on every page whenever the CSS or JS changes.

## Tools
- After editing `js/globe.js`, rebuild the globe with `node .globe/build-globe.mjs`. The build tools now live in `.globe\`.
- Local preview: the "xenia" launch config, port 5173.
- Test at 375, 800, 1024, 1440 and 1920 wide, in light and dark: no sideways scroll and no console errors.

## Open items
- Find out where the Formspree emails are going (see Forms and email).
- Add the booking link.
- Optionally, make a separate Formspree form for Guest Insiders.
- Decide on a Suite discount, and whether Check-In and Keycard are one-time or yearly prices.

## New (later on 2026-12-14)
- `dining-guide.html`: the Chef's Kiss page, the Historic Dining Guide in the GI guide style. Casa Reina is featured. The other 18 spots have photo carousels, with no descriptions.
- `constellation.html`: the Constellation page, a gold star map of downtown. Oldest House and Casa Reina are the big stars.
- GI prices cards link to both pages and show a black-and-white preview on hover.
- Osmium now has falling black and white stars instead of the sweep.
- Pain points: empty seats (restaurants). Ads that reach far-away viewers, shown with the made-up "Tidewyrm Tours" (other packages).
- Still missing photos: Mimi's (none, and it has no website of its own). Cordova (its site has a bot check) has 1 photo. Ice Plant now has 3 (from iceplantbar.com). Spanish Bakery now has 3.

- **Footer contact (2026-12-14):** every page footer (not private.html) shows hello@guestinsiders.com and 904-347-5955 as mailto and tel links, under the footer lede. Stamp now 14d.
