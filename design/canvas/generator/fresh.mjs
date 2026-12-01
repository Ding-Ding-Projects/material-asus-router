// A fresh Material 3 Expressive direction for the whole app, drawn as four boards on the page
// "fresh": the parts (FreshKit), Overview (FreshOverview), Wi-Fi with Explain (FreshWifi) and the
// phone (PhoneFresh). Every board has the same Tweaks (accent, dark, motion, language) and a
// sticky note. Run: node design/canvas/generator/fresh.mjs [--preview out-dir]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PROJ = path.join(HERE, '..', 'project');

// ---- words ------------------------------------------------------------------------------------
const W = {
  app: ['Material Asus Router', 'Material Asus Router'],
  search: ['Search settings, devices and screens', '搜尋設定、裝置同畫面'],
  hello: ['Good evening, Pat', '晚安，Pat'],
  calm: ['Everything is calm. Nobody is shouting.', '一切平靜，冇人嗌。'],
  purpose: ['This app has one purpose: to stop your brother getting mad. Nothing else.', '呢個程式得一個用途：唔好畀你兄弟嬲。冇第二樣。'],
  live: ['Live', '即時'], review: ['Review', '檢查'],
  overview: ['Overview', '概覽'], devices: ['Devices', '裝置'], wifi: ['Wi-Fi', 'Wi-Fi'], internet: ['Internet', '互聯網'], security: ['Security', '安全'], more: ['More', '更多'], home: ['Home', '主頁'], changes: ['Changes', '改動'],
  down: ['Download', '下載'], up: ['Upload', '上載'], online: ['Online', '在線'], since: ['for 3 days 5 hours', '已經 3 日 5 粒鐘'],
  devOn: ['devices online', '部裝置在線'], his: ["His laptop is on. Level 4 is locked.", '佢部手提開緊，第 4 級鎖住。'],
  record: ['Permanent brother record', '兄弟永久記錄'], peace: ['Peace for 12 days', '太平咗 12 日'], enough: ['0.1 seconds offline is enough.', '斷 0.1 秒就夠。'],
  narc: ['Narcissism meter', '自戀表'], forgood: ['for good', '永久'], rank: ['Full speeches, with the dates.', '成篇演講，連日期。'],
  found: ['Before he finds out', '趕喺佢發現之前'], foundN: ['2 things he could find first', '2 樣嘢佢可能先發現'], look: ['Look now', '而家睇'],
  health: ['Router health', '路由器狀態'], cpu: ['Processor', '處理器'], mem: ['Memory', '記憶體'], temp: ['Temperature', '溫度'],
  reviewN: ['Review 2 changes', '檢查 2 個改動'],
  band24: ['2.4 GHz', '2.4 GHz'], band5: ['5 GHz', '5 GHz'], guest: ['Guest network', '訪客網絡'],
  radio: ['Radio', '無線電'], radioD: ['Turn this band on or off', '開關呢個頻段'],
  ssid: ['Network name', '網絡名稱'], pass: ['Password', '密碼'], chan: ['Channel width', '頻道闊度'],
  l1: ['L1 Small blip', 'L1 輕微中斷'], l2: ['L2 Wi-Fi drops', 'L2 Wi-Fi 會斷'], l4: ['L4 Stays changed', 'L4 永久改動'],
  explain: ['Explain', '解釋'], close: ['Close', '關閉'], now: ['Now', '而家'], example: ['Example', '例子'],
  wTitle: ['Channel width', '頻道闊度'],
  wWhat: ['How wide a slice of the air the band uses. Wider carries more at once, like more lanes on a road, but meets more neighbours.', '頻段用幾闊嘅空氣。闊啲一次過運得多，好似路多幾條線，但會撞到更多鄰居。'],
  wEx: ['80 MHz in a flat with nine neighbours: fast near the router, slower two rooms away. 40 MHz is steadier there.', '九個鄰居嘅單位用 80 MHz：近路由器快，隔兩間房就慢。40 MHz 會穩陣啲。'],
  wMad: ['What he notices: the video call blurs for one second while it changes.', '佢會發現：轉嗰陣視像通話糊一秒。'],
  wPic: ['Picture only, nothing is changed', '只係圖，冇改任何嘢'],
  kit: ['Parts', '組件'], colour: ['Colour from one accent', '一隻主色變晒所有顏色'], type: ['Type', '字體'], shape: ['Shapes', '形狀'], buttons: ['Buttons', '按鈕'], fields: ['Fields and switches', '輸入同開關'], nav: ['Navigation', '導覽'],
  filled: ['Filled', '實心'], tonal: ['Tonal', '色調'], outlined: ['Outlined', '外框'], text: ['Text', '文字'], danger: ['Hold to go on', '按住繼續'],
  phoneHi: ['Evening, Pat', '晚安，Pat'], find: ['Search', '搜尋'],
};

