// The key confirmation, drawn again: a vault with one cylinder per key, the key cards,
// and the status of the brother beside it. Five keys at Level 4, four below. The keys
// are those of the app. Styles and motion are in theme12.mjs.
import { madBy } from './boards23.mjs';
import { ic } from './kit.mjs';
import { S } from './boards1.mjs';
import { P } from './boards13.mjs';

// [what changes, the value, what follows] by level
const CHANGE = [
  ['Wi-Fi power, 80% to 60%|Wi-Fi 功率，80% 轉 60%', 'wl1_txpower = 60', 'A blip of a second or two|窒一兩秒'],
  ['Change the 5 GHz channel|轉 5 GHz 頻道', 'wl1_chanspec = 36/80', 'Wi-Fi drops for up to a minute|Wi-Fi 斷最多一分鐘'],
  ['Restart the router|重啟路由器', 'reboot', 'Everything offline for about 3 minutes|所有嘢斷大約 3 分鐘'],
  ['Change the main Wi-Fi name|改主 Wi-Fi 名', 'wl1_ssid = Maple Nest 5G', '31 devices rejoin by hand, and it stays changed|31 部裝置人手連返，改咗就一直係咁']
];
// where he is: [state, where, how the app knows, what the schedule says, devices, allowed level]
const BRO = [
  ['home', 'Home|喺屋企', 'His phone is on the Wi-Fi.|佢部電話連住 Wi-Fi。', 'At home until 23:00|喺屋企，到 23:00', ['Alex-Phone', 'Game-Console'], 1],
  ['work', 'Home, working|喺屋企做緊嘢', 'A meeting may be going on.|可能開緊會。', 'Working hours, 09:00 to 18:00|返工時間，09:00 至 18:00', ['Work-Laptop', 'Alex-Phone'], 1],
  ['sleep', 'Home, asleep|喺屋企瞓緊', 'His phone is on the Wi-Fi.|佢部電話連住 Wi-Fi。', 'Sleeping, 23:00 to 07:00|瞓覺，23:00 至 07:00', ['Alex-Phone'], 0],
  ['away', 'Away|唔喺屋企', 'None of his devices is on the Wi-Fi.|佢冇一部裝置連住 Wi-Fi。', 'At home until 23:00|喺屋企，到 23:00', [], 3],
  ['unk', 'Cannot tell|睇唔到', 'The router cannot see him. He may be home.|路由器睇唔到佢，佢可能喺屋企。', 'At home until 23:00|喺屋企，到 23:00', null, 1]
];
const SKY = 'Your brother\'s expectations are sky high. Even an atom growing wrong will start a war!|你兄弟要求高到上天，連一粒原子生錯咗都會開戰！';

const rad = (a) => a * Math.PI / 180;
const pt = (r, a) => (r * Math.cos(rad(a))).toFixed(2) + ' ' + (r * Math.sin(rad(a))).toFixed(2);
const arc = (r, a0, a1) => `M${pt(r, a0)}A${r} ${r} 0 0 1 ${pt(r, a1)}`;
// one drawing for four keys and one for five; the centre of the drawing is 0,0
const vault = (n) => {
  const st = 360 / n;
  const key = (_, i) => { const a = -90 + i * st; return `<g class="vk21 {{x.vk.${i}}}" style="--j:${i}"><g transform="rotate(${a.toFixed(2)})"><path class="tr21" d="M139 0H92"/><path class="bm21" pathLength="1" d="M139 0H92"/><path class="bh21" pathLength="1" d="M139 0H92"/><circle class="sp21" cx="139" cy="0" r="6"/><g class="sgm21"><path class="sg21" d="${arc(74, -st / 2 + 3.5, st / 2 - 3.5)}"/></g></g><g transform="translate(${pt(178, a)})"><circle class="ha21" r="44"/><circle class="c0" r="38"/><circle class="c1" r="28"/><g class="plg21"><rect class="slt21" x="-3.5" y="-22" width="7" height="44" rx="3.5"/><circle class="bow21" cy="-7" r="11"/><circle class="eye21" cy="-9" r="3.6"/><path class="bit21" d="M0 4V20M0 13H7M0 19H6"/></g><g transform="translate(30 30)"><circle class="nb21" r="14"/><text class="nt21" y="5.2">${i + 1}</text></g></g></g>`; };
  return `<svg class="vs21" viewBox="-240 -240 480 480" aria-hidden="true"><defs><radialGradient id="vg21-${n}"><stop offset="0" stop-color="var(--vl)" stop-opacity=".75"/><stop offset=".45" stop-color="var(--vl)" stop-opacity=".22"/><stop offset="1" stop-color="var(--vl)" stop-opacity="0"/></radialGradient></defs>
<circle class="vd21" r="229"/><g class="vt21">${Array.from({ length: 72 }, (_, k) => `<path class="${k % 6 ? '' : 'b'}" d="M${k % 6 ? 211 : 207} 0H216" transform="rotate(${k * 5})"/>`).join('')}</g>${Array.from({ length: 12 }, (_, k) => `<g transform="rotate(${k * 30 + 15})"><rect class="vb21" style="--j:${k}" x="212" y="-9" width="26" height="18" rx="5"/></g>`).join('')}
<circle class="vg21" r="190" fill="url(#vg21-${n})"/><circle class="vw21" r="100"/>${Array.from({ length: n }, key).join('')}
<circle class="hr0" r="100"/><circle class="hr1" r="100" pathLength="100" transform="rotate(-90)"/><circle class="cf21" r="56"/><text class="ct21" y="9"><tspan class="n">{{x.count}}</tspan><tspan class="s" dx="2">/${n}</tspan></text><text class="cl21" y="31">{{x.coreT}}</text><g class="un21"><circle r="56"/><path d="M-17 -2H17V22H-17ZM-10 -2V-13A10 10 0 0 1 9 -17M0 7V13"/></g></svg>`;
};
const when = (v, body, def) => `<sc-if value="{{x.${v}}}" hint-placeholder-val="{{ ${def ? 'true' : 'false'} }}">${body}</sc-if>`;

