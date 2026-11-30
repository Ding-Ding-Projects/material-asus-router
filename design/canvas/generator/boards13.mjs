// The two boards that are allowed to be dramatic: the two-key confirmation that
// guards anything hard to undo, and the warning about the brother in three
// strengths. Each has its phone form. Their motion is in theme5.mjs; every state
// also has a still frame that reads without any motion.
import { ic } from './kit.mjs';
import { S } from './boards1.mjs';
import { panel } from './boards11.mjs';

export const P = (file, name2, bn, o) => S(file, name2, 'phone', '', '', Object.assign({ kind: 'phone', bn, pend: 0 }, o));

// ---------------- the two keys ----------------
const WRITES = [['lan_ipaddr', '198.51.100.1', '198.51.100.129'], ['dhcp_start', '198.51.100.100', '198.51.100.140'], ['dhcp_end', '198.51.100.199', '198.51.100.199']];
const cyl = (icon) => `<svg class="cyl" viewBox="0 0 160 160" aria-hidden="true"><g class="ctk">${Array.from({ length: 32 }, (_, k) => `<path style="--k:${k}" d="M80 4V11" transform="rotate(${k * 11.25} 80 80)"/>`).join('')}</g><circle class="cpr0" cx="80" cy="80" r="68"/><circle class="cpr" cx="80" cy="80" r="68" pathLength="100" transform="rotate(-90 80 80)"/><circle class="cb0" cx="80" cy="80" r="60"/><circle class="cb1" cx="80" cy="80" r="46"/><g class="plug"><path class="slot" d="M80 26V134"/><rect class="bow" x="64" y="42" width="32" height="76" rx="14"/><circle class="eye" cx="80" cy="60" r="7"/><path class="mark" d="M80 88V108"/></g></svg>`;
const bolt = `<span class="sbolt"><i></i><i></i><i></i></span>`;

