// The poster of the one purpose: a face that goes from calm to volcanic with the five
// levels, the sentence in both languages, why bandwidth is locked and the line of every
// area. The words are those of the app; what he does is a guess. Styles in theme17.mjs.
import { ic } from './kit.mjs';
import { S } from './boards1.mjs';
import { P } from './boards13.mjs';
import { PURPOSE, PURPOSE_SHORT, BANDWIDTH_WHY, IN_CONTROL, GROUP_MAD, SCREEN_MAD, AFTER } from './purposewords.mjs';
import { GUESS17, TAG17S, j } from './purpose.mjs';

const LV = ['Calm|冷靜', 'Annoyed|煩躁', 'Mad|嬲', 'Furious|暴跳', 'Volcanic|火山爆發'];
const SAYS = [PURPOSE_SHORT, SCREEN_MAD['slow-wifi'], SCREEN_MAD['live-charts'], SCREEN_MAD.internet, GROUP_MAD.router];
// [group, icon, name, the screens of that group with a line of their own]
const AREAS = [
  ['home', 'home', 'Home|屋企', [['overview', 'Overview|概覽'], ['modes', 'One-click modes|一㩒模式'], ['mode-builder', 'Mode builder|模式製作'], ['household', 'Household|屋企人'], ['brother-record', 'Brother record|兄弟記錄'], ['brother-watch', 'Brother watch|兄弟睇住'], ['bandwidth-control', 'Kick and limit|踢走同限速'], ['history', 'Change history|變更記錄'], ['full-history', 'Full history|完整記錄'], ['notifications', 'Notifications|通知']]],
  ['devices', 'laptop', 'Devices|裝置', [['devices', 'All devices|全部裝置'], ['device-traffic', 'Device traffic|裝置流量'], ['top-talkers', 'Using the most|用得最多'], ['dhcp-map', 'Address map|地址地圖'], ['parental', 'Parental controls|家長控制']]],
  ['wifi', 'wifi', 'Wi-Fi', [['wifi', 'Networks|網絡'], ['wifi-diagnostics', 'Diagnostics|診斷'], ['slow-wifi', 'Slow Wi-Fi|Wi-Fi 慢'], ['channel-analyser', 'Channel analyser|頻道分析'], ['spectrum-editor', 'Channel spectrum|頻道頻譜'], ['aimesh', 'AiMesh'], ['guest-pro', 'Guest Pro'], ['captive-portal', 'Welcome page|歡迎頁'], ['portal-designer', 'Welcome page designer|歡迎頁設計']]],
  ['internet', 'globe', 'Internet|互聯網', [['internet', 'Connection|連線'], ['dns-pro', 'DNS'], ['dual-wan', 'Two lines|兩條線']]],
  ['lan', 'route', 'Local network|本地網絡', [['routing', 'Routing|路由'], ['ports', 'Ports|端口']]],
  ['security', 'shield', 'Security|保安', [['firewall', 'Firewall|防火牆'], ['vpn', 'VPN'], ['change-safety', 'Change safety|變更安全'], ['unlock-ladder', 'The levels|級別']]],
  ['performance', 'gauge', 'Performance|效能', [['qos', 'Traffic priority|流量優先'], ['priority-board', 'Priority board|優先次序板'], ['speed-test', 'Speed test|測速'], ['latency-monitor', 'Latency|延遲'], ['live-charts', 'Live charts|即時圖']]],
  ['router', 'chip', 'Router|路由器', [['system', 'System|系統'], ['firmware', 'Firmware|韌體'], ['jobs', 'Scheduled jobs|排程'], ['backup', 'Backup|備份'], ['maintenance', 'Maintenance|保養'], ['logs', 'Logs|記錄檔'], ['tools', 'Tools|工具'], ['owner-terminal', 'Owner terminal|終端機'], ['routers', 'Saved routers|已存路由器']]],
  ['app', 'gear', 'App|應用程式', [['app-update', 'App updates|程式更新']]]
];

