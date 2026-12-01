// How mad he gets in a meeting: one shared part with ten flames and a small video call
// window that freezes and catches fire. One level in the warnings, all five side by side
// on The five levels and Household. A guess, and it says so. Styles are in theme14.mjs.

import { gain28 } from './narcissism.mjs';
// [flames lit, the sentence]; the app uses the same sentences
export const MEET = [
  [0, 'Calm. Nobody in the meeting notices.|冷靜。開會冇人察覺。'],
  [7, 'Even one second lights him up. He freezes mid-word.|一秒都夠着火。講到一半停格。'],
  [8, 'Dropped from the meeting. Everyone waits for him, and he burns.|跌出會議。全部人等佢，佢火滾。'],
  [9, 'The meeting is over. The boss has seen it.|個會完咗。老細睇到晒。'],
  [10, 'Off the scale. Every meeting from now on.|爆燈。以後每個會都係。']
];
const TITLE = 'How mad he gets in a meeting|開會斷線佢有幾嬲', GUESS = 'a guess, not a measurement|估㗎，唔係量度';

const OUT = 'M10 0C11 6 18 9 18 17A8 8.5 0 0 1 2 17C2 12 5 10 6 6C8 8 9 5 10 0Z', INN = 'M10 11C11 14 14 15 14 19A4 4.6 0 0 1 6 19C6 16 9 15 10 11Z';
const fire = (x, y, s, j) => `<g transform="translate(${x - 10 * s} ${y - 26 * s}) scale(${s})"><g class="fi23" style="--j:${j}"><path class="fo23" d="${OUT}"/><path class="fn23" d="${INN}"/></g></g>`;
const FIRES = [[], [[40, 112, 1.5], [66, 114, 2.1], [92, 112, 1.6]], [[24, 114, 1.5], [46, 114, 1.9], [72, 114, 2.1], [98, 114, 1.6]], [[16, 114, 1.8], [40, 114, 2.1], [66, 114, 2.3], [90, 114, 2], [132, 114, 1.6]], [[12, 112, 2.7], [38, 114, 2.9], [68, 114, 2.4], [98, 114, 3], [128, 114, 3.4], [152, 112, 2.8], [142, 26, 1.5], [22, 10, 1.2]]];
const seat = (y, k) => `<g transform="translate(138 ${y})"><rect class="se23" x="-17" y="-13" width="34" height="26" rx="5"/><circle class="sk23" cy="-2" r="5.5"/><path class="sb23" d="M-9 13C-9 4 9 4 9 13Z"/>${k ? `<g class="dt23"><circle cx="-6" cy="-10" r="1.6"/><circle cy="-10" r="1.6"/><circle cx="6" cy="-10" r="1.6"/></g>` : ''}</g>`;
const boss = `<g transform="translate(130 54)"><rect class="se23" x="-25" y="-43" width="50" height="86" rx="7"/><circle class="sk23" cy="-6" r="14"/><path class="br23" d="M-10 -14L-2 -10M10 -14L2 -10M-5 3H5"/><circle class="ink23" cx="-5" cy="-7" r="1.8"/><circle class="ink23" cx="5" cy="-7" r="1.8"/><path class="sb23" d="M-20 43C-20 12 20 12 20 43Z"/><path class="ti23" d="M0 20L4 25L0 40L-4 25Z"/></g>`;
const him = (n) => `<g class="pe23"><path class="bo23" d="M34 108C34 74 98 74 98 108Z"/><circle class="hd23" cx="66" cy="50" r="22"/><path class="ha23" d="M44 48C42 26 60 20 72 26C84 24 92 36 88 48C82 40 76 38 66 39C56 38 50 40 44 48Z"/><circle class="ink23" cx="58" cy="51" r="2.6"/><circle class="ink23" cx="75" cy="51" r="2.6"/>${n ? '<path class="br23" d="M52 43L62 46M81 43L71 46"/><ellipse class="ink23" cx="67" cy="63" rx="6" ry="5"/>' : '<path class="br23" d="M58 60C62 66 72 66 76 60"/>'}</g>`;
const mark = [
  '', `<g class="ov23"><path class="sl23" d="M30 44H74V50H30ZM58 62H104V67H58Z"/><circle class="sp23" cx="20" cy="18" r="8"/></g>`,
  `<g class="ov23"><rect class="dk23" width="116" height="108"/><path class="wf23" d="M34 30A36 36 0 0 1 82 30M44 42A20 20 0 0 1 72 42M58 55V55.1M34 16L84 60"/></g>`,
  `<g class="ov23"><rect class="dk23" width="102" height="108"/><rect class="hg23" x="18" y="12" width="68" height="40" rx="20"/><path class="hp23" d="M32 38C40 25 64 25 72 38"/></g>`,
  `<g class="ov23"><path class="ck23" d="M0 34L24 46L18 64L48 78L44 108M160 20L132 36L140 58L118 74"/></g>`
];
const call = (n) => `<svg class="cw23" viewBox="0 0 160 108" aria-hidden="true"><rect class="bg23" width="160" height="108" rx="10"/>${him(n)}${n === 3 ? boss : [22, 54, 86].map(y => seat(y, n === 2)).join('')}${mark[n]}<g class="fs23">${FIRES[n].map((f, j) => fire(f[0], f[1], f[2], j)).join('')}</g></svg>`;
const flames = (C, n) => `<span class="fl23" role="img" aria-label="${C.L(`${MEET[n][0]} of 10 flames|十團火著咗 ${MEET[n][0]} 團`)}">${Array.from({ length: 10 }, (_, j) => `<svg viewBox="0 0 20 26" class="${j < MEET[n][0] ? 'on' : ''}" style="--j:${j}" aria-hidden="true"><path class="fo23" d="${OUT}"/><path class="fn23" d="${INN}"/></svg>`).join('')}</span>`;
const guess = (C) => `<em class="gu23">${C.L(GUESS)}</em>`;

// one level, with its title
export const mad = (C, n, cls = '') => `<section class="mm23 m${n} ${cls}"><div class="mb23">${call(n)}<div class="mt23"><h4>${C.L(TITLE)}</h4>${flames(C, n)}<p>${C.L(MEET[n][1])}</p>${guess(C)}</div></div>${C.noGain28 ? '' : gain28(C, n)}</section>`;
// the level follows the board: k is a list of four booleans in its values
export const madBy = (C, k, def, cls = '') => [1, 2, 3, 4].map(n => `<sc-if value="{{${k}.${n - 1}}}" hint-placeholder-val="{{ ${n === def} }}">${mad(C, n, cls)}</sc-if>`).join('');
// all five side by side
export const madAll = (C) => `<section class="ma23 rise" style="--i:2"><header><h3>${C.L(TITLE)}</h3>${guess(C)}</header><div class="mg23">${MEET.map((m, n) => `<div class="mm23 col m${n}"><div class="mb23">${call(n)}<div class="mt23"><b>${C.L(`Level ${n}|第 ${n} 級`)}</b>${flames(C, n)}<p>${C.L(m[1])}</p></div></div></div>`).join('')}</div></section>`;
