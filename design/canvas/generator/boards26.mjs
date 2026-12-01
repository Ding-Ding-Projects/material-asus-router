// The narcissism meter as a page of its own, desktop and phone. Parts are in narcissism.mjs.
import { ic } from './kit.mjs';
import { S } from './boards1.mjs';
import { P } from './boards13.mjs';
import { BRING28, GOOD28, GUESS28, PERM28, RESET28, dial28, mirror28, reset28, scale28, worlds28 } from './narcissism.mjs';
import { RANKS } from './narcissismwords.mjs';

function meterLogic(h) {
  const { D, V, T, set } = h; const x = D.x, i = V._r ?? 5, w = x.worlds[i];
  const rows = x.past.slice(0, x.upto[i]).reverse(); const years = [];
  rows.forEach((e, k) => { const y = e[0].slice(0, 4); let g = years.find(q => q.y === y); if (!g) { g = { y, n: 0, sum: '', items: [] }; years.push(g); } g.n += e[3]; g.sum = '+' + g.n; g.items.push({ d: e[0], w: T(e[1], e[2]), p: '+' + e[3], c: 'v' + e[4], s: '--i:' + Math.min(k, 12) }); });
  return { cls: 'r' + i, i, total: w.total, a: w.a + 'deg', p: w.p + '%', pS: '--p:' + w.p + '%', rank: T(x.ranks[i][0], x.ranks[i][1]), d: x.icons[i], next: w.next === null ? T('As high as the ranks go, and still counting', '已經最高級，仲會繼續升') : T('Next rank at ' + w.next, '下一級喺 ' + w.next), aria: w.next === null ? T('As high as the ranks go, and still counting', '已經最高級，仲會繼續升') : T(w.total + ', next rank at ' + w.next, w.total + '，下一級喺 ' + w.next), years, none: rows.length === 0, some: rows.length > 0, cnt: rows.length, since: rows.length ? T('Since 2021-02-14', '由 2021-02-14 起') : '',
    st: x.ranks.map((r, k) => ({ on: k === i ? 'true' : 'false', go: () => set({ _r: k }) })) };
}
const rk = `<svg class="i" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{x.d}}"/></svg>`;
const num = (C) => `<p class="bn28"><b>{{x.total}}</b><span>${C.L(GOOD28)}</span></p>`;
const bar = `<div class="ba28 big" role="img" aria-label="{{x.aria}}"><i style="{{x.pS}}"></i></div><p class="nx28">{{x.next}}</p>`;
const ranks = (C) => `<div class="rs28" role="group" aria-label="${C.L('Canvas only: rank|只限畫布：級數')}">${RANKS.map((r, k) => `<button aria-pressed="{{x.st.${k}.on}}" onClick="{{x.st.${k}.go}}"><b>${r[0]}${k === 6 ? '+' : ''}</b><span>${C.L(`Rank ${k + 1}|第 ${k + 1} 階`)}</span></button>`).join('')}</div>`;
const list = (C) => `<sc-if value="{{x.none}}" hint-placeholder-val="{{ false }}"><p class="no28">${C.L('Nothing yet.|未有。')}</p></sc-if><sc-for list="{{x.years}}" as="y" hint-placeholder-count="3"><div class="yr28"><h4><b>{{y.y}}</b><span>{{y.sum}}</span></h4><ul><sc-for list="{{y.items}}" as="e" hint-placeholder-count="3"><li style="{{e.s}}"><time>{{e.d}}</time><span>{{e.w}}</span><b class="{{e.c}}">{{e.p}}</b></li></sc-for></ul></div></sc-for>`;
const stuck = (C) => `<section class="lk28">${ic('lock', 34, 2)}<div class="grow"><h3>${C.L(RESET28)}</h3><p>${C.L(PERM28)}</p></div>${reset28(C)}</section>`;
const STATES = Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map(i => ['rank' + (i + 1), { _r: i }]));
export const B26 = [
  S('Narcissism', 'Narcissism meter|自戀表', 'record', 'brother-record', 'Meter|自戀表', {
    h: 2100, hasStage: false, pend: 0, logic: meterLogic, data: worlds28(), states: STATES,
    shows: 'The permanent narcissism meter. He stands in a golden mirror and gets a crown, rays, a world that turns round him and at last a universe; beside it the rank in words, the number, for good, the dial, and the bar to the next rank. Under it the seven ranks, what a change of each level adds (nothing, 1, 5, 20, 100), that a reset is not possible, with a button that cannot be pressed, and What he will bring up: every change with its date and points, by year, back to 2021. The numbers add up to the total. It is stamped a household joke, not a diagnosis.',
    tryIt: 'the seven ranks (the list, number, dial and bar follow); Tweaks > accent, motion standard, calm and off, dark, lang yue and both.',
    real: 'the meter and its list, which the app was being given in another lane.', unbuilt: 'The page is a design; the app has the card and a list. The seven ranks are a canvas-only control, and the last one adds five changes dated 2027.',
    dram: 'The rays turn in 60 s, the crown drops on with a spring and then sways over 4 s, the needle swings to its place, the bar fills, the world goes round him in 14 s, stars breathe over 4 s. Nothing flashes.', norm: 'The rows of the list rise 35 ms apart.',
    build: (C) => { const L = C.L; return `<div class="po28 {{x.cls}}"><section class="he28"><div class="fm28">${mirror28()}</div><div class="tx28"><p class="rt28">${rk}<span>{{x.rank}}</span></p><div class="nb28">${num(C)}${dial28('{{x.a}}')}</div>${bar}<p class="pm28">${L(PERM28)}</p><em class="gu28">${L(GUESS28)}</em></div></section>${ranks(C)}<h2 class="sh27">${L('What a change adds|改一樣加幾多')}</h2>${scale28(C)}${stuck(C)}<section class="pn2 ls28"><header class="ph2"><h3>${L(BRING28)}</h3><span class="sp2"></span><span class="t2">{{x.since}}</span></header><div class="pb2">${list(C)}</div></section></div>`; }
  }),
  P('PhoneNarcissism', 'Narcissism meter|自戀表', 0, {
    name: 'Phone: narcissism meter', hasStage: false, logic: meterLogic, data: worlds28(), states: STATES,
    shows: 'The narcissism meter at phone width: the mirror and the number first, the rank, the bar, then the seven ranks, the points per level, that a reset is not possible, and What he will bring up by year. The page scrolls. The dial is left out; the bar says the same.', tryIt: 'the seven ranks, scroll; Tweaks > motion, dark, lang both.', real: 'the meter at phone width.', unbuilt: 'A design, as on the desktop.', dram: 'The same mirror, smaller.', norm: 'The rows rise.',
    build: (C) => `<div class="po28 pho {{x.cls}}"><section class="he28"><div class="fm28">${mirror28()}</div><div class="tx28">${num(C)}<p class="rt28">${rk}<span>{{x.rank}}</span></p>${bar}<p class="pm28">${C.L(PERM28)}</p><em class="gu28">${C.L(GUESS28)}</em></div></section>${ranks(C)}${scale28(C)}${stuck(C)}<section class="pn2 ls28"><header class="ph2"><h3>${C.L(BRING28)}</h3></header><div class="pb2">${list(C)}</div></section></div>`
  })
];