function keysLogic(h) {
  const { V, T, canWrite, owner, self } = h;
  const st = V._s ?? 0, p = st === 5 ? 100 : st === 3 || st === 4 ? (V._p ?? 0) : 0;
  const ok = canWrite && owner;
  const put = (o) => { const cur = (self.state || {}).v || {}; self.setState({ v: Object.assign({}, cur, o) }); };
  const later = (ms, from, o) => setTimeout(() => { const cur = (self.state || {}).v || {}; if ((cur._s ?? 0) === from) put(o); }, ms);
  const N = ['idle', 'one', 'hold', 'both', 'slide', 'done', 'out', 'late'];
  const head = [T('Two keys and a bolt', '兩條鎖匙同一支門栓'), T('Key 1 is turned', '第一條鎖匙扭咗'), T('Keep holding key 2', '撳住第二條鎖匙唔好放'), T('Slide the bolt to run it', '拉門栓就會執行'), T('Almost there', '就快到'), T('Running', '執行緊'), T('Out. Nothing was written.', '走咗。乜都冇寫入。'), T('Too late. The keys went back.', '過咗時限。鎖匙彈返轉頭。')][st];
  const sub = [T('Turn key 1. Nothing is sent until the bolt reaches the router.', '扭第一條鎖匙。門栓未掂到路由器之前，乜都唔會送出。'), T('Half of the line is charged. Now press and hold key 2.', '條線充咗一半。而家撳住第二條鎖匙。'), T('Two seconds. Let go and it drains.', '兩秒。放手就會漏返晒。'), T('Both keys are in. The bolt is the last step.', '兩條鎖匙都入咗。門栓係最後一步。'), T('Let go before the end and the bolt springs back.', '未到底放手，門栓會彈返轉頭。'), T('The old values are saved. The guard puts them back if this computer does not return within 60 seconds.', '舊數值已經存好。呢部電腦 60 秒內返唔到嚟，守護就會放返。'), T('The line drained back to this app.', '條線漏返去呢個應用程式。'), T('A confirmation lives for 60 seconds. Start again when you are ready.', '一次確認只有 60 秒。準備好再嚟過。')][st];
  const step = (i, on, now) => ({ cls: 'sstep' + (on ? ' on' : '') + (now ? ' now' : ''), cur: now ? 'step' : 'false' });
  const live = st < 5;
  return { cls: 'sc s' + st, scene: !!(V._o ?? 1), head, sub, p, pPct: p + '%', bp: 'calc(' + p + ' * 1)',
    idle: st === 0, one: st === 1, hold: st === 2, both: st === 3 || st === 4, live, done: st === 5, out: st === 6, late: st === 7, ended: st === 6 || st === 7, notDone: st !== 5, write: st !== 5,
    s1: step(1, st > 0 && st < 6, st === 0), s2: step(2, st > 2 && st < 6, st === 1 || st === 2), s3: step(3, st === 5, st === 3 || st === 4),
    k1Aria: st > 0 && st < 6 ? 'true' : 'false', k2Aria: st > 2 && st < 6 ? 'true' : 'false',
    turn1: () => { if (ok && st === 0) put({ _s: 1 }); },
    hold2: () => { if (!ok) return; if (st === 1) { put({ _s: 2 }); later(2000, 2, { _s: 3, _p: 0 }); } else if (st === 2) put({ _s: 1 }); },
    slide: (e) => { if (!ok || (st !== 3 && st !== 4)) return; const z = Number(e && e.target ? e.target.value : 0) || 0; put(z >= 97 ? { _s: 5, _p: 100 } : { _s: 4, _p: z }); },
    pull: () => { if (!ok || (st !== 3 && st !== 4)) return; put({ _s: 4, _p: 100 }); later(700, 4, { _s: 5 }); },
    exit: () => put(st > 4 ? { _o: 0 } : { _s: 6, _p: 0 }), again: () => put({ _s: 0, _p: 0, _o: 1 }), close: () => put({ _o: 0, _s: 0, _p: 0 }), open: () => put({ _o: 1, _s: 0, _p: 0 }),
    wrT: [T('Exactly what will be written', '實際會寫入乜'), T('Running now', '而家執行緊'), T('What was not written', '冇寫入嘅嘢')][st === 5 ? 1 : st > 5 ? 2 : 0], exitTxt: st > 4 ? T('Close', '閂') : T('Emergency exit', '緊急出口'), locked: !ok,
    pv: N.map((_, i) => ({ pressed: st === i ? 'true' : 'false', go: () => put({ _o: 1, _s: i, _p: i === 4 ? 62 : 0 }) })), pvIdx: st };
}
const PV = ['Idle|未開始', 'Key 1|鎖匙一', 'Holding|撳住', 'Both keys|兩條入咗', 'Sliding|拉緊', 'Done|完成', 'Cancelled|取消', 'Expired|過時'];
const sceneBar = (C) => `<div class="scbar"><span>${C.L('Canvas only|只限畫布')}</span><div class="seg" role="group" aria-label="${C.L('Show a state|顯示一個狀態')}" style="--cnt:8;--idx:{{x.pvIdx}}"><i class="ind"></i>${PV.map((s, i) => `<button aria-pressed="{{x.pv.${i}.pressed}}" onClick="{{x.pv.${i}.go}}">${C.L(s)}</button>`).join('')}</div></div>`;
const cells = (n, half) => Array.from({ length: n }, (_, k) => `<i class="${k < half ? 'a' : 'b'}" style="--k:${k < half ? k : k - half};--r:${n - 1 - k}"></i>`).join('');
const writeTable = (C) => `<div class="wr">${WRITES.map((w, j) => `<div class="wrow" style="--j:${j}"><code>${w[0]}</code><span class="old">${w[1]}</span>${ic('arrow', 16)}<span class="new">${w[2]}</span></div>`).join('')}<div class="wrow cmd" style="--j:3"><code>service restart_net_and_phy</code><span>${C.L('every device drops for about 40 seconds|所有裝置斷大約 40 秒')}</span></div></div>`;
const RUN = [['Old values saved|舊數值存咗', '0.2 s|0.2 秒', 1], ['Three settings written and read back|寫入三項設定再讀返核對', '0.9 s|0.9 秒', 1], ['Network restarting|網絡重啟緊', 'now|而家', 2], ['Waiting for this computer at 198.51.100.129|等呢部電腦喺 198.51.100.129 返嚟', 'guard 60 s|守護 60 秒', 0]];
const runList = (C) => `<div class="runl">${RUN.map((r, j) => `<div class="runr r${r[2]}" style="--j:${j}"><span class="rm">${r[2] === 1 ? ic('check', 16, 2.6) : ''}</span><span class="grow">${C.L(r[0])}</span><small>${C.L(r[1])}</small></div>`).join('')}</div>`;
const burst = `<span class="sburst" aria-hidden="true"><u></u><u></u><u></u>${Array.from({ length: 18 }, (_, i) => `<i style="--a:${i * 20}deg;--q:${46 + (i % 3) * 26}px"></i>`).join('')}</span>`;

