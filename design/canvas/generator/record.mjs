// The permanent brother record, shared by several boards: what is on it, the block
// "He will bring up" inside the warnings, the small Level 1 sheet, and the words of
// the strip and of the rows. Everything in the block really happened and says so;
// the made-up words keep their own stamp (words.mjs). Styles are in theme9.mjs.
import { mad } from './boards23.mjs';
import { ic } from './kit.mjs';
import { IC } from './icons.mjs';
import { ctlS, grain } from './boards20.mjs';

// [date, time, words, level, kind: i incident / c past change, setting, worlds it exists in, what he said]
// worlds: 0 peace, 1 war, 2 settling. A last 1 marks cleanliness; the rest is about the router
export const ENTRIES = [
  ['2026-11-30', '09:10', 'Wi-Fi password and security changed|改咗 Wi-Fi 密碼同保安模式', 4, 'c', 'Password|密碼', [0, 1, 2], ''],
  ['2026-11-29', '22:47', 'Wi-Fi dropped in the middle of his meeting|佢開緊會，Wi-Fi 斷咗', 2, 'i', 'Channel|頻道', [1], 'I was in front of six people.|我對住六個人㗎。'],
  ['2026-11-21', '20:14', 'Router restarted in the middle of a match|佢打緊排位，路由器重啟', 3, 'i', 'Restart|重啟', [1, 2], 'You could have waited eleven minutes.|你等多十一分鐘都得啦。'],
  ['2026-11-21', '20:14', 'Router restarted|重啟過路由器', 3, 'c', 'Restart|重啟', [0], ''],
  ['2026-11-12', '18:40', '5 GHz channel, 149 to 36|5 GHz 頻道，149 轉 36', 2, 'c', 'Channel|頻道', [0, 1, 2], ''],
  ['2026-10-08', '23:02', '5 GHz width, 40 to 80|5 GHz 頻寬，40 轉 80', 2, 'c', 'Width|頻寬', [0, 1, 2], ''],
  ['2026-08-17', '21:05', 'Main Wi-Fi name changed, 31 devices joined again by hand|改咗主 Wi-Fi 名，31 部裝置人手連返', 4, 'i', 'Network name|網絡名', [0, 1, 2], 'Ask before you rename the house.|改屋企個名之前問聲啦。'],
  ['2026-06-02', '19:30', 'Channel changed during his film|佢睇緊戲，轉咗頻道', 2, 'i', 'Channel|頻道', [0, 1, 2], 'It was the last ten minutes.|得返最後十分鐘咋。'],
  ['2026-05-03', '10:22', 'Main Wi-Fi name changed|改過主 Wi-Fi 名', 4, 'c', 'Network name|網絡名', [0, 1, 2], ''],
  ['2026-03-14', '18:05', 'The TV lost the internet|電視上唔到網', 1, 'm', '', [0, 1, 2], ''],
  ['2026-01-09', '21:48', 'Main Wi-Fi name changed|改過主 Wi-Fi 名', 4, 'c', 'Network name|網絡名', [0, 1, 2], ''],
  // cleanliness; the list is sorted by date on the board
  ['2026-07-09', '18:20', 'A grain of rice was turned around|有粒米調轉咗', 2, 'i', '', [0, 1, 2], 'I saw it from the door.|我喺門口都見到。', 1]
];

export const REALLY = 'Really happened|真係發生過';
export const really = (C) => `<i class="rh9">${C.L(REALLY)}</i>`;

// what the warnings bring up, the same setting first: [date, words, same setting]
export const BRING = {
  1: [['2026-10-19', 'Wi-Fi power, 100% to 80%|Wi-Fi 功率，100% 轉 80%', 1], ['2026-11-12', '5 GHz channel, 149 to 36|5 GHz 頻道，149 轉 36', 0]],
  2: [['2026-11-12', '5 GHz channel, 149 to 36|5 GHz 頻道，149 轉 36', 1], ['2026-06-02', 'Channel changed during his film|佢睇緊戲，轉咗頻道', 1], ['2026-11-21', 'Router restarted|重啟過路由器', 0]],
  3: [['2026-11-21', 'Router restarted|重啟過路由器', 1], ['2026-09-26', 'Restarted for new firmware|為咗新韌體重啟', 1], ['2026-08-17', 'Main Wi-Fi name changed|改過主 Wi-Fi 名', 0], ['2026-06-02', 'Channel changed during his film|佢睇緊戲，轉咗頻道', 0]],
  4: [['2026-08-17', 'Name changed, 31 devices joined by hand|改名，31 部裝置人手連返', 1], ['2026-05-03', 'Name changed|改過名', 1], ['2026-01-09', 'Name changed|改過名', 1], ['2026-11-30', 'Password and security changed|改過密碼同保安', 0], ['2026-11-21', 'Router restarted|重啟過路由器', 0]]
};
export const bring = (C, n, cls = '') => `<div class="bup9 u${n} ${cls}"><b>${ic('history', 18, 2.1)}${C.L('He will bring up|佢會翻舊帳')}</b>${grain(C)}${C.no23 ? '' : mad(C, n)}<div class="bul9">${BRING[n].map((e, j) => `<div class="bui9${e[2] ? ' same' : ''}" style="--j:${j}"><time>${e[0]}</time><span>${C.L(e[1])}</span>${e[2] ? `<small>${C.L('same setting|同一項')}</small>` : ''}${really(C)}</div>`).join('')}</div></div>`;

