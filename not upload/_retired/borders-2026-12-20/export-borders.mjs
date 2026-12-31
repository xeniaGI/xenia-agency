// Writes every border style x colour as its own SVG file in /borders, plus borders/index.html to compare them.
// Run from the site folder: node _tools/export-borders.mjs
import { createRequire } from 'module';
import fs from 'fs';
const require = createRequire(import.meta.url);
const B = require('../js/borders.js');

fs.mkdirSync('borders', { recursive: true });
let cards = '';
let n = 0;
for (const s of B.SHAPES) {
  cards += `<h2>${s.name}</h2><div class="grid">`;
  for (const p of B.PALETTES) {
    const svg = B.svgFor(s.id, p.id, 600, 400, 'e' + (++n), false);
    const file = `${s.id}-${p.id}.svg`;
    fs.writeFileSync(`borders/${file}`, svg);
    cards += `<figure><img src="${file}" alt="" width="600" height="400"><figcaption>${s.name} · ${p.name}<br><code>${file}</code></figcaption></figure>`;
  }
  cards += '</div>';
}
fs.writeFileSync('borders/index.html', `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>Border options | Xenia</title>
<style>body{margin:0;padding:32px;background:#f6f4ea;font:15px/1.5 system-ui,sans-serif;color:#15241b}h1{font:400 34px Georgia,serif;margin:0 0 6px}h2{font:400 26px Georgia,serif;margin:40px 0 14px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:18px}figure{margin:0;background:#fff;border-radius:12px;padding:10px;box-shadow:0 1px 0 rgba(0,0,0,.08)}img{width:100%;height:auto}figcaption{font-size:13px;margin-top:6px}code{color:#56645b}</style></head>
<body><h1>Border options</h1><p>${B.SHAPES.length} styles × ${B.PALETTES.length} colours. Each file is a 600 × 400 sample; on the site the corners keep their size and the lines stretch to fit.</p>${cards}</body></html>`);
console.log('wrote', n, 'border files');
