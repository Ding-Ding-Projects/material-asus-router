// Level 4, shared: the five levels as one list, and the scene for a change that
// does not heal by itself. The scene is used full screen (Level4), inside the
// warning board (BrotherMad) and on two phone boards. Styles are in theme6.mjs.
import { ic } from './kit.mjs';
import { PICK, duo, onlyIf, mu, think, ASKS, atWork } from './words.mjs';

// [number, name, icon, meaning, [[icon, what is asked]], [[setting or action, note]]]
export const LEVELS = [
  [0, 'Nobody notices|冇人察覺', 'check', 'No device loses anything.|冇裝置會受影響。', [['check', 'Nothing. It is written.|唔使問，直接寫入。']], [['Status lights|狀態燈', ''], ['Device names|裝置名', ''], ['Lock an address|鎖定地址', ''], ['Firewall log level|防火牆記錄級別', ''], ['Roaming threshold|漫遊門檻', ''], ['Guest isolation|訪客隔離', ''], ['Scheduled reports|定時報告', '']]],
  [1, 'A blip|窒一窒', 'info', 'A second or two, for one or two devices.|一兩部裝置窒一兩秒。', [['undo', 'Undo stays on screen|還原掣留喺畫面']], [['Guest network|訪客網絡', ''], ['Guest network name|訪客網絡名', ''], ['Automatic port opening|自動開端口', ''], ['Wi-Fi power|Wi-Fi 功率', ''], ['Pause one device|暫停一部裝置', ''], ['Traffic priority|流量優先', ''], ['DNS privacy|DNS 私隱', '']]],
  [2, 'Wi-Fi drops|Wi-Fi 會斷', 'alert', 'Everybody reconnects by themselves within a minute.|全部一分鐘內自己連返。', [['help', 'Two questions first|先問自己兩條'], ['clock', 'Wait for a gap, or now|等有空檔，或者而家'], ['shield', 'The guard, 60 seconds|守護 60 秒']], [['Channel and width|頻道同頻寬', ''], ['Transmit mode|無線電模式', ''], ['Radio on or off|無線電開關', ''], ['Restart a mesh node|重啟 mesh 節點', ''], ['Resync the line|重新同步條線', ''], ['Reconnect the internet|重新連接互聯網', ''], ['Radio schedule|無線電時間表', '']]],
  [3, 'Everything stops|樣樣停', 'flame', 'Off for minutes, then it all comes back.|斷幾分鐘，之後全部返嚟。', [['help', 'Three questions first|先問自己三條'], ['alert', 'The full-screen warning|全螢幕警告'], ['key', 'Two keys or four|兩條或者四條鎖匙'], ['timer', 'Key hold, 1.5 seconds|鎖匙撳 1.5 秒']], [['Restart the router|重啟路由器', ''], ['Write new firmware|寫入新韌體', ''], ["The router's own address|路由器自己嘅地址", ''], ['Restore a whole backup|還原成個備份', ''], ['Internet connection type|上網方式', ''], ['USB as internet|用 USB 上網', ''], ['VLAN layout|VLAN 編排', '']]],
  [4, 'Permanent|永久改動', 'lock', 'It does not come back by itself. Every device is rejoined by hand.|唔會自己返嚟。每部裝置都要自己連過。', [['help', 'Three questions first|先問自己三條'], ['user', 'The owner, always|一定要擁有人'], ['key', 'Four keys, always|一定要四條鎖匙'], ['timer', 'Key hold, 4 seconds|鎖匙撳 4 秒'], ['check', 'A fifth tick|第五個剔']], [['Main Wi-Fi name|主 Wi-Fi 名', ''], ['Hide the name|隱藏網絡名', ''], ['Main Wi-Fi password|主 Wi-Fi 密碼', ''], ['Wi-Fi security mode|Wi-Fi 保安模式', ''], ['Smart Connect|Smart Connect', ''], ['Operation mode|運作模式', ''], ['Remove an AiMesh node|移除 AiMesh 節點', ''], ['Erase or reset|清除或者重設', '']]]
];
export const FIFTH = 'I know this stays changed until somebody changes it back|我知道改咗就一直係咁，直到有人改返';

