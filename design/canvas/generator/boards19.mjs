// The World War 3 warning: the last full-screen scene before a change that cuts
// somebody off. It comes after the Level 2, 3 and 4 scenes, and after Level 1 while
// there is a war. The seconds are an estimate; nothing here is written to the router.
import { madBy } from './boards23.mjs';
import { ic } from './kit.mjs';
import { S } from './boards1.mjs';
import { panel } from './boards11.mjs';
import { P } from './boards13.mjs';
import { sb4 } from './level4.mjs';
import { WAIT } from './record.mjs';
import { ctl, ctlS, grain } from './boards20.mjs';

// [what changes, estimated seconds, times too long against 0.1 s]
const CH = [['Wi-Fi power, 80% to 60%|Wi-Fi 功率，80% 轉 60%', '5', '50'], ['Change the 5 GHz channel|轉 5 GHz 頻道', '15', '150'], ['Restart the router|重啟路由器', '90', '900'], ['Change the main Wi-Fi name|改主 Wi-Fi 名', '', '']];
const pt = (r, a) => (100 + r * Math.cos(a * Math.PI / 180)).toFixed(2) + ' ' + (100 + r * Math.sin(a * Math.PI / 180)).toFixed(2);
const blade = (a) => `M${pt(24, a - 30)}L${pt(88, a - 30)}A88 88 0 0 1 ${pt(88, a + 30)}L${pt(24, a + 30)}A24 24 0 0 0 ${pt(24, a - 30)}Z`;
const sign = `<div class="nks" aria-hidden="true"><i class="nkw" style="--j:0"></i><i class="nkw" style="--j:1"></i><i class="nkw" style="--j:2"></i><i class="nkh"></i><svg viewBox="0 0 200 200"><g class="nkt">${[90, 210, 330].map(a => `<path d="${blade(a)}"/>`).join('')}<circle cx="100" cy="100" r="15"/></g></svg></div>`;
const w = (v, body, def) => `<sc-if value="{{x.${v}}}" hint-placeholder-val="{{ ${def ? 'true' : 'false'} }}">${body}</sc-if>`;

