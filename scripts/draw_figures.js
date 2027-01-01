#!/usr/bin/env node
// Draw the redrawn figures of Ch 9, 15, 17, 21 and 24 into manuscript/figures/.
// Needs Playwright with Chromium, and the Inter font.
// Usage: node scripts/draw_figures.js [name ...]   e.g. node scripts/draw_figures.js p138_414
const path = require('path');
const { chromium } = require('playwright');

const INK = '#0b0b0b', GREY = '#52514e', LINE = '#c3c2b7';
const STYLE = {
  plain: ['#ffffff', LINE, 2.2],
  blue: ['#e4eef9', '#2a78d6', 3],
  green: ['#e1f3e0', '#0ca30c', 3],
  red: ['#f9e6e6', '#d03b3b', 3],
};
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
// text: anchor s(tart) | m(iddle) | e(nd); weight 400 or 600
const t = (x, y, s, { a = 's', w = 400, c = INK, z = 20 } = {}) =>
  `<text x="${x}" y="${y}" font-size="${z}" font-weight="${w}" fill="${c}" text-anchor="${{ s: 'start', m: 'middle', e: 'end' }[a]}">${esc(s)}</text>`;
const title = (s, sub) => t(42, 50, s, { w: 600, z: 26 }) + (sub ? t(42, 86, sub, { c: GREY }) : '');
const rect = (x, y, w, h, k = 'plain') => {
  const [f, s, sw] = STYLE[k];
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
};
// box with one bold line and grey lines, centred (a='m') or left-aligned (a='s')
const box = (x, y, w, h, head, lines = [], { k = 'plain', a = 'm', hw = 600, z = 22 } = {}) => {
  const gap = 29, top = y + h / 2 - (lines.length * gap) / 2 + 8, tx = a === 'm' ? x + w / 2 : x + 28;
  return rect(x, y, w, h, k) + t(tx, top, head, { a, w: hw, z }) +
    lines.map((l, i) => t(tx, top + 3 + gap * (i + 1), l, { a, c: GREY, z: 19 })).join('');
};
const arrow = (...p) => `<polyline points="${p.join(' ')}" fill="none" stroke="${LINE}" stroke-width="2.2" marker-end="url(#h)"/>`;
const diamond = (cx, cy, rx, ry, lines) =>
  `<polygon points="${cx - rx},${cy} ${cx},${cy - ry} ${cx + rx},${cy} ${cx},${cy + ry}" fill="#fff" stroke="${LINE}" stroke-width="2.2"/>` +
  lines.map((l, i) => t(cx, cy + 7 + (i - (lines.length - 1) / 2) * 27, l, { a: 'm', z: 19 })).join('');