const ROOMS = [['Hall|玄關', [['cam', 'Door camera|門口鏡頭']]], ['Kitchen|廚房', [['speaker', 'Speaker|喇叭']]], ['Living room|客廳', [['tv', 'TV|電視'], ['game', 'Console|遊戲機']]], ['Study|書房', [['printer', 'Printer|打印機'], ['laptop', 'Laptop|手提電腦']]], ['Bedroom|睡房', [['phone', 'Phone|電話'], ['moon', 'Night light|夜燈']]]];
// [words, left %, top %, size, tilt, stamped]
const SAYS = [[PICK[4][0][0], 0, 5, 'b', -4, 0], [PICK[4][0][1], 25, 0, 'm', 2, 0], [PICK[4][0][5], 8, 28, 'l', -2, 1], [PICK[4][0][2], 42, 57, 'm', 3, 0], [PICK[4][0][3], 1, 67, 'b', -3, 0]];
const SAYW = [[PICK[4][1][0], 0, 2, 'l', -2, 1], [PICK[4][1][1], 44, 28, 'm', 2, 0], [PICK[4][1][2], 1, 47, 'b', -3, 0], [PICK[4][1][3], 50, 62, 'm', 3, 0], [PICK[4][1][4], 4, 78, 'm', -2, 0]];
const JOIN = [['12', 'phones, tablets and laptops|部電話、平板同電腦', 'two minutes each|每部兩分鐘'], ['6', 'TVs and consoles|部電視同遊戲機', 'one letter at a time, by remote|用遙控逐個字母揀'], ['8', 'plugs and lights|個插蘇同燈', 'each in its own app|逐個開自己嘅 app'], ['3', 'cameras|部鏡頭', 'bring a ladder|要搬梯'], ['2', 'printers|部打印機', 'allow an evening|預一晚']];

export const house4 = (C) => { let n = 0; return `<div class="h4" aria-hidden="true"><span class="h4roof"></span><div class="h4r rt"><span class="h4n on">${ic('wifi', 22)}</span><span class="h4ssid"><s>Harbour Home 5G</s><b>Maple Nest 5G</b></span></div>${ROOMS.map((r, i) => { const first = n; const d = r[1].map(q => `<span class="h4n" style="--k:${n++}">${ic(q[0], 20)}</span>`).join(''); return `<div class="h4r" style="--k:${n - 1};--f:${first}"><em>${C.L(r[0])}</em><span class="h4d">${d}</span></div>`; }).join('')}</div>`; };
const big4 = (C, l) => `<div class="tfb7" aria-hidden="true">${l.map((q, j) => `<i style="--j:${j}">${C.L(q)}</i>`).join('')}</div>`;
const stamp = (C) => `<span class="st4">${C.L('Made up|作嘅')}</span>`;
const pile4 = (C, list, cls = '') => `<div class="sy4p ${cls}">${list.map((b, k) => `<span class="b4 ${b[3]}${b[5] ? ' lie' : ''}" style="--x:${b[1]}%;--y:${b[2]}%;--r:${b[4]}deg;--k:${k}"><span>${C.L(b[0])}</span>${mu(C)}${b[5] ? stamp(C) : ''}</span>`).join('')}<small class="sy4n"><b>${C.L('And three more.|仲有三句。')}</b> ${C.L('The change history says three times in eleven months.|變更記錄話十一個月得三次。')}</small></div>`;
const says4 = (C, k) => onlyIf(k, 'words', `<section class="sy4"><header><span class="sy4f">${ic('face', 20)}</span><b>${C.L('Things he may make up|佢可能會作出嚟嘅嘢')}</b></header>${duo(k, pile4(C, SAYS), pile4(C, SAYW, 'wk7'))}</section>`, 1) + onlyIf(k, 'quiet', `<section class="sy4 hid7"><p>${C.L('The words are hidden. The warning is not.|啲字收埋咗，警告照出。')}</p><span>${C.L('He may still make something up.|佢照樣可能會作嘢。')}</span></section>`, 0);
const ledger4 = (C, kd = '') => `<section class="lg4"><header><b>${C.L('What stays changed|會一直改咗嘅嘢')}</b></header><div class="lg4n"><span class="old">Harbour Home 5G</span>${ic('arrow', 18)}<span class="new">Maple Nest 5G</span></div><div class="lg4h"><span class="disp">31</span><span>${C.L('devices to rejoin by hand|部裝置要人手連返')}</span></div>${kd}<ul>${JOIN.map((j, k) => `<li style="--k:${k}"><b>${j[0]}</b><span>${C.L(j[1])}</span><em>${C.L(j[2])}</em></li>`).join('')}</ul><div class="lg4u"><div><b>${ic('undo', 16, 2.2)}${C.L('Undo brings back|還原得返')}</b><span>${C.L('the old name and password, and every device that still remembers them|舊名同密碼，仲有未忘記佢哋嘅裝置')}</span></div><div class="no"><b>${ic('x', 16, 2.6)}${C.L('Undo does not bring back|還原唔返')}</b><span>${C.L('devices already moved to the new name, and the evening|已經搬咗過新名嘅裝置，同埋嗰一晚')}</span></div></div></section>`;
export const sb4 = `<div class="sb" aria-hidden="true"><span>19:49</span><span>${ic('wifi', 16, 2.4)}</span></div>`;