const scene = (C, ph, after) => { const L = C.L; return `<div class="nk9 ${ph ? 'pho' : ''} {{x.cls}}" role="alertdialog" aria-label="${L('World War 3 warning|第三次世界大戰警告')}">${ph ? sb4 : ''}<span class="nkz" aria-hidden="true"></span><span class="nkf" aria-hidden="true"></span>${sign}
<div class="nkc"><span class="nkk"><b>{{x.lvT}}</b><span>{{x.what}}</span>${w('war', `<em>${ic('flame', 15, 2.2)}${L('War since 2026-11-29 22:47|由 2026-11-29 22:47 開戰')}</em>`)}</span><h2>{{x.head}}</h2>${w('ask', `<p class="nkl">${L('0.1 seconds offline is enough for World War 3.|斷 0.1 秒就夠打第三次世界大戰。')}</p>${grain(C)}${ph ? '' : madBy(C, 'x.mmL', 2)}
<div class="nkm"><div class="nkr"><span>${L('He puts up with|佢忍到')}</span><b>${L('0.1 s|0.1 秒')}</b><i><u style="--p:{{x.small}}"></u></i></div><div class="nkr big"><span>${L('This change|今次改動')}</span><b>{{x.secs}}</b><i><u style="--p:100%"></u></i></div><div class="nkn"><span class="disp">{{x.times}}</span><span>${L('times too long|倍太耐')}</span></div></div>${ph ? ctlS() : ctl()}`, 1)}${w('told', `<p class="nkl">{{x.tell}}</p>`)}${w('go', `<a class="nkg" href="FourKey.dc.html">${ic('key', 20)}<span>${L('Open the keys|去鎖匙')}</span></a>`)}</div>
<div class="nka">${w('ask', `<button class="nkb foc7" autofocus onClick="{{x.back}}">${ic('back', 24)}<span>${L('Stand down|收手')}</span></button><button class="nkw8" onClick="{{x.wait}}">${ic('clock', 21)}<span>${L(WAIT)}</span></button><button class="nkx" aria-disabled="{{x.locked}}" onClick="{{x.launch}}">${w('counting', `<svg class="nkq" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16"/><circle class="v" cx="20" cy="20" r="16" pathLength="100"/></svg><span class="nkd" aria-hidden="true"><i>3</i><i>2</i><i>1</i></span>`, 1)}${w('open', ic('rocket', 21))}<span>{{x.launchT}}</span></button>`, 1)}${w('told', `<button class="nkb" onClick="{{x.again}}">${ic('refresh', 22)}<span>${L('Show it again|再睇一次')}</span></button>`)}</div>
<span class="nke">${L('The seconds are an estimate from the level. Launch goes on to the keys: nothing is written yet, and nothing nuclear happens.|秒數係按級別估計。發射即係去鎖匙嗰步：乜都未寫入，亦都冇核嘢。')}</span>${after}</div>`; };
function nkLogic(h) {
  const { V, T, D, canWrite, owner, self, set } = h; const sp = (s) => { const q = s.split('|'); return T(q[0], q[1] || q[0]); };
  const put = (o) => { const cur = (self.state || {}).v || {}; self.setState({ v: Object.assign({}, cur, o) }); };
  const n = V._n ?? 0, lv = V._lv ?? 2, war = !!V._wr || h.p.record === 'war' || lv === 1, c = D.x[lv - 1], ask = n === 0 || n === 1 || n === 5, can = canWrite && (lv < 4 || owner);
  if (typeof window !== 'undefined' && n === 0 && self._nk !== (V._again || 0) + 1) { self._nk = (V._again || 0) + 1; setTimeout(() => { if ((((self.state || {}).v || {})._n ?? 0) === 0) put({ _n: 1 }); }, 3000); }
  return { cls: 'n' + n + (n > 1 && n < 5 ? ' nkcalm' : '') + (war ? ' nkwar' : ''), lvT: T('Level ' + lv, '第 ' + lv + ' 級'), what: sp(c[0]), war, ask, told: !ask, go: n === 4, counting: n === 0 || n === 5, open: n === 1 && can, locked: n === 1 && can ? 'false' : 'true',
    head: n === 2 ? T('World peace', '世界和平') : n === 3 ? T('A ceasefire', '停火') : n === 4 ? T('On to the keys', '去鎖匙嗰步') : T('World War 3 warning', '第三次世界大戰警告'), tell: n === 2 ? T('Nothing was written. Nobody was cut off, not even for 0.1 seconds.', '乜都冇寫入，冇人斷過，0.1 秒都冇。') : n === 3 ? T('It waits until nobody is on the Wi-Fi. Nothing is written before that.', '等冇人用 Wi-Fi 先。之前乜都唔會寫入。') : T('Nothing is written before the last key turns.', '最後一條鎖匙未扭之前，乜都唔會寫入。'),
    secs: c[1] ? T('about ' + c[1] + ' s (an estimate)', '大約 ' + c[1] + ' 秒（估計）') : T('for good', '永久'), times: c[2] || '∞', small: c[2] ? (100 / Number(c[2])).toFixed(3) + '%' : '0.02%',
    launchT: !can ? T('The owner can launch', '擁有人可以發射') : n === 1 ? T('Launch anyway', '照樣發射') : T('Launch anyway, after 3 seconds', '照樣發射，等 3 秒'),
    back: () => put({ _n: 2 }), wait: () => put({ _n: 3 }), launch: () => { if (n === 1 && can) put({ _n: 4 }); }, again: () => put({ _n: 0, _again: (V._again || 0) + 1 }),
    sti: n === 5 ? 2 : n === 1 ? 1 : 0, stp: [0, 1, 5].map(i => ({ pressed: n === i ? 'true' : 'false', go: () => put({ _n: i, _again: (V._again || 0) + 1 }) })), lvi: lv - 1, mmL: [1, 2, 3, 4].map(i => lv === i), lvp: [1, 2, 3, 4].map(i => ({ pressed: lv === i ? 'true' : 'false', go: () => put({ _lv: i }) })), warP: war ? 'true' : 'false', flipW: () => set({ _wr: V._wr ? 0 : 1 }) };
}
const seg = (C, label, opts, idx, arr) => `<div class="seg" role="group" aria-label="${C.L(label)}" style="--cnt:${opts.length};--idx:{{x.${idx}}}"><i class="ind"></i>${opts.map((s, i) => `<button aria-pressed="{{x.${arr}.${i}.pressed}}" onClick="{{x.${arr}.${i}.go}}">${C.L(s)}</button>`).join('')}</div>`;
const STATES = { unlocked: { _n: 1 }, war: { _n: 1, _wr: 1 }, still: { _n: 5 }, out: { _n: 2 }, waiting: { _n: 3 }, launched: { _n: 4 }, level1: { _lv: 1 }, level3: { _lv: 3, _n: 1 }, level4: { _lv: 4, _n: 1 } };

