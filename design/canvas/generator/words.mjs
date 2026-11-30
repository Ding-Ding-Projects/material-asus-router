// The made-up words and the questions that come before them. Nobody said any of
// these; every one is drawn with a stamp that says so. Styles are in theme7.mjs.
import { ic } from './kit.mjs';

// the pool: level, any time or at work, the words
import { WORK_WORDS, SHORT_WORDS, STOP_WORDS, STAY_WORDS, pickWords, thinkFirst } from '../../../public/js/features/change-safety/words.js';
const j2 = (w) => w.en + '|' + w.yue, all = (l) => l.map(j2);
const pick = (n, atWork) => all(pickWords(n, { atWork }));
export const PICK = { 2: [pick(2, false), pick(2, true)], 3: [pick(3, false), pick(3, true)], 4: [pick(4, false), pick(4, true)] };
export const POOL = [['work', all(WORK_WORDS)], ['2', all(SHORT_WORDS)], ['3', all(STOP_WORDS)], ['4', all(STAY_WORDS)]];





export const ASKS = { 2: [all(thinkFirst(2)), all(thinkFirst(2, true))], 3: [all(thinkFirst(3)), all(thinkFirst(3, true))], 4: [all(thinkFirst(4)), all(thinkFirst(4, true))] };


export const mu = (C) => `<i class="mu">${C.L('Made up|作嘅')}</i>`;
// k: where work, home and words live in the board's values, or nothing for a still
export const onlyIf = (k, v, body, def) => k ? `<sc-if value="{{${k}.${v}}}" hint-placeholder-val="{{ ${def ? 'true' : 'false'} }}">${body}</sc-if>` : def ? body : '';
export const duo = (k, a, b) => onlyIf(k, 'home', a, 1) + onlyIf(k, 'work', b, 0);
const list = (C, words, cls) => `<div class="${cls}">${words.map((w, j) => `<span class="wb7 n${j}" style="--k:${j}">${C.L(w)}${mu(C)}</span>`).join('')}</div>`;
export const says = (C, k, n, cls) => onlyIf(k, 'words', `<div class="says7 ${cls}"><b class="wh7">${ic('face', 17)}${C.L('Things he may make up|佢可能會作出嚟嘅嘢')}</b>${duo(k, list(C, PICK[n][0], 'wl7'), list(C, PICK[n][1], 'wl7'))}</div>`, 1);
const qs = (C, l) => `<span class="qs7">${l.map((q, j) => `<span style="--j:${j}">${C.L(q)}</span>`).join('')}</span>`;
export const think = (C, k, n) => `<div class="tf7"><b>${ic('help', 18, 2.1)}${C.L('Think first|諗清楚先')}</b>${duo(k, qs(C, ASKS[n][0]), qs(C, ASKS[n][1]))}</div>`;
export const atWork = (C, k) => k ? `<sc-if value="{{${k}.work}}" hint-placeholder-val="{{ false }}"><span class="aw7">${ic('laptop', 17, 2.1)}${C.L('He is at work now, through this network|佢而家返緊工，用緊呢個網絡')}</span></sc-if>` : '';
