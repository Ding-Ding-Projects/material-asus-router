// Boards: the Level 3 full-screen warning, the
// reboot launch sequence, the live reboot timeline, the household screen and
// the "who's using the most" leaderboard with its upload and download tab.
import { wave, ic } from './kit.mjs';
import { IC } from './icons.mjs';
import { S } from './boards1.mjs';
import { svgd } from './boards6.mjs';
import { ctl, ctlS } from './boards20.mjs';

const rocket = `<svg viewBox="0 0 96 172" aria-hidden="true"><path d="M48 4C70 34 76 80 76 150H20C20 80 26 34 48 4Z" fill="#f4f5fb"/><path d="M48 4C58 18 64 36 68 56H28C32 36 38 18 48 4Z" fill="#e3122d"/><circle cx="48" cy="92" r="14" fill="#1a1f55" stroke="#9fb0ff" stroke-width="4"/><path d="M20 126L2 168V172L20 160Z" fill="#e3122d"/><path d="M76 126L94 168V172L76 160Z" fill="#e3122d"/><rect x="30" y="150" width="36" height="18" rx="4" fill="#8a8fb0"/></svg>`;
const stars = Array.from({ length: 44 }, (_, i) => `<i class="star" style="--x:${(Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 100).toFixed(1)}%;--y:${(Math.abs(Math.sin(i * 78.233) * 12543.123) % 78).toFixed(1)}%;--d:${(i % 7 * 0.31).toFixed(2)}s"></i>`).join('');

function launchLogic(h) {
  const { T, V, set, canWrite, owner } = h; const ok = canWrite && owner; const ph = V._ph ?? 1;
  const CK = [[T('Four keys turned', '四條鎖匙已扭'), 1], [T('Settings backed up', '設定已備份'), 1], [T('Brother warned 5 minutes ago', '五分鐘前已通知阿哥'), 1], [T('No update or backup running', '冇更新或者備份行緊'), 1], [T('This computer is on a wire', '呢部電腦用緊網線'), ph === 0 ? 0 : 1]];
  return { skyCls: 'sky rise' + (ph === 1 ? ' cd' : ph === 2 ? ' go' : ''), hold: ph === 0, counting: ph === 1, gone: ph === 2, aborted: ph === 3, canAbort: ph === 0 || ph === 1, canReset: ph === 2 || ph === 3,
    start: () => { if (ok) set({ _ph: 1 }); }, launch: () => { if (ok) set({ _ph: 2 }); }, abort: () => set({ _ph: 3 }), reset: () => set({ _ph: 0 }),
    status: [T('Holding at T minus 10', '停喺倒數 10 秒'), T('Counting down', '倒數緊'), T('Lift-off', '升空'), T('Aborted. Nothing was sent.', '已中止。乜都冇送出。')][ph],
    checks: CK.map((c, j) => ({ label: c[0], cls: 'chk ' + (c[1] ? 'go' : 'hold'), word: c[1] ? 'GO' : 'HOLD', style: '--j:' + j })), pipeNow: [1, 2, 3, 0][ph] };
}

