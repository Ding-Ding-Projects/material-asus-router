// The Signal line: the home network drawn as one line. Internet, router, the
// radios and the wired ports, then the devices. The overview hero is the full
// line; every other screen's header carries the small one from shell.mjs.
const BAND = [
  ['6 GHz', 'wifi', 'Channel 37, 160 MHz|頻道 37，160 MHz', 'Alex-Laptop', '3.4', 38, 6],
  ['5 GHz', 'wifi', 'Channel 36, 80 MHz|頻道 36，80 MHz', 'Living room TV, Pats-iPhone', '31.2', 112, 1.6],
  ['2.4 GHz', 'wifi', 'Channel 6, 20 MHz|頻道 6，20 MHz', 'kitchen-speaker', '0.4', 186, 9],
  ['Wired|有線', 'server', 'LAN 1, 1 Gbit/s', 'nas', '10.1', 260, 3]
];
export function line(C, o = {}) {
  const L = C.L, ic = C.ic, H = 300, mid = 150;
  C.D.sg._ln = [6, o.sel ?? 1];
  const seg = (i, d, dur, up) => `<path class="sl0" d="${d}"/><path class="sl3" data-on="{{g._ln_${i}}}" d="${d}"/><path class="sl1" d="${d}" style="--d:${dur}s"/>${up ? `<path class="sl2" d="${d}" transform="translate(0 9)" style="--d:${up}s"/>` : ''}`;
  const fan = (y) => `M300 ${mid}C400 ${mid} 400 ${y} 500 ${y}`;
  const node = (i, x, y, icon, label, big) => `<button class="sn${big ? ' big' : ''}" style="left:${x}%;top:${y}px" aria-pressed="{{g._ln_${i}}}" aria-label="${L(label)}" onClick="{{f._ln_${i}}}">${ic(icon, big ? 26 : 19)}</button>`;
  const svg = `<svg viewBox="0 0 1000 ${H}" preserveAspectRatio="none" aria-hidden="true">${seg(0, `M60 ${mid}H300`, 1.4, 4)}${BAND.map((b, i) => seg(i + 2, fan(b[5]) + `M500 ${b[5]}H730`, b[6])).join('')}</svg>`;
  const rows = BAND.map((b, i) => `${node(i + 2, 50, b[5], b[1], b[0])}<div class="sb1" style="left:53%;top:${b[5]}px"><b>${L(b[0])}</b><small>${L(b[2])}</small></div><div class="sdv" style="left:74.5%;top:${b[5]}px"><span><b>${L(b[3])}</b></span><output>${b[4]}<small>Mbit/s</small></output></div>`).join('');
  const det = [
    ['Internet|互聯網', [['Address|地址', '203.0.113.24'], ['Gateway|網關', '203.0.113.1'], ['Name servers|名稱伺服器', '192.0.2.53, 192.0.2.54'], ['Type|類型', 'DHCP']]],
    ['RT-AX86U', [['Firmware|韌體', '3.0.0.4.388.8_4 Merlin'], ['Running for|運行時間', '3 d 5 h|3 日 5 個鐘'], ['Load, 1 5 15 min|負載，1 5 15 分鐘', '0.38 · 0.22 · 0.19'], ['Memory|記憶體', '41%']]],
    ...BAND.map((b, i) => [b[0], i < 3 ? [['Network|網絡', ['Harbour Home 6', 'Harbour Home 5G', 'Harbour Home'][i]], ['Channel|頻道', b[2]], ['Noise|雜訊', ['-92 dBm', '-91 dBm', '-84 dBm'][i]], ['Airtime used|佔用空中時間', ['4%', '31%', '46%'][i]]] : [['Port|端口', 'LAN 1'], ['Link|連線', '1 Gbit/s'], ['Errors|錯誤', '0'], ['Free ports|空閒端口', '3']]])
  ];
  const detail = det.map((d, i) => `<sc-if value="{{is._ln_${i}}}" hint-placeholder-val="{{ ${i === 1} }}"><div class="sdet"><b>${L(d[0])}</b>${d[1].map(r => `<span><small>${L(r[0])}</small>${L(r[1])}</span>`).join('')}</div></sc-if>`).join('');
  return `<section class="sline rise" aria-label="${L('Your network as one line|一條線睇晒你個網絡')}"><div class="scan">${svg}
${node(0, 6, mid, 'globe', 'Internet|互聯網', 1)}<div class="sl9" style="left:6%;top:${mid + 46}px"><b>${L('Internet|互聯網')}</b><small class="ok">${L('Connected|已連接')}</small></div>
<div class="sfig" style="left:18%;top:${mid - 60}px"><span class="disp">45.1</span><small>${L('Mbit/s down|Mbit/s 下載')}</small></div>
<div class="sfig up" style="left:18%;top:${mid + 26}px"><span class="disp s">8.8</span><small>${L('Mbit/s up|Mbit/s 上載')}</small></div>
${node(1, 30, mid, 'wifi', 'RT-AX86U', 1)}<div class="sl9" style="left:30%;top:${mid + 46}px"><b>RT-AX86U</b><small>${L('5 devices online|5 部裝置在線')}</small></div>
${rows}</div>${detail}</section>`;
}
// phone form: the same line turned upright
export function vline(C) {
  const L = C.L, ic = C.ic;
  const n = (icon, a, b, v, cls, d) => `<li class="${cls || ''}" style="--d:${d || 3}s"><span class="vn">${ic(icon, 18)}</span><span class="grow"><span class="t1">${L(a)}</span><span class="t2" style="display:block">${L(b)}</span></span>${v}</li>`;
  const r = (v) => `<output>${v}<small>Mbit/s</small></output>`;
  return `<ul class="vline">${n('globe', 'Internet|互聯網', '203.0.113.24', `<span class="vf"><span class="disp">45.1</span><small>${L('down|下載')}</small><span class="disp s up">8.8</span><small>${L('up|上載')}</small></span>`, 'big', 1.4)}${n('wifi', 'RT-AX86U', 'Merlin, 3 d 5 h|Merlin，3 日 5 個鐘', `<span class="tag good">${L('Healthy|正常')}</span>`, 'big', 2)}${n('wifi', '5 GHz', 'Living room TV, Pats-iPhone', r('31.2'), 'br', 1.6)}${n('server', 'Wired|有線', 'nas', r('10.1'), 'br', 3)}${n('wifi', '6 GHz', 'Alex-Laptop', r('3.4'), 'br', 6)}${n('wifi', '2.4 GHz', 'kitchen-speaker', r('0.4'), 'br last', 9)}</ul>`;
}
// the small line: lit is internet, router, radio, wired, devices, all or app
export const MINI = (() => {
  const P = { internet: 'M10 20H78', radio: 'M78 20C104 20 104 4 130 4H150M78 20C104 20 104 14 130 14H150M78 20C104 20 104 25 130 25H150', wired: 'M78 20C104 20 104 36 130 36H150', devices: 'M150 4C176 4 176 20 200 20M150 14C176 14 176 20 200 20M150 25C176 25 176 20 200 20M150 36C176 36 176 20 200 20M200 20H238' };
  P.all = P.internet + P.radio + P.wired + P.devices; P.router = ''; P.app = '';
  const ON = { internet: [0], router: [1], radio: [2, 3, 4], wired: [5], devices: [6], all: [0, 1, 2, 3, 4, 5, 6], app: [] };
  return { P, ON, N: [[10, 20, 6], [78, 20, 7], [140, 4, 3.5], [140, 14, 3.5], [140, 25, 3.5], [140, 36, 3.5], [238, 20, 6]] };
})();
export const LCSS = `
/* ---------- the signal line ---------- */
.sline{position:relative;border-radius:18px;background:var(--surf);border:1px solid var(--line);overflow:hidden}
.sline{container-type:inline-size}
.scan{position:relative;height:300px;margin:18px 26px 10px}
.scan>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.scan path{fill:none;vector-effect:non-scaling-stroke;stroke-linecap:round}
.sl0{stroke:var(--line);stroke-width:8}
.sl3{stroke:transparent;stroke-width:8;transition:stroke .3s}.sl3[data-on=true]{stroke:color-mix(in oklab,var(--primary) 28%,var(--surf))}
.sl1{stroke:var(--primary);stroke-width:3;stroke-dasharray:12 16;animation:lrun var(--d) linear infinite}
.sl2{stroke:var(--tertiary);stroke-width:2;stroke-dasharray:6 22;animation:lrun var(--d) linear infinite reverse}
.sn{position:absolute;width:38px;height:38px;transform:translate(-50%,-50%);border-radius:50%;display:grid;place-items:center;background:var(--surf)!important;color:var(--primary)!important;box-shadow:inset 0 0 0 2px var(--primary),0 0 0 5px var(--surf);transition:background .2s,color .2s;z-index:1}
.sn::before{content:'';position:absolute;inset:-4px}
.sn.big{width:60px;height:60px}
.sn[aria-pressed=true]{background:var(--primary)!important;color:var(--on-primary)!important}
.sn:hover{box-shadow:inset 0 0 0 2px var(--primary),0 0 0 5px var(--primary-c)}
.sl9{position:absolute;transform:translateX(-50%);text-align:center;line-height:1.3;white-space:nowrap;padding:0 6px}
.sl9 b,.sb1 b,.sdv b{display:block;font-weight:600;font-size:14px}.sl9 small,.sb1 small{display:block;font-size:13px;color:var(--sub)}
.sl9 small.ok{color:var(--on-good-c)}
.sfig{position:absolute;transform:translateX(-50%);display:flex;align-items:baseline;gap:7px;white-space:nowrap;color:var(--primary)}
.sfig small{font-size:13px;color:var(--sub)}
.sfig.up{color:var(--tertiary-t)}
.sb1{position:absolute;transform:translateY(-50%);background:var(--surf);padding:2px 12px 2px 4px;line-height:1.3;max-width:21%}
.sdv{position:absolute;right:0;transform:translateY(-50%);display:flex;align-items:baseline;gap:12px;line-height:1.3}
.sdv span{flex:1;min-width:0}.sdv b{font-weight:500}
.sdv output,.vline output{font-size:22px;font-weight:600;font-stretch:78%;font-variant-numeric:tabular-nums;white-space:nowrap}
.sdv output small,.vline output small{font-size:12.5px;font-weight:450;font-stretch:100%;color:var(--sub);margin-left:4px}
.sdet{display:grid;grid-template-columns:minmax(120px,.7fr) repeat(4,minmax(0,1fr));gap:20px;align-items:center;padding:14px 26px;border-top:1px solid var(--line);background:var(--surf-low);animation:fade .3s both}
.sdet>b{font-weight:620;font-size:15px}
.sdet span{font-size:14px;font-variant-numeric:tabular-nums;min-width:0}.sdet small{display:block;font-size:13px;color:var(--sub)}
@keyframes lrun{to{stroke-dashoffset:-28}}
@keyframes vrun{to{background-position-y:14px}}
.vline{list-style:none;margin:0;padding:4px 0;display:flex;flex-direction:column}
.vline li{position:relative;display:flex;align-items:center;gap:12px;min-height:52px;padding:4px 0}
.vline li.big{min-height:60px}
.vline li::after{content:'';position:absolute;left:18px;top:50%;bottom:-50%;width:3px;background:repeating-linear-gradient(180deg,var(--primary) 0 8px,var(--primary-c) 8px 14px);background-size:3px 14px;animation:vrun calc(var(--d) * .4) linear infinite}
.vline li.last::after{display:none}
.vn{position:relative;z-index:1;width:38px;height:38px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--surf);color:var(--primary);box-shadow:inset 0 0 0 2px var(--primary)}
.vline li.br .vn{width:30px;height:30px;margin:0 4px;box-shadow:inset 0 0 0 1.5px var(--line2);color:var(--sub)}
.vline li.br .vn svg{width:15px;height:15px}
.vf{display:flex;align-items:baseline;gap:4px;color:var(--primary)}.vf small{font-size:12px;color:var(--sub);margin-right:4px}.vf .up{color:var(--tertiary-t)}
@container (max-width:900px){.sfig small,.sb1 small{display:none}.sdv b{max-width:104px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sdet{gap:14px;padding:12px 18px}}
`;
