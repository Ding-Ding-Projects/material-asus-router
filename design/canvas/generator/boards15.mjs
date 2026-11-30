// Level 4: the full-screen scene for a change that stays, the five levels side
// by side, and the phone form. The scene itself is in level4.mjs.
import { ic } from './kit.mjs';
import { S } from './boards1.mjs';
import { panel } from './boards11.mjs';
import { P } from './boards13.mjs';
import { LEVELS, FIFTH, scene4, l4Logic, both } from './level4.mjs';

const none = '() => ({})';
const PV = ['Playing|播緊', 'Settled|播完', 'Holding|撳住', 'Continued|繼續', 'Backed out|退出', 'Calm still|靜態'];
const bar4 = (C) => `<div class="scbar"><span>${C.L('Canvas only|只限畫布')}</span><div class="seg" role="group" aria-label="${C.L('Show a state|顯示一個狀態')}" style="--cnt:6;--idx:{{x.l4.pvIdx}}"><i class="ind"></i>${PV.map((s, i) => `<button aria-pressed="{{x.l4.pv.${i}.pressed}}" onClick="{{x.l4.pv.${i}.go}}">${C.L(s)}</button>`).join('')}</div><button class="lnk" onClick="{{x.l4.again}}">${C.L('Play again|再播')}</button></div>`;

function scaleLogic(h) {
  const { V, T, set, D } = h; const sp = (s) => { const q = s.split('|'); return T(q[0], q[1] || q[0]); };
  const q = V._q || '', rx = !!V._rx; let re = null, bad = false;
  if (rx && q) { try { re = new RegExp(q, 'i'); } catch (e) { bad = true; } }
  const hit = (s) => !q || (rx ? (bad || re.test(s)) : s.toLowerCase().includes(q.toLowerCase()));
  let total = 0;
  const cols = D.x.map(l => { const items = l.filter(s => hit(s)).map((s, j) => ({ name: sp(s), style: 'animation-delay:' + j * 35 + 'ms' })); total += items.length; return { items, n: items.length, none: items.length === 0 }; });
  return { q, cols, bad, total: total + ' ' + T('shown', '項'), rxOn: rx ? 'true' : 'false', flipRx: () => set({ _rx: rx ? 0 : 1 }), type: (e) => set({ _q: String(e && e.target ? e.target.value : '') }), clear: () => set({ _q: '' }), has: !!q };
}
const TONE = [['var(--good-c)', 'var(--on-good-c)', 'var(--good)'], ['var(--primary-c)', 'var(--on-primary-c)', 'var(--primary)'], ['var(--warn-c)', 'var(--on-warn-c)', 'var(--warn)'], ['var(--bad)', '#fff', 'var(--bad)'], ['oklch(.25 .09 324)', 'oklch(.93 .06 340)', 'var(--on-l4c)']];