// [label, icon, expected, actual, detail]
const REBOOT = [
  ['Command sent|指令送出', 'send', '0:00', '0:00', 'The router acknowledged "reboot".|路由器確認收到「reboot」。'],
  ['SSH closed|SSH 斷開', 'term', '0:02', '0:02', 'Expected. The app stops talking and starts listening.|預期之內。應用程式唔再講嘢，改為聽。'],
  ['Radios down|無線電熄咗', 'wifi', '0:10', '0:09', 'Every wireless device is off the network.|所有無線裝置都離開咗網絡。'],
  ['System starting|系統啟動緊', 'chip', '0:50', '0:48', 'The router answers a ping on the wire again.|路由器經網線有返 ping 回應。'],
  ['Internet up|互聯網返嚟', 'globe', '1:40', '1:36', 'The provider handed out an address.|供應商派咗地址。'],
  ['Wi-Fi up|Wi-Fi 返嚟', 'wifi', '2:10', '2:05', 'All three bands are broadcasting.|三個頻段都廣播緊。'],
  ['Devices back|裝置返齊', 'laptop', '3:00', '2:51', '31 of 31 devices rejoined. Settings compared: all 412 match.|31 部裝置全部連返。設定比對：412 項全部一樣。']
];
const RDEVS = [['Pat-Laptop', 1], ['Home-NAS', 1], ['Office-Printer', 1], ['Game-Console', 0], ['Living-TV', 0], ['Pixel-9', 0], ['Alex-Tablet', 0], ['Door-Camera', 0], ['Kitchen-Speaker', 0], ['Hall-Thermostat', 0], ['Upstairs node|樓上節點', 0], ['Garage node|車房節點', 0]];
function rebootLogic(h) {
  const { T, V, set, D } = h; const sp = (s) => { const q = String(s).split('|'); return T(q[0], q[1] === undefined ? q[0] : q[1]); };
  const R = D.x.r, n = R.length, step = V._s ?? 4; const SEC = [0, 2, 9, 48, 96, 125, 171]; const now = SEC[step];
  const backN = [12, 3, 3, 3, 3, 8, 12][step];
  return { step, done: step >= n - 1, running: step < n - 1, elapsed: R[step][3], fill: '--p:' + (step / (n - 1) * 100).toFixed(1) + '%',
    marks: R.map((m, i) => ({ label: sp(m[0]), d: m[1], cls: 'mk' + (i < step ? ' done' : i === step ? ' now' : ''), style: '--x:' + (i / (n - 1) * 100).toFixed(1) + '%;--k:' + i })),
    events: R.map((m, i) => ({ title: sp(m[0]), det: sp(m[4]), exp: m[2], act: i <= step ? m[3] : '', has: i <= step, cls: 'te' + (i < step ? ' done' : i === step ? ' now' : ' pend'), style: '--j:' + i, tag: i < step ? T('On time', '準時') : i === step ? T('Now', '而家') : T('Expected', '預計') + ' ' + m[2], tagCls: i < step ? 'tag good' : i === step ? 'tag pri live' : 'tag' })),
    devs: D.x.d.map((d, i) => { const back = d[1] ? true : i < backN; return { name: sp(d[0]), cls: back ? 'tag good' : 'tag', style: back ? '' : 'opacity:.45', word: d[1] ? T('wired', '有線') : back ? T('back', '返咗') : T('away', '未返') }; }), backN: [31, 3, 3, 3, 3, 19, 31][step],
    pings: Array.from({ length: 44 }, (_, c) => { const t = c * 4; const fut = t > now; const lost = t >= 2 && t < 48; return { cls: fut ? '' : lost ? 'gap' : 'ok', style: '--k:' + c + ';--b:' + (fut ? 8 : lost ? 20 : 70 + (c * 7 % 25)) + '%' + (fut ? ';opacity:.3' : '') }; }),
    next: () => set({ _s: Math.min(n - 1, step + 1) }), reset: () => set({ _s: 0 }), headline: step >= n - 1 ? T('Back in 2 min 51 s. Everything returned.', '2 分 51 秒返嚟。樣樣都返齊。') : T('The router is restarting. This is what it is doing.', '路由器重啟緊。佢而家做緊呢啲嘢。'), madNow: [3, 3, 3, 3, 2, 1, 0][step] };
}

function houseLogic(h) {
  const { T, V, set, canWrite } = h;
  const mx = V.mxlv ?? 1, pr = V._pr ?? 3;
  const TXT = [T('Nothing he could notice runs while he is online. Even a two-second blip waits until he is away or asleep.', '佢在線嗰陣，佢察覺到嘅嘢一律唔行。就算斷兩秒都要等佢出咗街或者瞓咗。'), T('Blips are fine. Anything that drops him for more than five seconds waits, or asks you first.', '斷一下冇問題。會斷佢超過五秒嘅嘢就要等，或者先問你。'), T('Short drops are fine. Only cuts of whole minutes bring up the full-screen warning.', '短暫斷線冇問題。要斷成幾分鐘先會出全螢幕警告。'), T('Anything goes. The Level 3 warning still appears, but it no longer holds the action back.', '乜都得。第 3 級警告照出，不過唔會再攔住個動作。')];
  const PR = [[T('Home', '喺屋企'), 'tag good live'], [T('Away', '出咗街'), 'tag'], [T('Asleep', '瞓咗'), 'tag pri'], [T('In a match', '打緊比賽'), 'tag bad live']];
  return { mx, mxText: TXT[mx], mxName: T('Level ' + mx, '第 ' + mx + ' 級'),
    levels: [0, 1, 2, 3].map(i => ({ label: String(i), pressed: mx === i ? 'true' : 'false', pick: () => { if (canWrite) set({ mxlv: i }); } })),
    bars: [0, 1, 2].map(k => ({ cls: (k < mx ? 'on' : '') + (k === mx - 1 ? ' top' : ''), style: '--k:' + k })),
    pres: PR.map((p, i) => ({ label: p[0], pressed: pr === i ? 'true' : 'false', pick: () => set({ _pr: i }) })), prLabel: PR[pr][0], prCls: PR[pr][1], gaming: pr === 3, notGaming: pr !== 3,
    nowLv: [1, 0, 0, 3][pr], nowTxt: T('Level ' + [1, 0, 0, 3][pr] + ' for a restart right now', '而家重啟嘅話係第 ' + [1, 0, 0, 3][pr] + ' 級'), nowBars: [0, 1, 2].map(k => ({ cls: (k < [1, 0, 0, 3][pr] ? 'on' : '') + (k === [1, 0, 0, 3][pr] - 1 ? ' top' : ''), style: '--k:' + k })),
    doing: [T('Watching video on Alex-Tablet', '用 Alex-Tablet 睇緊片'), T('Phone left the Wi-Fi 40 minutes ago', '部電話 40 分鐘前離開咗 Wi-Fi'), T('Bedroom lights off since 23:40', '房燈 23:40 熄咗'), T('34 minutes into a ranked match on Game-Console', '用 Game-Console 打排位賽打咗 34 分鐘')][pr] };
}