const house = `<svg class="hs21" viewBox="0 0 200 168" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><g class="str21"><circle cx="34" cy="26" r="1.6"/><circle cx="58" cy="14" r="1.3"/><circle cx="172" cy="62" r="1.5"/><circle cx="150" cy="14" r="1.2"/><circle cx="26" cy="66" r="1.2"/></g><circle class="sun21" cx="164" cy="32" r="13"/><path class="mn21" d="M168 18A14 14 0 1 0 174 41A12 12 0 0 1 168 18Z"/><path class="gnd21" d="M-160 142Q60 128 112 138T360 136V168H-160Z"/>
<g class="wv21"><path style="--j:0" d="M88 40A17 17 0 0 1 112 40"/><path style="--j:1" d="M79 31A30 30 0 0 1 121 31"/><path style="--j:2" d="M70 22A43 43 0 0 1 130 22"/><circle cx="100" cy="48" r="4"/></g>
<g class="hb21"><rect class="chm21" x="130" y="56" width="13" height="26"/><path class="rf21" d="M38 94L100 52L162 94Z"/><rect class="wl21" x="50" y="92" width="100" height="56"/><rect class="dr21" x="91" y="112" width="20" height="36" rx="2"/><g class="wn21"><rect x="60" y="104" width="22" height="20" rx="2"/><rect x="120" y="104" width="22" height="20" rx="2"/></g><g class="lmp21"><circle class="lg21" cx="71" cy="114" r="20"/><path d="M71 104V109M65 115L68 109H74L77 115Z"/></g><g class="me21"><circle cx="131" cy="111" r="4"/><path d="M123 124Q131 112 139 124Z"/></g><g class="cr21"><path d="M74 92L68 104L77 112L70 126"/></g><circle class="mh21" cx="131" cy="98" r="4.4"/><circle class="ml21" cx="131" cy="98" r="4.4"/><text class="q21" x="131" y="121">?</text></g>
<g class="zz21"><text x="150" y="66" style="--j:0">z</text><text x="160" y="54" style="--j:1">z</text><text x="172" y="38" style="--j:2">z</text></g></svg>`;

const brother = (C) => { const L = C.L; const row = (icon, k, v) => `<div class="bl21">${ic(icon, 18, 2)}<dt>${L(k)}</dt><dd>${v}</dd></div>`;
  return `<section class="br21 {{x.bc}} {{record}}" aria-label="${L('Brother status|兄弟狀態')}"><div class="bt21"><div class="bh21b">${house}</div><div class="bw21"><span class="bk21">${L('Brother status|兄弟狀態')}</span><h3>{{x.where}}</h3><p>{{x.how}}</p>${when('warOn', `<span class="wr21">${ic('flame', 15, 2.2)}${L('War|開戰')}</span>`)}</div></div>
<dl class="bd21">${row('clock', 'Schedule|時間表', '{{x.sched}}')}${row('wifi', 'On the Wi-Fi|連住 Wi-Fi', `<sc-for list="{{x.devs}}" as="dv" hint-placeholder-count="2"><span class="dv21">{{dv.n}}</span></sc-for>`)}${row('shield', 'Allowed now|而家容許', `<span class="mtr21" aria-hidden="true"><sc-for list="{{x.meter}}" as="m" hint-placeholder-count="5"><i class="{{m.c}}"><b>{{m.n}}</b></i></sc-for></span><span class="al21">{{x.allowT}}</span>`)}${row('book', 'Record|記錄', `<span class="rc21">{{x.recT}}</span>`)}</dl>
<p class="sk21">${ic('alert', 18, 2.1)}<span>${L(SKY)}</span></p><p class="yc21">${ic('heart', 17, 2.1)}<span>{{ctl}}</span></p></section>`; };