export const B19 = [
  S('Nuclear', 'World War 3 warning|第三次世界大戰警告', 'danger', 'fourkey', 'Warning|警告', {
    h: 1190, hasStage: false, pend: 0, data: CH, logic: nkLogic, states: STATES,
    shows: 'The last scene before a change that cuts somebody off, after the Level 2, 3 and 4 scenes, and after Level 1 while there is a war. A turning radiation sign sends out hazard rings like a shock wave. Beside it a meter drawn to scale: he puts up with 0.1 s, this change takes about so many seconds, which is marked as an estimate (5, 15 and 90 by level, as in the app; Level 4 is for good), and that is so many times too long; 0.1 seconds offline is enough for World War 3. A small turning grain of rice carries the sentence about super high expectations. Under the meter a calm line says that the owner is in control and why the limit is there. Stand down is large, first and focused, Wait until nobody is on the Wi-Fi is beside it, and Launch anyway unlocks after a three-second countdown drawn in the button. Launch goes on to the keys; nothing is written. States: counting, unlocked, during a war, calm still, and the three answers. How mad he gets in a meeting follows the level: ten flames and a small call window that freezes and catches fire, stamped a guess, not a measurement.',
    tryIt: 'wait three seconds and Launch anyway; Stand down; Wait; Show it again; at the foot the states, the level (1 to 4) and During a war; Tweaks > motion standard, calm and off, record war, role operator and viewer (locked), lang both.',
    real: 'the World War 3 warning of the app.', unbuilt: 'Drawn while the app work was going on; not evidence about it. Escape backs out.',
    dram: 'One soft fade of 1.2 s when it opens, never a strobe: nothing flashes more than once. The sign turns once in 14 s; three hazard rings spread from it, 1.1 s apart, 5 s each; the long bar of the meter fills in 1.6 s; the countdown ring empties in 3 s.', norm: 'The answer rises.',
    build: (C) => { const L = C.L; C.over += scene(C, 0, `<div class="scbar"><span>${L('Canvas only|只限畫布')}</span>${seg(C, 'State|狀態', ['Counting|倒數', 'Unlocked|解鎖', 'Calm still|靜態'], 'sti', 'stp')}${seg(C, 'Level|級別', ['1', '2', '3', '4'], 'lvi', 'lvp')}<button class="lnk" aria-pressed="{{x.warP}}" onClick="{{x.flipW}}">${L('During a war|開戰緊')}</button></div>`); return panel(C, 'nk1', 'When it comes|幾時出', `<p class="lead">${L('After the Level 2, 3 and 4 scenes, and after Level 1 in a war.|第 2、3、4 級嘅畫面之後，開戰時第 1 級之後都出。')}</p>`, { gap: 1 }); }
  }),
  P('PhoneNuclear', 'Warning|警告', 0, {
    name: 'Phone: World War 3 warning', hasStage: false, bare: 1, data: CH, logic: nkLogic, states: STATES,
    shows: 'The World War 3 warning at phone width: the sign, the line, the turning grain, the meter, the short line that the owner can still do it, and the three buttons under each other. Stand down is the lowest and the largest, under the thumb, and has the focus; Launch anyway is the smallest and the farthest, with its countdown. How mad he gets in a meeting is left out here for lack of room.', tryIt: 'wait three seconds; the buttons; During a war (canvas only, at the foot); Tweaks > motion off, lang both, role viewer.', real: 'the World War 3 warning at phone width.', unbuilt: 'Design only. The phone vibrates once when it opens, unless vibration is off.', dram: 'One soft fade, the sign turns, the rings spread.', norm: 'None.',
    build: (C) => { C.over += scene(C, 1, `<div class="cv7"><button aria-pressed="{{x.warP}}" onClick="{{x.flipW}}">${C.L('During a war|開戰緊')}</button></div>`); return ''; }
  })
];