// ---- the look, shared by the four boards -------------------------------------------------------------------
const CSS = `
.fx{--dark:0;font-family:'Roboto Flex',system-ui,sans-serif;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;
 --p:oklch(from var(--accent) calc(l + var(--dark) * max(0, .78 - l)) c h);
 --on-p:oklch(from var(--accent) calc(.99 - var(--dark) * .8) calc(var(--dark) * .05) h);
 --pc:oklch(from var(--accent) calc(.9 - var(--dark) * .56) calc(c * .55) h);
 --on-pc:oklch(from var(--accent) calc(.25 + var(--dark) * .66) calc(c * .8) h);
 --sc:oklch(from var(--accent) calc(.92 - var(--dark) * .6) .035 calc(h + 40));
 --on-sc:oklch(from var(--accent) calc(.26 + var(--dark) * .64) .05 calc(h + 40));
 --tc:oklch(from var(--accent) calc(.91 - var(--dark) * .58) .07 calc(h + 150));
 --on-tc:oklch(from var(--accent) calc(.27 + var(--dark) * .63) .08 calc(h + 150));
 --ec:oklch(calc(.92 - var(--dark) * .58) .06 25);--on-ec:oklch(calc(.3 + var(--dark) * .6) .12 25);--err:oklch(calc(.55 + var(--dark) * .17) .2 25);
 --bg:oklch(from var(--accent) calc(.985 - var(--dark) * .83) .007 h);
 --c0:oklch(from var(--accent) calc(1 - var(--dark) * .845) .004 h);
 --c1:oklch(from var(--accent) calc(.968 - var(--dark) * .765) .01 h);
 --c2:oklch(from var(--accent) calc(.952 - var(--dark) * .74) .013 h);
 --c3:oklch(from var(--accent) calc(.936 - var(--dark) * .70) .016 h);
 --c4:oklch(from var(--accent) calc(.918 - var(--dark) * .655) .019 h);
 --tx:oklch(from var(--accent) calc(.2 + var(--dark) * .73) .016 h);
 --sub:oklch(from var(--accent) calc(.44 + var(--dark) * .32) .02 h);
 --ol:oklch(from var(--accent) calc(.62 - var(--dark) * .02) .02 h);
 --olv:oklch(from var(--accent) calc(.86 - var(--dark) * .53) .014 h);
 --spring:cubic-bezier(.42,1.67,.21,.9);--ease:cubic-bezier(.2,0,0,1);
 background:var(--bg);color:var(--tx);color-scheme:light;box-sizing:border-box;position:relative;overflow:hidden}
.fx.dk{color-scheme:dark}
.fx *{box-sizing:border-box}
.fx .ms{font-family:'Material Symbols Rounded';font-weight:400;font-size:24px;line-height:1;font-style:normal;display:inline-block;font-variation-settings:'FILL' 0,'wght' 400,'opsz' 24;-webkit-font-feature-settings:'liga';user-select:none}
.fx .ms.f{font-variation-settings:'FILL' 1,'wght' 500,'opsz' 24}
.fx h1,.fx h2,.fx h3,.fx p{margin:0}
.fx .disp{font-size:57px;line-height:1.05;font-weight:520;font-stretch:118%;letter-spacing:-1.2px}
.fx .hl{font-size:32px;line-height:1.15;font-weight:560;font-stretch:112%;letter-spacing:-.4px}
.fx .tl{font-size:22px;line-height:1.25;font-weight:600;font-stretch:106%}
.fx .tm{font-size:16px;font-weight:650;letter-spacing:.1px}
.fx .bl{font-size:16px;line-height:1.5}
.fx .bm{font-size:14px;line-height:1.45;color:var(--sub)}
.fx .lb{font-size:12px;font-weight:650;letter-spacing:.4px;text-transform:uppercase;color:var(--sub)}
/* buttons */
.fx .b{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:48px;padding:0 24px;border-radius:999px;border:0;font:inherit;font-size:15px;font-weight:600;letter-spacing:.1px;cursor:pointer;transition:border-radius .35s var(--spring),transform .2s var(--spring),background-color .2s;color:var(--tx);background:none}
.fx .b:active{border-radius:14px}
.fx .b.f{background:var(--p);color:var(--on-p)}
.fx .b.t{background:var(--sc);color:var(--on-sc)}
.fx .b.o{box-shadow:inset 0 0 0 1px var(--ol)}
.fx .b.x{color:var(--p);padding:0 14px}
.fx .b.d{background:var(--err);color:#fff}
.fx .b.sm{height:40px;padding:0 18px;font-size:14px}
.fx .b.lg{height:64px;padding:0 32px;font-size:17px;border-radius:999px}
.fx .ib{width:48px;height:48px;border-radius:999px;border:0;background:none;color:var(--sub);display:grid;place-items:center;cursor:pointer}
.fx .ib.t{background:var(--c3);color:var(--tx)}
/* connected button group */
.fx .grp{display:inline-flex;gap:2px}
.fx .grp button{height:40px;padding:0 18px;border:0;font:inherit;font-size:14px;font-weight:600;background:var(--c4);color:var(--tx);border-radius:8px;cursor:pointer;display:inline-flex;gap:6px;align-items:center;transition:border-radius .35s var(--spring),background-color .2s}
.fx .grp button:first-child{border-radius:999px 8px 8px 999px}.fx .grp button:last-child{border-radius:8px 999px 999px 8px}
.fx .grp button[aria-pressed=true]{background:var(--p);color:var(--on-p);border-radius:999px}
/* chips */
.fx .chip{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 12px 0 8px;border-radius:8px;font-size:13px;font-weight:600;background:var(--c3);color:var(--tx)}
.fx .chip .ms{font-size:18px}
.fx .chip.l1{background:var(--sc);color:var(--on-sc)}.fx .chip.l2{background:oklch(calc(.93 - var(--dark) * .6) .06 75);color:oklch(calc(.35 + var(--dark) * .55) .1 65)}.fx .chip.l4{background:var(--ec);color:var(--on-ec)}
/* switch */
.fx .sw{width:52px;height:32px;border-radius:999px;border:2px solid var(--ol);background:var(--c4);position:relative;flex:none;cursor:pointer;padding:0;transition:background-color .2s}
.fx .sw i{position:absolute;left:6px;top:6px;width:16px;height:16px;border-radius:999px;background:var(--ol);transition:all .35s var(--spring)}
.fx .sw[aria-checked=true]{background:var(--p);border-color:var(--p)}
.fx .sw[aria-checked=true] i{left:24px;top:2px;width:24px;height:24px;background:var(--on-p)}
/* filled field */
.fx .fld{position:relative;height:56px;border-radius:4px 4px 0 0;background:var(--c4);box-shadow:inset 0 -1px 0 var(--ol);padding:8px 16px 0;min-width:220px}
.fx .fld small{display:block;font-size:12px;color:var(--p);font-weight:600}
.fx .fld span{font-size:16px}
.fx .fld.on{box-shadow:inset 0 -2px 0 var(--p)}
/* cards */
.fx .cd{border-radius:28px;background:var(--c1);padding:24px;display:flex;flex-direction:column;gap:12px;min-width:0}
.fx .cd.hi{background:var(--c3)}
.fx .cd.pc{background:var(--pc);color:var(--on-pc)}.fx .cd.pc .bm,.fx .cd.pc .lb{color:inherit;opacity:.8}
.fx .cd.tc{background:var(--tc);color:var(--on-tc)}.fx .cd.tc .bm,.fx .cd.tc .lb{color:inherit;opacity:.8}
.fx .cd.ec{background:var(--ec);color:var(--on-ec)}
.fx .big{font-size:56px;line-height:1;font-weight:500;font-stretch:80%;font-variant-numeric:tabular-nums;letter-spacing:-1px}
.fx .big small{font-size:20px;font-weight:600;font-stretch:100%;margin-left:4px;letter-spacing:0}
/* the shape library: a cookie and a soft burst, as SVG */
.fx .shp{position:absolute;pointer-events:none}
.fx .spin{animation:fxspin 40s linear infinite}
@keyframes fxspin{to{transform:rotate(1turn)}}
/* navigation rail */
.fx .rail{position:absolute;left:0;top:0;bottom:0;width:96px;background:var(--bg);display:flex;flex-direction:column;align-items:center;gap:6px;padding:20px 0}
.fx .fab{width:56px;height:56px;border-radius:16px;background:var(--pc);color:var(--on-pc);display:grid;place-items:center;border:0;margin:6px 0 18px;box-shadow:0 3px 8px rgba(0,0,0,.14);cursor:pointer;transition:border-radius .35s var(--spring)}
.fx .fab:active{border-radius:28px}
.fx .ni{display:flex;flex-direction:column;align-items:center;gap:4px;width:80px;padding:2px 0;border:0;background:none;color:var(--sub);font:inherit;font-size:12px;font-weight:600;cursor:pointer}
.fx .ni .ind{width:56px;height:32px;border-radius:999px;display:grid;place-items:center;transition:background-color .2s,width .35s var(--spring)}
.fx .ni[aria-current=page]{color:var(--tx)}
.fx .ni[aria-current=page] .ind{background:var(--sc);color:var(--on-sc)}
.fx .ni[aria-current=page] .ms{font-variation-settings:'FILL' 1,'wght' 500,'opsz' 24}
/* top bar */
.fx .top{position:absolute;left:96px;right:0;top:0;height:88px;display:flex;align-items:center;gap:12px;padding:16px 28px 0}
.fx .sbar{flex:1;max-width:720px;height:56px;border-radius:999px;background:var(--c3);display:flex;align-items:center;gap:14px;padding:0 8px 0 20px;color:var(--sub);font-size:16px}
.fx .av{width:40px;height:40px;border-radius:999px;background:var(--tc);color:var(--on-tc);display:grid;place-items:center;font-weight:700}
/* the purpose strip */
.fx .purp{display:flex;align-items:center;gap:14px;padding:12px 20px 12px 12px;border-radius:999px;background:var(--c2);font-size:14px}
.fx .face{position:relative;flex:none;width:40px;height:40px;border-radius:999px;background:oklch(.74 .15 60);animation:fxred 7s ease-in-out infinite}
.fx .face i{position:absolute;top:14px;width:6px;height:7px;border-radius:50%;background:oklch(.22 .04 30)}.fx .face i:first-child{left:11px}.fx .face i:nth-child(2){right:11px}
.fx .face b{position:absolute;left:13px;bottom:9px;width:14px;height:6px;border:3px solid oklch(.22 .04 30);border-bottom:0;border-radius:10px 10px 0 0;box-sizing:border-box}
@keyframes fxred{0%,50%,100%{background:oklch(.76 .14 65)}65%,88%{background:oklch(.63 .21 30)}}
/* sheet */
.fx .side{position:absolute;right:16px;top:104px;bottom:16px;width:420px;border-radius:28px;background:var(--c1);box-shadow:0 8px 24px rgba(0,0,0,.14);padding:24px;display:flex;flex-direction:column;gap:16px;overflow:hidden}
.fx .wave{fill:none;stroke:var(--p);stroke-width:3;stroke-linecap:round;opacity:.9}
.fx .wave.b{stroke:var(--tc);stroke-width:10;opacity:.6}
/* list item */
.fx .li{display:flex;align-items:center;gap:16px;min-height:72px;padding:10px 0}
.fx .li+.li{border-top:1px solid var(--olv)}
.fx .lic{width:40px;height:40px;border-radius:12px;background:var(--sc);color:var(--on-sc);display:grid;place-items:center;flex:none}
/* phone */
.fx.ph .nb{position:absolute;left:0;right:0;bottom:0;height:80px;background:var(--c2);display:flex;justify-content:space-around;align-items:center;padding:0 8px 4px}
.fx.ph .ni{width:64px}
.fx.ph .ni .ind{width:64px}
.fx .efab{position:absolute;display:inline-flex;align-items:center;gap:12px;height:56px;padding:0 20px 0 16px;border-radius:16px;background:var(--pc);color:var(--on-pc);font-weight:650;font-size:15px;box-shadow:0 3px 8px rgba(0,0,0,.16);border:0;transition:border-radius .35s var(--spring)}
.fx .efab:active{border-radius:28px}
.fx.m-off *,.fx.m-off{animation:none!important;transition:none!important}
.fx.m-standard .spin{animation:none}
@media (prefers-reduced-motion:reduce){.fx *,.fx{animation:none!important;transition:none!important}}
`;

