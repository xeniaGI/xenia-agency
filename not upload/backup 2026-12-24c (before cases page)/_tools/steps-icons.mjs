// 12-22: funnel steps get a large Franklin Gothic number with a period, plus an icon for each step.
const I = {
  // a computer cursor
  cursor: '<path d="M11 6l17 15-8 1.2 4.6 9.6-3.6 1.7-4.6-9.6L11 29z"/>',
  // a house (stay): roof, chimney, door, window
  house: '<path d="M5 19L20 7l15 12"/><path d="M9 16v17h22V16"/><path d="M17 33v-9h6v9"/><path d="M27 12V8h3v6.5"/>',
  // conversion: a funnel turning into a checked booking
  convert: '<path d="M4 7h18l-7 9v8l-4 2V16z"/><rect x="21" y="19" width="15" height="14" rx="2"/><path d="M21 24h15M25 16v5M32 16v5"/><path d="M25 28.5l2.2 2 4-4"/>',
  // a bullseye with an arrow
  target: '<circle cx="18" cy="22" r="13"/><circle cx="18" cy="22" r="8"/><circle cx="18" cy="22" r="3"/><path d="M18 22L33 7"/><path d="M27 7h6v6"/>',
};
const ORDER = ['cursor', 'house', 'convert', 'target'];
const svg = (k) => `<svg class="steps__ico" viewBox="0 0 40 40" aria-hidden="true">${I[k]}</svg>`;
export function stepIcons(html) {
  let k = 0;
  return html.replace(/<span class="steps__n">0?(\d)<\/span>/g, (_, d) => `<span class="steps__top"><span class="steps__n">${d}.</span>${svg(ORDER[k++] || 'target')}</span>`);
}