const figs = {
  // Ch 9: contamination by stage
  p072_51: () => {
    const rows = [
      ['Etched enamel', 'touched by saliva', 'Rinse thoroughly, dry, and re-etch', 'Etched enamel tolerates this well'],
      ['Primed or adhesive-coated dentin', 'contaminant in an uncured layer', 'Rinse, re-dry, reapply from the appropriate step', 'Lightly re-etch exposed enamel margins'],
      ['Cured adhesive', 'contaminated after curing', 'Refresh the adhesive layer', 'Composite will not reliably join a contaminated layer'],
      ['Blood, at any stage', 'proteins hinder adhesive penetration', 'Re-etch and reapply adhesive; sometimes re-prepare', 'Rinsing may help, but full recovery is not reliable'],
    ];
    return [748, title('The later the contamination, the harder the salvage', 'Ordered from easiest to hardest to return to a clean, conditioned surface') +
      t(42, 138, 'What was contaminated', { w: 600, c: GREY }) + t(622, 138, 'What to do', { w: 600, c: GREY }) +
      rows.map(([a, b, c, d], i) => {
        const y = 156 + i * 141, k = i === 3 ? 'red' : 'plain';
        return arrow(524, y + 56, 620, y + 56) + box(42, y, 482, 113, a, [b], { k, a: 's' }) + box(622, y, 680, 113, c, [d], { k, a: 's', hw: 500 });
      }).join('')];
  },
  // Ch 15: resin-cement classes
  p120_407: () => {
    const row = (y, a, b, r, s) => t(42, b ? y + 29 : y + 43, a, { w: 600 }) + (b ? t(42, y + 59, b, { c: GREY }) : '') +
      t(1052, y + 29, r, { w: 600 }) + t(1052, y + 59, s, { c: GREY });
    const st = (x, y, w, s, k) => box(x, y, w, 72, s, [], { k, z: 20, hw: k ? 600 : 400 });
    return [470, title('A separate adhesive buys more bond, and more to get wrong') +
      row(110, 'Conventional', 'etch-and-rinse', 'High bond', '3 steps') +
      arrow(494, 146, 524, 146) + arrow(745, 146, 775, 146) + st(274, 110, 220, 'Etch + rinse') + st(525, 110, 220, 'Adhesive') + st(776, 110, 220, 'Resin cement', 'blue') +
      row(225, 'Conventional', 'self-etch', 'High bond', '2 steps') +
      arrow(494, 261, 524, 261) + st(274, 225, 220, 'Self-etch adhesive') + st(525, 225, 220, 'Resin cement', 'blue') +
      row(340, 'Self-adhesive', '', 'Lower bond in vitro', '1 step, fastest') + st(274, 340, 320, 'Self-adhesive cement', 'blue')];
  },
  // Ch 17: glass-ceramic family
  p138_414: () => {
    const cards = [
      ['Feldspathic', 'relatively weak', ['Manufacturer’s time']],
      ['Leucite-reinforced', 'modestly stronger', ['CAD: 5% HF, 20 s']],
      ['Lithium disilicate', 'considerably stronger', ['CAD: 5% HF, 20 s', 'Pressed: 10% HF, 60 s']],
      ['Lithium silicate / ZLS', 'least glass to etch', ['Manufacturer’s time']],
    ];
    return [500, title('The glass-ceramic family: same steps, different etch', 'All are etched with hydrofluoric acid (HF), cleaned, and silanated') +
      cards.map(([h, s, e], i) => {
        const x = 42 + i * 320, m = x + 150;
        return rect(x, 120, 300, 206) + t(m, 158, h, { a: 'm', w: 600, z: 22 }) + t(m, 188, s, { a: 'm', c: GREY, z: 19 }) +
          `<line x1="${x + 24}" x2="${x + 276}" y1="210" y2="210" stroke="${LINE}" stroke-width="1.5"/>` +
          t(m, 242, 'HF etch', { a: 'm', c: GREY, z: 18 }) + e.map((l, j) => t(m, 272 + j * 30, l, { a: 'm', w: 500 })).join('');
      }).join('') +
      arrow(42, 366, 1300, 366) + t(42, 400, 'more glass · easier to etch', { c: GREY }) + t(1302, 400, 'more crystal · less glass to etch', { a: 'e', c: GREY }) +
      t(42, 458, 'In-vitro findings; for pressed ceramic, the setting that bonded best. Do not etch longer than recommended.', { c: GREY })];
  },
  // Ch 21: bond or cement
  p171_94: () => [620, title('Cement a retentive crown in a strong material; otherwise bond', 'A working rule from retention form and material') +
    t(588, 136, 'Poor retention', { a: 'm', w: 600 }) + t(1073, 136, 'Good retention', { a: 'm', w: 600 }) +
    t(588, 164, 'short, over-tapered, or heavily reduced', { a: 'm', c: GREY, z: 18 }) + t(1073, 164, 'adequate height, 10–20° total convergence', { a: 'm', c: GREY, z: 18 }) +
    t(42, 272, 'Glass-ceramic', { w: 600 }) + t(42, 302, 'depends on bonding', { c: GREY, z: 19 }) +
    t(42, 474, 'High-strength', { w: 600 }) + t(42, 504, 'metal-ceramic,', { c: GREY, z: 19 }) + t(42, 530, 'monolithic zirconia', { c: GREY, z: 19 }) +
    box(360, 184, 457, 190, 'Bond', ['for retention and for the material'], { k: 'blue', z: 25 }) +
    box(845, 184, 457, 190, 'Usually bond', ['the bond reinforces the ceramic'], { k: 'blue', z: 25 }) +
    box(360, 394, 457, 190, 'Bond', ['the bond supplies the retention'], { k: 'blue', z: 25 }) +
    box(845, 394, 457, 190, 'Conventional cement', ['or self-adhesive resin cement'], { k: 'green', z: 25 })],
  // Ch 24: carious primary tooth
  p201_51: () => [930, title('Choosing a restoration for a carious primary tooth') +
    arrow(672, 148, 672, 184) + box(494, 84, 356, 64, 'Carious primary tooth') +
    diamond(672, 250, 170, 64, ['Reliable dry field', 'and cooperation?']) +
    arrow(502, 250, 236, 250, 236, 352) + t(369, 236, 'no', { a: 'm', c: GREY }) +
    arrow(842, 250, 1108, 250, 1108, 352) + t(975, 236, 'yes', { a: 'm', c: GREY }) +
    diamond(236, 420, 170, 66, ['Large or multi-', 'surface lesion?']) + diamond(1108, 420, 170, 66, ['Large or multi-', 'surface lesion?']) +
    arrow(236, 486, 236, 580) + t(252, 538, 'no', { c: GREY }) + arrow(1108, 486, 1108, 580) + t(1124, 538, 'no', { c: GREY }) +
    arrow(406, 420, 590, 420, 590, 580) + t(498, 406, 'yes', { a: 'm', c: GREY }) +
    arrow(938, 420, 754, 420, 754, 580) + t(846, 406, 'yes', { a: 'm', c: GREY }) +
    box(42, 582, 388, 136, 'Glass-ionomer / RMGIC', ['tolerates a damp field,', 'releases fluoride']) +
    box(478, 582, 388, 136, 'Preformed metal crown', ['Hall (no isolation needed) or', 'conventional; for primary molars'], { k: 'blue' }) +
    box(914, 582, 388, 136, 'Composite', ['etch, prime, bond', 'under isolation']) +
    // after pulp therapy: either of the two boxes above
    arrow(672, 768, 672, 722) + arrow(1108, 768, 1108, 722) +
    box(478, 768, 824, 64, 'After pulp therapy: either a crown or composite', [], { z: 20 }) +
    t(672, 882, 'If conventional treatment is not tolerated: ART (hand excavation and high-viscosity glass-ionomer),', { a: 'm', c: GREY, z: 19 }) +
    t(672, 910, 'or a Hall crown on a primary molar.', { a: 'm', c: GREY, z: 19 })],
};

(async () => {
  const names = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(figs);
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 2 });
  for (const n of names) {
    const [h, body] = figs[n]();
    await page.setViewportSize({ width: 1344, height: h });
    await page.setContent(`<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="1344" height="${h}" style="display:block" font-family="Inter, Arial, sans-serif"><defs><marker id="h" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z" fill="${LINE}"/></marker></defs><rect width="1344" height="${h}" fill="#fff"/>${body}</svg>`);
    await page.screenshot({ path: path.join(__dirname, '..', 'manuscript', 'figures', `${n}.png`) });
  }
  await browser.close();
})();