// ---- shapes --------------------------------------------------------------------------------------------------
const shape = (lobes, depth, r = 100) => {
  const pts = [];
  for (let i = 0; i <= 360; i += 2) { const a = (i * Math.PI) / 180; const rr = r * (1 + depth * Math.cos(lobes * a)); pts.push(`${(r + rr * Math.cos(a)).toFixed(1)},${(r + rr * Math.sin(a)).toFixed(1)}`); }
  return `M${pts.join('L')}Z`;
};
const COOKIE = shape(9, 0.07, 100);
const BURST = shape(12, 0.11, 100);
const CLOVER = shape(4, 0.16, 100);
const svgShape = (d, cls, style, fill) => `<svg class="shp ${cls}" style="${style}" viewBox="-20 -20 240 240" aria-hidden="true"><path d="${d}" fill="${fill}"/></svg>`;

// ---- board shell ---------------------------------------------------------------------------------------------
const PROPS = (w, h) => ({
  accent: { editor: 'color', default: '#0b7285', options: ['#0b7285', '#1864ab', '#6741d9', '#2b7a3e', '#a61e4d', '#b35309'], section: 'Look' },
  dark: { editor: 'boolean', default: false, section: 'Look' },
  motion: { editor: 'enum', options: ['off', 'standard', 'expressive'], default: 'expressive', section: 'Look' },
  lang: { editor: 'enum', options: ['en', 'yue', 'both'], default: 'en', section: 'Language' },
  $preview: { width: w, height: h },
});
const SCRIPT = (extra) => `
class Component extends DCLogic {
  renderVals() {
    const W = ${JSON.stringify(W)};
    const p = this.props || {}, s = this.state || {};
    const lang = p.lang ?? 'en', accent = p.accent || '#0b7285';
    const dark = p.dark === true || p.dark === 'true';
    const T = (r) => (lang === 'en' || r[0] === r[1]) ? r[0] : lang === 'yue' ? r[1] : r[0] + ' · ' + r[1];
    const t = {}; for (const k in W) t[k] = T(W[k]);
    const set = (o) => this.setState(Object.assign({}, s, o));
    const v = Object.assign({ nav: 0, mode: 0, r24: true, r5: true, gst: false, ex: 1 }, s);
    const on = (k) => () => set({ [k]: !v[k] });
    const f = { navs: [0, 1, 2, 3, 4].map((i) => () => set({ nav: i })), live: () => set({ mode: 0 }), rev: () => set({ mode: 1 }), r24: on('r24'), r5: on('r5'), gst: on('gst'), now: () => set({ ex: 0 }), ex: () => set({ ex: 1 }) };
    const nav = [0, 1, 2, 3, 4].map((i) => v.nav === i ? 'page' : 'false');
    ${extra || ''}
    return { t, f, v, nav, accent, darkNum: dark ? 1 : 0, rootCls: dark ? 'dk' : '', motionCls: 'm-' + (p.motion ?? 'expressive'),
      liveP: v.mode === 0 ? 'true' : 'false', revP: v.mode === 1 ? 'true' : 'false',
      r24: v.r24 ? 'true' : 'false', r5: v.r5 ? 'true' : 'false', gst: v.gst ? 'true' : 'false', exNow: v.ex === 0, exEx: v.ex === 1, exNowP: v.ex === 0 ? 'true' : 'false', exExP: v.ex === 1 ? 'true' : 'false' };
  }
}`;
const board = (title, w, h, body, extra, phone = false) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,wdth,wght@8..144,25..151,100..1000&amp;display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&amp;display=block" rel="stylesheet">
<style>body{margin:0}${CSS}</style>
</helmet>
<div class="fx ${phone ? 'ph ' : ''}{{rootCls}} {{motionCls}}" style="width:${w}px;height:${h}px;--accent:{{accent}};--dark:{{darkNum}}">${body}</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='${JSON.stringify(PROPS(w, h)).replace(/'/g, '&#39;')}'>${SCRIPT(extra)}
</script>
</body>
</html>
`;

const I = (n, f = '') => `<span class="ms ${f}" aria-hidden="true">${n}</span>`;
const rail = () => `<nav class="rail" aria-label="{{t.app}}">
<button class="ib" aria-label="{{t.more}}">${I('menu')}</button>
<button class="fab" aria-label="{{t.reviewN}}">${I('edit')}</button>
${[['home', 'overview'], ['devices', 'devices'], ['wifi', 'wifi'], ['public', 'internet'], ['shield', 'security']].map(([ic, k], i) => `<button class="ni" aria-current="{{nav.${i}}}" onClick="{{f.navs.${i}}}"><span class="ind">${I(ic)}</span>{{t.${k}}}</button>`).join('')}
</nav>`;
const top = () => `<header class="top"><div class="sbar">${I('search')}<span style="flex:1">{{t.search}}</span><button class="ib">${I('mic')}</button></div>
<div class="grp" role="group" aria-label="{{t.live}}"><button aria-pressed="{{liveP}}" onClick="{{f.live}}">${I('bolt')}{{t.live}}</button><button aria-pressed="{{revP}}" onClick="{{f.rev}}">${I('fact_check')}{{t.review}}</button></div>
<span style="flex:1"></span><button class="ib">${I('notifications')}</button><button class="ib">${I('settings')}</button><span class="av">P</span></header>`;
const purp = () => `<div class="purp"><span class="face" aria-hidden="true"><i></i><i></i><b></b></span><b>{{t.calm}}</b><span class="bm">{{t.purpose}}</span></div>`;

// ---- the boards ------------------------------------------------------------------------------------------------
const overview = board('Fresh: Overview', 1440, 900, `${rail()}${top()}
<main style="position:absolute;left:96px;right:0;top:88px;bottom:0;padding:20px 28px 28px;display:grid;grid-template-columns:1.25fr 1fr 1fr;grid-template-rows:auto auto 1fr;gap:16px">
<div style="grid-column:1/4;display:flex;align-items:flex-end;justify-content:space-between;gap:20px"><div><p class="lb">{{t.overview}}</p><h1 class="disp">{{t.hello}}</h1></div>${purp()}</div>
<section class="cd pc" style="grid-row:2/4;position:relative;overflow:hidden;justify-content:flex-end">
${svgShape(COOKIE, 'spin', 'right:-60px;top:-70px;width:340px;height:340px', 'color-mix(in oklab,var(--p) 22%,transparent)')}
<p class="lb">{{t.internet}} · {{t.online}}</p>
<div class="big">29.3<small>Mbit/s</small></div><p class="bm">{{t.down}}</p>
<div class="big" style="font-size:40px">3.6<small>Mbit/s</small></div><p class="bm">{{t.up}} · {{t.since}}</p>
<svg viewBox="0 0 300 70" style="width:100%;height:80px" aria-hidden="true"><path d="M0 52 C30 48 40 20 70 26 S110 60 140 40 S190 8 220 22 S270 50 300 30" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>
</section>
<section class="cd hi" style="position:relative;overflow:hidden"><p class="lb">{{t.devices}}</p><div class="big">12</div><p class="bm">{{t.devOn}}</p>
<div style="display:flex;margin-top:4px">${['L', 'M', 'K', 'A', '+8'].map((x, i) => `<span class="av" style="margin-left:${i ? -10 : 0}px;box-shadow:0 0 0 3px var(--c3);background:${['var(--pc)', 'var(--sc)', 'var(--tc)', 'var(--ec)', 'var(--c4)'][i]};color:var(--tx)">${x}</span>`).join('')}</div>
<span class="chip l4">${I('lock')}{{t.his}}</span></section>
<section class="cd tc" style="position:relative;overflow:hidden">${svgShape(BURST, 'spin', 'right:-40px;bottom:-60px;width:220px;height:220px', 'color-mix(in oklab,currentColor 10%,transparent)')}
<p class="lb">{{t.narc}}</p><div class="big">145</div><p class="bm">{{t.forgood}} · {{t.rank}}</p>
<div style="height:10px;border-radius:999px;background:color-mix(in oklab,currentColor 15%,transparent)"><i style="display:block;width:62%;height:100%;border-radius:999px;background:currentColor"></i></div></section>
<section class="cd" style="grid-column:2/3"><div style="display:flex;align-items:center;gap:12px">${I('handshake', 'f')}<p class="tm">{{t.record}}</p></div><p class="tl">{{t.peace}}</p><p class="bm">{{t.enough}}</p>
<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:auto"><button class="b t sm">${I('gavel')}{{t.record}}</button></div></section>
<section class="cd ec"><div style="display:flex;align-items:center;gap:12px">${I('visibility', 'f')}<p class="tm">{{t.found}}</p></div><p class="tl">{{t.foundN}}</p><div style="margin-top:auto"><button class="b f sm">{{t.look}}</button></div></section>
</main>
<button class="efab" style="right:28px;bottom:28px">${I('rate_review')}{{t.reviewN}}</button>`);

const wifi = board('Fresh: Wi-Fi with Explain', 1440, 900, `${rail()}${top()}
<main style="position:absolute;left:96px;right:452px;top:88px;bottom:0;padding:20px 28px 28px;display:flex;flex-direction:column;gap:16px">
<div><p class="lb">{{t.wifi}}</p><h1 class="hl">{{t.wifi}}</h1></div>${purp()}
<section class="cd"><div style="display:flex;align-items:center;justify-content:space-between"><p class="tl">{{t.band24}}</p><span class="chip">${I('router')}Harbour Home</span></div>
<div class="li"><span class="lic">${I('wifi')}</span><div style="flex:1"><p class="tm">{{t.radio}}</p><p class="bm">{{t.radioD}}</p></div><span class="chip l2">${I('wifi_off')}{{t.l2}}</span><button class="sw" role="switch" aria-checked="{{r24}}" onClick="{{f.r24}}"><i></i></button></div>
<div class="li"><span class="lic">${I('badge')}</span><div style="flex:1"><p class="tm">{{t.ssid}}</p><span class="chip l4" style="margin-top:6px">${I('sentiment_extremely_dissatisfied')}{{t.l4}}</span></div><div class="fld on"><small>{{t.ssid}}</small><span>Harbour Home</span></div></div>
<div class="li"><span class="lic">${I('width')}</span><div style="flex:1"><p class="tm">{{t.chan}}</p><button class="b x" style="height:32px;padding:0;margin-top:4px">${I('expand_more')}{{t.explain}}</button></div>
<div class="grp"><button aria-pressed="false">20</button><button aria-pressed="false">40</button><button aria-pressed="true">80 MHz</button></div></div></section>
<section class="cd"><p class="tl">{{t.band5}}</p><div class="li"><span class="lic">${I('wifi')}</span><div style="flex:1"><p class="tm">{{t.radio}}</p></div><span class="chip l2">{{t.l2}}</span><button class="sw" role="switch" aria-checked="{{r5}}" onClick="{{f.r5}}"><i></i></button></div>
<div class="li"><span class="lic">${I('group')}</span><div style="flex:1"><p class="tm">{{t.guest}}</p></div><span class="chip l1">${I('bolt')}{{t.l1}}</span><button class="sw" role="switch" aria-checked="{{gst}}" onClick="{{f.gst}}"><i></i></button></div></section>
</main>
<aside class="side" aria-label="{{t.explain}}">
<div style="display:flex;align-items:center;justify-content:space-between"><p class="lb">{{t.explain}}</p><button class="ib">${I('close')}</button></div>
<h2 class="hl">{{t.wTitle}}</h2>
<div class="grp"><button aria-pressed="{{exNowP}}" onClick="{{f.now}}">{{t.now}}: 80 MHz</button><button aria-pressed="{{exExP}}" onClick="{{f.ex}}">{{t.example}}: 40 MHz</button></div>
<div style="position:relative;height:190px;border-radius:24px;background:var(--c3);overflow:hidden" role="img" aria-label="{{t.wTitle}}">
${svgShape(CLOVER, 'spin', 'left:24px;top:40px;width:110px;height:110px', 'var(--pc)')}
<span class="ms f" style="position:absolute;left:62px;top:80px;color:var(--on-pc)">router</span>
<sc-if value="{{exEx}}"><svg viewBox="0 0 300 190" style="position:absolute;inset:0;width:100%;height:100%" aria-hidden="true"><path class="wave b" d="M130 95 C170 70 200 70 240 95 S300 120 320 95"/><path class="wave" d="M130 95 Q170 60 210 95 T290 95"/></svg></sc-if>
<sc-if value="{{exNow}}"><svg viewBox="0 0 300 190" style="position:absolute;inset:0;width:100%;height:100%" aria-hidden="true"><path class="wave b" style="stroke-width:30" d="M130 95 C170 60 200 60 240 95 S300 130 320 95"/><path class="wave" d="M130 95 Q155 50 180 95 T230 95 T280 95"/></svg></sc-if>
<span class="chip" style="position:absolute;right:14px;bottom:14px">${I('image')}{{t.wPic}}</span></div>
<p class="bl">{{t.wWhat}}</p><div class="cd hi" style="padding:16px;border-radius:20px"><p class="lb">{{t.example}}</p><p class="bm" style="color:var(--tx)">{{t.wEx}}</p></div>
<div style="display:flex;gap:12px;align-items:center"><span class="face" aria-hidden="true"><i></i><i></i><b></b></span><p class="bm">{{t.wMad}}</p></div>
</aside>`);

const kit = board('Fresh: the parts', 1440, 1180, `<main style="padding:48px 56px;display:grid;grid-template-columns:1fr 1fr;gap:20px">
<div style="grid-column:1/3;display:flex;align-items:flex-end;justify-content:space-between"><div><p class="lb">{{t.app}}</p><h1 class="disp">{{t.kit}}</h1></div>${purp()}</div>
<section class="cd"><p class="tl">{{t.colour}}</p><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px">
${[['p', 'on-p', 'Primary'], ['pc', 'on-pc', 'Primary container'], ['sc', 'on-sc', 'Secondary'], ['tc', 'on-tc', 'Tertiary'], ['ec', 'on-ec', 'Error'], ['c1', 'tx', 'Container low'], ['c3', 'tx', 'Container high'], ['c4', 'tx', 'Highest']].map(([b, c, n]) => `<div style="height:84px;border-radius:20px;background:var(--${b});color:var(--${c});padding:12px;font-size:12px;font-weight:650;display:flex;align-items:flex-end">${n}</div>`).join('')}</div></section>
<section class="cd"><p class="tl">{{t.type}}</p><p class="disp" style="font-size:48px">Display 57</p><p class="hl">Headline 32</p><p class="tl">Title 22</p><p class="bl">Body 16, the words people read.</p><p class="lb">Label 12</p></section>
<section class="cd"><p class="tl">{{t.buttons}}</p><div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><button class="b f">{{t.filled}}</button><button class="b t">{{t.tonal}}</button><button class="b o">{{t.outlined}}</button><button class="b x">{{t.text}}</button><button class="b d">${I('front_hand')}{{t.danger}}</button></div>
<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><button class="b f lg">${I('rate_review')}{{t.reviewN}}</button><button class="fab" style="margin:0">${I('edit')}</button><button class="ib t">${I('undo')}</button></div>
<div class="grp"><button aria-pressed="{{liveP}}" onClick="{{f.live}}">${I('bolt')}{{t.live}}</button><button aria-pressed="{{revP}}" onClick="{{f.rev}}">${I('fact_check')}{{t.review}}</button></div></section>
<section class="cd"><p class="tl">{{t.fields}}</p><div style="display:flex;gap:16px;flex-wrap:wrap"><div class="fld on"><small>{{t.ssid}}</small><span>Harbour Home</span></div><div class="fld"><small style="color:var(--sub)">{{t.pass}}</small><span>••••••••••</span></div></div>
<div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><button class="sw" role="switch" aria-checked="{{r24}}" onClick="{{f.r24}}"><i></i></button><button class="sw" role="switch" aria-checked="{{gst}}" onClick="{{f.gst}}"><i></i></button><span class="chip l1">${I('bolt')}{{t.l1}}</span><span class="chip l2">${I('wifi_off')}{{t.l2}}</span><span class="chip l4">${I('lock')}{{t.l4}}</span></div></section>
<section class="cd"><p class="tl">{{t.shape}}</p><div style="display:flex;gap:24px;align-items:center;position:relative;height:150px">
<div style="position:relative;width:140px;height:140px">${svgShape(COOKIE, 'spin', 'inset:0;width:140px;height:140px', 'var(--pc)')}</div>
<div style="position:relative;width:140px;height:140px">${svgShape(BURST, 'spin', 'inset:0;width:140px;height:140px', 'var(--tc)')}</div>
<div style="position:relative;width:140px;height:140px">${svgShape(CLOVER, 'spin', 'inset:0;width:140px;height:140px', 'var(--sc)')}</div>
<div style="width:140px;height:140px;border-radius:999px;background:var(--c4)"></div></div><p class="bm">Cookie, burst and clover for heroes and avatars; full round for actions; 28 px for cards; 4 px for fields.</p></section>
<section class="cd"><p class="tl">{{t.nav}}</p><div style="display:flex;gap:4px">${[['home', 'overview'], ['devices', 'devices'], ['wifi', 'wifi'], ['public', 'internet'], ['shield', 'security']].map(([ic, k], i) => `<button class="ni" aria-current="{{nav.${i}}}" onClick="{{f.navs.${i}}}"><span class="ind">${I(ic)}</span>{{t.${k}}}</button>`).join('')}</div>
<div class="sbar" style="max-width:none">${I('search')}<span>{{t.search}}</span></div></section>
</main>`);

const phone = board('Fresh: phone', 390, 844, `<header style="padding:20px 16px 8px;display:flex;align-items:center;gap:8px"><div class="sbar" style="height:52px;font-size:15px;flex:1">${I('search')}<span style="flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">{{t.find}}</span></div><span class="av">P</span></header>
<main style="padding:8px 16px 100px;display:flex;flex-direction:column;gap:12px">
<h1 class="hl" style="font-size:34px">{{t.phoneHi}}</h1>
<div class="purp" style="border-radius:24px;align-items:flex-start;padding:12px"><span class="face" aria-hidden="true"><i></i><i></i><b></b></span><div><b>{{t.calm}}</b><p class="bm" style="font-size:13px">{{t.purpose}}</p></div></div>
<section class="cd pc" style="position:relative;overflow:hidden;padding:20px">${svgShape(COOKIE, 'spin', 'right:-50px;top:-50px;width:220px;height:220px', 'color-mix(in oklab,var(--p) 22%,transparent)')}<p class="lb">{{t.internet}} · {{t.online}}</p><div class="big" style="font-size:48px">29.3<small>Mbit/s</small></div><p class="bm">{{t.down}} · {{t.since}}</p></section>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px"><section class="cd hi" style="padding:18px"><p class="lb">{{t.devices}}</p><div class="big" style="font-size:40px">12</div></section><section class="cd tc" style="padding:18px"><p class="lb">{{t.narc}}</p><div class="big" style="font-size:40px">145</div></section></div>
<section class="cd ec" style="padding:18px;flex-direction:row;align-items:center">${I('visibility', 'f')}<p class="tm" style="flex:1">{{t.foundN}}</p><button class="b f sm">{{t.look}}</button></section>
</main>
<button class="efab" style="right:16px;bottom:96px">${I('rate_review')}{{t.reviewN}}</button>
<nav class="nb" aria-label="{{t.app}}">${[['home', 'home'], ['devices', 'devices'], ['wifi', 'wifi'], ['history', 'changes'], ['menu', 'more']].map(([ic, k], i) => `<button class="ni" aria-current="{{nav.${i}}}" onClick="{{f.navs.${i}}}"><span class="ind">${I(ic)}</span>{{t.${k}}}</button>`).join('')}</nav>`, '', true);

const BOARDS = [
  ['FreshKit.dc.html', kit, { x: 0, y: 0, w: 1440, h: 1180, title: 'Fresh Material 3: the parts' }, 'The parts of the fresh direction: every colour role made from the one accent, the type scale with Roboto Flex wide and expressive, pill buttons that turn into a rounded square while pressed, the connected Live and Review group, filled fields, switches, level chips, the cookie, burst and clover shapes, and the navigation items. Try: Tweaks accent, dark, motion, lang; the switches and the Live and Review group. Unbuilt in the app: the shapes and the expressive type.'],
  ['FreshOverview.dc.html', overview, { x: 3620, y: 0, w: 1440, h: 900, page: 'overview', title: 'Fresh Material 3: Overview' }, 'Overview, fresh: a navigation rail with a floating action button and pill indicators, a full-round search bar, a large greeting, the purpose line as a tonal pill with his face, and a bento of tonal cards: the internet speed on a turning cookie shape, devices with his laptop locking Level 4, the narcissism meter on a burst, the record and Before he finds out. An extended button reviews waiting changes. Try: the rail, Live and Review, Tweaks. Unbuilt in the app: all of it; the app has the Material 3 colours and shapes only.'],
  ['FreshWifi.dc.html', wifi, { x: 3620, y: 0, w: 1440, h: 900, page: 'wifi', title: 'Fresh Material 3: Wi-Fi and Explain' }, 'Wi-Fi, fresh: settings as list items with a tonal icon, the level as a coloured chip, switches and a filled field, and channel width as a connected button group. Explain opens as a side sheet with a picture that shows Now and an Example, labelled picture only, the meaning, a worked example and what he notices. Try: the switches, Now and Example, Tweaks. Unbuilt in the app: the side sheet and its pictures.'],
  ['PhoneFresh.dc.html', phone, { x: 3580, y: 0, w: 390, h: 844, page: 'phone', title: 'Fresh Material 3: phone' }, 'The phone, fresh: the search bar and avatar on top, the greeting, the purpose line, the speed on a cookie shape, devices and the narcissism meter side by side, Before he finds out, an extended review button and a navigation bar with pill indicators. Try: the bar, Tweaks lang both, dark. Unbuilt in the app: the layout; the bar pills are built.'],
];

// ---- write the files and the canvas --------------------------------------------------------------------
for (const [file, html] of BOARDS) fs.writeFileSync(path.join(PROJ, file), html);
const cj = path.join(PROJ, 'canvas.json');
const c = JSON.parse(fs.readFileSync(cj, 'utf8'));
if (!c.pages.some((p) => p.id === 'fresh')) c.pages.unshift({ id: 'fresh', name: 'Fresh Material 3' });
for (const [file, , pos, note] of BOARDS) {
  c.boards[file] = { page: 'fresh', ...pos, is_interactive: true };
  if (!c.order.includes(file)) c.order.unshift(file);
  c.notes[`s_${file.replace('.dc.html', '').toLowerCase()}`] = { x: pos.x, y: pos.y + pos.h + 40, w: Math.min(pos.w, 560), page: pos.page ?? 'fresh', fill: 'blue', text: note };
}
c.launch = { view: 'canvas', page: 'fresh' };
fs.writeFileSync(cj, JSON.stringify(c, null, 2) + '\n');
console.log('wrote', BOARDS.map((b) => b[0]).join(', '));

// ---- a static preview for looking at the boards -------------------------------------------------------
const outIdx = process.argv.indexOf('--preview');
if (outIdx > 0) {
  const out = process.argv[outIdx + 1];
  fs.mkdirSync(out, { recursive: true });
  for (const [file] of BOARDS) for (const props of [{}, { dark: true, lang: 'both' }]) {
    const src = fs.readFileSync(path.join(PROJ, file), 'utf8');
    const sm = src.match(/data-props='([^']*)'>([\s\S]*?)<\/script>/);
    const defs = JSON.parse(sm[1].replace(/&#39;/g, "'"));
    const Comp = new Function('DCLogic', sm[2] + '\nreturn Component;')(class { setState(o) { this.state = o; } });
    const inst = new Comp();
    inst.props = Object.fromEntries(Object.entries(defs).filter(([k]) => k[0] !== '$').map(([k, d]) => [k, d.default]));
    Object.assign(inst.props, props);
    const vals = inst.renderVals();
    const get = (p) => p.split('.').reduce((o, k) => (o == null ? undefined : o[k]), vals);
    const miss = new Set();
    let body = src.match(/<x-dc>([\s\S]*)<\/x-dc>/)[1];
    const helmet = body.match(/<helmet>([\s\S]*?)<\/helmet>/)[1];
    body = body.replace(/<helmet>[\s\S]*?<\/helmet>/, '');
    body = body.replace(/<sc-if value="\{\{(\w+)\}\}">([\s\S]*?)<\/sc-if>/g, (_, k, inner) => (get(k) ? inner : ''));
    body = body.replace(/ on[A-Z]\w*="\{\{[\w.]+\}\}"/g, '');
    body = body.replace(/\{\{([\w.]+)\}\}/g, (_, k) => { const v = get(k); if (v === undefined) miss.add(k); return v === undefined ? '' : String(v); });
    if (miss.size) console.log(file, 'missing', [...miss].join(' '));
    const name = file.replace('.dc.html', '') + (props.dark ? '-dark' : '') + '.html';
    fs.writeFileSync(path.join(out, name), `<!doctype html><html><head><meta charset="utf-8">${helmet}</head><body>${body}</body></html>`);
  }
  console.log('previews in', out);
}