// [device, person, icon, download per period, upload per period]; periods: now (Mbps), today, 7 days, 30 days (GB)
const USE = [
  ['Game-Console', 'Alex', 'game', [38, 46, 212, 640], [4.2, 3.1, 18, 61]],
  ['Living-TV', 'Everyone|全屋', 'tv', [24, 31, 240, 980], [0.6, 0.4, 3, 11]],
  ['Pat-Laptop', 'Pat', 'laptop', [12, 9.4, 88, 310], [9.5, 14, 66, 150]],
  ['Home-NAS', 'Pat', 'server', [1.1, 2.2, 20, 74], [22, 38, 260, 720]],
  ['Door-Camera', 'Everyone|全屋', 'cam', [0.2, 0.3, 2, 8], [3.8, 9.6, 67, 288]],
  ['Alex-Tablet', 'Alex', 'phone', [6.4, 5.8, 51, 190], [0.9, 0.7, 5, 19]],
  ['Pixel-9', 'Pat', 'phone', [2.3, 3.9, 30, 122], [1.2, 2.4, 14, 52]]
];
function useLogic(h) {
  const { T, V, set, canWrite, D } = h; const sp = (s) => { const q = String(s).split('|'); return T(q[0], q[1] === undefined ? q[0] : q[1]); };
  const tab = V._tab ?? 0, per = V._per ?? 1, dir = V._dir ?? 0; const lim = V.lim || '0000000';
  const U = per === 0 ? 'Mbps' : 'GB'; const fmt = (v) => (v >= 100 ? String(Math.round(v)) : v.toFixed(1)) + ' ' + U;
  const rows = D.x.map((d, i) => ({ i, name: d[0], who: sp(d[1]), d: d[2], dn: d[3][per], up: d[4][per] }));
  const mk = (key, cls) => { const list = rows.slice().sort((a, b) => key(b) - key(a)); const top = key(list[0]) || 1; return list.map((r, j) => { const li = lim[r.i] === '1'; return { rk: j + 1, name: r.name, who: r.who, d: r.d, amt: fmt(key(r)), num: key(r), split: '↓ ' + fmt(r.dn) + ' · ↑ ' + fmt(r.up), style: '--j:' + j + ';--b:' + Math.max(5, key(r) / top * 100).toFixed(0) + '%', cls: 'lbr' + cls, limited: li, free: !li, limLabel: li ? T('Limit queued', '限速已排隊') : T('Slow down', '限速'), limit: () => { if (canWrite) set({ lim: lim.slice(0, r.i) + (li ? '0' : '1') + lim.slice(r.i + 1) }); } }; }); };
  const total = mk(r => r.dn + r.up, ''), downs = mk(r => r.dn, ''), ups = mk(r => r.up, ' up');
  const lead = tab === 0 ? total : dir === 0 ? downs : ups;
  const pod = [1, 0, 2].map((ix, k) => ({ rk: ix + 1, name: lead[ix].name, who: lead[ix].who, d: lead[ix].d, amt: lead[ix].amt, cls: 'pod' + (ix === 0 ? ' p1' : ''), style: '--h:' + [250, 320, 205][k] + 'px;--k:' + [1, 0, 2][k], first: ix === 0 }));
  const ones = lim.split('').filter(c => c === '1').length; h.extraPend = ones - (V.lim ? 1 : 0);
  const PER = [T('Right now', '而家'), T('Today', '今日'), T('7 days', '7 日'), T('30 days', '30 日')];
  const verb = tab === 0 ? T('is using the most', '用得最多') : dir === 0 ? T('is downloading the most', '下載得最多') : T('is uploading the most', '上載得最多');
  const sum = lead.reduce((a, r) => a + r.num, 0);
  return { total: total.slice(0, 6), downs: downs.slice(0, 5), ups: ups.slice(0, 5), pod, tab0: tab === 0, tab1: tab === 1, tabIdx: tab,
    tabs: [T('Who\'s using the most', '邊個用得最多'), T('Who\'s uploading or downloading the most', '邊個上載或者下載得最多')].map((label, i) => ({ label, sel: tab === i ? 'true' : 'false', pick: () => set({ _tab: i }) })),
    title: lead[0].name + ' ' + verb, kick: PER[per] + ' · ' + lead[0].who, leadAmt: lead[0].amt, share: Math.round(lead[0].num / sum * 100), shareTxt: Math.round(lead[0].num / sum * 100) + '%',
    topDown: downs[0].name, topUp: ups[0].name, topDownAmt: downs[0].amt, topUpAmt: ups[0].amt, unit: U, perName: PER[per] };
}

