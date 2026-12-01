// The narcissism meter: the mirror, the dial, the card of the record and the line that says
// what one change adds. A household joke, and it says so. Nothing here lowers it.
// Words are in narcissismwords.mjs, styles in theme18.mjs.
import { ic } from './kit.mjs';
import { IC } from './icons.mjs';
import { METER_GUESS, METER_PERMANENT, METER_TITLE, POINTS, RANKS, gainText, pointsOf, rankOf } from './narcissismwords.mjs';

export const j = (w) => w.en + '|' + w.yue;
export const TITLE28 = j(METER_TITLE), PERM28 = j(METER_PERMANENT), GUESS28 = j(METER_GUESS), RESET28 = 'Reset is not possible|冇得重設', BRING28 = 'What he will bring up|佢會翻出嚟嘅嘢', GOOD28 = 'for good|永久';
export const ICON28 = ['moon', 'vol', 'mic', 'users', 'crown', 'globe', 'rocket'].map(n => IC[n]);
// [date, words, level], the oldest first; every year of it comes back
export const PAST28 = [
  ['2021-02-14', 'Wi-Fi dropped during his call|佢傾緊電話，Wi-Fi 斷咗', 2], ['2021-11-02', 'Router restarted|重啟過路由器', 3], ['2022-05-19', '5 GHz channel, 36 to 100|5 GHz 頻道，36 轉 100', 2], ['2023-08-06', 'Channel changed during his film|佢睇緊戲，轉咗頻道', 2], ['2024-12-24', 'Restarted for new firmware|為咗新韌體重啟', 3], ['2025-04-12', '5 GHz width, 80 to 40|5 GHz 頻寬，80 轉 40', 2],
  ['2026-01-09', 'Main Wi-Fi name changed|改過主 Wi-Fi 名', 4], ['2026-03-14', 'The TV lost the internet|電視上唔到網', 1], ['2026-05-03', 'Main Wi-Fi name changed|改過主 Wi-Fi 名', 4], ['2026-06-02', 'Channel changed during his film|佢睇緊戲，轉咗頻道', 2], ['2026-07-09', 'A grain of rice was turned around|有粒米調轉咗', 2], ['2026-08-17', 'Main Wi-Fi name changed, 31 devices joined again by hand|改咗主 Wi-Fi 名，31 部裝置人手連返', 4], ['2026-09-26', 'Restarted for new firmware|為咗新韌體重啟', 3], ['2026-10-08', '5 GHz width, 40 to 80|5 GHz 頻寬，40 轉 80', 2], ['2026-10-19', 'Wi-Fi power, 100% to 80%|Wi-Fi 功率，100% 轉 80%', 1], ['2026-11-12', '5 GHz channel, 149 to 36|5 GHz 頻道，149 轉 36', 2], ['2026-11-21', 'Router restarted|路由器重啟', 3], ['2026-11-30', 'Wi-Fi password and security changed|改咗 Wi-Fi 密碼同保安模式', 4],
  // only in the last state of the canvas
  ['2027-01-03', 'Main Wi-Fi name changed|改過主 Wi-Fi 名', 4], ['2027-02-11', 'Wi-Fi password changed|改過 Wi-Fi 密碼', 4], ['2027-03-20', 'Wi-Fi security changed|改過 Wi-Fi 保安', 4], ['2027-05-08', 'Main Wi-Fi name changed|改過主 Wi-Fi 名', 4], ['2027-06-30', 'Main Wi-Fi name hidden|收埋主 Wi-Fi 名', 4]
];
export const UPTO28 = [0, 1, 3, 6, 11, 18, 23];
export const worlds28 = () => ({ ranks: RANKS.map(r => [r[2].en, r[2].yue]), icons: ICON28, worlds: UPTO28.map(k => { const list = PAST28.slice(0, k), total = list.reduce((a, e) => a + pointsOf(e[2]), 0), r = rankOf(total); return { total, i: r.index, next: r.next, p: Math.round(r.part * 100), a: -90 + Math.round((r.index + r.part) / RANKS.length * 180) }; }), past: PAST28.slice().map(e => [e[0], ...e[1].split('|'), pointsOf(e[2]), e[2]]), upto: UPTO28 });

