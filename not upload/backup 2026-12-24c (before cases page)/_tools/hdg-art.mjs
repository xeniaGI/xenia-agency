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

// the cover side: red panel, garden gate, St. George Street in one-point perspective, QR panel, navy title panel
// Every wall, window and balcony is a slice of a plane that runs to one vanishing point, so the street lines up.
const VX = 160, VY = 66;
const wall = (side, d1, d2, y1, y2, fill, extra = '') => {      // d = distance in from the outer edge (0..80); y at the outer edge
  const x = (d) => (side === 'L' ? 80 + d : 240 - d), y = (d, v) => VY + (v - VY) * (80 - d) / 80;
  return `<path d="M${n(x(d1))} ${n(y(d1, y1))}L${n(x(d2))} ${n(y(d2, y1))}L${n(x(d2))} ${n(y(d2, y2))}L${n(x(d1))} ${n(y(d1, y2))}Z" fill="${fill}"${extra}/>`;
};
const bars = (side, d1, d2, y1, y2, count, col) => {            // upright rails or boards on a wall plane
  let o = '';
  for (let k = 0; k <= count; k++) { const d = d1 + (d2 - d1) * k / count; const x = side === 'L' ? 80 + d : 240 - d, f = (80 - d) / 80; o += `M${n(x)} ${n(VY + (y1 - VY) * f)}V${n(VY + (y2 - VY) * f)}`; }
  return `<path d="${o}" stroke="${col}" stroke-width=".55" fill="none"/>`;
};
const pole = (x, y, dx, dy) => `<path d="M${x} ${y}l${dx} ${dy}" stroke="#7b6a55" stroke-width=".9"/><circle cx="${x + dx}" cy="${y + dy}" r=".9" fill="#d9b45a"/>`;
const flag = (x, y, dir, kind) => {                              // hangs from the pole tip, with a soft fold
  const id = `translate(${x} ${y}) scale(${dir} 1) rotate(14)`;
  const cloth = 'M0 0C4 2 8-1 13 2L12 19C8 16 4 19 0 17Z';
  const art = { fl: '<path d="M0 0L13 19M13 1L0 18" stroke="#b3262c" stroke-width="2.4"/><circle cx="6.4" cy="9.4" r="2.6" fill="#e6c15a"/>',
    us: '<path d="M0 3H13M0 7H13M0 11H13M0 15H13" stroke="#b3262c" stroke-width="1.9"/><path d="M0-1h6.5v9H0z" fill="#1b3a6b"/><path d="M1.4 2h.1M3.3 2h.1M5.2 2h.1M1.4 4.6h.1M3.3 4.6h.1M5.2 4.6h.1" stroke="#fff" stroke-width=".9" stroke-linecap="round"/>',
    es: '<path d="M0-1H13V5H0zM0 13H13V20H0z" fill="#b3262c"/><path d="M0 5H13V13H0z" fill="#f0bf43"/>',
    en: '<path d="M6.5-1V20M-1 9H14" stroke="#b3262c" stroke-width="2.6"/>' }[kind];
  return `<g transform="${id}"><clipPath id="hdg-f-${kind}"><path d="${cloth}"/></clipPath><path d="${cloth}" fill="#fff"/><g clip-path="url(#hdg-f-${kind})">${art}<path d="M4-1C5 6 3 12 5 20" stroke="#000" stroke-opacity=".12" stroke-width="2" fill="none"/></g></g>`;
};
const frond = (x, y, r, rot) => `<path transform="translate(${x} ${y}) rotate(${rot}) scale(${r / 10})" d="M0 0C3-4 8-4 11 1 7-1 3-.6 0 0Z"/>`;
const palmTree = (x, y, h, r) => `<path d="M${x} ${y}q1.2-${h / 2} 0-${h}" stroke="#8a6442" stroke-width="${n(r / 6)}" fill="none"/><g fill="#3f8a4c">${[-25, -60, 10].map((a) => frond(x, y - h, r, a)).join('')}</g><g fill="#57a45c" transform="translate(${2 * x} 0) scale(-1 1)">${[-25, -60, 10].map((a) => frond(x, y - h, r, a)).join('')}</g>`;
const plaque = (x, y, w, col, line = '#f3d27a') => `<path d="M${x} ${y - 2.4}v2.4M${x + w} ${y - 2.4}v2.4" stroke="#4a3d30" stroke-width=".5"/><rect x="${x - 1}" y="${y}" width="${w + 2}" height="5.4" rx="1.6" fill="${col}" stroke="${line}" stroke-width=".5"/><path d="M${x + 1.4} ${y + 2.7}h${w - 2.8}" stroke="${line}" stroke-width=".9"/>`;

