// 12-23f: privacy policy, terms of use and accessibility statement. Plain-language drafts for the owner's lawyers to review.
import { pageHead } from './parts.mjs';

const UPDATED = 'December 23, 2026';
const CONTACT = '<a href="mailto:info@xenia-branding.com">info@xenia-branding.com</a> or <a href="tel:+19043475955">904-347-5955</a>';
const doc = (eyebrow, h1, lead, sections) => `<main id="main">
  ${pageHead(eyebrow, h1, lead)}
  <!-- draft for legal review, ${UPDATED} -->
  <section class="section section--tight" aria-label="${h1.replace(/\.$/, '')}">
    <div class="wrap legal">
      <p class="legal__date">Last updated ${UPDATED}</p>${sections.map(([id, h, body]) => `
      <section class="legal__part" id="${id}" aria-labelledby="${id}-h">
        <h2 id="${id}-h">${h}</h2>
        ${body}
      </section>`).join('')}
    </div>
  </section>
</main>`;

export const privacy = () => doc('Privacy', 'Privacy policy.', 'What we collect on this website, why, and what you can ask us to do with it.', [
  ['who', 'Who we are', `<p>This website is run by Xenia Agency in St. Augustine, Florida. Guest Insiders Guide and Florida Concierge Club are brands of the same company. Questions about this policy: ${CONTACT}.</p>`],
  ['collect', 'What we collect', `<ul>
          <li><b>What you send us.</b> The Join us form asks for your name, email, business and website, the services you need and an optional message. If you email or call us, we keep that message.</li>
          <li><b>What every website receives.</b> Our host keeps short-term server logs (your IP address, browser and the page you asked for) to run and protect the site.</li>
          <li><b>What we don't collect.</b> No cookies, no analytics, no advertising pixels, no chat or screen-recording tools, and no card details. Our typefaces are stored on our own site, so loading a page sends nothing to Google or any other font service. We don't ask for a phone number on the form.</li>
        </ul>`],
  ['use', 'How we use it', `<ul>
          <li>To reply to you, set up a call and send the written plan and quote you asked for.</li>
          <li>To do the work you hire us for, and to keep business and tax records.</li>
          <li>We never sell your details or share them for other companies' advertising.</li>
          <li>We don't send texts or marketing emails unless you ask for them. Every marketing email has a working unsubscribe link, and we honor it.</li>
        </ul>`],
  ['services', 'Services that handle your details for us', `<ul>
          <li><b>Formspree</b> delivers the Join us form to our inbox.</li>
          <li><b>Neocities</b> hosts this website and keeps the server logs.</li>
          <li><b>GoDaddy Payments</b> takes invoice payments on its own secure page. Your card details go to GoDaddy, never to us.</li>
          <li>Links to other websites, like our clients' sites, follow those sites' own privacy policies.</li>
        </ul>`],
  ['storage', 'Settings saved in your browser', `<p>If you switch on dark mode, or choose how the industry cards look, your browser remembers that choice in its own storage on your device. It is never sent to us, and clearing your browser data removes it.</p>`],
  ['keep', 'How long we keep it', `<p>We keep messages for as long as we need them to answer you and to keep the records the law asks of a business. After that we delete them.</p>`],
  ['choices', 'Your choices', `<p>You can ask us to show you, correct or delete the details we hold about you, or to stop contacting you. Write to ${CONTACT}. We answer within 30 days.</p>`],
  ['children', 'Children', `<p>This website is for businesses. It isn't meant for children under 13, and we don't knowingly collect their details. If you think a child has sent us something, tell us and we will delete it.</p>`],
  ['security', 'Security', `<p>The site runs over a secure connection (https). No method is perfect, so please don't send passwords, card numbers or other sensitive details in the form or by email.</p>`],
  ['changes', 'Changes', `<p>If this policy changes, we update this page and the date at the top.</p>`],
]);

