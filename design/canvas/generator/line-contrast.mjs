// Checks that text on every line colour of ../line-map-tokens.css passes 4.5:1, light and dark,
// and that the lines are told apart from the paper. Run: node line-contrast.mjs
import fs from 'node:fs';
const css = fs.readFileSync(new URL('../line-map-tokens.css', import.meta.url), 'utf8');
const lin = (L, C, H) => { const a = C * Math.cos(H * Math.PI / 180), b = C * Math.sin(H * Math.PI / 180); const l = (L + .3963377774 * a + .2158037573 * b) ** 3, m = (L - .1055613458 * a - .0638541728 * b) ** 3, s = (L - .0894841775 * a - 1.291485548 * b) ** 3; return [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s].map(v => Math.min(1, Math.max(0, v))); };
const lum = (c) => .2126 * c[0] + .7152 * c[1] + .0722 * c[2];
const ratio = (x, y) => { const a = lum(x), b = lum(y); return (Math.max(a, b) + .05) / (Math.min(a, b) + .05); };
let bad = 0;
for (const m of css.matchAll(/\.ln-(\w)\{--ln-c:oklch\(([\d. ]+)\);--ln-cd:oklch\(([\d. ]+)\)/g)) { const c = m[2].split(' ').map(Number), d = m[3].split(' ').map(Number); const r = [ratio(lin(...c), [1, 1, 1]), ratio(lin(...c), lin(.955, .008, 90)), ratio(lin(...d), lin(.16, .02, 250)), ratio(lin(...d), lin(.23, .03, 250))]; if (r[0] < 4.5 || r[2] < 4.5 || r[1] < 3 || r[3] < 3) bad++; console.log(m[1].toUpperCase(), r.map(v => v.toFixed(2)).join('  ')); }
console.log(bad ? `${bad} lines fail` : 'all lines pass'); process.exitCode = bad ? 1 : 0;
