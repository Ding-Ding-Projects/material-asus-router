// The whole pool of made-up words: by level, by where he is, with search and the
// switch that hides them. The words themselves are in words.mjs.
import { ic } from './kit.mjs';
import { S } from './boards1.mjs';
import { panel } from './boards11.mjs';
import { l2 } from './boards13.mjs';
import { POOL, mu } from './words.mjs';

function wordsLogic(h) {
  const { V, T, set, D, canWrite } = h; const sp = (s) => { const q = s.split('|'); return T(q[0], q[1] || q[0]); };
  const q = V._q || '', rx = !!V._rx, hide = !!V._nw, when = V._wn ?? 0, work = when === 2; let re = null, bad = false;
  if (rx && q) { try { re = new RegExp(q, 'i'); } catch (e) { bad = true; } }
  const hit = (s) => !q || (rx ? (bad || re.test(s)) : s.toLowerCase().includes(q.toLowerCase()));
  let total = 0;
  const col = (list, skip) => { const rows = skip ? [] : list.filter(hit).map((s, j) => ({ t: sp(s), style: 'animation-delay:' + j * 35 + 'ms' })); total += rows.length; return { rows, none: rows.length === 0, why: skip ? T('Not shown', '冇顯示') : T('No match', '冇符合') }; };
  const lv = D.x.map(p => ({ a: col(p[1], when === 2), b: col(p[2], when === 1) }));
  return { q, lv, bad, total: total + ' ' + T('shown', '句'), has: !!q, rxOn: rx ? 'true' : 'false', flipRx: () => set({ _rx: rx ? 0 : 1 }), type: (e) => set({ _q: String(e && e.target ? e.target.value : '') }), clear: () => set({ _q: '' }),
    wi: when, w0: when === 0 ? 'true' : 'false', w1: when === 1 ? 'true' : 'false', w2: when === 2 ? 'true' : 'false', go0: () => set({ _wn: 0 }), go1: () => set({ _wn: 1 }), go2: () => set({ _wn: 2 }),
    words: !hide, quiet: hide, work, home: !work, listCls: hide ? 'off7' : '', swCls: 'sw w' + (hide ? '' : ' on'), swA: hide ? 'false' : 'true', flip: () => { if (canWrite) set({ _nw: hide ? 0 : 1 }); }, state: hide ? T('Hidden. The warnings and the questions stay.', '收埋咗。警告同問題照出。') : T('Shown on Levels 2, 3 and 4.', '第 2、3、4 級會見到。') };
}
const cell = (C, i, k) => `<div class="mwc7"><sc-for list="{{x.lv.${i}.${k}.rows}}" as="q" hint-placeholder-count="4"><div class="mwr7" style="{{q.style}}"><span>{{q.t}}</span>${mu(C)}</div></sc-for><sc-if value="{{x.lv.${i}.${k}.none}}" hint-placeholder-val="{{ false }}"><div class="mwr7"><span class="t2">{{x.lv.${i}.${k}.why}}</span></div></sc-if></div>`;
const NAME = { 2: 'Wi-Fi drops|Wi-Fi 會斷', 3: 'Everything stops|樣樣停', 4: 'Permanent|永久改動' };

export const B16 = [
  S('MadeUpWords', 'Made-up words|作出嚟嘅字', 'danger', 'fourkey', 'Words|字句', {
    h: 1200, hasStage: false, pend: 0, data: POOL, logic: wordsLogic, states: { search: { _q: 'meeting' }, regex: { _q: '^you', _rx: 1 }, nothing: { _q: 'zzz' }, hidden: { _nw: 1 }, work: { _wn: 2 }, home: { _wn: 1 } },
    shows: 'Every line the warnings may put in his mouth, by level and by where he is, each with its Made up stamp. Nobody said any of them. At Level 2 three are shown, at Levels 3 and 4 five; while he is at work the meeting lines replace the others. The search works with plain text or a regular expression. One switch hides the words everywhere; the warning on the right shows that it stays, with its question, without them.',
    tryIt: 'the search and the regex button; Any time, Home and At work (the warning on the right follows); the switch that hides the words; Tweaks > dark, lang yue and both, role viewer, motion off.', real: 'the list of invented lines the app already shows at its strongest warning.', unbuilt: 'The lines for Levels 2 and 3, the meeting lines, this page and the switch are design only.', dram: 'None.', norm: 'Found rows rise 35 ms apart; the lines in the warning pop in.',
    build: (C) => { const L = C.L; return `<div class="lvs0"><div class="rfil2" role="search">${ic('search', 18)}<input type="text" placeholder="${L('Search the words|搜尋字句')}" aria-label="${L('Search the words|搜尋字句')}" value="{{x.q}}" onInput="{{x.type}}"><button class="rx" aria-label="${L('Regular expression|正則表達式')}" aria-pressed="{{x.rxOn}}" onClick="{{x.flipRx}}">.*</button></div><div class="seg" role="group" aria-label="${L('When|幾時')}" style="--cnt:3;--idx:{{x.wi}}"><i class="ind"></i>${['Any time|任何時候', 'At home|喺屋企', 'At work|返緊工'].map((s, i) => `<button aria-pressed="{{x.w${i}}}" onClick="{{x.go${i}}}">${L(s)}</button>`).join('')}</div><span class="t2">{{x.total}}</span><sc-if value="{{x.has}}" hint-placeholder-val="{{ false }}"><button class="btn txt sm" onClick="{{x.clear}}"><span>${L('Clear|清除')}</span></button></sc-if><sc-if value="{{x.bad}}" hint-placeholder-val="{{ false }}"><span class="tag bad">${L('Not a complete pattern yet|個式未打完')}</span></sc-if></div>
<div class="cols c74"><section class="pn2 rise {{x.listCls}}" style="--i:1"><div class="mwh7"><span></span><span>${ic('home', 18)}${L('When he is home|佢喺屋企')}</span><span>${ic('laptop', 18)}${L('While he is at work|佢返緊工')}</span></div>${POOL.map((p, i) => `<div class="mw7"><div class="lv7 c${p[0]}"><span class="disp">${p[0]}</span>${L(NAME[p[0]])}</div>${cell(C, i, 'a')}${cell(C, i, 'b')}</div>`).join('')}</section>
<div class="stk">${panel(C, 'mw1', 'Show the words|顯示啲字', `<div class="fld"><div class="fl"><div class="t1">${L('Made-up words in warnings|警告入面嘅作嘢字句')}</div><div class="t2">{{x.state}}</div></div><button class="{{x.swCls}}" role="switch" aria-checked="{{x.swA}}" aria-label="${L('Made-up words in warnings|警告入面嘅作嘢字句')}" onClick="{{x.flip}}"><i></i></button></div><p class="t2">${L('Nobody said any of these. They stay on this screen: not in the history, not in an export, not in a message.|呢啲冇人真係講過。淨係喺呢個畫面出現：唔會入記錄、匯出或者訊息。')}</p>`, { gap: 1 })}
<section class="pn2 rise" style="--i:2"><header class="ph2"><h3>${L('The Level 2 warning as it is now|而家嘅第 2 級警告')}</h3></header><div class="pb2 gap"><div class="pv7">${l2(C, { k: 'x' })}</div></div></section></div></div>`; }
  })
];