// ---------------- the brother ----------------
const WHO = [['Alex', 'game', 'Ranked match on Game-Console, 34 minutes in|用 Game-Console 打排位賽，打咗 34 分鐘', 'loses the match|輸咗場波', 3], ['Alex', 'mic', 'Voice call open on the same device|同一部機開住語音通話', 'cut off|斷線', 2], ['Pat', 'tv', 'Film on Living room TV, 12 minutes left|Living room TV 睇緊戲，仲有 12 分鐘', 'stops for 3 minutes|停三分鐘', 1]];
const whoRows = (C, n) => `<div class="whol">${WHO.slice(0, n).map((w, j) => `<div class="whor" style="--j:${j}"><span class="whoi">${ic(w[1], 19)}</span><span class="grow"><b>${w[0]}</b><span>${C.L(w[2])}</span></span><em class="w${w[4]}">${C.L(w[3])}</em></div>`).join('')}</div>`;
const NODES = [[620, 40, 'game', 'Game-Console'], [690, 100, 'mic', 'Voice call|語音通話'], [620, 160, 'tv', 'Living room TV']];
const snapLine = (C) => `<div class="snap" aria-hidden="true"><svg viewBox="0 0 760 200" preserveAspectRatio="xMidYMid meet"><path class="sn0" pathLength="1" d="M60 100H300"/><g class="snl"><path d="M300 100L338 92L352 108L362 99"/></g><g class="snr">${NODES.map(n => `<path d="M452 100C520 100 540 ${n[1]} ${n[0]} ${n[1]}"/>`).join('')}<path d="M400 101L416 91L430 108L452 100"/></g><g class="spk">${[[-34, -46], [30, -52], [-10, -70], [48, -18], [-52, -12], [14, 46], [-30, 40], [44, 30]].map((q, k) => `<circle cx="381" cy="100" r="${k % 2 ? 3 : 4}" style="--x:${q[0]}px;--y:${q[1]}px;--k:${k}"/>`).join('')}</g></svg><span class="sno r" style="left:7.9%;top:50%">${ic('wifi', 22)}</span>${NODES.map((n, k) => `<span class="sno d" style="--k:${k};left:${(n[0] / 7.6).toFixed(1)}%;top:${n[1] / 2}%">${ic(n[2], 18)}</span>`).join('')}</div>`;
const siren = (side) => `<span class="siren ${side}" aria-hidden="true"><i></i><b></b></span>`;
const l3 = (C, o = {}) => `<div class="bm3 ${o.cls || ''}" role="alertdialog" aria-label="${C.L('Prepare for brother mad|準備迎接阿哥發火')}"><span class="hz t" aria-hidden="true"></span><span class="hz b" aria-hidden="true"></span>${siren('l')}${siren('r')}<div class="bm3i"><span class="bm3k">${ic('flame', 18, 2.2)}${C.L('Level 3 of 3 · Restart the router · off for about 3 minutes|第 3 級，最高 3 級 · 重啟路由器 · 斷大約 3 分鐘')}</span><span class="bm3t">${C.L('Prepare for brother mad|準備迎接阿哥發火')}</span>${snapLine(C)}${whoRows(C, 3)}<div class="bm3a"><button class="bmout" ${o.f ? 'onClick="{{x.back}}"' : ''}>${ic('back', 22)}<span>${C.L('Back out|算啦，退返出去')}</span></button><button class="bmhold${o.phone ? ' ph1' : ''} ${o.f ? '{{x.holdCls}}' : ''}" ${o.f ? 'onClick="{{x.hold}}"' : ''}><i class="hf"></i><span>${o.f ? '{{x.holdTxt}}' : C.L('Hold 3 seconds to continue|撳住 3 秒繼續')}</span></button></div><span class="bm3f">${C.L('Wait until the match ends: about 11 minutes.|等場比賽完：大約 11 分鐘。')} <button class="lnk" ${o.f ? 'onClick="{{x.back}}"' : ''}>${C.L('Ask me again then|到時再問我')}</button></span></div></div>`;
const l2 = (C, o = {}) => `<div class="bm2 ${o.cls || ''}"><div class="bm2c"><span class="bmr" aria-hidden="true"><i></i><i></i><i></i></span><div class="bm2h"><span class="bmf">${ic('alert', 24, 2.1)}</span><div class="grow"><b>${C.L('Somebody will notice|有人會發現')}</b><span>${C.L('Level 2 · Change the 5 GHz channel · off for about 20 seconds|第 2 級 · 轉 5 GHz 頻道 · 斷大約 20 秒')}</span></div></div>${whoRows(C, 2)}<div class="acts">${C.btn('Wait for a gap|等有空檔先', { k: 'fill', ic: 'clock', w: false })}${C.btn('Change it now|而家轉', { k: 'out', w: false })}</div></div></div>`;
const l1 = (C, o = {}) => `<div class="bm1 ${o.cls || ''}"><div class="bm1c"><span class="bmf s">${ic('info', 20)}</span><span class="grow"><b>${C.L('Alex may feel a blip|Alex 可能窒一窒')}</b><span>${C.L('Level 1 · under 2 seconds|第 1 級 · 唔使 2 秒')}</span></span><button class="lnk">${C.L('Undo|還原')}</button></div></div>`;
const shot = (label, n, body, act) => `<figure class="bmfig rise"><figcaption><b>${n}</b><span>${label}</span>${act || ''}</figcaption>${body}</figure>`;
const faux = (inner, cls = '') => `<div class="faux ${cls}"><div class="fxr"><i></i><i></i><i></i><i></i><i></i></div><div class="fxm"><i class="h"></i><i></i><i></i><i style="width:62%"></i><i class="p"></i></div>${inner}</div>`;