// ---- the face: one drawing, the level only changes classes and variables ----
const rocks = Array.from({ length: 12 }, (_, i) => { const side = i % 2 ? 1 : -1, x = side * (60 + (i * 47) % 150), y = -(70 + (i * 31) % 70); return `<g class="rk27" style="--k:${i};--x:${x}px"><circle class="rc27" style="--k:${i};--y:${y}px" r="${6 + (i * 5) % 9}"/></g>`; }).join('');
const embers = Array.from({ length: 14 }, (_, i) => `<circle class="em27" style="--k:${i}" cx="${60 + (i * 83) % 520}" cy="${470 - (i * 57) % 120}" r="${2 + i % 3}"/>`).join('');
const puff = (s) => `<g transform="translate(${s < 0 ? 128 : 512} 330) scale(${s} 1)">${[0, 1, 2].map(k => `<g class="pf27" style="--k:${k}"><circle r="20"/><circle cx="20" cy="-11" r="15"/><circle cx="24" cy="9" r="12"/></g>`).join('')}</g>`;
export const bigFace = `<svg class="face27" viewBox="0 -44 640 644" aria-hidden="true"><defs><radialGradient id="hd27" cx=".38" cy=".28" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></radialGradient><linearGradient id="la27" gradientUnits="userSpaceOnUse" x1="0" y1="20" x2="0" y2="190"><stop offset="0" stop-color="oklch(.7 .21 45)"/><stop offset="1" stop-color="oklch(.9 .17 90)"/></linearGradient><linearGradient id="lv27" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="oklch(.93 .16 95)"/><stop offset=".5" stop-color="oklch(.74 .2 50)"/><stop offset="1" stop-color="oklch(.58 .23 28)"/></linearGradient></defs>
<path class="mt27" d="M0 600L92 470L150 452L208 372H432L494 448L552 474L640 600Z"/><path class="mc27" d="M62 600L118 506L104 560M578 600L524 500L540 566M208 600L222 548M430 600L420 552"/>
<g class="sm27">${[0, 1, 2, 3].map(k => `<circle class="sk27" style="--k:${k}" cx="${250 + k * 46}" cy="96" r="${38 + k % 2 * 14}"/>`).join('')}</g>
<g class="er27"><path class="ac27" style="--k:0" d="M290 182C276 96 214 60 160 126"/><path class="ac27" style="--k:1" d="M350 182C364 96 426 60 480 126"/><path class="ac27" style="--k:2" d="M304 182C298 70 252 16 214 46"/><path class="ac27" style="--k:3" d="M336 182C342 70 388 16 426 46"/><path class="pl27" d="M262 192C278 148 290 96 280 44C258 50 244 34 254 16C242 -4 268 -24 286 -10C292 -36 330 -42 342 -16C364 -32 396 -10 384 14C398 32 382 52 360 44C350 96 362 148 378 192Z"/><path class="pn27" d="M288 192C302 148 308 96 304 48C290 42 290 22 304 20C308 2 332 2 336 20C350 22 350 42 336 48C332 96 338 148 352 192Z"/><g transform="translate(320 176)">${rocks}</g></g>
${puff(-1)}${puff(1)}
<g class="hg27"><circle class="hd27" cx="320" cy="350" r="196"/><circle cx="320" cy="350" r="196" fill="url(#hd27)"/><g class="cr27"><ellipse class="ce27" cx="320" cy="168" rx="96" ry="22"/><path class="dr27" d="M224 168C224 196 232 238 244 238C256 238 252 204 264 202C276 200 274 262 290 262C306 262 300 208 318 208C336 208 334 244 350 244C364 244 358 204 372 204C386 204 384 228 396 228C410 228 416 196 416 168C390 186 250 186 224 168Z"/></g>
<path class="vn27" d="M414 238l14 22l26 -6M428 260l-6 26M428 260l22 14"/><path class="vn27 b" d="M214 250l-10 20l-26 -2M204 270l8 22"/>
<g class="ck27"><ellipse cx="212" cy="396" rx="34" ry="20"/><ellipse cx="428" cy="396" rx="34" ry="20"/></g>
<g class="ey27"><ellipse class="wt27" cx="250" cy="338" rx="34" ry="36"/><ellipse class="wt27" cx="390" cy="338" rx="34" ry="36"/><circle class="pu27" cx="254" cy="342" r="15"/><circle class="pu27" cx="386" cy="342" r="15"/></g>
<rect class="bw27 l" x="200" y="276" width="92" height="20" rx="10"/><rect class="bw27 r" x="348" y="276" width="92" height="20" rx="10"/>
<path class="mo27 m0" d="M262 430Q320 466 378 430"/><path class="mo27 m1" d="M266 444H374"/><path class="mo27 m2" d="M260 462Q320 414 380 462"/><g class="mo27 m3"><rect x="248" y="422" width="144" height="54" rx="18"/><path class="tt27" d="M250 449H390M284 424V474M320 424V474M356 424V474"/></g><g class="mo27 m4"><path d="M236 480C226 424 268 404 320 404C372 404 414 424 404 480C398 514 356 520 320 520C284 520 242 514 236 480Z"/><path class="th27" d="M262 420C296 408 344 408 378 420L370 440H270Z"/><path class="tg27" d="M268 508C282 476 358 476 372 508C344 520 296 520 268 508Z"/></g></g>
<g class="eb27">${embers}</g></svg>`;