// o.k: where the logic lives ('x.l4'), or nothing for a still picture
export const scene4 = (C, o = {}) => {
  const L = C.L, k = o.k, on = (f) => k ? ` onClick="{{${k}.${f}}}"` : '';
  const when = (v, body, def) => k ? `<sc-if value="{{${k}.${v}}}" hint-placeholder-val="{{ ${def ? 'true' : 'false'} }}">${body}</sc-if>` : def ? body : '';
  return `<div class="l4 ${o.cls || ''} ${k ? `{{${k}.cls}}` : 'p5'}" role="alertdialog" aria-label="${L('Permanent, and he will make things up|永久改動，佢會作嘢鬧你')}">${o.phone ? sb4 : ''}
<header class="l4h"><div class="grow"><span class="l4k"><span class="l4b">4</span>${L('Level 4|第 4 級')}<span class="w7">${L('Change the main Wi-Fi name|改主 Wi-Fi 名')}</span>${atWork(C, k)}</span><h2>${k ? `{{${k}.head}}` : L('Permanent, and he will make things up|永久改動，佢會作嘢鬧你')}</h2><p>${k ? `{{${k}.sub}}` : L('This one does not heal by itself. The house keeps the new name until somebody changes it back.|呢個唔會自己好返。屋企會一直用新名，直到有人改返。')}</p></div></header>
${house4(C)}
${when('asks', think(C, k, 4), 1)}
<div class="l4m">${when('asks', duo(k, big4(C, ASKS[4][0]), big4(C, ASKS[4][1])), 1)}${when('angry', says4(C, k), 1)}${when('calm', `<section class="sy4 ok"><p>${L('Nobody had to make anything up.|冇人需要作嘢。')}</p><span>${L('The name, the password and all 31 devices are as they were.|個名、個密碼同 31 部裝置都同之前一樣。')}</span></section>`, 0)}${when('ledger', ledger4(C, k && o.phone ? `<button class="kd7"${on('flipKd')}>${ic('list', 18)}<span>{{${k}.kdTxt}}</span></button>` : ''), 1)}${when('next', `<section class="lg4 nx"><header><b>${L('Four keys, then a fifth tick|四條鎖匙，再加第五個剔')}</b></header><div class="nx4">${[1, 2, 3, 4].map(q => `<span style="--k:${q}">${ic('key', 26)}</span>`).join('')}<span class="t" style="--k:5">${ic('check', 26, 2.6)}</span></div><p>${L(FIFTH)}</p><a class="l4go" href="FourKey.dc.html">${ic('key', 20)}<span>${L('Open the four keys|打開四條鎖匙')}</span></a></section>`, 0)}</div>
<div class="l4a">${when('canBack', `<button class="l4out foc7" autofocus${on('back')}>${ic('back', 24)}<span>${L('Back out, keep the old name|退返出去，照用舊名')}</span></button>`, 1)}${when('canHold', `<button class="l4hold"${on('hold')}${k ? ` aria-disabled="{{${k}.locked}}"` : ''}><i class="hf4"></i><span>${k ? `{{${k}.holdTxt}}` : L('Hold 4 seconds to continue|撳住 4 秒繼續')}</span></button>`, 1)}${when('ended', `<button class="l4out"${on('again')}>${ic('refresh', 22)}<span>${L('Show it again|再睇一次')}</span></button>`, 0)}</div>
<span class="l4f">${k ? `{{${k}.note}}` : L('No household setting allows Level 4. Only the owner can go on.|冇任何屋企設定容許第 4 級。淨係擁有人先可以繼續。')}</span>${o.after || ''}</div>`;
};