function madLogic(h) {
  const { V, T, set, canWrite, self } = h;
  const put = (o) => { const cur = (self.state || {}).v || {}; self.setState({ v: Object.assign({}, cur, o) }); };
  const hs = V._h ?? 0;
  return { full: !!V._f, holdCls: hs === 1 ? 'hold' : hs === 2 ? 'went' : '', holdTxt: hs === 1 ? T('Keep holding, or let go to stop', '繼續撳住，放手就停') : hs === 2 ? T('Continuing to the two keys', '去緊兩條鎖匙') : T('Hold 3 seconds to continue', '撳住 3 秒繼續'),
    hold: () => { if (!canWrite) return; if (hs === 0) { put({ _h: 1 }); setTimeout(() => { if (((self.state || {}).v || {})._h === 1) put({ _h: 2 }); }, 3000); } else put({ _h: 0 }); },
    back: () => set({ _h: 0, _f: 0, _bk: 1 }), open: () => set({ _f: 1, _h: 0, _bk: 0 }), backed: !!V._bk && !V._f,
    r1: !!(V._r1 ?? 0), r1n: !(V._r1 ?? 0), r2: !!(V._r2 ?? 0), r2n: !(V._r2 ?? 0), r3: !!(V._r3 ?? 0), r3n: !(V._r3 ?? 0),
    play1: () => set({ _r1: V._r1 ? 0 : 1 }), play2: () => set({ _r2: V._r2 ? 0 : 1 }), play3: () => set({ _r3: V._r3 ? 0 : 1, _h: 0 }) };
}
const twice = (k, body) => `<sc-if value="{{x.${k}}}" hint-placeholder-val="{{ false }}">${body}</sc-if><sc-if value="{{x.${k}n}}" hint-placeholder-val="{{ true }}">${body}</sc-if>`;
const replay = (C, f) => `<button class="btn ton sm" onClick="{{x.${f}}}">${ic('play', 16)}<span>${C.L('Play again|再播')}</span></button>`;

