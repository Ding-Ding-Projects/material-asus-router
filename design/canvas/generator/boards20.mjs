// The reason under every limit: the owner is in control, the limit is only there so
// that nobody gets mad. The words are in kit.mjs ({{ctl}} and the short {{ctlS}}).
// Also the busy settings of the full history. Styles are in theme11.mjs.
import { ic } from './kit.mjs';

export const ctl = (cls = '') => `<p class="ctl11 ${cls}">${ic('heart', 17, 2.1)}<span>{{ctl}}</span></p>`;
export const ctlS = (cls = '') => `<p class="ctl11 ${cls}">${ic('heart', 16, 2.1)}<span>{{ctlS}}</span></p>`;

// settings the router rewrites by itself all the time: recorded, but left out of the timeline
export const BUSY = ['sys_uptime_now', 'app_login_timestamp', 'cfg_device_list', 'asus_device_list'];
export const busyChip = (C) => `<button class="chip {{c._busy}}" aria-pressed="{{a._busy}}" onClick="{{f._busy}}">${C.L('Hide busy settings|收埋成日郁嘅設定')}</button>`;
export const busyNote = () => `<div class="bz11" role="status"><b>{{x.bzT}}</b><span>${BUSY.map(k => `<code>${k}</code>`).join('')}</span><button class="lnk" onClick="{{f._busy}}">{{x.bzB}}</button></div>`;

// super high expectations: the sentence, the small turning grain, and the two pictures
export const GRAIN = 'He has super high expectations. Even a grain of rice turned around is enough to start a war!|佢要求超高，連一粒米調轉咗都夠開戰！';
export const grain = (C, cls = '') => `<p class="grn11 ${cls}"><svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><g class="gt11"><ellipse cx="13" cy="13" rx="10" ry="4.4"/><circle cx="20" cy="13" r="2"/></g></svg><span>${C.L(GRAIN)}</span></p>`;
const rings = (x, y) => [0, 1, 2].map(k => `<circle class="rg11" style="--j:${k}" cx="${x}" cy="${y}" r="${30 + k * 26}"/>`).join('');
const RICE = []; for (let r = 0; r < 4; r++) for (let i = 0; i < 9 - r * 2; i++) RICE.push([90 + r * 23 + i * 22.5, 92 - r * 14, (i * 37 + r * 53) % 50 - 25]);
const bowl = `<svg class="exs11" viewBox="0 -24 360 244" aria-hidden="true">${rings(180, 46)}<g class="rc11">${RICE.map(q => `<ellipse cx="${q[0]}" cy="${q[1]}" rx="12" ry="5.4" transform="rotate(${q[2]} ${q[0]} ${q[1]})"/>`).join('')}</g><path class="bw11" d="M66 100H294C294 152 250 190 214 196V206H146V196C110 190 66 152 66 100Z"/><path class="bb11" d="M78 124H282"/><g class="gn11"><ellipse cx="180" cy="40" rx="19" ry="8"/><circle cx="194" cy="40" r="3.4"/></g></svg>`;
const routerSvg = `<svg class="exs11" viewBox="0 -14 360 244" aria-hidden="true">${rings(180, 148)}<g class="an11"><path d="M96 122V34"/><path d="M152 122V22"/><path d="M208 122V22"/><path d="M264 122V34"/></g><rect class="rb11" x="62" y="118" width="236" height="66" rx="18"/><g class="rl11"><circle cx="100" cy="151" r="5"/><circle cx="124" cy="151" r="5"/><circle cx="236" cy="151" r="5"/><circle cx="260" cy="151" r="5"/></g><circle class="ld11" cx="180" cy="148" r="11"/><path class="rf11" d="M88 184V196M272 184V196"/></svg>`;
export const expect = (C, cls = '') => { const L = C.L; const fig = (icon, name, sub, art) => `<figure class="ex11">${art}<figcaption><b>${ic(icon, 18, 2.1)}${L(name)}</b><span>${L(sub)}</span></figcaption></figure>`;
  return `<section class="exp11 ${cls}"><header><h3>${L('Super high expectations|要求超高')}</h3><p>${L(GRAIN)}</p></header><div class="exg11">${fig('spark', 'Cleanliness|整潔', 'One grain turns around|一粒米調轉', bowl)}${fig('wifi', 'Router|路由器', 'The light is out for 0.1 seconds|盞燈熄咗 0.1 秒', routerSvg)}</div></section>`; };

// the check before he sees it: six things, again every day
export const CHECK = ['No grain of rice out of place|冇一粒米走位', 'Table wiped|抹咗枱', 'Cups away|收好啲杯', 'Floor dry|地板乾爽', 'Shoes straight|鞋擺正', 'Bin emptied|倒咗垃圾'];
export const checkCard = (C) => { const L = C.L; return `<section class="pn2 chk11 {{x.ckC}}"><i class="shn11" aria-hidden="true"></i><header class="ph2"><h3>${L('Cleanliness check|整潔檢查')}</h3><span class="sp2"></span><span class="t2">{{x.ckN}}</span></header><div class="ckl11">${CHECK.map((c, i) => `<button role="checkbox" aria-checked="{{x.ck.${i}.on}}" style="--j:${i}" onClick="{{x.ck.${i}.flip}}"><span class="bx11">${ic('check', 15, 3)}</span><span>${L(c)}</span></button>`).join('')}</div><footer><span role="status">{{x.ckT}}</span><button class="lnk" onClick="{{x.ckR}}">${L('Start again|再嚟過')}</button></footer></section>`; };