function purposeLogic(h) {
  const { V, T, p, self } = h; const put = (o) => { const cur = (self.state || {}).v || {}; self.setState({ v: Object.assign({}, cur, o) }); };
  const n = V._n ?? 4, moves = p.motion === undefined || p.motion === 'expressive' || p.motion === 'standard';
  const can = moves && typeof window !== 'undefined' && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches), auto = !!(V._a ?? 1) && moves;
  if (typeof window !== 'undefined') { if (can && auto && !self._t27) self._t27 = setInterval(() => { const c = (self.state || {}).v || {}; put({ _n: ((c._n ?? 4) + 1) % 5 }); }, 3600); if (!(can && auto) && self._t27) { clearInterval(self._t27); self._t27 = 0; } }
  const L = h.D.x, lv = (i) => T(...L.lv[i].split('|'));
  return { n, cls: 'n' + n, says: T(L.says[n][0], L.says[n][1]), lab: T('Level ' + n, '第 ' + n + ' 級') + ': ' + lv(n), st: [0, 1, 2, 3, 4].map(i => ({ on: n === i ? 'true' : 'false', go: () => put({ _n: i, _a: 0 }) })), playP: auto ? 'true' : 'false', playW: auto ? T('Stop on this level', '停喺呢級') : T('Let it climb', '畀佢升上去'), play: () => put({ _a: auto ? 0 : 1 }), moves };
}
const data = () => ({ lv: LV, says: SAYS.map(w => [w.en, w.yue]) });
const steps = (C) => `<div class="st27" role="group" aria-label="${C.L('How mad|有幾嬲')}" style="--n:{{x.n}}"><i aria-hidden="true"></i>${LV.map((l, i) => `<button aria-pressed="{{x.st.${i}.on}}" onClick="{{x.st.${i}.go}}"><b>${i}</b><span>${C.L(l)}</span></button>`).join('')}</div>`;
const play = (C) => `<sc-if value="{{x.moves}}" hint-placeholder-val="{{ true }}"><button class="pb27" aria-pressed="{{x.playP}}" onClick="{{x.play}}">${ic('flame', 20)}<span>{{x.playW}}</span></button></sc-if>`;
const two = `<h2 class="tw27"><span class="en27" lang="en">${PURPOSE.en.replace('mad.', '<em>mad.</em>')}</span><span class="zh27" lang="yue">${PURPOSE.yue.replace('嬲', '<em>嬲</em>')}</span></h2>`;
const says = (C) => `<p class="sy27" role="status"><b>{{x.lab}}</b><span>{{x.says}}</span></p>`;
const band = (C, ph) => `<section class="bd27 rise" style="--i:1">${ic('lock', ph ? 30 : 46, 2)}<div class="grow"><h3>${C.L(j(BANDWIDTH_WHY))}</h3><sc-if value="{{owner}}" hint-placeholder-val="{{ true }}"><p>${C.L(j(IN_CONTROL))}</p></sc-if></div><span class="tg27x">${ic('lock', 15, 2.2)}${C.L(TAG17S)}</span></section>`;
const area = (C, a, i, full) => `<section class="ar27" style="--i:${i}"><header>${ic(a[1], 20)}<h3>${C.L(a[2])}</h3></header><p class="am27">${C.L(j(GROUP_MAD[a[0]]))}</p>${full ? `<ul>${a[3].map(s => `<li><b>${C.L(s[1])}</b><span>${C.L(j(SCREEN_MAD[s[0]]))}</span></li>`).join('')}</ul>` : ''}</section>`;
const after = (C) => `<ul class="af27">${AFTER.map((w, i) => `<li style="--i:${i}">${ic('check', 18, 2.4)}<span>${C.L(j(w))}</span></li>`).join('')}</ul>`;