// ---- the drawing; the rank is a class r0 to r6 of something around it ----
const orn = Array.from({ length: 24 }, (_, i) => { const a = i / 24 * 2 * Math.PI; return `<circle class="or28" cx="${(200 + 172 * Math.cos(a)).toFixed(1)}" cy="${(258 + 208 * Math.sin(a)).toFixed(1)}" r="${i % 2 ? 9 : 14}"/>`; }).join('');
const rays = Array.from({ length: 20 }, (_, i) => `<path transform="rotate(${i * 18} 200 258)" d="M200 258L186 -90H214Z"/>`).join('');
const star = (x, y, s, k) => `<path class="st28" style="--k:${k}" transform="translate(${x} ${y}) scale(${s})" d="M0 -10L2.6 -2.6L10 0L2.6 2.6L0 10L-2.6 2.6L-10 0L-2.6 -2.6Z"/>`;
let uid = 0;
export const mirror28 = () => { const u = 'm28' + (uid++ % 9); return `<svg class="mi28" viewBox="-40 -20 480 520" aria-hidden="true"><defs><clipPath id="c${u}"><ellipse cx="200" cy="258" rx="146" ry="182"/></clipPath><linearGradient id="g${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="oklch(.93 .1 95)"/><stop offset=".45" stop-color="oklch(.74 .14 80)"/><stop offset=".7" stop-color="oklch(.88 .12 92)"/><stop offset="1" stop-color="oklch(.6 .13 68)"/></linearGradient><linearGradient id="s${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="oklch(.9 .05 250)"/><stop offset="1" stop-color="oklch(.62 .12 300)"/></linearGradient></defs>
<g class="ry28">${rays}</g>${orn}<ellipse cx="200" cy="258" rx="162" ry="198" fill="url(#g${u})"/><ellipse class="rm28" cx="200" cy="258" rx="148" ry="184"/>
<g clip-path="url(#c${u})"><rect x="40" y="60" width="320" height="400" fill="url(#s${u})"/><g class="sp28"><rect x="40" y="60" width="320" height="400"/>${[[90, 130, 1], [310, 120, 1.3], [280, 220, .8], [110, 250, 1.1], [330, 300, .9], [80, 330, .8], [150, 110, .7]].map((s, k) => star(s[0], s[1], s[2], k)).join('')}</g>
<g class="or5"><circle class="gl28" cx="200" cy="258" r="26"/><path class="gc28" d="M186 246Q200 238 210 250Q206 264 192 262Z"/></g>
<g class="hi28"><path class="su28" d="M92 470C92 370 140 344 200 344S308 370 308 470Z"/><path class="sh28" d="M176 346L200 392L224 346Z"/><path class="ti28" d="M194 372H206L212 440L200 456L188 440Z"/><rect class="nk28" x="180" y="310" width="40" height="46" rx="18"/><circle class="hd28" cx="200" cy="258" r="72"/><path class="ha28" d="M128 252C122 190 160 172 204 176C252 174 282 200 272 252C262 224 246 214 216 216C180 218 146 214 128 252Z"/><path class="bw28" d="M152 246L184 240M216 240L248 246"/><g class="op28"><circle cx="172" cy="262" r="8"/><circle cx="230" cy="262" r="8"/></g><path class="sl28" d="M160 262Q171 272 182 262M218 262Q229 272 240 262"/><path class="sm28" d="M168 292Q196 322 236 286"/><path class="tk28" d="M166 288Q200 300 236 286Q232 322 200 322Q170 322 166 288Z"/></g>
<g class="cr28"><path class="cw28" d="M142 190L132 126L168 156L200 106L232 156L268 126L258 190Q200 204 142 190Z"/><circle class="jw28" cx="200" cy="172" r="9"/><circle class="jw28 b" cx="166" cy="172" r="6"/><circle class="jw28 b" cx="234" cy="172" r="6"/></g>
<path class="gs28" d="M96 120L190 60L120 470L30 470Z"/></g>
<g class="wf28"><path d="M152 34A68 68 0 0 1 248 34M170 54A42 42 0 0 1 230 54M200 76V76.1"/></g>
<g class="tl28"><path d="M372 196h56a12 12 0 0 1 12 12v34a12 12 0 0 1 -12 12h-30l-18 16v-16h-8z"/><path class="tx28" d="M380 216h44M380 234h28"/></g></svg>`; };
export const dial28 = (a) => `<span class="di28" aria-hidden="true"><i></i><u style="--a:${a}"></u><b></b></span>`;
export const scale28 = (C) => `<ul class="sc28">${POINTS.map((p, n) => `<li style="--i:${n}"><b>${C.L(`Level ${n}|第 ${n} 級`)}</b><span>${p ? '+' + p : C.L('nothing|冇')}</span></li>`).join('')}</ul>`;
export const reset28 = (C) => `<button class="btn out sm" disabled aria-disabled="true" title="${C.L(PERM28)}">${ic('lock', 18)}<span>${C.L(RESET28)}</span></button>`;
// what one change adds, under the meeting meter
export const gain28 = (C, n) => pointsOf(n) ? `<div class="ga28"><b>+${pointsOf(n)}</b><span>${C.L(j(gainText(n)))}</span></div>` : '';
// the card on the record: the demo of the record, all eighteen of them
export const card28 = (C) => { const w = worlds28().worlds[5]; return `<section class="nc28 r${w.i} rise" style="--i:2"><div class="nm28">${mirror28()}</div><div class="grow"><h3>${C.L(TITLE28)}</h3><p class="rk28">${ic('globe', 20, 2)}<span>${C.L(j(RANKS[w.i][2]))}</span></p><p class="t2">${C.L(PERM28)} <em>${C.L(GUESS28)}</em></p><div class="ba28" role="img" aria-label="${C.L(`${w.total}, next rank at ${w.next}|${w.total}，下一級喺 ${w.next}`)}"><i style="--p:${w.p}%"></i></div>${scale28(C)}<div class="ac28">${reset28(C)}<a class="btn ton sm" href="Narcissism.dc.html">${ic('history', 18)}<span>${C.L(BRING28)}</span></a></div></div><div class="nd28">${dial28(w.a + 'deg')}<b class="nu28">${w.total}</b><span>${C.L(GOOD28)}</span></div></section>`; };