const street = () => `<g clip-path="url(#hdg-st)">
  <rect x="80" width="160" height="96" fill="url(#hdg-sky)"/>
  <path d="M96 13q14-5 26 0M176 20q12-4 24 0M138 9q8-3 15 0" stroke="#fff" stroke-opacity=".55" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  <g fill="#5f8f5a"><circle cx="140" cy="50" r="10"/><circle cx="152" cy="45" r="9"/><circle cx="165" cy="44" r="10"/><circle cx="178" cy="49" r="10"/></g>
  <g fill="#477a49"><circle cx="146" cy="56" r="7"/><circle cx="158" cy="53" r="7"/><circle cx="171" cy="55" r="8"/></g>
  <path d="M80 104L148 66H172L240 104Z" fill="#dfcdb6"/><path d="M110 104L154 66H166L210 104Z" fill="#ead9c4"/>
  <path d="M128 82H192M118 90H202M138 75H182M146 70H174" stroke="#c9b59b" stroke-width=".6"/>
  <g><rect x="150" y="52" width="4.6" height="15" fill="#d8cbb0"/><rect x="149.2" y="51" width="6.2" height="1.8" fill="#b7a88b"/><path d="M150 51l2.3-3.4 2.3 3.4z" fill="#c9bb9d"/><rect x="165.6" y="52" width="4.6" height="15" fill="#d8cbb0"/><rect x="164.8" y="51" width="6.2" height="1.8" fill="#b7a88b"/><path d="M165.6 51l2.3-3.4 2.3 3.4z" fill="#c9bb9d"/></g>
  ${palmTree(144, 70, 13, 9)}
  ${wall('L', 46, 60, 26, 104, '#b9b4ac')}${wall('L', 46, 60, 26, 34, '#75685c')}${wall('L', 49, 53, 52, 68, '#5c6b70')}${wall('L', 49, 57, 76, 104, '#6b5848')}
  ${wall('L', 27, 46, 6, 104, '#f4efe6')}${wall('L', 26, 46, -2, 14, '#7a6250')}${wall('L', 30, 36, 24, 44, '#4f6770')}${wall('L', 39, 44, 24, 44, '#4f6770')}${wall('L', 30, 36, 66, 104, '#5b4637')}${wall('L', 39, 44, 66, 90, '#8fb0b8')}
  ${wall('L', 27, 46, 46, 49, '#4a3a2e')}${bars('L', 27, 46, 47, 58, 9, '#4a3a2e')}${wall('L', 27, 46, 57, 59.5, '#4a3a2e')}
  ${wall('L', 0, 27, -20, 104, '#eeb7a6')}${wall('L', 0, 27, -34, -4, '#86684f')}${bars('L', 0, 27, -34, -4, 12, '#6d533e')}${wall('L', 4, 11, 8, 34, '#6d4a37')}${wall('L', 5, 10, 10, 34, '#ffd98c')}${wall('L', 15, 22, 8, 34, '#6d4a37')}${wall('L', 16, 21, 10, 34, '#ffd98c')}
  ${wall('L', 0, 27, 37, 41, '#7a4f38')}${bars('L', 0, 27, 24, 38, 13, '#7a4f38')}${wall('L', 0, 27, 22, 25, '#7a4f38')}
  ${wall('L', 4, 13, 58, 104, '#fbf5ec')}${wall('L', 5.4, 11.6, 62, 84, '#9cc0c6')}${wall('L', 17, 24, 58, 104, '#5a4a40')}
  ${wall('R', 46, 60, 24, 104, '#e8b9a4')}${wall('R', 45, 60, 14, 28, '#6f6256')}${wall('R', 49, 57, 74, 104, '#5a4a40')}
  ${wall('R', 25, 46, 10, 104, '#dcead9')}${wall('R', 24, 46, -4, 14, '#7d6653')}${bars('R', 24, 46, -4, 14, 10, '#685341')}${wall('R', 29, 34, 22, 42, '#4f7a66')}${wall('R', 38, 43, 22, 42, '#4f7a66')}${wall('R', 25, 46, 45, 48, '#4f8a70')}${bars('R', 25, 46, 33, 46, 10, '#4f8a70')}${wall('R', 25, 46, 31, 34, '#4f8a70')}${wall('R', 29, 35, 66, 104, '#8a4a3c')}${wall('R', 38, 44, 66, 90, '#8fb0b8')}
  ${wall('R', 0, 25, -16, 104, '#e3ac52')}${wall('R', 0, 25, -34, -2, '#6f5a49')}${bars('R', 0, 25, -34, -2, 12, '#594637')}${wall('R', 4, 11, 12, 40, '#1f4a52')}${wall('R', 14, 21, 12, 40, '#1f4a52')}${wall('R', 5, 10, 15, 37, '#f6e3b4')}${wall('R', 15, 20, 15, 37, '#f6e3b4')}${wall('R', 5, 13, 58, 104, '#1f4a52')}${wall('R', 17, 23, 60, 84, '#9cc0c6')}
  <path d="M80 104L148 66" stroke="#a58f76" stroke-width="1"/><path d="M240 104L172 66" stroke="#a58f76" stroke-width="1"/>
  ${plaque(106, 57, 9, '#b3262c')}${plaque(119, 58, 7, '#1b3a4b')}${plaque(203, 56, 10, '#b3262c')}${plaque(191, 58, 7, '#2f6f63')}
  <g><path d="M133 82V62" stroke="#26332f" stroke-width="1.1"/><path d="M131 62h4l-.7-5h-2.6z" fill="#ffdf9a" stroke="#26332f" stroke-width=".6"/><path d="M130.6 57h4.8l-2.4-2.4z" fill="#26332f"/><path d="M131.4 82h3.2" stroke="#26332f" stroke-width="1.4"/></g>
  <g><path d="M187 82V62" stroke="#26332f" stroke-width="1.1"/><path d="M185 62h4l-.7-5h-2.6z" fill="#ffdf9a" stroke="#26332f" stroke-width=".6"/><path d="M184.6 57h4.8l-2.4-2.4z" fill="#26332f"/><path d="M185.4 82h3.2" stroke="#26332f" stroke-width="1.4"/></g>
  ${pole(98, 32, 13, -21)}${flag(110, 12, 1, 'fl')}${pole(114, 38, 11, -17)}${flag(124, 22, .8, 'en')}
  ${pole(222, 32, -13, -21)}${flag(210, 12, -1, 'us')}${pole(206, 38, -11, -17)}${flag(196, 22, -.8, 'es')}
</g>`;

