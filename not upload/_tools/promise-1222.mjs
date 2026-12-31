// 12-22: the ROAS promise appears only under Osmium: on the prices page (Osmium card) and the invoice page.
// Edits the generator sources and the hand-kept pages. Guarded: safe to re-run.
import fs from 'fs';
const edit = (f, fn) => { const a = fs.readFileSync(f, 'utf8'); const b = fn(a); if (a !== b) { fs.writeFileSync(f, b); console.log('edited', f); } };
const PROMISE = '“We will beat your current ROAS or we return the fee.”';

edit('_tools/pages.mjs', (s) => {
  s = s.split('\n      ${GUARANTEE}`)}').join('`)}');   // off Advertising and Social media
  if (!s.includes('id="osmium-promise"')) s = s.replace('  <section class="section" id="web-costs" aria-labelledby="web-costs-h">', `  <section class="section" id="osmium-promise" aria-labelledby="osmium-promise-h">
    <div class="wrap">
      <div class="osmium-note">
        <p class="eyebrow">Osmium · YouTube and Facebook ads</p>
        <h2 id="osmium-promise-h">Paying for Osmium? <span class="muted">Your six-month ad program comes with our ROAS promise.</span></h2>
        <p class="promise"><b>Our ROAS promise:</b> ${PROMISE}</p>
        <a class="with__all" href="prices.html#osmium">See the Osmium package\${ARROW}</a>
      </div>
    </div>
  </section>

  <section class="section" id="web-costs" aria-labelledby="web-costs-h">`);
  return s;
});

edit('_tools/build.mjs', (s) => s.includes('Our ROAS promise') ? s : s.replace('  // 12-22: borders only on the portfolio.', `  // 12-22: the Osmium card carries the ROAS promise (the invoice page is the only other place it appears)
  if (file === 'prices.html' && !s.includes('Our ROAS promise')) {
    s = s.replace(/<p class="price-guarantee">[\\s\\S]*?<\\/p>/, '<p class="price-guarantee"><b>Our ROAS promise.</b> ${PROMISE}</p>');
  }

  // 12-22: borders only on the portfolio.`));

// the FAQ answer points to Osmium instead of repeating the promise
const FAQ_OLD = 'estimates for planning. Our promise: ' + PROMISE + ' ';
const FAQ_NEW = 'estimates for planning. Our ROAS promise comes with the <a href="prices.html#osmium">Osmium package</a>. ';
for (const f of ['questions.html', '_tools/build.mjs']) edit(f, (s) => s.split(FAQ_OLD).join(FAQ_NEW));