const vaultBox = (C) => `<section class="va21 {{x.vc}}" style="--hp:{{x.hp}}" aria-label="${C.L('The lock|把鎖')}">${when('five', vault(5), 1)}${when('four', vault(4))}<div class="vx21" role="status"><b>{{x.vT}}</b><span>{{x.vS}}</span></div></section>`;

const card = (C, i, title, body) => `<section class="kc21 {{x.cc.${i}}}" style="--j:${i}"><button class="kt21" aria-expanded="{{x.ex.${i}}}" onClick="{{x.tg.${i}}}"><span class="kn21"><b>${i + 1}</b><svg viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><span class="kl21"><b>${C.L(title)}</b><small>{{x.sm.${i}}}</small></span><span class="ks21">{{x.sw.${i}}}</span>${ic('down', 20, 2.1)}</button><div class="kb21"><div class="ki21">${body}</div></div></section>`;
const tick = (on, f, t) => `<button class="tk21" role="checkbox" aria-checked="{{${on}}}" aria-disabled="{{x.dis}}" onClick="{{${f}}}"><span class="bx21">${ic('check', 16, 3)}</span><span>${t}</span></button>`;
const undo = (C, i) => `<sc-if value="{{x.un.${i}}}" hint-placeholder-val="{{ false }}"><button class="lnk ub21" onClick="{{x.uf.${i}}}">${ic('undo', 17, 2)}<span>${C.L('Turn this key back|扭返呢條鎖匙')}</span></button></sc-if>`;
const cards = (C, id) => { const L = C.L; return `<div class="cs21">${when('locked', `<div class="ro" role="status">${ic('key', 18)}<span>${L('The owner can turn these keys. Your role can watch.|擁有人扭得呢啲鎖匙。你個角色可以睇。')}</span></div>`)}`
  + card(C, 0, 'Tick each person|逐個人剔', `<div class="tks21">${tick('x.p0', 'x.t0', L('I know your brother\'s devices will be affected.|我知道你兄弟嘅裝置會受影響。'))}${tick('x.p1', 'x.t1', L('I know Pat\'s devices will be affected.|我知道 Pat 嘅裝置會受影響。'))}</div>`)
  + card(C, 1, 'Type the exact name|輸入一模一樣嘅名', `<div class="nm21 {{x.nmC}}"><label><span>${L('Type exactly:|請原字輸入：')} <b class="mono">RT-AX86U</b></span><input type="text" value="{{x.typed}}" aria-label="${L('Type exactly RT-AX86U|原字輸入 RT-AX86U')}" aria-invalid="{{x.inv}}" autocomplete="off" spellcheck="false" onInput="{{x.type}}"></label><div class="lt21" aria-hidden="true"><sc-for list="{{x.slots}}" as="q" hint-placeholder-count="8"><i class="{{q.c}}">{{q.t}}</i></sc-for></div>${when('wrong', `<p class="er21" role="alert">${ic('alert', 18, 2.2)}<span>{{x.wrongT}}</span></p>`)}</div>${undo(C, 1)}`)
  + card(C, 2, 'Press and hold|撳住唔好放', `<button class="ho21 {{x.hoC}}" data-k21hold="${id}" aria-disabled="{{x.dis}}" style="--hp:{{x.hp}}"><i></i>${ic('key', 22, 2)}<span>{{x.hoT}}</span></button><p class="t2">{{x.hoS}}</p>${undo(C, 2)}`)
  + card(C, 3, 'Key combination|組合鍵', `<div class="cb21 {{x.cbC}}"><kbd>Ctrl</kbd><em>+</em><kbd>Shift</kbd><em>+</em><kbd class="w">Enter</kbd><span class="cbs21">${L('Press them together.|一齊撳。')}</span></div><div class="tp21" role="group" aria-label="${L('Or tap 1, 2 and 3 in order|或者順序撳 1、2、3')}"><span>${L('No keyboard? Tap 1, 2, 3 in order:|冇鍵盤？順序撳 1、2、3：')}</span><div><sc-for list="{{x.taps}}" as="tp" hint-placeholder-count="3"><button class="{{tp.c}}" aria-disabled="{{x.dis}}" onClick="{{tp.go}}">{{tp.n}}</button></sc-for></div></div>${when('tapBad', `<p class="er21" role="alert">${ic('refresh', 17, 2.2)}<span>${L('Not in order. Start again at 1.|次序唔啱，由 1 重新開始。')}</span></p>`)}${undo(C, 3)}`)
  + when('five', card(C, 4, 'It stays changed|改咗就一直係咁', `<div class="tks21">${tick('x.p4', 'x.t4', L('I know this stays changed until somebody changes it back, and I will hear about it.|我知道呢項會一直存在，直到有人改返，而且我一定會俾人鬧。'))}</div>`), 1)
  + '</div>'; };