export const WAIT = 'Wait until nobody is on the Wi-Fi|等到冇人用 Wi-Fi 先';
export const BACK = 'Back out|退返出去';

// the Level 1 sheet of the Lots mode. o.k: where the logic lives, or nothing for a still
export const l1sheet = (C, o = {}) => { const L = C.L, on = (f) => o.k ? ` onClick="{{${o.k}.${f}}}"` : '';
  return `<div class="l1s9 ${o.cls || ''}" role="alertdialog" aria-label="${L('A small blip is enough|閃一閃都夠')}"><div class="l1h9"><span class="l1n9">1</span><div class="grow"><b>${L('A small blip is enough|閃一閃都夠')}</b><span>${L('Wi-Fi power, 80% to 60%. Under 2 seconds, and 0.1 seconds is enough.|Wi-Fi 功率，80% 轉 60%，唔使 2 秒，但係 0.1 秒就夠。')}</span></div></div>
<div class="blip9" aria-hidden="true"><span>${ic('wifi', 18)}</span><i></i><span>${ic('game', 18)}</span></div>${bring(C, 1)}${ctlS()}
<div class="l1a9"><button class="btn fill foc7" autofocus${on('back')}>${ic('back', 19)}<span>${L(BACK)}</span></button><button class="btn ton"${on('wait')}>${ic('clock', 19)}<span>${L(WAIT)}</span></button><button class="btn out"${on('go')}><span>${L('Change it now|而家改')}</span></button></div></div>`; };

// the strip under the top bar: [icon, word, sentence, count on record]
export const STRIP = {
  peace: ['heart', 'Peace|太平', 'Peace for 105 days. 0.1 seconds offline is enough.|太平咗 105 日。斷 0.1 秒就夠。', 3],
  war: ['flame', 'War|開戰', 'Since 2026-11-29 22:47. Nobody made peace, and 0.1 seconds is enough.|由 2026-11-29 22:47 開始，未有人講和，0.1 秒就夠。', 5],
  settling: ['timer', 'Settling|冷靜期', 'Peace was made on 2026-11-23. Strict for 7 more days: 0.1 seconds is enough.|2026-11-23 講和咗，仲要嚴 7 日：0.1 秒就夠。', 4]
};
export const STRIPD = Object.fromEntries(Object.entries(STRIP).map(([k, v]) => [k, { d: IC[v[0]], w: v[1].split('|'), s: v[2].split('|'), n: v[3] }]));
export const DOCKW = { peace: '0.1 seconds is enough. Alex is on the Wi-Fi now.|0.1 秒就夠。Alex 而家用緊 Wi-Fi。', war: 'War: anything above Level 0 asks for keys, or waits.|開戰：高過第 0 級就要鎖匙，或者等。', settling: 'Strict for 7 more days: above Level 1 asks for keys.|仲要嚴 7 日：高過第 1 級就要鎖匙。' };

// the line under every row of Level 1 and above, and when it was changed before
export const ROWW = { 1: 'Even 0.1 seconds here is enough to start something.|呢度窒 0.1 秒，已經夠佢嘈。', 2: 'One drop here is enough. He will bring it up.|呢度斷一次就夠，佢會記住。', 3: 'Everything stops here, and it stays on the record.|呢度會樣樣停，仲會一直記住。', 4: 'This stays changed, and so does the record.|呢度改咗就改咗，記錄都一樣。' };
const BEFORE = { 'Channel': '2026-11-12', 'Width': '2026-10-08', 'Network name': '2026-08-17', 'Password': '2026-11-30', 'Security': '2026-11-30' };
export const rowWarn = (C, label, r) => r >= 1 ? `<div class="rw9 r${r}">${ic('alert', 15, 2.1)}<span>${C.L(ROWW[r])}</span>${BEFORE[label.split('|')[0]] ? `<em>${C.L(`You changed this before: ${BEFORE[label.split('|')[0]]}|之前改過：${BEFORE[label.split('|')[0]]}`)}</em>` : ''}</div>` : '';