const STATES = { calm0: { _n: 0, _a: 0 }, level1: { _n: 1, _a: 0 }, level2: { _n: 2, _a: 0 }, level3: { _n: 3, _a: 0 }, level4: { _n: 4, _a: 0 } };
export const B25 = [
  S('Purpose', 'One purpose|一個用途', 'record', 'brother-record', 'Purpose|用途', {
    h: 2800, hasStage: false, pend: 0, logic: purposeLogic, data: data(), states: STATES,
    shows: 'The poster of the one purpose. A big face on a mountain goes through the five levels: calm, annoyed, mad, furious and volcanic. Beside it the purpose in both languages, whatever the language Tweak says, and the line of the level. Under it why bandwidth controls are locked, that the owner is in control, and the tag of a locked setting; then every area of the side bar with its line and the line of each screen that has one; then what the app says after a change. His mood is a guess and the poster says so. The same face, small, stands under the heading of the other boards.',
    tryIt: 'the five levels, Let it climb and Stop on this level; Tweaks > accent, motion standard, calm and off, dark, lang yue and both, role operator (the sentence about control is the owner\'s).',
    real: 'the purpose line, the bandwidth note, the locked tag and the after lines, which the app was being given in another lane.', unbuilt: 'The poster itself is a design. The app has the small face and the lines.',
    dram: 'The face changes colour, brows, eyes and mouth on one spring of 700 ms; steam leaves the ears from Level 2; at Level 4 the crown opens, lava runs down, rocks fly on arcs over 2.6 s and smoke rises. The level climbs by itself every 3.6 s until somebody picks one. Nothing flashes: the glow breathes over 4 s.', norm: 'The area cards rise 40 ms apart.',
    build: (C) => { const L = C.L; return `<div class="po27 {{x.cls}}"><section class="he27"><div class="fa27">${bigFace}</div><div class="tx27"><span class="kk27">${L('One purpose|一個用途')}</span>${two}${says(C)}<div class="ct27">${steps(C)}${play(C)}</div><small class="gs27">${L(GUESS17)}</small></div></section>${band(C)}<h2 class="sh27">${L('What every area says|每一區講咩')}</h2><div class="gr27">${AREAS.map((a, i) => area(C, a, i, 1)).join('')}</div><h2 class="sh27">${L('After a change|改完之後')}</h2>${after(C)}</div>`; }
  }),
  P('PhonePurpose', 'One purpose|一個用途', 0, {
    name: 'Phone: one purpose', hasStage: false, logic: purposeLogic, data: data(), states: STATES,
    shows: 'The poster at phone width: the face and the purpose in both languages first, the five levels under the thumb, then why bandwidth is locked, the nine areas and the after lines. The page scrolls. The lines of the single screens are on the desktop poster only; on a phone they stand under the heading of their own screen.',
    tryIt: 'the five levels, Let it climb, scroll; Tweaks > accent, motion, dark, lang both.', real: 'the purpose line, the bandwidth note and the after lines at phone width.', unbuilt: 'The poster is a design.', dram: 'The same face, smaller.', norm: 'The area cards rise.',
    build: (C) => `<div class="po27 pho {{x.cls}}"><section class="he27"><div class="fa27">${bigFace}</div><div class="tx27">${two}${says(C)}${steps(C)}${play(C)}<small class="gs27">${C.L(GUESS17)}</small></div></section>${band(C, 1)}<div class="gr27">${AREAS.map((a, i) => area(C, a, i, 0)).join('')}</div>${after(C)}</div>`
  })
];