const head = () => `<header class="kh21"><span class="hk21"><b class="lv21 {{x.lvC}}">{{x.lvT}}</b><span>{{x.what}}</span><code>{{x.cmd}}</code></span><h2>{{x.title}}</h2><p>{{x.means}}</p></header>`;
const acts = (C) => `<div class="kf21 {{x.vc}}">${when('asks', `<button class="btn out kc" onClick="{{x.cancel}}">${ic('x', 20, 2.1)}<span>${C.L('Cancel|取消')}</span></button><button class="btn dng kg" aria-disabled="{{x.goDis}}" onClick="{{x.run}}">${ic('key', 20, 2)}<span>{{x.goT}}</span></button>`, 1)}${when('ended', `<button class="btn out kc" onClick="{{x.again}}">${ic('refresh', 20)}<span>${C.L('Show it again|再睇一次')}</span></button>${when('turned', `<a class="btn fill" href="{{x.next}}">${ic('arrow', 20)}<span>{{x.nextT}}</span></a>`)}`)}</div>`;

function k21Logic(h) {
  const { V, T, D, owner, canWrite, self } = h; const sp = (s) => { const q = s.split('|'); return T(q[0], q[1] === undefined ? q[0] : q[1]); };
  const id = D.x.id, NAME = 'RT-AX86U', ok = canWrite && owner, yue = h.lang === 'yue';
  const cur = () => ((self.state || {}).v || {}); const put = (o) => self.setState({ v: Object.assign({}, cur(), o) });
  const lv = V._lv ?? 4, five = lv === 4, n = five ? 5 : 4, end = V._end ?? 0, secs = five ? 4 : 1.5;
  const a = V._a ?? '11', b = V._b ?? NAME, c = V._c ?? 1, d = V._d ?? 0, e = V._e ?? 0, tp = V._tp ?? 1, hp = V._hp ?? 0, hd = !!V._hd;
  const on = [a === '11', b === NAME, !!c, !!d].concat(five ? [!!e] : []); const vis = end === 2 ? on.map(() => false) : on;
  const count = vis.filter(Boolean).length, all = count === n, first = on.indexOf(false), open = end ? -1 : (V._op ?? -1) >= 0 && V._op < n ? V._op : first;
  const wrong = !end && b.length > 0 && !NAME.startsWith(b);
  const did = (i, done, o) => { if (ok && !end) put(Object.assign({ _op: done ? -1 : i, _sx: -1 }, o)); };
  const IDX = [0, 1, 2, 3, 4], at = (f) => IDX.map(i => i < n ? f(i) : '');
  const halt = () => { if (self._hold) { clearInterval(self._hold); self._hold = 0; } };
  // press and hold, and Ctrl+Shift+Enter, are real: the page listens once and asks the board that was touched
  if (typeof window !== 'undefined') {
    const W = window; W.__k21 = W.__k21 || {};
    W.__k21[id] = { stop: () => { if (!self._hold) return; halt(); put({ _hd: 0, _hp: 0 }); },
      start: () => { if (!ok || end || on[2] || self._hold) return; const t0 = performance.now(); put({ _hd: 1, _hp: 0, _op: 2, _sx: -1 }); self._hold = setInterval(() => { const q = Math.min(100, (performance.now() - t0) / (secs * 10)); if (q >= 100) { halt(); put({ _hd: 0, _hp: 0, _c: 1, _op: -1 }); } else put({ _hp: Math.round(q * 10) / 10 }); }, 50); },
      chord: () => { if (!on[3]) did(3, true, { _d: 1, _tb: 0 }); }, cancel: () => { halt(); if (!end) put({ _end: 2, _hd: 0, _hp: 0 }); } };
    if (!W.__k21on) { W.__k21on = 1; const near = (ev, s) => { const t = (ev.composedPath && ev.composedPath()[0]) || ev.target; return t && t.closest ? t.closest(s) : null; };
      const holder = (ev) => { const t = near(ev, '[data-k21hold]'); return t && W.__k21[t.getAttribute('data-k21hold')]; }, board = (ev) => { const t = near(ev, '[data-k21]'); return W.__k21[t ? t.getAttribute('data-k21') : W.__k21last || Object.keys(W.__k21)[0]]; };
      const stopAll = () => Object.keys(W.__k21).forEach(k => W.__k21[k].stop());
      document.addEventListener('pointerdown', (ev) => { const t = near(ev, '[data-k21]'); if (t) W.__k21last = t.getAttribute('data-k21'); const q = holder(ev); if (q && ev.button === 0) q.start(); }, true);
      ['pointerup', 'pointercancel'].forEach(k => document.addEventListener(k, stopAll, true)); W.addEventListener('blur', stopAll);
      document.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.ctrlKey && ev.shiftKey) { const q = board(ev); if (q) { ev.preventDefault(); q.chord(); } return; } if (ev.key === 'Escape' && near(ev, '[data-k21]')) { board(ev).cancel(); return; } const q = holder(ev); if (q && (ev.key === ' ' || ev.key === 'Enter')) { ev.preventDefault(); if (!ev.repeat) q.start(); } }, true);
      document.addEventListener('keyup', (ev) => { if (ev.key === ' ' || ev.key === 'Enter') stopAll(); }, true); }
  }
  const bi = V._br ?? 0, B = D.x.bro[bi], rec = h.p.record || 'peace', war = rec === 'war', allow = war ? 0 : rec === 'settling' ? Math.min(1, B[5]) : B[5], above = lv > allow;
  const SW = [T('Turned', '扭咗'), T('Your move', '到你'), T('Waiting', '等緊')];
  const ticked = a.split('').filter(q => q === '1').length;
  const SM = [ticked + ' / 2 ' + T('ticked', '已剔'), on[1] ? NAME : T('Exactly as written, capitals too', '一字不差，大細楷都要啱'), on[2] ? T('Held long enough', '撳得夠耐') : T(secs + ' seconds without letting go', secs + ' 秒唔好放手'), on[3] ? T('Pressed', '已撳') : T('Ctrl+Shift+Enter, or tap 1, 2, 3', 'Ctrl+Shift+Enter，或者順序撳 1、2、3'), e ? T('You know it stays changed', '你知道改咗就一直係咁') : T('Only at Level 4', '淨係第 4 級有')];
  const NX = [T('Tick each person', '逐個人剔'), T('Type the exact name', '輸入一模一樣嘅名'), T('Press and hold', '撳住唔好放'), T('Press the key combination', '撳組合鍵'), T('Tick that it stays changed', '剔「一直係咁」')];
  const PRE = [{ _a: '00', _b: '', _c: 0, _d: 0, _e: 0 }, { _a: '11', _b: 'RT-AX', _c: 0, _d: 0, _e: 0 }, { _a: '11', _b: NAME, _c: 0, _d: 0, _e: 0, _hd: 1, _hp: 62 }, { _a: '11', _b: NAME, _c: 1, _d: 0, _e: 0 }, { _a: '11', _b: 'RT-AX68', _c: 0, _d: 0, _e: 0 }, { _a: '11', _b: NAME, _c: 1, _d: 1, _e: 1 }];
  const sx = V._sx ?? 3, SN = [T('Empty', '空'), T('Typing', '打緊字'), T('Holding', '撳住'), T('Three', '三條'), T('Refused', '唔啱'), T('All', '全部')];
  const go = (i) => { halt(); put(Object.assign({ _op: -1, _end: 0, _hd: 0, _hp: 0, _tp: 1, _tb: 0, _sx: i }, PRE[i])); };
  const lvl = (i) => { halt(); put({ _lv: i, _hd: 0, _hp: 0, _op: -1, _end: 0 }); };
  const CH = D.x.ch[lv - 1];
  return { five, four: !five, count, coreT: hd ? Math.round(hp) + '%' : yue ? '鎖匙' : 'keys', hp: String(hd ? hp : 0),
    vc: 'kv' + n + (all ? ' open' : '') + (hd ? ' hold' : '') + (end === 1 ? ' sent' : end === 2 ? ' out' : '') + (wrong ? ' wrong' : ''), vk: at(i => (vis[i] ? 'on' : '') + (i === open && !vis[i] ? ' cur' : '')),
    vT: end === 1 ? T('Turned', '扭咗') : end === 2 ? T('Cancelled', '取消咗') : all ? T('The lock is open', '把鎖開咗') : T(count + ' of ' + n + ' keys turned', n + ' 條鎖匙扭咗 ' + count + ' 條'),
    vS: end === 1 ? T('The guard starts the change. Undo is in the history.', '守護開始做改動，記錄度可以還原。') : end === 2 ? T('Every key went back. Nothing was written.', '鎖匙全部彈返，乜都冇寫入。') : hd ? T('Keep holding. Let go and it drains.', '繼續撳住，放手就會漏返。') : wrong ? T('That is not the name. The lock did not move.', '個名唔啱，把鎖冇郁。') : all ? T('Nothing is written until you turn them.', '你未轉之前，乜都唔會寫入。') : (yue ? '下一條：' : 'Next: ') + NX[first],
    cc: at(i => vis[i] && i !== open ? 'done' : i === open ? 'cur' + (vis[i] ? ' done' : '') : 'later'), ex: at(i => i === open ? 'true' : 'false'), tg: IDX.map(i => () => { if (!end) put({ _op: i === open && vis[i] ? -1 : i }); }), sm: at(i => SM[i]), sw: at(i => SW[vis[i] ? 0 : i === open ? 1 : 2]), un: IDX.map(i => !!on[i] && i === open && ok), uf: [() => {}, () => did(1, false, { _b: '' }), () => did(2, false, { _c: 0 }), () => did(3, false, { _d: 0, _tp: 1 }), () => {}],
    dis: ok ? 'false' : 'true', p0: a[0] === '1' ? 'true' : 'false', p1: a[1] === '1' ? 'true' : 'false', p4: e ? 'true' : 'false', t0: () => { const q = (a[0] === '1' ? '0' : '1') + a[1]; did(0, q === '11', { _a: q }); }, t1: () => { const q = a[0] + (a[1] === '1' ? '0' : '1'); did(0, q === '11', { _a: q }); }, t4: () => did(4, !e, { _e: e ? 0 : 1 }),
    typed: b, type: (ev) => { const q = String((ev && ev.target && ev.target.value) || '').slice(0, 24); did(1, q === NAME, { _b: q }); }, nmC: wrong ? 'bad s' + (b.length % 2) : on[1] ? 'ok' : '', inv: wrong ? 'true' : 'false', wrong, wrongT: T('"' + b + '" is not the name. Key 2 stays where it is.', '「' + b + '」唔係嗰個名，第 2 條鎖匙唔郁。'), slots: NAME.split('').map((q, i) => ({ t: b[i] || '', c: i >= b.length ? (i === b.length && !wrong ? 'nx' : '') : NAME.startsWith(b.slice(0, i + 1)) ? 'ok' : 'no' })),
    hoC: on[2] ? 'ok' : hd ? 'go' : '', hoT: on[2] ? T('Held long enough', '撳得夠耐') : hd ? T('Keep holding', '繼續撳住') : T('Press and hold', '撳住唔好放'), hoS: T('Hold for ' + secs.toFixed(1) + ' seconds. The ring round the core fills with it.', '撳住 ' + secs.toFixed(1) + ' 秒，鎖芯嗰個圈會跟住滿。'),
    cbC: on[3] ? 'ok' : '', taps: [3, 1, 2].map(q => ({ n: String(q), c: on[3] || tp > q ? 'ok' : '', go: () => { if (on[3]) return; const good = q === tp, nx = good ? tp + 1 : q === 1 ? 2 : 1; did(3, nx > 3, { _tp: nx > 3 ? 1 : nx, _d: nx > 3 ? 1 : 0, _tb: good || q === 1 ? 0 : 1 }); } })), tapBad: !!V._tb && !on[3],
    lvT: T('Level ' + lv, '第 ' + lv + ' 級'), lvC: 'g' + lv, what: sp(CH[0]), cmd: CH[1], means: sp(CH[2]), title: five ? T('Five keys to turn', '要扭五條鎖匙') : T('Four keys to turn', '要扭四條鎖匙'),
    asks: !end, ended: !!end, turned: end === 1, goDis: all && ok ? 'false' : 'true', goT: five ? T('Turn all five keys', '五條鎖匙一齊扭') : T('Turn all four keys', '四條鎖匙一齊扭'), cancel: () => { halt(); put({ _end: 2, _hd: 0, _hp: 0 }); }, run: () => { if (all && ok) put({ _end: 1 }); }, again: () => go(3), next: lv === 3 ? 'MissileLaunch.dc.html' : 'Changes.dc.html', nextT: lv === 3 ? T('Open the launch pad', '去發射台') : T('Watch the change', '睇住個改動'), locked: !owner,
    bc: 's-' + B[0], where: sp(B[1]), how: sp(B[2]), sched: sp(B[3]), devs: B[4] === null ? [{ n: T('Cannot tell', '睇唔到') }] : B[4].length ? B[4].map(q => ({ n: q })) : [{ n: T('None of his', '佢一部都冇') }], warOn: war,
    meter: [0, 1, 2, 3, 4].map(q => ({ n: String(q), c: (q <= allow ? 'y' : '') + (q === lv ? ' t' + (above ? ' x' : '') : '') })), allowT: T('Level ' + allow + '. This change is Level ' + lv + (above ? ', above it.' : ', within it.'), '第 ' + allow + ' 級。今次改動係第 ' + lv + ' 級，' + (above ? '高過佢。' : '喺入面。')), recT: war ? T('War since 2026-11-29 22:47', '由 2026-11-29 22:47 開戰') : rec === 'settling' ? T('Settling, strict for 7 more days', '冷靜期，仲要嚴 7 日') : T('Peace for 105 days', '和平咗 105 日'),
    sti: sx < 0 ? 0 : sx, zc: sx < 0 ? 'hand' : '', stp: SN.map((s, i) => ({ t: s, pressed: sx === i ? 'true' : 'false', go: () => go(i) })), lvi: lv - 1, mmL: [1, 2, 3, 4].map(i => lv === i), lvp: [1, 2, 3, 4].map(i => ({ pressed: lv === i ? 'true' : 'false', go: () => lvl(i) })), bri: bi, brp: D.x.bro.map((q, i) => ({ t: sp(q[1]), pressed: bi === i ? 'true' : 'false', go: () => put({ _br: i }) })),
    cyS: sx >= 0 ? SN[sx] : T('By hand', '人手'), cyB: sp(B[1]), cySt: () => go((sx + 1) % 6), cyL: () => lvl(lv === 1 ? 4 : lv - 1), cyBr: () => put({ _br: (bi + 1) % 5 }) };
}
const DATA = (id) => ({ id, ch: CHANGE, bro: BRO });
const STATES = { empty: { _a: '00', _b: '', _c: 0, _d: 0, _e: 0, _sx: 0 }, typing: { _a: '11', _b: 'RT-AX', _c: 0, _d: 0, _e: 0, _sx: 1 }, holding: { _a: '11', _b: 'RT-AX86U', _c: 0, _d: 0, _e: 0, _hd: 1, _hp: 62, _sx: 2 }, refused: { _a: '11', _b: 'RT-AX68', _c: 0, _d: 0, _e: 0, _sx: 4 }, open: { _a: '11', _b: 'RT-AX86U', _c: 1, _d: 1, _e: 1, _sx: 5 }, fourkeys: { _lv: 3 }, fourempty: { _lv: 3, _a: '00', _b: '', _c: 0, _d: 0, _sx: 0 }, level1: { _lv: 1 }, working: { _br: 1 }, asleep: { _br: 2 }, away: { _br: 3 }, unknown: { _br: 4 }, cancelled: { _end: 2 }, turned: { _d: 1, _e: 1, _end: 1 }, tapwrong: { _tb: 1 } };
const seg = (C, label, count, idx, arr, t) => `<div class="seg" role="group" aria-label="${C.L(label)}" style="--cnt:${count};--idx:{{x.${idx}}}"><i class="ind"></i>${Array.from({ length: count }, (_, i) => `<button aria-pressed="{{x.${arr}.${i}.pressed}}" onClick="{{x.${arr}.${i}.go}}">${t ? i + 1 : `{{x.${arr}.${i}.t}}`}</button>`).join('')}</div>`;
const LV3 = ['Level 3|第 3 級', 'bad'], LV4 = ['Level 4|第 4 級', 'l4t'];

