// 12-22: the questions page, grouped by category side by side, each answer in a dropdown.
// Questions are matched by their exact text; any question not listed here lands in "Working with us".
export const FAQ_CATS = [
  ['location', 'Where we work', 'Location, cities and visitors', [
    'Do you work with businesses in my country?',
    'Which cities do the Guest Insiders guides cover?',
    'Can you reach visitors who are already in town?',
    'Where can you place my ad?',
  ]],
  ['invoicing', 'Pricing and invoicing', 'Prices, quotes and paying', [
    'How much does it cost?',
    'How much does a website cost?',
    'What does SEO cost?',
    'How do I pay my invoice?',
    'Which cards do you take?',
    'Can I pay part of an invoice?',
  ]],
  ['strategy', 'Advertising strategy', 'Ads, budgets and results', [
    'Who pays the ad budget?',
    'Are your ROAS numbers guaranteed?',
    'Which social media ads do you run?',
    'How does direct mail work?',
    'What are the Guest Insiders Guide and the Historic Dining Guide?',
    'Do you make TV commercials?',
  ]],
  ['working', 'Working with us', 'Getting started and what we make', [
    'Can I hire you for just one service?',
    'What do you need from me?',
    'What can you design for print?',
    'Do you shoot drone video and photos?',
    'Can I see your work?',
  ]],
];

// new answers, written from what the site already says
export const FAQ_NEW = {
  'Which cities do the Guest Insiders guides cover?': 'St. Augustine, St. Pete, Key West, Clearwater, New Orleans and Jacksonville Beach, each with its own city edition. <a href="https://guestinsiders.com" target="_blank" rel="noopener">See every city guide</a>.',
  'Can you reach visitors who are already in town?': 'Yes. A Check-In listing puts you in the city guide visitors read, and Keycard puts your QR card in hotels where guests pick it up. <a href="gi-prices.html">See Guest Insiders prices</a>.',
  'Which cards do you take?': 'Visa, Mastercard, American Express and Discover, plus Apple Pay and Google Pay, through a secure checkout. We never see your card number. <a href="invoice.html#card">See how card payments work</a>.',
  'Can I pay part of an invoice?': 'Yes. For a deposit or a split payment, enter the amount you\'re paying today along with your invoice number. <a href="invoice.html#card">See the card portal</a>.',
};

const esc = (t) => t.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase().slice(0, 48);

export function groupFaq(s) {
  if (s.includes('class="faq-cats"')) return s;
  const items = new Map();
  for (const m of s.matchAll(/<div class="faq__item"[^>]*><h3>([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p><\/div>/g)) items.set(m[1], m[2]);
  for (const [q, a] of Object.entries(FAQ_NEW)) if (!items.has(q)) items.set(q, a);
  const used = new Set(FAQ_CATS.flatMap((c) => c[3]));
  const cats = FAQ_CATS.map((c) => [...c.slice(0, 3), [...c[3]]]);
  for (const q of items.keys()) if (!used.has(q)) cats[3][3].push(q);
  const html = `<div class="faq-cats">${cats.map(([id, name, sub, qs]) => `
        <section class="faq-cat" id="${id}" aria-labelledby="fc-${id}">
          <h2 id="fc-${id}">${name}</h2>
          <p class="faq-cat__sub">${sub}</p>
          <div class="faq-cat__list">${qs.filter((q) => items.has(q)).map((q) => `
            <details class="faq-q" id="q-${esc(q)}"><summary>${q}<span class="faq-q__chev" aria-hidden="true"></span></summary><p>${items.get(q)}</p></details>`).join('')}
          </div>
        </section>`).join('')}
      </div>`;
  return s.replace(/<div class="faq">[\s\S]*?\n      <\/div>(?=\n    <\/div>\n  <\/section>)/, html)
    .replace('<div class="wrap faq-wrap">', '<div class="wrap faq-wrap faq-wrap--cats">');
}
