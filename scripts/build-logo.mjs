// Generates the 10 HANDS wordmark SVGs from hand-drawn letter geometry.
// Run: node scripts/build-logo.mjs  (outputs to public/brand and public/favicon.svg)
import { writeFileSync, mkdirSync } from 'node:fs';

const NAVY = '#17243B';
const ORANGE = '#F28C28';

// Letters on a 100-unit cap height, 26-unit stems, squared rounded corners.
const G = {
  '1': { w: 44, d: 'M10 0H44V100H18V26H0V10Z' },
  '0': { w: 84, d: 'M26 0H58A26 26 0 0 1 84 26V74A26 26 0 0 1 58 100H26A26 26 0 0 1 0 74V26A26 26 0 0 1 26 0ZM30 26A4 4 0 0 0 26 30V70A4 4 0 0 0 30 74H54A4 4 0 0 0 58 70V30A4 4 0 0 0 54 26Z' },
  H: { w: 84, d: 'M0 0H26V38H58V0H84V100H58V62H26V100H0Z' },
  A: { w: 84, d: 'M0 100V26A26 26 0 0 1 26 0H58A26 26 0 0 1 84 26V100H58V62H26V100ZM26 38H58V30A4 4 0 0 0 54 26H30A4 4 0 0 0 26 30Z' },
  N: { w: 84, d: 'M0 0H26L58 52V0H84V100H58L26 48V100H0Z' },
  D: { w: 84, d: 'M0 0H58A26 26 0 0 1 84 26V74A26 26 0 0 1 58 100H0ZM26 26V74H54A4 4 0 0 0 58 70V30A4 4 0 0 0 54 26Z' },
  S: { w: 84, d: 'M26 0H84V24H30A4 4 0 0 0 26 28V34A4 4 0 0 0 30 38H58A26 26 0 0 1 84 64V74A26 26 0 0 1 58 100H0V76H54A4 4 0 0 0 58 72V66A4 4 0 0 0 54 62H26A26 26 0 0 1 0 36V26A26 26 0 0 1 26 0Z' },
};

const TRACK = 10;
const WORD_GAP = 34;

function lay(word, x0 = 0) {
  let x = x0;
  const parts = [];
  for (const ch of word) {
    const g = G[ch];
    parts.push(`<path transform="translate(${x} 0)" d="${g.d}"/>`);
    x += g.w + TRACK;
  }
  return { svg: parts.join(''), end: x - TRACK };
}

const ten = lay('10');
const hands = lay('HANDS', ten.end + WORD_GAP);
const W = hands.end;

export const wordmarkInner = (tenFill, handsFill) =>
  `<g fill="${tenFill}" fill-rule="evenodd">${ten.svg}</g><g fill="${handsFill}" fill-rule="evenodd">${hands.svg}</g>`;

const svg = (inner, title, extra = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 100" width="${W}" height="100" role="img" aria-label="${title}"><title>${title}</title>${extra}${inner}</svg>\n`;

mkdirSync('public/brand', { recursive: true });
writeFileSync('public/brand/10hands-wordmark.svg', svg(wordmarkInner(ORANGE, NAVY), '10 HANDS'));
writeFileSync('public/brand/10hands-wordmark-white.svg', svg(wordmarkInner(ORANGE, '#FFFFFF'), '10 HANDS'));
writeFileSync('public/brand/10hands-wordmark-mono-white.svg', svg(wordmarkInner('#FFFFFF', '#FFFFFF'), '10 HANDS'));

// Favicon: "10" set white on a navy tile, orange rule underneath.
const s = 0.3, fw = ten.end * s, fx = (64 - fw) / 2;
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="${NAVY}"/><g transform="translate(${fx.toFixed(2)} 14) scale(${s})" fill="#FFFFFF" fill-rule="evenodd">${ten.svg}</g><rect x="${fx.toFixed(2)}" y="${(14 + 100 * s + 6).toFixed(2)}" width="${fw.toFixed(2)}" height="6" fill="${ORANGE}"/></svg>\n`;
writeFileSync('public/favicon.svg', favicon);
writeFileSync('public/brand/10hands-favicon.svg', favicon);

// Data for the inline Astro component.
writeFileSync('src/components/wordmark-paths.json', JSON.stringify({ width: W, ten: ten.svg, hands: hands.svg }, null, 0) + '\n');
console.log('wordmark width', W, 'favicon ten width', fw.toFixed(1));