export const terms = () => doc('Terms', 'Terms of use.', 'The rules for using this website, and what our prices, estimates and promises mean.', [
  ['site', 'Using this website', `<p>This website describes Xenia Agency's services. Using it means you accept these terms. If you don't, please don't use the site.</p>`],
  ['prices', 'Prices and quotes', `<p>Prices on this website are our standard rates and can change. Nothing here is an offer or a contract. Your price, what is included, how billing works and how to cancel are set out in the written quote and agreement you get before any work starts, and that agreement is what counts.</p>`],
  ['billing', 'How billing works', `<ul>
          <li><b>Print</b> is priced per client. Your term is the length of the print run you book with us.</li>
          <li><b>The downtown star map, Guest Insiders website listings and every other plan</b> start with a minimum of 3 months, paid up front. After that they run month to month: renew each month for as long as you want, or stop.</li>
          <li><b>A yearly plan</b> can be set up case by case.</li>
          <li><b>Split payments</b> can be at most 3 payments over 3 months. The first 3 months of a membership or plan are paid up front and can’t be split.</li>
          <li>Your written quote and agreement set out the exact price and term before any work starts.</li>
        </ul>`],
  ['estimates', 'Estimates and results', `<ul>
          <li>ROAS figures and other projections on this site are estimates for planning, not promises. Your results depend on your offer, budget, season, reviews, website and market.</li>
          <li>Case studies describe what one client got from one campaign. They don't promise the same result for you.</li>
          <li>Statistics name their sources next to them.</li>
        </ul>`],
  ['roas', 'Our ROAS promise', `<p>“We will beat your current ROAS or we return the fee” applies to the Osmium package only, on these conditions:</p>
        <ul>
          <li><b>Like for like.</b> It covers the same kind of ads you already run. If you run YouTube ads, we run YouTube ads and beat them with our own strategy. If you don't already run a kind of ad, like newspaper ads, the promise doesn't cover it.</li>
          <li><b>Measured from your ads dashboard.</b> Your current ROAS is read from your ads dashboard over the life of the campaign you are running now. Ours is measured the same way over the life of our campaign. Both sides show proof from the dashboards.</li>
          <li><b>Up to a ceiling.</b> The promise covers a current ROAS of up to 6× for online ads, like YouTube and Facebook, and up to 3× for physical ads, like newspapers, magazines and direct mail. If your current ROAS is already above that, the promise doesn't apply.</li>
          <li>Which fee is returned is written into your Osmium agreement before the campaign starts.</li>
        </ul>`],
  ['examples', 'Examples and made-up businesses', `<p>Some pages show sample websites, ads and businesses, like Tidewyrm Tours and Coquina Coast Charters, to explain how our work looks. They are made-up examples and are marked as such. Any likeness to a real business is a coincidence.</p>`],
  ['marks', 'Names and logos', `<p>Xenia Agency, Guest Insiders Guide, Florida Concierge Club and Concierge Engine™ are ours. Other names and logos on this site belong to their owners. We show them to name the platforms we work with and the clients we have worked for. Showing them doesn't mean those companies endorse or partner with us.</p>`],
  ['links', 'Other websites', `<p>We link to other websites, like our clients' sites, for your convenience. We don't control them and aren't responsible for what they publish.</p>`],
  ['payments', 'Payments', `<p>Invoice payments are handled by GoDaddy Payments on its own secure page, under its own terms.</p>`],
  ['liability', 'No warranty, limited liability', `<p>We work to keep this website accurate and available, but we provide it as it is, without warranties. As far as the law allows, Xenia Agency isn't liable for losses that come from using this website. Work we do for you is covered by your agreement with us, not by this page.</p>`],
  ['law', 'Florida law', `<p>These terms follow the laws of the State of Florida. Questions: ${CONTACT}.</p>`],
  ['changes', 'Changes', `<p>If these terms change, we update this page and the date at the top.</p>`],
]);

export const accessibility = () => doc('Accessibility', 'Accessibility.', 'We want everyone to be able to use this website, including people who use a screen reader, a keyboard or zoom.', [
  ['goal', 'Our goal', `<p>We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA, and we check new pages against them before they go live.</p>`],
  ['done', 'What we do', `<ul>
          <li>Every page works with a keyboard, starting with a “Skip to content” link.</li>
          <li>Images have text descriptions, and decorative ones are hidden from screen readers.</li>
          <li>Text and buttons are sized and colored to be easy to read, with a dark mode.</li>
          <li>Slideshows pause while you point at them or move into them with the keyboard. If your device is set to reduce motion, they and other animations stay still.</li>
          <li>Form fields have labels, and errors say what to fix.</li>
        </ul>`],
  ['limits', 'Known limits', `<ul>
          <li>The 3D globe on the home page is decoration. Everything it shows is also in the text.</li>
          <li>Pictures of printed pieces, like letters and brochures, show the design. The text that matters is written on the page.</li>
        </ul>`],
  ['help', 'Need help or found a problem?', `<p>Tell us at ${CONTACT}. Say which page and what got in the way, and we will reply within two business days with the information you need, in a format that works for you, and fix the problem.</p>`],
]);
