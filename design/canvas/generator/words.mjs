// The made-up words and the questions that come before them. Nobody said any of
// these; every one is drawn with a stamp that says so. Styles are in theme7.mjs.
import { ic } from './kit.mjs';

// the pool: level, any time or at work, the words
export const WORK = ['You cut my meeting off.|我開緊會俾你斷咗線。', 'My boss saw me freeze.|老細望住我定咗格。', 'I was presenting.|我做緊 presentation 㗎。', 'You cost me my job.|你搞到我冇咗份工。', 'I was about to speak.|啱啱先輪到我講。'];
export const HOME2 = ['You froze my game.|你搞到我隻 game 窒咗。', 'Again?|又嚟？', 'I was in the middle of something.|我做緊嘢㗎。'];
export const HOME3 = ['I was winning.|我就贏㗎喇。', 'You did it on purpose.|你特登㗎。', 'You always pick the worst time.|你次次都揀最衰嗰陣。', 'Nobody told me.|冇人話過我知。', 'Everything worked before you touched it.|你未掂之前乜都好好地。'];
export const HOME4 = ['Selfish.|自私。', 'You only think of yourself.|你淨係諗自己。', 'You always do this.|次次都係你。', 'You never asked anyone.|冇問過人。', 'Control freak.|控制狂。'];
const W2 = [WORK[0], WORK[4], WORK[1]];
export const POOL = [[2, HOME2, W2], [3, HOME3, WORK], [4, HOME4, WORK]];

export const ASK = { meet: 'Could he be in a meeting right now?|佢而家會唔會開緊會？', wait: 'Can this wait until he finishes work?|可唔可以等佢收工先？', tell: 'Did you tell him?|你話咗佢知未？', back: 'Who puts it back if it goes wrong?|搞錯咗邊個負責還原？' };
export const ASKS = { 2: [ASK.meet], 3: [ASK.meet, ASK.wait], 4: [ASK.wait, ASK.tell, ASK.back] };

export const mu = (C) => `<i class="mu">${C.L('Made up|作嘅')}</i>`;
// k: where work, home and words live in the board's values, or nothing for a still
export const onlyIf = (k, v, body, def) => k ? `<sc-if value="{{${k}.${v}}}" hint-placeholder-val="{{ ${def ? 'true' : 'false'} }}">${body}</sc-if>` : def ? body : '';
export const duo = (k, a, b) => onlyIf(k, 'home', a, 1) + onlyIf(k, 'work', b, 0);
const list = (C, words, cls) => `<div class="${cls}">${words.map((w, j) => `<span class="wb7 n${j}" style="--k:${j}">${C.L(w)}${mu(C)}</span>`).join('')}</div>`;
export const says = (C, k, n, cls) => onlyIf(k, 'words', `<div class="says7 ${cls}"><b class="wh7">${ic('face', 17)}${C.L('Things he may make up|佢可能會作出嚟嘅嘢')}</b>${duo(k, list(C, n === 2 ? HOME2 : HOME3, 'wl7'), list(C, n === 2 ? W2 : WORK, 'wl7'))}</div>`, 1);
export const think = (C, n, cls = '') => `<div class="tf7 ${cls}"><b>${ic('help', 18, 2.1)}${C.L('Think first|諗清楚先')}</b>${ASKS[n].map((q, j) => `<span style="--j:${j}">${C.L(q)}</span>`).join('')}</div>`;
export const atWork = (C, k) => k ? `<sc-if value="{{${k}.work}}" hint-placeholder-val="{{ false }}"><span class="aw7">${ic('laptop', 17, 2.1)}${C.L('He is at work now, through this network|佢而家返緊工，用緊呢個網絡')}</span></sc-if>` : '';