export const B15 = [
  S('Level4', 'Level 4: permanent|第 4 級：永久改動', 'danger', 'fourkey', 'Warning|警告', {
    h: 1060, hasStage: false, pend: 0, logic: both(none, l4Logic),
    states: { settled: { _l: 1 }, holding: { _l: 2 }, continued: { _l: 3 }, out: { _l: 4 }, still: { _l: 5 } },
    shows: 'The warning for a change that does not heal by itself, here a new main Wi-Fi name. Act one: the line runs from the router through five rooms and goes dark device by device, and stays dark. Act two: speech bubbles with things he may make up land on each other, and one of them is stamped Made up with what the change history says. The heading says they are invented; none of them is the opinion of the app. Act three: the ledger of what stays changed, the old name and the new one, 31 devices to rejoin by hand with how long each kind takes, and what undo will and will not bring back. Then Back out, large, and a four-second hold. Six states: playing, settled, holding, continued, backed out, calm still.',
    tryIt: 'Back out (the house lights up again), Show it again, Hold 4 seconds (it fills and goes on to the four keys; click again to let go), the state switch at the foot, Play again; Tweaks > motion standard, calm and off, role operator (only the owner can go on), lang both, dark.',
    real: 'the confirmation the app asks for before changing the name, the password or the security of the main network.', unbuilt: 'Drawn while the app work for Level 4 was in progress; the scene, the ledger counts and the invented lines are design only here. The hold is one click on the canvas; the app uses a real press and hold, with the Space key for keyboards. Escape backs out.',
    dram: 'Eight devices go dark 300 ms apart from 0.6 s; five bubbles slam in 260 ms apart from 3.1 s and jitter for one second; the stamp hits at 5.3 s; the ledger is written from 5.9 s. While held, the bubbles jitter. Back out can be pressed at any moment.', norm: 'The rooms light again one by one after Back out.',
    build: (C) => { const L = C.L; C.over += scene4(C, { k: 'x.l4', after: bar4(C) }); return panel(C, 'l4a', 'What is Level 4|咩係第 4 級', `<p class="lead">${L(LEVELS[4][3])}</p>`, { gap: 1 }); }
  }),
  S('LevelScale', 'The five levels|五個級別', 'danger', 'fourkey', 'Levels|級別', {
    h: 1200, hasStage: false, pend: 0, logic: scaleLogic, data: LEVELS.map(l => l[5].map(i => i[0])), states: { search: { _q: 'wi-fi' }, nothing: { _q: 'zzz' }, regex: { _q: '^main|reset$', _rx: 1 } },
    shows: 'Every level beside the others: its number, icon and colour, what it means for the people at home, what the app asks before it goes on, and the settings and actions at that level. A line under the columns shows how far the household scale goes: it ends at 3, and Level 4 is outside it. The search filters all five lists at once.',
    tryIt: 'type in the search, the regex button, Clear; Tweaks > dark, lang yue and both, accent, motion off.', real: 'the levels the app works out for each setting.', unbuilt: 'One page with all of them, and the search, are design only.', dram: 'None.', norm: 'The five heads grow from their feet in order; found rows rise 35 ms apart.',
    build: (C) => { const L = C.L; return `<div class="lvs0"><div class="rfil2" role="search">${ic('search', 18)}<input type="text" placeholder="${L('Search settings and actions|搜尋設定同動作')}" aria-label="${L('Search settings and actions|搜尋設定同動作')}" value="{{x.q}}" onInput="{{x.type}}"><button class="rx" aria-label="${L('Regular expression|正則表達式')}" aria-pressed="{{x.rxOn}}" onClick="{{x.flipRx}}">.*</button></div><span class="t2">{{x.total}}</span><sc-if value="{{x.has}}" hint-placeholder-val="{{ false }}"><button class="btn txt sm" onClick="{{x.clear}}"><span>${L('Clear|清除')}</span></button></sc-if><sc-if value="{{x.bad}}" hint-placeholder-val="{{ false }}"><span class="tag bad">${L('Not a complete pattern yet|個式未打完')}</span></sc-if></div>
<div class="rise" style="--i:1"><div class="lvs">${LEVELS.map((l, i) => `<div class="lvh" style="--n:${i};--c:${TONE[i][0]};--o:${TONE[i][1]}"><div><span class="disp">${l[0]}</span>${ic(l[2], 28, 2)}</div><b>${L(l[1])}</b></div>`).join('')}${LEVELS.map((l, i) => `<section class="lvc${i === 4 ? ' l4col' : ''}" style="--ct:${TONE[i][2]}"><p>${L(l[3])}</p><h4>${L('What is asked|要你做乜')}</h4><div class="lva">${l[4].map(a => `<span>${ic(a[0], 17, 2.1)}${L(a[1])}</span>`).join('')}</div><h4>${L('Settings and actions|設定同動作')}<span>{{x.cols.${i}.n}}</span></h4><sc-for list="{{x.cols.${i}.items}}" as="q" hint-placeholder-count="5"><div class="lvi" style="{{q.style}}">{{q.name}}</div></sc-for><sc-if value="{{x.cols.${i}.none}}" hint-placeholder-val="{{ false }}"><div class="lvi nomatch">${L('No match|冇符合')}</div></sc-if></section>`).join('')}</div>
<div class="lvlim"><div>${L('The household can allow up to here.|屋企最多可以容許到呢度。')}</div><div>${ic('lock', 17, 2.2)}<span>${L('Never allowed by a setting|設定永遠唔會容許')}</span></div></div></div>
<div class="cols c66" style="align-items:stretch">${panel(C, 'ls1', 'How a change gets its level|點樣定級', [['Does it come back by itself?|會唔會自己返嚟？', 'No: Level 4, however quick it is|唔會：第 4 級，幾快都係'], ['How long is somebody cut off?|有人會斷幾耐？', 'Seconds: 1. Under a minute: 2. Minutes: 3|幾秒：1。一分鐘內：2。幾分鐘：3'], ['Does it only touch guests?|係咪淨係影響訪客？', 'Yes: Level 1, name and password too|係：第 1 級，改名改密碼都係']].map(d => `<div class="dec4"><span>${L(d[0])}</span>${ic('arrow', 18)}<b>${L(d[1])}</b></div>`).join(''))}${panel(C, 'ls2', 'Level 4, always|第 4 級，次次都係咁', C.rows([['user', 'With a household set up, only the owner can go on|設定咗屋企人，淨係擁有人可以繼續', 'No level on the household page reaches it|屋企人嗰頁冇一級去到'], ['key', 'All four keys, and a hold of 4 seconds instead of 1.5|四條鎖匙齊，撳住 4 秒，唔係 1.5 秒', 'The guest network does not ask|訪客網絡唔使'], ['check', 'A fifth tick|第五個剔', FIFTH]]), { act: C.btn('See the warning|睇個警告', { k: 'ton', sm: 1, href: 'Level4.dc.html', w: false }) })}</div>`; }
  }),
  P('PhoneLevel4', 'Level 4|第 4 級', 0, {
    name: 'Phone: Level 4', hasStage: false, bare: 1, logic: both(none, l4Logic), states: { settled: { _l: 1 }, holding: { _l: 2 }, continued: { _l: 3 }, out: { _l: 4 }, still: { _l: 5 } },
    shows: 'Level 4 at phone width: the house in two rows of rooms, the bubbles, the ledger and the two ways on. Back out is the large button under the thumb, the four-second hold is above it.', tryIt: 'Back out, Show it again, the hold (click again to let go), Open the four keys; Tweaks > motion off, lang both, role viewer.', real: 'the Level 4 warning at phone width.', unbuilt: 'Design only here. The phone also vibrates once for the stamp, unless vibration is off.', dram: 'The rooms go dark one by one, the bubbles slam in, the stamp hits, the hold fills in 4 s.', norm: 'The rooms light again after Back out.',
    build: (C) => { C.over += scene4(C, { k: 'x.l4', cls: 'pho', phone: 1 }); return ''; }
  })
];