const DAYS = ['Mon|星期一', 'Tue|星期二', 'Wed|星期三', 'Thu|星期四', 'Fri|星期五', 'Sat|星期六', 'Sun|星期日'];
const bitsOf = (fn) => DAYS.map((_, d) => Array.from({ length: 24 }, (_2, hh) => fn(d, hh) ? '1' : '0').join('')).join('');

export const B7 = [
  S('MissileLaunch', 'Reboot launch sequence|重啟發射程序', 'danger', 'reboot', 'Launch pad,Checklist,The show|發射台,檢查表,演出', {
    name: 'Reboot missile launch sequence', h: 1620, logic: launchLogic, pend: 0,
    st: { empty: ['rocket', 'The pad is empty|發射台係空嘅', 'A restart arrives here after four keys are turned. Nothing is armed.|扭咗四條鎖匙之後，重啟會嚟呢度。而家冇嘢上膛。', 'Go to the four keys|去四條鎖匙'], ok: ['The router is back|路由器返嚟喇', 'Back online 2 min 51 s after lift-off. All 31 devices rejoined.|升空後 2 分 51 秒返返嚟。31 部裝置全部連返。'], no: ['Launch scrubbed|發射取消', 'This computer left the wire one second before zero, so the count stopped itself. Nothing was sent.|呢部電腦喺零之前一秒離開咗網線，所以倒數自己停咗。乜都冇送出。'] },
    shows: 'Restarting the router, staged as a launch so that it is impossible to do absent-mindedly: a night-sky launch pad with the rocket on it, a go or hold checklist, a ten-second count with Abort in reach the whole time, lift-off when the command is really sent, and then a hand-over to the live reboot timeline. Below: the sequence, what is actually sent, abort rules and how to switch the show off. The target panel carries the short line that the owner can still do it.',
    tryIt: 'Abort (the pad says nothing was sent), Reset, Start the count (flames and smoke start, the count runs), Launch now (lift-off: the rocket climbs, the tower falls away, the scene shakes), Watch the reboot live; Tweaks > motion calm (a still pad with a plain 10), role operator (owner only), stage success and failure, lang.',
    real: 'the reboot command behind the two-key confirmation.', unbuilt: 'The launch pad, the checklist, the count with abort and the hand-over to the timeline are design only.',
    dram: 'Stars twinkle; during the count the engine flickers, smoke billows and the rocket trembles while the number counts down from ten; at lift-off the flame triples, the rocket climbs, the tower swings away and the whole scene shakes; the launch action is the one filled button.',
    build: (C) => `<section class="{{x.skyCls}}" style="--i:0" aria-label="Launch pad|發射台">${stars}<div class="hud"><div class="glass"><div class="kick">${ic('target', 16, 2.2)}Target|目標</div><div class="t1" style="font-size:20px;margin-top:4px">RT-AX86U · Maple-Home</div><div class="t2 mono">RT-AX86U:/jffs# reboot</div><div class="rowx" style="margin-top:8px">${C.tag('Four keys turned|四條鎖匙已扭', 'good')}${C.tag('Level 1 now|而家第 1 級')}</div>${ctlS()}</div><div class="glass" style="text-align:right;min-width:280px"><div class="kick" style="justify-content:flex-end">{{x.status}}</div><div class="cdbig"><sc-if value="{{x.hold}}" hint-placeholder-val="{{ false }}">10</sc-if><sc-if value="{{x.counting}}" hint-placeholder-val="{{ true }}"><span class="cd10" aria-label="10"></span><span class="cds">10</span></sc-if><sc-if value="{{x.gone}}" hint-placeholder-val="{{ false }}">0</sc-if><sc-if value="{{x.aborted}}" hint-placeholder-val="{{ false }}">${ic('x', 150, 2.4)}</sc-if></div><div class="t2">T minus, in seconds|倒數秒數</div></div></div><div class="mid"><sc-for list="{{x.checks}}" as="ck" hint-placeholder-count="5"><div class="{{ck.cls}}" style="{{ck.style}}"><span>{{ck.label}}</span><b>{{ck.word}}</b></div></sc-for></div><span class="tower" aria-hidden="true"></span><div class="rocket" aria-hidden="true">${rocket}<span class="flame"></span></div><span class="smoke" aria-hidden="true">${[-70, -30, 10, 50, 90].map((x, i) => `<i style="--x:${x}px;--d:${(i * 0.23).toFixed(2)}s"></i>`).join('')}</span><div class="pad"></div><div class="ctl"><sc-if value="{{x.hold}}" hint-placeholder-val="{{ false }}"><button class="btn wh hot dr w" onClick="{{x.start}}">${ic('play', 20)}<span>Start the count|開始倒數</span></button></sc-if><sc-if value="{{x.counting}}" hint-placeholder-val="{{ true }}"><button class="btn dng hot dr w" onClick="{{x.launch}}">${ic('rocket', 20)}<span>Launch now|即刻發射</span></button></sc-if><sc-if value="{{x.canAbort}}" hint-placeholder-val="{{ true }}"><button class="btn wh" onClick="{{x.abort}}">${ic('stop', 20)}<span>Abort|中止</span></button></sc-if><sc-if value="{{x.gone}}" hint-placeholder-val="{{ false }}"><a class="btn wh hot dr" href="RebootTimeline.dc.html">${ic('history', 20)}<span>Watch the reboot live|睇即時重啟</span></a></sc-if><sc-if value="{{x.canReset}}" hint-placeholder-val="{{ false }}"><button class="btn gh" onClick="{{x.reset}}">${ic('refresh', 20)}<span>Reset the pad|重設發射台</span></button></sc-if></div></section>`
      + C.bento(
        C.tile('12', { title: 'The sequence|成個程序', ic: 'route' }, `<div class="pipe" role="list">${['Four keys|四條鎖匙', 'Go or hold|可以定要等', 'Ten-second count|十秒倒數', 'Lift-off: command sent|升空：指令送出', 'Live reboot timeline|即時重啟時間線'].map((s, i) => `${i ? `<span class="pc ${i < 2 ? 'done' : i === 2 ? 'now' : ''}"></span>` : ''}<span class="ps ${i < 2 ? 'done' : i === 2 ? 'now' : ''}" role="listitem"><span class="pn">${i < 2 ? ic('check', 20, 2.6) : i + 1}</span>${C.L(s)}</span>`).join('')}</div>`),
        C.tile('5', { title: 'What lift-off really sends|升空實際送出乜', ic: 'term' }, C.term([['RT-AX86U:/jffs# sync', 'hl'], ['RT-AX86U:/jffs# reboot', 'hl'], ['The system is going down NOW!', 'er'], ['Connection to RT-AX86U closed by remote host.', 'dm'], ['', 'cur']]) + `<div class="sub">One command. Everything on the pad above is there so that you send it on purpose.|就係一條指令。上面成個發射台，都係為咗令你係有心先送出。</div>`),
        C.tile('4', { title: 'Abort rules|中止規則', ic: 'stop', tone: 'ter', shape: 'burst' }, C.rows([['stop', 'Abort works until zero|零之前都中止得', 'One click, no confirmation|㩒一下，唔使確認'], ['usb', 'The count stops by itself|倒數會自己停', 'If this computer leaves the wire or a key expires|如果呢部電腦離開網線，或者有鎖匙過期'], ['x', 'After zero there is no abort|過咗零就中止唔到', 'The app says so instead of pretending|應用程式會講明，唔會扮得']])),
        C.tile('3', { title: 'The show|演出', ic: 'sliders', tone: 'pri' }, C.fld('Count from|由幾多開始數', C.step('mlc', 10, 5, 30, 5, 's|秒', 'Seconds to count|倒數幾多秒')) + C.fld('Sound|聲音', C.sw('_mls', 1, 'Sound|聲音')) + C.fld('Skip the show|跳過演出', C.sw('_mlk', 0, 'Skip the show|跳過演出'), 'A plain dialog. The keys still apply.|用普通對話框。鎖匙照樣要扭。'))
      ) + C.dock()
  }),
  S('RebootTimeline', 'Live reboot timeline|即時重啟時間線', 'danger', 'reboot', 'Live,Devices,Last five restarts|即時,裝置,最近五次重啟', {
    h: 1760, data: { r: REBOOT.map(r => [r[0], IC[r[1]], r[2], r[3], r[4]]), d: RDEVS }, logic: rebootLogic, pend: 0,
    st: { empty: ['history', 'No restart in progress|冇重啟進行緊', 'When the router restarts, this page follows it second by second until every device is back.|路由器重啟嗰陣，呢頁會逐秒跟住，直到所有裝置返齊。', 'Show the last restart|睇上一次重啟'], ok: ['Back in 2 min 51 s|2 分 51 秒返嚟', 'Nine seconds faster than expected. All 31 devices rejoined and all 412 settings match.|比預期快九秒。31 部裝置全部連返，412 項設定全部一樣。'], no: ['Not back after 5 minutes|5 分鐘都未返', 'The router answers on the wire but the internet light is off. The provider may be slow to hand out an address; the app keeps watching.|路由器經網線有回應，但互聯網燈熄咗。供應商可能派地址派得慢；應用程式會繼續睇住。'] },
    shows: 'What happens after lift-off, live: a hero with the elapsed time and a seven-point timeline whose marker travels as each stage is seen (command sent, SSH closed, radios down, system starting, internet up, Wi-Fi up, devices back), a ping strip that turns red while the router is silent, each stage with its expected and actual time, the devices rejoining one by one, how the brother level cools as things return, and what the app does if the router does not come back.',
    tryIt: 'Next stage (the marker travels, the ping strip grows, devices turn green, the level cools), Replay from the start, Tweaks > stage success and failure (not back after 5 minutes), motion calm, role viewer (can watch), lang.',
    real: 'nothing yet: today the app simply loses its connection during a restart.', unbuilt: 'Listening for the router during a restart, the timeline, the ping strip and the rejoin list are design only.',
    dram: 'The timeline head pulses and travels with a spring; stage markers pop in and the current one grows; ping bars rise one by one; the current stage row pulses; the elapsed number counts; the meter bar flickers while the level is high.',
    build: (C) => C.hero({ one: 1, kick: 'Lift-off was at 14:22:07|14:22:07 升空', ic: 'rocket', title: '{{x.headline}}', acts: `<sc-if value="{{x.running}}" hint-placeholder-val="{{ true }}">${C.btn('Next stage (demo)|下一階段（示範）', { k: 'wh', hot: 1, ic: 'play', f: 'x.next', w: false })}</sc-if><sc-if value="{{x.done}}" hint-placeholder-val="{{ false }}">${C.btn('Finish|完成', { k: 'wh', hot: 1, ic: 'check', f: 'f.st_success', w: false })}</sc-if>` + C.btn('Replay from the start|由頭重播', { k: 'gh', ic: 'refresh', f: 'x.reset', w: false }), viz: '' })
      .replace('<div class="acts">', `<div class="rowx" style="gap:44px;align-items:flex-end;flex-wrap:nowrap"><div style="flex:none"><div class="cdbig" style="font-size:124px">{{x.elapsed}}</div><div class="t2">minutes : seconds since lift-off|升空後 分 : 秒</div></div><div class="grow"><div class="htl" style="--p:0%"><span class="trk"></span><span class="fil" style="{{x.fill}}"></span><sc-for list="{{x.marks}}" as="mk" hint-placeholder-count="7"><span class="{{mk.cls}}" style="{{mk.style}}">${svgd('mk.d', 20)}<span>{{mk.label}}</span></span></sc-for></div></div></div><div class="acts">`)
      + C.bento(
        C.tile('12', { title: 'Is it answering|有冇回應', ic: 'pulse', tone: 'gl', tag: C.tag('One ping every 4 seconds|每 4 秒 ping 一次') }, `<div class="tones" style="--h:90px" role="img" aria-label="Ping replies over time: tall is a reply, short red is silence|ping 回應：高嘅係有回應，矮嘅紅色係冇聲"><sc-for list="{{x.pings}}" as="pg" hint-placeholder-count="44"><i class="{{pg.cls}}" style="{{pg.style}}"></i></sc-for></div><div class="axis"><span>0:00</span><span>1:00</span><span>2:00</span><span>2:56</span></div>`),
        C.tile('7 r2', { title: 'Stage by stage|逐個階段', ic: 'history', tag: C.tag('Live|即時', 'good live') }, `<div class="tl"><sc-for list="{{x.events}}" as="ev" hint-placeholder-count="7"><div class="{{ev.cls}}" style="{{ev.style}}"><div class="grow"><div class="t1">{{ev.title}}</div><div class="t2">{{ev.det}}</div></div><sc-if value="{{ev.has}}" hint-placeholder-val="{{ true }}"><span class="tm">{{ev.act}}</span></sc-if><span class="{{ev.tagCls}}">{{ev.tag}}</span></div></sc-for></div>`),
        C.tile('5', { title: 'Devices coming back|裝置返嚟', ic: 'laptop', tag: `<span class="tag pri">{{x.backN}} / 31</span>` }, `<div class="chips"><sc-for list="{{x.devs}}" as="dv" hint-placeholder-count="12"><span class="{{dv.cls}}" style="{{dv.style}}">{{dv.name}} · {{dv.word}}</span></sc-for></div><div class="sub">Wired devices never left. The mesh nodes come back last.|有線裝置由頭到尾都喺度。Mesh 節點最後先返。</div>`),
        C.tile('5', { title: 'Brother level, cooling|阿哥火氣，慢慢降', ic: 'face', tone: 'ink' }, `<div class="rowx" style="gap:18px"><span class="lvl sh-cookie">{{x.madNow}}</span><div class="grow"><div class="t1">Alex was warned five minutes before|五分鐘前通知咗 Alex</div><div class="t2">His match ended at 14:21. He was between rounds at lift-off.|佢場比賽 14:21 完咗。升空嗰陣佢啱啱喺兩局之間。</div></div></div>`),
        C.tile('6', { title: 'If it does not come back|如果返唔返嚟', ic: 'alert', tone: 'ter', shape: 'burst' }, C.rows([['clock', 'After 5 minutes: keep listening, say so|5 分鐘後：繼續聽，並講明', 'No false alarm at the first late second|遲一秒唔會亂響警報'], ['usb', 'After 10 minutes: show the rescue steps|10 分鐘後：顯示救援步驟', 'Power off and on, then rescue mode|熄機再開，之後救援模式'], ['backup', 'Your settings are safe on this computer|設定安全噉留喺呢部電腦', 'Backed up at 14:21|14:21 備份咗']])),
        C.tile('6', { title: 'Last five restarts|最近五次重啟', ic: 'list' }, C.bars([86, 92, 80, 100, 84], 110) + `<div class="axis"><span>2:54</span><span>3:06</span><span>2:42</span><span>3:22</span><span>2:51</span></div><div class="sub">Each bar is one restart. The tall one was a firmware update.|每條係一次重啟。最高嗰條係升韌體。</div>`)
      )
  }),
  S('Leaderboard', 'Who\'s using the most|邊個用得最多', 'household', 'leaderboard', 'Using the most,Uploading or downloading|用得最多,上載或者下載', {
    h: 1720, data: USE.map(u => [u[0], u[1], IC[u[2]], u[3], u[4]]), logic: useLogic, pend: 0,
    st: { empty: ['crown', 'No traffic counted yet|未計到流量', 'Counting starts when traffic statistics are switched on. The first hour is enough for a ranking.|開咗流量統計就開始計。頭一個鐘已經夠排名。', 'Switch on counting|開始計'], ok: ['Limit applied|已限速', 'Game-Console is held to 20 Mbps down until 23:00. The change is in history.|Game-Console 下載限喺 20 Mbps，直到 23:00。變更已經記入記錄。'], no: ['Could not read the counters|讀唔到計數器', 'Traffic statistics are switched off on the router, so there is nothing to rank. Switch them on in Traffic priority.|路由器閂咗流量統計，所以冇嘢可以排。請去流量優先度開返。'] },
    shows: 'A leaderboard of who is using the connection, with two tabs. "Who\'s using the most" ranks devices by download plus upload on a podium and a bar list. "Who\'s uploading or downloading the most" splits the two directions: a Downloading or Uploading switch re-ranks the podium, and two lists sit side by side, because the device that uploads the most (a camera, a backup) is rarely the one that downloads the most. Period buttons cover right now, today, 7 days and 30 days, and any row can be slowed down.',
    tryIt: 'the two tabs (the indicator springs across and the page changes), Downloading and Uploading on the second tab (the podium and the headline change), the period buttons (Right now switches to Mbps and reorders), Slow down on a row (it queues a limit into pending changes), Tweaks > role viewer, stage failure, lang.',
    real: 'the device list; the router already keeps per-device traffic counters when statistics are on.', unbuilt: 'The ranking, both tabs, the periods and the one-tap limit are design only.',
    dram: 'Podium columns grow from the floor in order of rank and the crown bobs over first place; bar fills sweep out behind each row; the tab indicator springs across; the hero number counts up.',
    build: (C) => {
      const row = (list, extra = '') => `<div class="rows"><sc-for list="{{x.${list}}}" as="lr" hint-placeholder-count="5"><div class="{{lr.cls}}" style="{{lr.style}}"><span class="rk">{{lr.rk}}</span><span class="av">${svgd('lr.d')}</span><span><span class="t1" style="display:block">{{lr.name}}</span><span class="t2" style="display:block">{{lr.who}}${extra}</span></span><span class="rowx" style="flex-wrap:nowrap"><span class="amt">{{lr.amt}}</span><button class="btn out sm w" aria-pressed="{{lr.limited}}" onClick="{{lr.limit}}"><span>{{lr.limLabel}}</span></button></span></div></sc-for></div>`;
      return C.hero({ kick: '{{x.kick}}', ic: 'crown', title: '{{x.title}}', sub: 'Ranked from the counters the router already keeps for each device. Nothing about what the traffic contained is read.|用路由器本身幫每部裝置記低嘅計數器排名。流量入面有乜內容一概唔會讀。', chips: ['{{x.leadAmt}}', `<span>{{x.shareTxt}} ${C.L('of the whole house|佔全屋')}</span>`], acts: C.seg('_per', ['Right now|而家', 'Today|今日', '7 days|7 日', '30 days|30 日'], 1, 'Period|時段') + `<sc-if value="{{x.tab1}}" hint-placeholder-val="{{ false }}">${C.seg('_dir', ['Downloading|下載', 'Uploading|上載'], 0, 'Direction|方向')}</sc-if>`, viz: `<div class="podium"><sc-for list="{{x.pod}}" as="pd" hint-placeholder-count="3"><div class="{{pd.cls}}" style="{{pd.style}}"><sc-if value="{{pd.first}}" hint-placeholder-val="{{ false }}"><span class="crown dr">${ic('crown', 34, 2.2)}</span></sc-if><span class="rk">{{pd.rk}}</span><span class="av">${svgd('pd.d')}</span><span class="t1">{{pd.name}}</span><span class="t2" style="color:inherit;opacity:.8">{{pd.who}}</span><span class="t1" style="font-size:18px;margin-top:auto">{{pd.amt}}</span></div></sc-for></div>` })
        + `<div class="btabs rise" role="tablist" aria-label="Leaderboard|排行榜" style="--cnt:2;--idx:{{x.tabIdx}};--i:1"><i class="ind"></i><sc-for list="{{x.tabs}}" as="tb" hint-placeholder-count="2"><button role="tab" aria-selected="{{tb.sel}}" onClick="{{tb.pick}}">{{tb.label}}</button></sc-for></div>`
        + `<sc-if value="{{x.tab0}}" hint-placeholder-val="{{ true }}">` + C.bento(
          C.tile('8 r2', { title: 'Download plus upload|下載加上載', ic: 'crown', tag: `<span class="tag pri">{{x.perName}}</span>` }, row('total', ' · {{lr.split}}')),
          C.tile('4', { title: 'By person|按人計', ic: 'users', tone: 'pri' }, C.hbars([['Alex', 92, '52%'], ['Everyone|全屋', 58, '27%'], ['Pat', 44, '21%']]) + `<div class="sub">Devices that belong to nobody count for the whole house.|冇主嘅裝置當全屋。</div>`),
          C.tile('4', { title: 'The leader\'s share|第一名佔幾多', ic: 'gauge', tone: 'ink' }, `<div class="rowx" style="justify-content:center"><div class="gauge" style="--s:170px;--p:{{x.share}}" role="img" aria-label="{{x.shareTxt}}"><svg viewBox="0 0 100 100"><circle class="trk" cx="50" cy="50" r="42" pathLength="100"/><circle class="val" cx="50" cy="50" r="42" pathLength="100" stroke="#fff"/></svg><div class="gc"><span class="disp s">{{x.shareTxt}}</span><small>${C.L('of everything|佔全部')}</small></div></div></div>`),
          C.tile('7', { title: 'When the house is busy|間屋幾時最忙', ic: 'clock' }, C.area(wave(2, 24, 10, 90), { h: 150, b: wave(6, 24, 4, 40), label: 'Download and upload over the day|全日下載同上載', axis: ['00:00', '06:00', '12:00', '18:00', '23:00'] })),
          C.tile('5', { title: 'What it was|用咗喺乜度', ic: 'layers', tone: 'ter' }, C.hbars([['Video|影片', 88, '41%'], ['Games|遊戲', 61, '28%'], ['Backups|備份', 34, '16%'], ['Calls|通話', 19, '9%'], ['Everything else|其他', 13, '6%']]))
        ) + `</sc-if><sc-if value="{{x.tab1}}" hint-placeholder-val="{{ false }}">` + C.bento(
          C.tile('6', { title: 'Downloading the most|下載得最多', ic: 'download', tag: `<span class="tag pri">{{x.topDown}} · {{x.topDownAmt}}</span>` }, row('downs')),
          C.tile('6', { title: 'Uploading the most|上載得最多', ic: 'upload', tag: `<span class="tag ter">{{x.topUp}} · {{x.topUpAmt}}</span>` }, row('ups')),
          C.tile('7', { title: 'Down and up, side by side|下載同上載，並排睇', ic: 'pulse', tone: 'gl' }, C.area(wave(2, 24, 10, 90), { h: 150, b: wave(9, 24, 20, 70), label: 'Download and upload over the day|全日下載同上載', axis: ['00:00', '06:00', '12:00', '18:00', '23:00'] }) + `<div class="lg"><span><i style="background:var(--primary)"></i>${C.L('Download|下載')}</span><span><i style="background:var(--tertiary)"></i>${C.L('Upload|上載')}</span></div>`),
          C.tile('5', { title: 'Why uploads get their own list|點解上載要另外排', ic: 'help', tone: 'ter', shape: 'flower' }, `<div class="sub">Upload is usually the narrow direction. One camera or one backup can fill it and make every call in the house stutter, while barely showing in the download ranking.|上載通常係窄嗰邊。一個鏡頭或者一個備份就可以塞爆，搞到全屋通話窒吓窒吓，但喺下載排名度幾乎睇唔到。</div>` + C.rows([['cam', 'Door-Camera uploads all day|Door-Camera 成日上載', 'Small but constant|細但係唔停'], ['server', 'Home-NAS backs up at 02:00|Home-NAS 02:00 備份', 'Large, but asleep hours|大，但係瞓覺時間']]))
        ) + `</sc-if>` + C.dock();
    }
  })
];
