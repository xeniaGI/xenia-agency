// 12-22: minimal drawings of the real Historic Dining Guide tri-fold (owner's brochure, assets/hdg/brochure-*.webp)
// and a cleaner, coloured Constellation map preview. Used by build.mjs and pages.mjs.
const NAVY = '#1b3a4b', RED = '#b3262c', ROSE = '#e9a7a9', CREAM = '#fbf7f1';
const n = (v) => Math.round(v * 10) / 10;
export const star = (cx, cy, r) => {
  let d = '';
  for (let k = 0; k < 10; k++) {
    const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * .45 : r;
    d += (k ? 'L' : 'M') + n(cx + rr * Math.cos(a)) + ' ' + n(cy + rr * Math.sin(a));
  }
  return d + 'Z';
};
const qr = (x, y, s) => {   // a small QR-like block, drawn not scannable
  const cells = '1110101111;1010001001;1110111111;0001010100;1101110110;0110001011;1111010010;1001101101;1110011010;1111010111';
  let d = '';
  cells.split(';').forEach((row, r) => [...row].forEach((c, k) => { if (c === '1') d += `M${n(x + k * s)} ${n(y + r * s)}h${s}v${s}h-${s}z`; }));
  return `<rect x="${x - s}" y="${y - s}" width="${s * 12}" height="${s * 12}" fill="#fff" stroke="${RED}" stroke-width=".8" rx="1"/><path d="${d}" fill="#111"/>`;
};

// the cover side: red panel, St. George Street, QR panel, navy title panel
export const hdgCover = (cls = '') => `<svg class="hdg-mini ${cls}" viewBox="0 0 240 150" role="img" aria-label="The Historic Dining Guide brochure, cover side">
  <defs><linearGradient id="hdg-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6c7a8"/><stop offset="1" stop-color="#fbe7d6"/></linearGradient></defs>
  <rect width="240" height="150" fill="${CREAM}"/>
  <rect width="80" height="52" fill="${RED}"/>
  <g fill="#fff" font-family="'Oswald','Arial Narrow',Impact,sans-serif" font-weight="700" font-size="8" text-anchor="middle"><text x="40" y="16">EXPERIENCE THE</text><text x="40" y="26">ROOMS WHERE</text><text x="40" y="36">HISTORY &amp; FLAVOR</text><text x="40" y="46">COME ALIVE.</text></g>
  <rect y="52" width="80" height="62" fill="#2f4a2c"/>
  <path d="M10 114V78a30 26 0 0 1 60 0v36z" fill="#e9b67a"/><path d="M18 114V82a22 20 0 0 1 44 0v32z" fill="#c9774f"/>
  <path d="M14 70q26-14 52 0" stroke="#ffe7a3" stroke-width="1.2" stroke-dasharray="1 3" fill="none"/>
  <path d="M10 114l8-30h6l-2 30zM70 114l-8-30h-6l2 30z" fill="#4d6f63"/>
  <rect y="114" width="80" height="36" fill="${RED}"/>
  <text x="40" y="133" fill="#fff" font-family="Arial,sans-serif" font-size="4" font-weight="700" letter-spacing=".2" text-anchor="middle">GUESTINSIDERSGUIDE.COM</text>
  <rect x="80" width="160" height="96" fill="url(#hdg-sky)"/>
  <path d="M80 96V8l34 14v74zM240 96V6l-38 18v72z" fill="#f2e3cf"/>
  <path d="M86 30h22v6H86zM86 52h22v6H86zM212 34h22v6h-22zM212 58h22v6h-22z" fill="#7a4a3a"/>
  <path d="M114 96V40l12 6v50zM202 96V38l-12 8v50z" fill="#e6b9a0"/>
  <path d="M126 96l16-44 16 0 16 44z" fill="#e8dccb"/><path d="M146 58h8v14h-8z" fill="#9aa59a"/>
  <g stroke="#6b5a4a" stroke-width=".8"><path d="M100 14l14-10M108 20l14-8M212 14l-14-10M220 22l-14-8"/></g>
  <path d="M114 4l12 3-12 4zM122 12l12 3-12 4zM198 4l-12 3 12 4zM206 14l-12 3 12 4z" fill="${RED}"/><path d="M114 6.5h8M122 14.5h8M190 6.5h8M198 16.5h8" stroke="#fff" stroke-width="1"/>
  <circle cx="150" cy="60" r="7" fill="#3f7d4e"/><path d="M150 67v12" stroke="#6b4b2e" stroke-width="1.5"/>
  <rect x="80" y="96" width="80" height="54" fill="#fff"/>
  <rect x="104" y="98" width="32" height="8" rx="4" fill="${NAVY}"/><text x="120" y="104" fill="#fff" font-family="Arial,sans-serif" font-size="4.6" font-weight="700" text-anchor="middle">SCAN ME</text>
  ${qr(111, 110, 1.8)}
  <text x="120" y="141" fill="${NAVY}" font-family="Arial,sans-serif" font-size="4.2" font-weight="700" letter-spacing=".5" text-anchor="middle">YOUR ST. AUGUSTINE</text>
  <text x="120" y="147" fill="${RED}" font-family="Arial,sans-serif" font-size="3.6" font-weight="700" text-anchor="middle">Dining | Attractions | Tours</text>
  <rect x="160" y="96" width="80" height="54" fill="${NAVY}"/>
  <text x="200" y="115" fill="${ROSE}" font-family="Georgia,serif" font-weight="700" font-size="12" letter-spacing=".5" text-anchor="middle">HISTORIC</text>
  <text x="200" y="127" fill="#fff" font-family="Georgia,serif" font-weight="700" font-size="8.6" letter-spacing=".4" text-anchor="middle">DINING GUIDE</text>
  <path d="M188 133q6-3 12 0t12 0" stroke="#fff" stroke-width=".7" fill="none"/>
  <text x="200" y="143" fill="#fff" font-family="Georgia,serif" font-style="italic" font-size="4.6" text-anchor="middle">A Taste of Saint Augustine History</text>
</svg>`;