// self-contained: it is written into each board as text
export function l4Logic(h) {
  const { V, T, canWrite, owner, self } = h; const st = V._l ?? 0, ok = canWrite && owner;
  const put = (o) => { const cur = (self.state || {}).v || {}; self.setState({ v: Object.assign({}, cur, o) }); };
  const later = (ms, from, o) => setTimeout(() => { const cur = (self.state || {}).v || {}; if ((cur._l ?? 0) === from) put(o); }, ms);
  const base = T('Permanent, and he will make things up', '永久改動，佢會作嘢鬧你'), s0 = T('This one does not heal by itself. The house keeps the new name until somebody changes it back.', '呢個唔會自己好返。屋企會一直用新名，直到有人改返。');
  const work = !!V._w, hide = !!V._nw;
  return { work, home: !work, words: !hide, quiet: hide, asks: st !== 4 && st !== 3, workP: work ? 'true' : 'false', hideP: hide ? 'true' : 'false', flipW: () => put({ _w: work ? 0 : 1 }), flipH: () => put({ _nw: hide ? 0 : 1 }), kdTxt: V._kd ? T('Back to the words', '返去啲字') : T('See the details', '睇詳情'), flipKd: () => put({ _kd: V._kd ? 0 : 1 }), cls: 'p' + st + (V._kd ? ' kd' : ''), head: [base, base, T('Keep holding, or let go to stop', '繼續撳住，放手就停'), T('Going on. Nothing is written yet.', '繼續。暫時乜都未寫入。'), T('Out. The house keeps its name.', '走咗。屋企照用舊名。'), base][st], sub: [s0, s0, T('Four seconds is long enough to walk over and ask.', '四秒，夠你行過去問一聲。'), T('The four keys are always asked, and then a fifth tick.', '四條鎖匙一定會問，之後仲有第五個剔。'), T('Nothing was written. Nobody noticed.', '乜都冇寫入，冇人發現。'), s0][st],
    angry: st !== 4, calm: st === 4, ledger: st !== 3 && st !== 4, next: st === 3, canBack: st !== 4, canHold: st < 3 || st === 5, ended: st === 4, locked: ok ? 'false' : 'true',
    holdTxt: !ok ? T('Only the owner can go on', '淨係擁有人先可以繼續') : st === 2 ? T('Keep holding', '繼續撳住') : T('Hold 4 seconds to continue', '撳住 4 秒繼續'),
    note: T('No household setting allows Level 4. Only the owner can go on.', '冇任何屋企設定容許第 4 級。淨係擁有人先可以繼續。'),
    hold: () => { if (!ok) return; if (st === 2) put({ _l: 1 }); else if (st !== 3 && st !== 4) { put({ _l: 2 }); later(4000, 2, { _l: 3 }); } }, back: () => put({ _l: 4 }), again: () => { put({ _l: 1 }); later(60, 1, { _l: 0 }); },
    pv: [0, 1, 2, 3, 4, 5].map(i => ({ pressed: st === i ? 'true' : 'false', go: () => put({ _l: i }) })), pvIdx: st };
}
export const both = (a, b) => ({ toString: () => `(h) => Object.assign((${a})(h), { l4: (${b})(h) })` });