export const B13 = [
  S('SuperConfirm', 'Two-key confirmation|兩條鎖匙確認', 'danger', 'fourkey', 'Confirm|確認', {
    h: 1000, hasStage: false, logic: keysLogic, pend: 0,
    states: { key1: { _s: 1 }, hold: { _s: 2 }, both: { _s: 3 }, slide: { _s: 4, _p: 62 }, done: { _s: 5 }, cancelled: { _s: 6 }, expired: { _s: 7 }, closed: { _o: 0 } },
    shows: 'The full-screen super confirmation. Two key cylinders sit on the signal line between this app and the router. Turning key 1 charges the first half of the line, holding key 2 for two seconds charges the rest cell by cell, then a bolt is pushed along the line; when it reaches the router the line connects and the panel says what is running now. What will be written is on screen the whole time, and so is the emergency exit. The states are idle, key 1, holding key 2, both keys, sliding, done, cancelled and expired.',
    tryIt: 'key 1, then key 2 (it turns itself after two seconds; click it again to let go), then drag the bolt or Slide it for me; Emergency exit at any moment and watch the line drain back; the state switch at the foot jumps to any state; Tweaks > motion standard, calm and off, dark, accent, lang both, role viewer (the keys do nothing).',
    real: 'the two-key confirmation the app already asks for before a destructive action.', unbuilt: 'The full-screen scene, the cylinders and the sliding bolt are design only. On the canvas the hold is one click; the app uses a real press and hold, with the Space key for keyboards.',
    dram: 'The plug and its key turn a quarter, the 32 marks round it light in turn, the line cells charge one after another, the cylinder rumbles while held, the bolt drags sparks, and on completion the line flashes end to end with three rings and eighteen rays. Cancelling drains the cells in reverse order. 320 ms per turn, 2 s for the hold, 900 ms for the connection.', norm: 'The panels rise; the step list follows the state.',
    build: (C) => {
      const L = C.L;
      C.over += `<sc-if value="{{x.scene}}" hint-placeholder-val="{{ true }}"><div class="{{x.cls}}" role="alertdialog" aria-modal="true" aria-label="${L('Two-key confirmation|兩條鎖匙確認')}">
<header class="sch5"><div class="grow"><span class="sck">${ic('shield', 18, 2)}${L("Change the router's own address|改路由器自己嘅地址")}</span><h2>{{x.head}}</h2><p>{{x.sub}}</p></div><div class="scx"><button class="sexit" onClick="{{x.exit}}">${ic('x', 20, 2.4)}<span>{{x.exitTxt}}</span></button><sc-if value="{{x.live}}" hint-placeholder-val="{{ true }}"><span class="sexp"><i></i><span class="sxn">${L('Expires in|剩低')} <b class="sxd"></b> s</span></span></sc-if></div></header>
<div class="sline2"><span class="sflash" aria-hidden="true"></span><span class="snode a">${ic('laptop', 24)}</span><span class="scell c0">${cells(5, 5)}</span><button class="skey k1" aria-pressed="{{x.k1Aria}}" aria-label="${L('Turn key 1|扭第一條鎖匙')}" onClick="{{x.turn1}}">${cyl()}</button><span class="scell c1">${cells(10, 5)}</span><button class="skey k2" aria-pressed="{{x.k2Aria}}" aria-label="${L('Hold key 2|撳住第二條鎖匙')}" onClick="{{x.hold2}}">${cyl()}</button><span class="scell c2">${cells(4, 4)}</span><span class="schan" style="--p:{{x.p}}">${bolt}<span class="sfill"></span><input type="range" min="0" max="100" step="1" value="{{x.p}}" aria-label="${L('Slide the bolt to run it|拉門栓執行')}" onInput="{{x.slide}}"></span><span class="scell c3">${cells(4, 4)}</span><span class="snode r">${ic('wifi', 26)}${burst}</span>
<b class="slab" style="left:2.6%">${L('This app|呢個應用程式')}</b><b class="slab" style="left:24.2%">${L('Key 1: turn|鎖匙一：扭')}</b><b class="slab" style="left:51.2%">${L('Key 2: hold 2 s|鎖匙二：撳住 2 秒')}</b><b class="slab" style="left:75.5%">${L('Bolt: slide to the end|門栓：拉到底')}</b><b class="slab" style="left:97.2%">RT-AX86U</b></div>
<div class="scg"><section class="scp"><h3>{{x.wrT}}</h3><sc-if value="{{x.write}}" hint-placeholder-val="{{ true }}">${writeTable(C)}</sc-if><sc-if value="{{x.done}}" hint-placeholder-val="{{ false }}">${runList(C)}</sc-if></section>
<section class="scp"><h3>${L('Your moves|你要做嘅')}</h3><ol class="sst"><li class="{{x.s1.cls}}" aria-current="{{x.s1.cur}}"><span></span>${L('Turn key 1|扭第一條鎖匙')}</li><li class="{{x.s2.cls}}" aria-current="{{x.s2.cur}}"><span></span>${L('Hold key 2 for two seconds|撳住第二條鎖匙兩秒')}</li><li class="{{x.s3.cls}}" aria-current="{{x.s3.cur}}"><span></span>${L('Slide the bolt to the router|將門栓拉到路由器')}</li></ol><div class="sca"><sc-if value="{{x.idle}}" hint-placeholder-val="{{ true }}"><button class="btn wh" onClick="{{x.turn1}}">${ic('key', 20)}<span>${L('Turn key 1|扭第一條鎖匙')}</span></button></sc-if><sc-if value="{{x.one}}" hint-placeholder-val="{{ false }}"><button class="btn wh" onClick="{{x.hold2}}">${ic('key', 20)}<span>${L('Hold key 2|撳住第二條鎖匙')}</span></button></sc-if><sc-if value="{{x.hold}}" hint-placeholder-val="{{ false }}"><button class="btn gh" onClick="{{x.hold2}}"><span>${L('Let go|放手')}</span></button></sc-if><sc-if value="{{x.both}}" hint-placeholder-val="{{ false }}"><button class="btn wh" onClick="{{x.pull}}">${ic('arrow', 20)}<span>${L('Slide it for me|幫我拉')}</span></button></sc-if><sc-if value="{{x.ended}}" hint-placeholder-val="{{ false }}"><button class="btn wh" onClick="{{x.again}}">${ic('refresh', 20)}<span>${L('Start again|再嚟過')}</span></button><button class="btn gh" onClick="{{x.close}}"><span>${L('Leave|離開')}</span></button></sc-if><sc-if value="{{x.done}}" hint-placeholder-val="{{ false }}"><a class="btn gh" href="Changes.dc.html">${ic('history', 20)}<span>${L('Watch it in change history|喺變更記錄睇住佢')}</span></a></sc-if></div></section>
<section class="scp"><h3>${L('Who is cut off|邊個會斷線')}</h3><div class="scw"><span>${ic('game', 18)}<b>Alex</b>${L('ranked match on Game-Console|用 Game-Console 打排位賽')}</span><span>${ic('tv', 18)}<b>Pat</b>${L('film on Living room TV|Living room TV 睇緊戲')}</span><span>${ic('server', 18)}<b>nas</b>${L('backup, resumes by itself|備份緊，會自己續')}</span></div><p class="t2">${L('Undo is kept for 90 days. The guard needs no internet.|可以還原 90 日。守護唔使上網都運作。')}</p></section></div>
${sceneBar(C)}</div></sc-if>`;
      return `<div class="cols c84"><div class="stk">${panel(C, 'sc1', 'What asks for two keys|邊啲要兩條鎖匙', C.rows([['route', "Change the router's own address|改路由器自己嘅地址", 'Every device drops for about 40 seconds|所有裝置斷大約 40 秒', ['Two keys|兩條鎖匙', 'warn']], ['power', 'Restart the router|重啟路由器', 'Off for about 3 minutes|斷大約 3 分鐘', ['Two keys|兩條鎖匙', 'warn']], ['upload', 'Write new firmware|寫入新韌體', 'Cannot be undone from here|喺呢度還原唔到', ['Four keys|四條鎖匙', 'bad']], ['pause', 'Pause the recorder|暫停記錄器', 'Owner only|只限擁有人', ['Two keys|兩條鎖匙', 'warn']], ['trash', 'Delete part of the history|刪除部分記錄', 'Owner only|只限擁有人', ['Four keys|四條鎖匙', 'bad']]]))}</div><div class="stk">${panel(C, 'sc2', 'Open it again|再開一次', `<p class="lead">${L('The last one ended without writing anything.|上次乜都冇寫入就完咗。')}</p><button class="btn fill" onClick="{{x.open}}">${ic('key', 20)}<span>${L('Open the two keys|打開兩條鎖匙')}</span></button>`, { gap: 1 })}</div></div>`;
    }
  }),
  P('PhoneSuper', 'Two keys|兩條鎖匙', 0, {
    name: 'Phone: two-key confirmation', hasStage: false, logic: keysLogic, bare: 1,
    states: { key1: { _s: 1 }, hold: { _s: 2 }, slide: { _s: 4, _p: 62 }, done: { _s: 5 }, cancelled: { _s: 6 }, expired: { _s: 7 } },
    shows: 'The two keys at phone width: the same scene with the line turned upright. What will be written is at the top, the two cylinders and the bolt go down the line to the router, and the emergency exit stays at the foot under the thumb.', tryIt: 'key 1, key 2, then the bolt or Slide it for me; Emergency exit; Tweaks > motion, dark, accent, lang both.', real: 'the two-key confirmation at phone width.', unbuilt: 'Design only.', dram: 'The keys turn, the upright line charges, the bolt runs down to the router and the line connects.', norm: 'None.',
    build: (C) => {
      const L = C.L;
      C.over += `<div class="{{x.cls}} pho" role="alertdialog" aria-label="${L('Two-key confirmation|兩條鎖匙確認')}"><div class="sb" aria-hidden="true"><span>19:49</span><span>${ic('wifi', 16, 2.4)}</span></div><header class="sch5"><span class="sck">${ic('shield', 16, 2)}${L("Change the router's own address|改路由器自己嘅地址")}</span><h2>{{x.head}}</h2><p>{{x.sub}}</p></header>
<sc-if value="{{x.write}}" hint-placeholder-val="{{ true }}">${writeTable(C)}</sc-if><sc-if value="{{x.done}}" hint-placeholder-val="{{ false }}">${runList(C)}</sc-if>
<div class="pline"><span class="pseg g0">${cells(6, 6)}</span><button class="skey k1" aria-pressed="{{x.k1Aria}}" aria-label="${L('Turn key 1|扭第一條鎖匙')}" onClick="{{x.turn1}}">${cyl()}</button><b class="plab">${L('Key 1: turn|鎖匙一：扭')}</b><span class="pseg g1">${cells(10, 5)}</span><button class="skey k2" aria-pressed="{{x.k2Aria}}" aria-label="${L('Hold key 2|撳住第二條鎖匙')}" onClick="{{x.hold2}}">${cyl()}</button><b class="plab">${L('Key 2: hold 2 s|鎖匙二：撳住 2 秒')}</b><span class="pseg g2">${cells(4, 4)}</span><span class="snode r">${ic('wifi', 22)}${burst}</span><b class="plab">RT-AX86U</b></div>
<div class="schan" style="--p:{{x.p}}">${bolt}<span class="sfill"></span><em>${L('Slide to the router|拉去路由器')}</em><input type="range" min="0" max="100" step="1" value="{{x.p}}" aria-label="${L('Slide the bolt to run it|拉門栓執行')}" onInput="{{x.slide}}"></div>
<div class="pexit"><sc-if value="{{x.both}}" hint-placeholder-val="{{ false }}"><button class="btn gh" onClick="{{x.pull}}"><span>${L('Slide it for me|幫我拉')}</span></button></sc-if><sc-if value="{{x.ended}}" hint-placeholder-val="{{ false }}"><button class="btn wh" onClick="{{x.again}}"><span>${L('Start again|再嚟過')}</span></button></sc-if><button class="sexit" onClick="{{x.exit}}">${ic('x', 20, 2.4)}<span>{{x.exitTxt}}</span></button></div></div>`;
      return '';
    }
  }),
  S('BrotherMad', 'Prepare for brother mad|準備迎接阿哥發火', 'danger', 'fourkey', 'Warnings|警告', {
    name: 'Prepare for brother mad', h: 1700, hasStage: false, logic: madLogic, pend: 0, states: { full: { _f: 1 }, holding: { _h: 1 }, went: { _h: 2 } },
    shows: 'The warning about the brother in its three strengths, each playing inside a small picture of the app. Level 1 is a nudge in the corner. Level 2 is a card that shakes, throws rings and says who is home and what they are doing. Level 3 takes the whole screen: sirens, hazard stripes, the line snapping between the router and the devices it feeds, the list of what each person loses, a slow hold to continue, and Back out as the large easy choice. Below them, the same three as calm stills. Nothing blocks input for longer than the three-second hold, and Escape always backs out.',
    tryIt: 'Play again on each; Hold 3 seconds to continue (it fills, click again to let go); Back out; Fill the whole board; Tweaks > motion standard and off (the picture stays complete), dark, accent, lang both, role viewer.',
    real: 'the warning the app shows when an action would disturb somebody.', unbuilt: 'The three strengths and the snapping line are design only; knowing what each person is doing needs the household screen.',
    dram: 'Level 3: the title slams in (520 ms), two sirens sweep every 1.6 s, the stripes run, the line stretches and snaps with eight sparks at 900 ms, the three devices go dark in turn, the hold fills in 3 s. Level 2: one shake of 600 ms and three rings. Level 1: one nudge of 420 ms.', norm: 'Who is home arrives row by row.',
    build: (C) => {
      const L = C.L;
      C.over += `<sc-if value="{{x.full}}" hint-placeholder-val="{{ false }}"><div class="bmfull">${l3(C, { f: 1 })}</div></sc-if>`;
      return `<div class="bmgrid">${shot(L('Takes the screen. A slow hold, and an easy way back.|佔晒個螢幕。慢慢撳住先繼續，退出好容易。'), L('Level 3|第 3 級'), `<div class="faux l3">${twice('r3', l3(C, { f: 1 }))}</div>`, `${replay(C, 'play3')}<button class="btn out sm" onClick="{{x.open}}"><span>${L('Fill the whole board|佔滿成塊板')}</span></button>`)}
<div class="cols c66">${shot(L('A card that shakes once and says who is home.|一張震一震嘅卡，話你知邊個喺屋企。'), L('Level 2|第 2 級'), faux(twice('r2', l2(C)), 'l2'), replay(C, 'play2'))}${shot(L('A nudge in the corner. It goes away by itself.|喺角落輕輕提一提，自己會走。'), L('Level 1|第 1 級'), faux(twice('r1', l1(C)), 'l1'), replay(C, 'play1'))}</div>
<h3 class="bmh">${L('The calm stills: what reduced motion shows|靜態版：減少動態時見到嘅畫面')}</h3>
<div class="bmst calm"><div class="faux l3"><div class="mini3">${l3(C)}</div></div>${faux(l2(C), 'l2')}${faux(l1(C), 'l1')}</div></div>`;
    }
  }),
  P('PhoneMad', 'Warning|警告', 0, {
    name: 'Phone: prepare for brother mad', hasStage: false, logic: madLogic, bare: 1, states: { holding: { _h: 1 } },
    shows: 'Level 3 at phone width: the stripes, sirens and the snapping line above the list of who loses what. Back out is the large button under the thumb; the slow hold is the small one above it.', tryIt: 'the hold, Back out, Tweaks > motion off, dark, lang both.', real: 'the warning at phone width.', unbuilt: 'Design only. The phone also vibrates twice when the line snaps, unless vibration is off.', dram: 'The title slams, the sirens sweep, the line snaps, the hold fills in 3 s.', norm: 'None.',
    build: (C) => { C.over += `<div class="bmph">${l3(C, { f: 1, cls: 'pho', phone: 1 })}</div>`; return ''; }
  })
];