const garden = () => `<g clip-path="url(#hdg-gd)">
  <rect y="52" width="80" height="62" fill="#35563a"/>
  <path d="M12 116V80a28 23 0 0 1 56 0v36z" fill="#f7dfae"/><path d="M12 92q14-9 28-4t28-3v31H12z" fill="#7da262"/>
  <g fill="#6a9455"><circle cx="20" cy="80" r="7"/><circle cx="60" cy="79" r="7"/><circle cx="28" cy="74" r="5"/><circle cx="53" cy="73" r="5"/></g>
  <path d="M28 116L36 93h8l8 23z" fill="#b8674b"/><path d="M34 99h12M32 104h16M30.4 109h19.2" stroke="#8f4a35" stroke-width=".6"/>
  <path d="M15 76q12 9 25 4t25-5M17 84q12 6 23 2t23-3" stroke="#6b5a3e" stroke-width=".4" fill="none"/>
  <g fill="#fff3c4">${[[18, 78.2], [24, 81], [31, 82], [39, 80.4], [47, 78.2], [55, 77], [62, 75.6], [22, 86], [30, 87.6], [38, 86.4], [47, 84.4], [56, 83.6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.05"/>`).join('')}</g>
  <g fill="#5a3d2d"><circle cx="24" cy="99" r="2.6"/><rect x="23.4" y="99" width="1.2" height="6"/><circle cx="57" cy="99" r="2.6"/><rect x="56.4" y="99" width="1.2" height="6"/></g>
  <path d="M0 52h80v64H68V80a28 23 0 0 0-56 0v36H0z" fill="#35563a"/>
  <g fill="#4c7a4a">${[[6, 60], [16, 56], [28, 54.5], [41, 53.5], [54, 54.5], [66, 57], [75, 62], [4, 72], [76, 74], [5, 84]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.6"/>`).join('')}</g>
  <g fill="#6d9a5c">${[[11, 63], [22, 58], [35, 56], [48, 56], [60, 59], [70, 66], [8, 78]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4"/>`).join('')}</g>
  <path d="M3 116V88q8-1 16 9v19zM77 116V88q-8-1-16 9v19z" fill="#4d7068"/><path d="M7 116V89M11 116V91M15 116V94M73 116V89M69 116V91M65 116V94" stroke="#36534c" stroke-width=".8"/><path d="M3 104h16M61 104h16" stroke="#a5744a" stroke-width="1.4"/>
</g>`;

export const hdgCover = (cls = '') => `<svg class="hdg-mini ${cls}" viewBox="0 0 240 150" role="img" aria-label="The Historic Dining Guide brochure, cover side">
  <defs><linearGradient id="hdg-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3b79c"/><stop offset=".7" stop-color="#fbe2cc"/></linearGradient><clipPath id="hdg-st"><rect x="80" width="160" height="96"/></clipPath><clipPath id="hdg-gd"><rect y="52" width="80" height="62"/></clipPath></defs>
  <rect width="240" height="150" fill="${CREAM}"/>
  <rect width="80" height="52" fill="${RED}"/>
  <g fill="#fff" font-family="'Oswald','Arial Narrow',Impact,sans-serif" font-weight="700" font-size="7.4" text-anchor="middle"><text x="40" y="15">EXPERIENCE THE</text><text x="40" y="25">ROOMS WHERE</text><text x="40" y="35">HISTORY &amp; FLAVOR</text><text x="40" y="45">COME ALIVE.</text></g>
  ${garden()}
  <rect y="114" width="80" height="36" fill="${RED}"/>
  <path d="M14 122h52M18 127h44" stroke="#fff" stroke-opacity=".6" stroke-width="1.2"/>
  <text x="40" y="140" fill="#fff" font-family="Arial,sans-serif" font-size="4" font-weight="700" letter-spacing=".2" text-anchor="middle">GUESTINSIDERSGUIDE.COM</text>
  ${street()}
  <rect x="80" y="96" width="80" height="54" fill="#fff"/>
  <rect x="104" y="92" width="32" height="8.6" rx="2.6" fill="${NAVY}"/><path d="M118 100h4l-2 2.4z" fill="${NAVY}"/><text x="120" y="98.2" fill="#fff" font-family="Arial,sans-serif" font-size="4.8" font-weight="700" text-anchor="middle">SCAN ME</text>
  ${qr(111, 107, 1.8)}
  <text x="120" y="137" fill="${NAVY}" font-family="Arial,sans-serif" font-size="4.2" font-weight="700" letter-spacing=".5" text-anchor="middle">YOUR ST. AUGUSTINE</text>
  <text x="120" y="142" fill="${NAVY}" font-family="Arial,sans-serif" font-size="3.6" font-weight="700" letter-spacing=".4" text-anchor="middle">EXPERIENCE STARTS HERE</text>
  <text x="120" y="147" fill="${RED}" font-family="Arial,sans-serif" font-size="3.4" font-weight="700" text-anchor="middle">Dining | Attractions | Tours</text>
  <rect x="160" y="96" width="80" height="54" fill="${NAVY}"/>
  <text x="200" y="113" fill="${ROSE}" font-family="Georgia,serif" font-weight="700" font-size="12" letter-spacing=".5" text-anchor="middle">HISTORIC</text>
  <text x="200" y="124" fill="#fff" font-family="Georgia,serif" font-weight="700" font-size="8.6" letter-spacing=".4" text-anchor="middle">DINING GUIDE</text>
  <text x="200" y="130" fill="#fff" fill-opacity=".85" font-family="Arial,sans-serif" font-size="3" letter-spacing=".25" text-anchor="middle">HISTORY • DINING • TAVERNS • LOCAL FLAVOR</text>
  <path d="M188 136q6-3 12 0t12 0" stroke="#fff" stroke-width=".7" fill="none"/>
  <text x="200" y="145" fill="#fff" font-family="Georgia,serif" font-style="italic" font-size="4.6" text-anchor="middle">A Taste of Saint Augustine History</text>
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
  ${list(6, 30, 8, NAVY, '#e2a3a3')}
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