// the inside: The Rooms, On the Water and Taverns, Sweet Stops and the map
export const hdgInside = (cls = '') => {
  const list = (x, y0, count, ink, line) => Array.from({ length: count }, (_, k) => {
    const y = y0 + k * 13;
    return `<circle cx="${x + 4}" cy="${y}" r="3.2" fill="${RED}"/><path d="M${x + 11} ${y - 1.5}h${30 - (k % 3) * 5}" stroke="${ink}" stroke-width="2"/><path d="M${x + 11} ${y + 3}h${36 - (k % 2) * 8}" stroke="${line}" stroke-width="1.2"/>`;
  }).join('');
  const pins = [[205, 52], [205, 64], [205, 76], [196, 90], [222, 98], [214, 112], [188, 108]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${RED}" stroke="#fff" stroke-width=".8"/>`).join('');
  return `<svg class="hdg-mini ${cls}" viewBox="0 0 240 150" role="img" aria-label="The Historic Dining Guide brochure, inside: the rooms, on the water, taverns, sweet stops and a street map">
  <rect width="240" height="150" fill="#fff"/>
  <text x="6" y="14" fill="${NAVY}" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="8">THE ROOMS</text><path d="M6 18h68" stroke="${RED}" stroke-width="1"/>
  ${list(6, 28, 9, NAVY, '#e2a3a3')}
  <rect x="80" width="80" height="150" fill="${NAVY}"/>
  <text x="86" y="14" fill="#fff" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="8">ON THE WATER</text><path d="M86 18h68" stroke="${RED}" stroke-width="1"/>
  ${list(86, 28, 5, '#fff', '#e2a3a3')}
  <text x="86" y="100" fill="#fff" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="7">TAVERNS &amp; BARS</text><path d="M86 104h68" stroke="${RED}" stroke-width="1"/>
  ${list(86, 114, 3, '#fff', '#e2a3a3')}
  <text x="166" y="14" fill="${NAVY}" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="7">SWEET STOPS</text><path d="M166 18h68" stroke="${RED}" stroke-width="1"/>
  ${list(166, 26, 2, NAVY, '#e2a3a3')}
  <rect x="166" y="40" width="70" height="82" fill="#f1efe9"/><rect x="226" y="40" width="10" height="82" fill="#b9dbe6"/>
  <path d="M166 58h60M166 76h60M166 94h60M166 108h60M180 40v82M194 40v82M206 40v82M218 40v82" stroke="#fff" stroke-width="2"/>
  <path d="M206 40v60" stroke="#e2a3a3" stroke-width="1.2"/><rect x="210" y="96" width="14" height="10" fill="#cfe5c6"/>
  ${pins}
  <rect x="166" y="126" width="74" height="24" fill="${NAVY}"/>
  <text x="203" y="138" fill="#fff" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="5.2" text-anchor="middle">Every Room Tells a Story</text>
  <text x="203" y="145" fill="${ROSE}" font-family="Georgia,serif" font-style="italic" font-size="3.8" text-anchor="middle">Most Menus Won&#8217;t Tell You!</text>
</svg>`;
};

// Constellation preview: a clean coloured downtown map with brick buildings, a palm-tree plaza, the fort, the bay and gold stars
export const constellationMap = () => {
  const brick = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1" fill="#b65a3f"/><rect x="${x}" y="${y}" width="${w}" height="3" rx="1" fill="#8c3f2a"/>`;
  const palm = (x, y) => `<path d="M${x} ${y + 13}q1.5-6 0-13" stroke="#7a5432" stroke-width="1.6" fill="none"/><g stroke="#2f7d4f" stroke-width="1.8" fill="none" stroke-linecap="round"><path d="M${x} ${y}q-5-2-8 2"/><path d="M${x} ${y}q5-2 8 2"/><path d="M${x} ${y}q-3-4-7-4"/><path d="M${x} ${y}q3-4 7-4"/><path d="M${x} ${y}q0-4 1-6"/></g>`;
  const s = (x, y, r) => `<path d="${star(x, y, r)}" fill="#f3c33b" stroke="#7a5a14" stroke-width=".8" stroke-linejoin="round"/>`;
  return `<svg viewBox="0 0 208 120" role="img" aria-label="Preview of the downtown star map">
  <rect width="208" height="120" rx="4" fill="#f4efe4"/>
  <path d="M176 0h28a4 4 0 0 1 4 4v112a4 4 0 0 1-4 4h-28z" fill="#9fd0de"/>
  <path d="M182 24q4-2 8 0t8 0M184 60q4-2 8 0t8 0M182 96q4-2 8 0t8 0" stroke="#fff" stroke-width="1" fill="none" opacity=".8"/>
  <g stroke="#ddd5c4" stroke-width="5"><path d="M0 34h172M0 78h172M46 0v120M104 0v120M150 0v120"/></g>
  <path d="M172 0v120" stroke="#ddd5c4" stroke-width="6"/>
  ${brick(6, 8, 32, 20)}${brick(54, 7, 20, 21)}${brick(78, 10, 20, 18)}${brick(156, 7, 10, 21)}
  <path d="M120 6l7 4 7-4v6l4 4-4 4v6l-7-4-7 4v-6l-4-4 4-4z" fill="#d9c9a6" stroke="#a8916a" stroke-width=".8"/>
  ${brick(6, 41, 33, 14)}${brick(10, 60, 26, 12)}${brick(54, 41, 42, 30)}${brick(110, 41, 17, 14)}${brick(131, 43, 14, 28)}${brick(156, 41, 10, 30)}
  ${brick(6, 85, 33, 28)}<rect x="52" y="83" width="46" height="34" rx="2" fill="#a9d79c"/>${palm(62, 96)}${palm(78, 90)}${palm(90, 100)}${brick(110, 85, 34, 28)}${brick(156, 85, 10, 28)}
  ${s(75, 56, 9)}${s(127, 99, 9)}${s(22, 48, 6)}${s(138, 57, 6)}${s(161, 99, 4.5)}${s(64, 17, 4.5)}${s(22, 99, 6)}${s(161, 17, 4.5)}
</svg>`;
};