export const B21 = [
  S('FourKey', 'Key confirmation, four and five keys|鎖匙確認，四條同五條', 'danger', 'fourkey', 'Keys,What needs them,Rules|鎖匙,邊啲要用,規則', {
    h: 1620, hasStage: false, data: DATA('FourKey'), logic: k21Logic, pend: 0, states: STATES,
    shows: 'The confirmation before a change at home, drawn as a vault. Left: the status of the brother and under it the vault; right: one card per key. Five keys at Level 4, four at Levels 1 to 3, the keys of the app: tick each person, type the exact name, press and hold (1.5 s, 4 s at Level 4), Ctrl+Shift+Enter or tap 1, 2, 3 in order, and at Level 4 tick that it stays changed. Turning a key turns its cylinder by a quarter with a spring, sends a beam to the core and lights its segment; undoing it turns it back. Holding key 3 fills a ring round the core in step with the button. With every key turned the core opens, one soft ring goes out, and the one dangerous button is enabled. The card that is next is raised; done cards are one line with a tick and can be opened again; later cards are dimmed and can be used in any order. The brother card has a small house (Wi-Fi waves when he is home, a meeting light when he works, a dimmed lamp when he sleeps, dark windows when he is away, a question mark when the app cannot tell, a small shake in a war), where he is, what the schedule says, his devices on the Wi-Fi, what is allowed now against the level of this change, the record, and the two sentences. Cancel is always the first button. How mad he gets in a meeting follows the level: ten flames and a small call window that freezes and catches fire, stamped a guess, not a measurement.',
    tryIt: 'turn all five keys for real: tick, type RT-AX86U (a wrong letter shakes the card), press and hold key 3 (letting go drains it), Ctrl+Shift+Enter or the three taps (wrong order starts again), tick key 5, then Turn all five keys; open a done card and turn its key back; Cancel and Escape; under the cards the states, the level (1 to 4) and where he is; Tweaks > record peace, settling and war, motion standard and off, role operator, lang both, dark.',
    real: 'the key confirmation of the app before a guarded change, and the household status.', unbuilt: 'Drawn while the app was being built to the same description in another lane; not evidence about it. A second person for the last key is design only.',
    dram: 'Cylinders spring round by a quarter, a beam and a spark run to the core, segments light; at the end the segments slide apart, the twelve bolts draw back and one soft ring spreads over 1.4 s. Nothing strobes. A wrong name shakes its card once.', norm: 'Cards raise and fold; the house moves slowly. Standard keeps the turns and folds only; off and reduced motion are still.',
    build: (C) => { const L = C.L; return `<div class="kx21" data-k21="FourKey">${head()}<div class="kw21"><aside class="lf21">${brother(C)}${vaultBox(C)}</aside><div class="rt21">${cards(C, 'FourKey')}${acts(C)}<p class="kn21t">${ic('timer', 18, 2)}<span>${L('All keys inside 2 minutes, or they turn back. Nothing is written before the last button.|全部要喺 2 分鐘內扭，唔係就彈返。㩒最後個掣之前，乜都唔會寫入。')}</span></p>${madBy(C, 'x.mmL', 4)}${C.tile('12', { title: 'What each key proves|每條鎖匙證明乜', ic: 'shield', tone: 'pri' }, C.rows([['users', 'Key 1: you know who it hits|鎖匙 1：你知邊個會中招', 'One tick per person|每個人剔一下'], ['pen', 'Key 2: you mean this router|鎖匙 2：你講緊呢一部', 'Typed, never picked|用打嘅，唔係揀嘅'], ['timer', 'Key 3: you still want it|鎖匙 3：你仲係想做', 'A slip does not last that long|手震唔會震咁耐'], ['key', 'Key 4: it is on purpose|鎖匙 4：你係有心㩒', 'Three keys together, or three taps in order|三個掣一齊撳，或者順序撳三下'], ['lock', 'Key 5: it stays changed|鎖匙 5：改咗就一直係咁', 'Level 4 only|淨係第 4 級']]))}</div></div>
<div class="kz21 {{x.zc}}"><span>${L('Canvas only|只限畫布')}</span>${seg(C, 'State|狀態', 6, 'sti', 'stp')}${seg(C, 'Level|級別', 4, 'lvi', 'lvp', 1)}${seg(C, 'Where he is|佢喺邊', 5, 'bri', 'brp')}</div></div>`
      + C.bento(
        C.tile('7', { title: 'What needs the keys|邊啲要用鎖匙', ic: 'list' }, C.rows([['power', 'Restart the router|重啟路由器', '', LV3], ['chip', 'Upload firmware|上載韌體', '', LV3], ['trash', 'Factory reset|回復原廠設定', '', LV4], ['undo', 'Restore a whole backup|還原成個備份', '', LV3], ['wifi', 'Main Wi-Fi name or password|主 Wi-Fi 名或者密碼', '', LV4], ['mesh', 'Remove a mesh node|移除 Mesh 節點', '', LV4]])),
        C.tile('5', { title: 'Rules|規則', ic: 'sliders', tone: 'ter' }, C.fld('Keys expire after|鎖匙幾耐過期', C.step('fke', 120, 30, 300, 30, 's|秒', 'Seconds before the keys reset|幾多秒後鎖匙重設')) + C.fld('A second person turns the last key|第二個人扭最後一條', C.sw('fk2', 0, 'A second person turns the last key|第二個人扭最後一條')) + C.fld('Sound when a key turns|扭鎖匙有聲', C.sw('_fks', 1, 'Sound when a key turns|扭鎖匙有聲')))
      ) + C.dock(); }
  }),
  P('PhoneKeys', 'Keys|鎖匙', 0, {
    name: 'Phone: key confirmation', hasStage: false, bare: 1, data: DATA('PhoneKeys'), logic: k21Logic, states: STATES,
    shows: 'The key confirmation at phone width: the level and the change, then one part that scrolls with the brother status, the vault (which stays at the top while the cards pass under it) and the key cards, and a foot that always shows Cancel and the turn button beside each other. Same keys, same states, every control at least 48 px. How mad he gets in a meeting follows the level, after the last card: ten flames and a small call window that freezes and catches fire, stamped a guess, not a measurement.',
    tryIt: 'scroll down, tick, type RT-AX86U, hold key 3, tap 1, 2, 3 in order, tick key 5, turn; Cancel; the three canvas-only buttons at the bottom edge step through the states, the level and where he is; Tweaks > record war, motion off, lang both, role operator.',
    real: 'the key confirmation at phone width.', unbuilt: 'Drawn while the app was being built to the same description in another lane; not evidence about it.',
    dram: 'The same cylinders, beams, hold ring and opening core, smaller.', norm: 'Cards raise and fold; the house moves slowly.',
    build: (C) => { C.over += `<div class="cv7 cv21"><button onClick="{{x.cySt}}">{{x.cyS}}</button><button onClick="{{x.cyL}}">{{x.lvT}}</button><button onClick="{{x.cyBr}}">{{x.cyB}}</button></div>`; return `<div class="kx21 pk21" data-k21="PhoneKeys">${head()}<div class="ps21">${brother(C)}${vaultBox(C)}${cards(C, 'PhoneKeys')}${madBy(C, 'x.mmL', 4)}</div>${acts(C)}</div>`; }
  })
];
