// The two shared shell components every desktop board imports: the one dark
// navigation (its rows are the workspace tabs) and the single-row top bar.
import { ic, page, TWEAKS } from './kit.mjs';
import { IC } from './icons.mjs';
import { MINI } from './line.mjs';
import { STRIPD } from './record.mjs';
import { BAND, SAY, TABLE, face17 } from './purpose.mjs';

// group: [id, English, Cantonese, icon, tab colour hue, rows]
// row: [id, English, Cantonese, file, icon, count, merlinOnly]
export const GROUPS = [
  ['home', 'Home', '屋企', 'home', 215, [['overview', 'Overview', '概覽', 'Main', 'home', 0], ['modes', 'One-click modes', '一㩒模式', 'Modes', 'bolt', 1], ['household', 'Household', '屋企人', 'Household', 'family', 0], ['leaderboard', "Who's using the most", '邊個用得最多', 'Leaderboard', 'crown', 0], ['kick', 'Kick and ban', '踢走同封鎖', 'KickBan', 'users', 0], ['live', 'Live mode', 'Live 模式', 'LiveMode', 'bolt', 0], ['history', 'Change history', '變更記錄', 'Changes', 'history', 0], ['brother-record', 'Permanent brother record', '兄弟永久記錄', 'BrotherRecord', 'book', 0], ['historymgr', 'History manager', '記錄管理', 'HistoryManager', 'layers', 0], ['fullhist', 'Full history', '完整記錄', 'FullHistory', 'history', 0], ['recorder', 'Recorder', '記錄器', 'Recorder', 'timer', 0], ['notifications', 'Notifications', '通知', 'Notifications', 'bell', 4], ['splitview', 'Split view', '分割畫面', 'SplitView', 'quilt', 0]]],
  ['devices', 'Devices', '裝置', 'laptop', 175, [['devices', 'All devices', '全部裝置', 'Devices', 'laptop', 5], ['lockip', 'Lock IP', '鎖定 IP', 'LockIp', 'lock', 0], ['parental', 'Parental controls', '家長控制', 'Parental', 'family', 0]]],
  ['wifi', 'Wi-Fi', 'Wi-Fi', 'wifi', 265, [['wifi', 'Networks and bands', '網絡同頻段', 'WiFi', 'wifi', 0], ['aimesh', 'AiMesh', 'AiMesh', 'Mesh', 'mesh', 0], ['wifidiag', 'Wi-Fi diagnostics', 'Wi-Fi 診斷', 'WifiDiag', 'pulse', 1], ['guestpro', 'Guest Pro', 'Guest Pro', 'GuestPro', 'users', 0], ['edspec', 'Channel spectrum', '頻道頻譜', 'Spectrum', 'pulse', 0], ['edsched', 'Paint schedules', '畫時間表', 'SchedulePaint', 'clock', 0]]],
  ['internet', 'Internet', '互聯網', 'globe', 145, [['internet', 'Connection', '連線', 'Network', 'globe', 0], ['wanhist', 'Outside addresses', '對外地址', 'WanHistory', 'history', 0], ['dsl', 'DSL line', 'DSL 線路', 'Dsl', 'link', 0], ['speedlab', 'Speed lab', '速度實驗室', 'SpeedLab', 'gauge', 0], ['cloud', 'Cloud', '雲端', 'Cloud', 'cloud', 0]]],
  ['lan', 'Local network', '本地網絡', 'route', 95, [['lan', 'Addresses and ports', '地址同端口', 'Lan', 'route', 0], ['edmap', 'Network map', '網絡圖', 'MapEditor', 'mesh', 0], ['edports', 'Ports and VLAN', '端口同 VLAN', 'PortCanvas', 'server', 0], ['eddhcp', 'Address map', '地址地圖', 'DhcpMap', 'grid', 0], ['hardware', 'Ports and hardware', '端口同硬件', 'PortsHardware', 'server', 0]]],
  ['security', 'Security', '保安', 'shield', 25, [['firewall', 'Firewall', '防火牆', 'Firewall', 'shield', 0], ['edrules', 'Rule canvas', '規則畫布', 'RuleCanvas', 'fwd', 0], ['fwinternals', 'Firewall internals', '防火牆內部', 'FirewallInternals', 'layers', 0], ['vpn', 'VPN', 'VPN', 'Vpn', 'lock', 0], ['edvpn', 'VPN Director', 'VPN Director', 'VpnDirector', 'swap', 0, 1], ['fourkey', 'Four keys', '四條鎖匙', 'FourKey', 'key', 0]]],
  ['perf', 'Performance', '效能', 'gauge', 60, [['qos', 'Traffic priority', '流量優先', 'Qos', 'qos', 0], ['edprio', 'Priority board', '優先次序板', 'PriorityBoard', 'layers', 0]]],
  ['router', 'Router', '路由器', 'chip', 235, [['firmware', 'Firmware', '韌體', 'Firmware', 'chip', 0], ['fwupload', 'Firmware upload', '上載韌體', 'FirmwareUpload', 'upload', 0], ['system', 'System', '系統', 'System', 'gear', 0], ['jobs', 'Scheduled jobs', '排程工作', 'Jobs', 'timer', 0], ['backup', 'Backup and restore', '備份同還原', 'Backup', 'backup', 0], ['flashbackup', 'Flash backup', '快閃記憶體備份', 'FlashBackup', 'drive', 0], ['usb', 'USB and storage', 'USB 同儲存', 'Storage', 'usb', 0], ['entware', 'Merlin add-ons', 'Merlin 附加元件', 'Entware', 'box', 0, 1], ['sshactions', 'SSH actions', 'SSH 動作', 'SshActions', 'term', 0], ['terminal', 'Owner terminal', '擁有人終端機', 'Terminal', 'code', 0], ['services', 'Services and web access', '服務同網頁存取', 'Services', 'globe', 0], ['tools', 'Logs and tools', '記錄同工具', 'Tools', 'list', 0], ['utilities', 'Router utilities', '路由器工具', 'Utilities', 'wrench', 0], ['advanced', 'Advanced', '進階', 'Advanced', 'sliders', 0], ['reboot', 'Restart the router', '重啟路由器', 'MissileLaunch', 'power', 0]]],
  ['app', 'App', '應用程式', 'gear', 320, [['settings', 'Settings', '設定', 'Settings', 'sliders', 0], ['appearance', 'Appearance', '外觀', 'Appearance', 'palette', 0], ['appupdate', 'App updates', '應用程式更新', 'AppUpdate', 'download', 0], ['datafolders', 'Data folders', '資料夾', 'DataFolders', 'folder', 0], ['features', 'Feature inventory', '功能清單', 'FeatureInventory', 'list', 0], ['applogs', 'Logs', '記錄檔', 'Logs', 'list', 0], ['records', 'Records', '記錄', 'Records', 'file', 0], ['toolbox', 'Toolbox', '工具箱', 'Toolbox', 'box', 0], ['help', 'Help and docs', '說明同文件', 'Help', 'help', 0]]]
];
export const NAV = GROUPS.flatMap(g => g[5]);
const PR = (w, h, extra) => { const o = Object.assign(extra, TWEAKS(w, h, null)); if (extra.pending) delete o.record; return o; };
const HEAD = `const p = this.props || {};
    const lang = p.lang ?? 'en', role = p.role ?? 'owner', firmware = p.firmware ?? 'merlin', motion = p.motion ?? 'expressive';
    const accent = p.accent || '#0b7285';
    const dark = p.dark === true || p.dark === 'true' || p.dark === 1 || p.dark === '1';
    const T = (en, yue) => (en === yue || lang === 'en') ? en : lang === 'yue' ? yue : en + ' · ' + yue;
    const base = { accent, darkNum: dark ? 1 : 0, motionCls: motion === 'calm' || motion === 'off' ? 'calm' : motion === 'standard' ? 'std' : '' };`;
const NAVH = 1180;
const gi = (d, s) => `<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{${d}}}"/></svg>`;

export function rail() {
  const icons = {}; NAV.forEach(n => { icons[n[4]] = IC[n[4]]; }); GROUPS.forEach(g => { icons[g[3]] = IC[g[3]]; });
  const row = (cls) => `<a class="{{n.cls}}${cls}" href="{{n.href}}" aria-current="{{n.cur}}" style="{{n.style}}">${gi('n.d', 18)}<span class="nl">{{n.label}}</span><sc-if value="{{n.hasCt}}" hint-placeholder-val="{{ false }}"><span class="ct">{{n.ct}}</span></sc-if><span class="cls" aria-hidden="true">${ic('x', 14, 2)}</span></a>`;
  const markup = `<nav class="mx rail {{motionCls}} {{miniCls}}" aria-label="{{navLabel}}" style="--accent:{{accent}};--dark:{{darkNum}}">
<sc-if value="{{full}}" hint-placeholder-val="{{ true }}"><div class="brandrow"><span class="logo">${ic('wifi', 19, 2)}</span><div class="brand">RT-AX86U<small>{{fwShort}}</small><small class="pm-short">{{pmShort}}</small></div></div>
<div class="rfil">${ic('search', 16)}<input type="text" placeholder="{{filter}}" aria-label="{{filter}}" value="{{q}}" onInput="{{onQ}}"><button class="rx" aria-label="{{rxLabel}}" aria-pressed="{{rxOn}}" onClick="{{flipRx}}">.*</button></div>
<div class="rhead"><span>{{tabsWord}}</span><a class="rib" href="Tabs.dc.html" aria-label="{{newTab}}">${ic('plus', 17, 2)}</a><a class="rib" href="Tabs.dc.html" aria-label="{{findTabs}}">${ic('tabs', 17)}</a></div>
<sc-for list="{{pins}}" as="n" hint-placeholder-count="2">${row('')}</sc-for>
<sc-for list="{{groups}}" as="g" hint-placeholder-count="9"><button class="rgrp" aria-expanded="{{g.open}}" onClick="{{g.flip}}" style="{{g.style}}"><span class="gdot"></span><span class="nl">{{g.label}}</span><span class="ct">{{g.ct}}</span><span class="chv">${ic('chev', 14, 2)}</span></button><sc-if value="{{g.isOpen}}" hint-placeholder-val="{{ false }}"><sc-for list="{{g.items}}" as="n" hint-placeholder-count="4">${row(' in')}</sc-for></sc-if></sc-for>
<sc-if value="{{noHit}}" hint-placeholder-val="{{ false }}"><div class="rhead"><span>{{noHitWord}}</span></div></sc-if>
<div class="sp"></div>
<div class="rfoot"><span>{{version}}</span><button class="rib" aria-label="{{collapse}}" onClick="{{flipMini}}">${ic('menu', 16)}</button></div></sc-if>
<sc-if value="{{isMini}}" hint-placeholder-val="{{ false }}"><div class="brandrow"><span class="logo">${ic('wifi', 19, 2)}</span></div><button class="rib" aria-label="{{filter}}" onClick="{{flipMini}}">${ic('search', 18)}</button><div class="rsep"></div>
<sc-for list="{{pins}}" as="n" hint-placeholder-count="2"><a class="{{n.cls}}" href="{{n.href}}" aria-label="{{n.label}}" aria-current="{{n.cur}}">${gi('n.d', 20)}</a></sc-for><div class="rsep"></div>
<sc-for list="{{groups}}" as="g" hint-placeholder-count="9"><button class="{{g.miniCls}}" aria-label="{{g.label}}" onClick="{{flipMini}}">${gi('g.d', 20)}</button></sc-for>
<div class="sp"></div><button class="rib" aria-label="{{expand}}" onClick="{{flipMini}}">${ic('chev', 16, 2)}</button></sc-if>
</nav>`;
  const script = `class Component extends DCLogic {
  renderVals() {
    ${HEAD}
    const s = this.state || {};
    const page = p.page || 'overview';
    const I = ${JSON.stringify(icons)};
    const G = ${JSON.stringify(GROUPS)};
    const mini = s.mini ?? (p.mode === 'collapsed');
    const q = s.q || '', rx = !!s.rx;
    let test = (t) => t.toLowerCase().includes(q.toLowerCase());
    if (rx && q) { try { const re = new RegExp(q, 'i'); test = (t) => re.test(t); } catch (e) { test = () => false; } }
    const off = (r) => r[6] && firmware !== 'merlin';
    const pend = Number(p.pending ?? 2) || 0;
    const item = (r, hue) => { const on = r[0] === page; return { label: T(r[1], r[2]) + (off(r) ? ' · ' + T('Merlin only', '只限 Merlin') : ''), href: r[3] + '.dc.html', d: I[r[4]], cls: 'navi' + (on ? ' on' : '') + (off(r) ? ' dis' : ''), cur: on ? 'page' : 'false', hasCt: r[0] === 'history' ? pend > 0 : r[5] > 0, ct: r[0] === 'history' ? pend : r[5], style: '--gc:oklch(.74 .11 ' + hue + ')' }; };
    const pinned = (r) => r[0] === 'overview' || r[0] === 'devices';
    const pins = [item(G[0][5][0], 215), item(G[1][5][0], 175)];
    const groups = G.map(g => { const has = g[5].some(r => r[0] === page); const hits = q ? g[5].filter(r => test(r[1]) || test(r[2])) : g[5].filter(r => !pinned(r)); const open = q ? hits.length > 0 : (s['g_' + g[0]] ?? has);
      return { label: T(g[1], g[2]), ct: hits.length, d: I[g[3]], open: open ? 'true' : 'false', isOpen: open, items: hits.map(r => item(r, g[4])), style: '--gc:oklch(.74 .11 ' + g[4] + ')', miniCls: 'navi' + (has && page !== 'overview' && page !== 'devices' ? ' on' : ''), n: hits.length, flip: () => this.setState({ ['g_' + g[0]]: !open }) }; }).filter(g => g.n > 0);
    return Object.assign(base, { pins, groups, full: !mini, isMini: !!mini, miniCls: mini ? 'mini2' : '', q, rxOn: rx ? 'true' : 'false', noHit: groups.length === 0, noHitWord: T('Nothing matches', '搵唔到'),
      flipRx: () => this.setState({ rx: !rx }), onQ: (e) => this.setState({ q: e && e.target ? String(e.target.value || '') : '' }), flipMini: () => this.setState({ mini: !mini }),
      navLabel: T('Screens and tabs', '畫面同分頁'), filter: T('Filter screens', '篩選畫面'), rxLabel: T('Regular expression', '正則表達式'), tabsWord: T('Pinned', '已釘選'), newTab: T('New tab', '新分頁'), findTabs: T('Find tabs', '搵分頁'), collapse: T('Collapse the navigation', '收埋導覽'), expand: T('Expand the navigation', '打開導覽'),
      pmShort: T(${JSON.stringify(SAY.short[0])}, ${JSON.stringify(SAY.short[1])}), fwShort: firmware === 'merlin' ? 'Asuswrt-Merlin 388.8_4' : T('Stock ASUS 388.24198', '原廠 ASUS 388.24198'), version: T('App 0.1.0', '應用程式 0.1.0') });
  }
}`;
  return page('Navigation', markup, PR(264, NAVH, { page: { editor: 'string', default: 'overview', section: 'Navigation' }, pending: { editor: 'number', default: 2, section: 'Navigation' }, mode: { editor: 'enum', options: ['expanded', 'collapsed'], default: 'expanded', section: 'Navigation' } }), script);
}

export const MORE = [['a11y', 'Accessibility', '無障礙', 'eye', 'Focus'], ['pick', 'Appearance picker', '外觀選取器', 'target', 'Appearance'], ['flo', 'Floating traffic', '浮動流量', 'pulse', 'MoreMenu'], ['locks', 'Locks', '上鎖', 'lock', 'Locks'], ['sound', 'Sounds', '聲音', 'vol', 'Settings'], ['lang', 'Language', '語言', 'lang', 'Language'], ['theme', 'Theme', '主題', 'moon', 'Appearance'], ['pal', 'Command palette', '指令面板', 'code', 'MoreMenu']];
export function topbar() {
  const menu = MORE.map(m => `<a class="mi" role="menuitem" href="${m[4]}.dc.html">${ic(m[3], 19)}<span>{{m.${m[0]}}}</span>${m[0] === 'pal' ? '<kbd>Ctrl K</kbd>' : `<small style="display:inline">{{mv.${m[0]}}}</small>`}</a>`).join('');
  const markup = `<header class="mx topbar {{motionCls}}" style="--accent:{{accent}};--dark:{{darkNum}};background:transparent">
<div class="tb1"><div class="srch" role="search">${ic('search', 18)}<span>{{search}}</span><button class="rx" aria-label="{{rxLabel}}" aria-pressed="{{rxOn}}" onClick="{{flipRx}}">.*</button></div><span class="gap"></span>
<a class="alw" href="Household.dc.html" aria-label="{{alw}}"><span class="risk {{alwC}}"></span><em>{{alw}}</em></a>
<div class="lr" role="group" aria-label="{{lrLabel}}" style="--idx:{{lri}}"><i></i><button aria-pressed="{{live}}" aria-label="Live" onClick="{{setLive}}">${ic('bolt', 15)}<span>Live</span></button><button aria-pressed="{{rev}}" aria-label="{{review}}" onClick="{{setRev}}">${ic('eye', 15)}<span>{{review}}</span></button></div>
<button class="icb" aria-label="{{undo}}">${ic('undo', 20)}</button><button class="icb" aria-label="{{redo}}" aria-disabled="true" style="scale:-1 1">${ic('undo', 20)}</button>
<a class="icb" href="Notifications.dc.html" aria-label="{{bell}}">${ic('bell', 20)}<span class="dotb">4</span></a>
<button class="moreb" aria-expanded="{{moreOn}}" aria-label="{{more}}" onClick="{{flipMore}}">${ic('more', 20)}<span>{{more}}</span></button>
<a class="avb" href="Settings.dc.html" aria-label="{{who}}">P</a></div>
<sc-if value="{{moreOpen}}" hint-placeholder-val="{{ false }}"><div class="mmenu" role="menu">${menu}</div></sc-if>
<a class="rs9 {{record}}" href="BrotherRecord.dc.html" aria-label="{{recW}}, {{recN}}"><svg class="i" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{recD}}"/></svg><b>{{recW}}</b><span class="grow">{{recS}}</span><em>{{recN}}</em><u>{{recL}}</u></a>
<sc-if value="{{l4Open}}" hint-placeholder-val="{{ false }}"><div class="ul22" role="status"><svg class="i" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11h14v10H5z M8 11V7a4 4 0 0 1 7.6-1.8"/></svg><span>{{l4T}}</span><button onClick="{{l4Lock}}">{{l4B}}</button></div></sc-if>
<div class="phead"><h1>{{title}}</h1><div class="mini"><svg viewBox="0 0 248 40" aria-hidden="true"><path class="l0" d="${MINI.P.all}"/><path class="l1" d="{{litD}}"/><path class="fl" d="{{litD}}"/><sc-for list="{{nodes}}" as="n" hint-placeholder-count="7"><circle class="{{n.c}}" cx="{{n.x}}" cy="{{n.y}}" r="{{n.r}}"/></sc-for></svg><span>{{affects}} <b>{{segName}}</b></span></div></div>
<sc-if value="{{pmOn}}" hint-placeholder-val="{{ true }}"><div class="pm-line" title="{{pmGuess}}">${face17}<div class="pm-words"><sc-if value="{{pmHas}}" hint-placeholder-val="{{ true }}"><b>{{pmLine}}</b></sc-if><span>{{pmPurpose}}</span></div></div></sc-if>
<sc-if value="{{bwOn}}" hint-placeholder-val="{{ false }}"><div class="pm-lock">${ic('lock', 18)}<span class="grow">{{bwWhy}} <b>{{bwCtl}}</b></span><sc-if value="{{bwOwner}}" hint-placeholder-val="{{ true }}"><button class="btn ton sm" onClick="{{bwFlip}}">{{bwBtn}}</button></sc-if></div></sc-if>
<sc-if value="{{viewer}}" hint-placeholder-val="{{ false }}"><div class="ro robar" role="status">${ic('lock', 18)}<span><b>{{roT}}</b> {{roWhy}}</span></div></sc-if>
<sc-if value="{{locked}}" hint-placeholder-val="{{ false }}"><div class="ro robar" role="status">${ic('lock', 18)}<span><b>{{polT}}</b> {{polWhy}}</span><button class="btn ton sm" onClick="{{unlock}}">{{polBtn}}</button></div></sc-if>
<div class="tabs" role="tablist" aria-label="{{title}}"><sc-for list="{{tabs}}" as="tb" hint-placeholder-count="3"><button role="tab" aria-selected="{{tb.sel}}" onClick="{{tb.pick}}">{{tb.label}}</button></sc-for></div>
</header>`;
  const script = `class Component extends DCLogic {
  renderVals() {
    ${HEAD}
    const s = this.state || {};
    const list = String(p.tabs || 'Overview').split(',');
    const idx = s.i ?? (Number(p.active) || 0);
    const tabs = list.map((label, i) => ({ label, sel: i === idx ? 'true' : 'false', pick: () => this.setState({ i }) }));
    const M = ${JSON.stringify(MINI)};
    const seg = M.P[p.seg] === undefined ? 'app' : p.seg;
    const nodes = M.N.map((n, i) => ({ x: n[0], y: n[1], r: n[2], c: M.ON[seg].includes(i) ? 'n1' : 'n0' }));
    const SN = { internet: ['Internet', '互聯網'], router: ['Router', '路由器'], radio: ['Radios', '無線電'], wired: ['Wired ports', '有線端口'], devices: ['Devices', '裝置'], all: ['The whole line', '成條線'], app: ['This app only', '淨係呢個應用程式'] }[seg];
    const RA = ${JSON.stringify(STRIPD)}, record = RA[p.record] ? p.record : 'peace', RS = RA[record];
    const rev = s.rev ?? false, open = s.more ?? false, un = !!s.un;
    const pol = p.policy === true || p.policy === 'true' || p.policy === 1 || p.policy === '1';
    const m = {}, mv = {}; ${JSON.stringify(MORE)}.forEach(r => { m[r[0]] = T(r[1], r[2]); mv[r[0]] = ''; });
    mv.lang = lang === 'en' ? 'English' : lang === 'yue' ? '繁體中文（香港）' : 'English + 中文'; mv.theme = dark ? T('Dark', '深色') : T('Light', '淺色'); mv.sound = T('On', '開'); mv.flo = T('Off', '閂');
    const l4Open = p.l4 === 'unlocked' && !s.re, left = s.left ?? 598;
    if (typeof window !== 'undefined') { if (l4Open && !this._l4) this._l4 = setInterval(() => { const q = (this.state || {}).left ?? 598; this.setState(q > 1 ? { left: q - 1 } : { re: 1 }); }, 1000); if (!l4Open && this._l4) { clearInterval(this._l4); this._l4 = 0; } }
    const l4C = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
    const PM = ${JSON.stringify(TABLE)}, SAY = ${JSON.stringify(SAY)}, pm = p.pm || '', pl = PM[pm], bwOpen = !!s.bw, own = role === 'owner';
    return Object.assign(base, { pmOn: pm in PM, pmHas: !!pl, pmLine: pl ? T(pl[0], pl[1]) : '', pmPurpose: T(...SAY.purpose), pmGuess: T(...SAY.guess), bwOn: ${JSON.stringify([...BAND])}.includes(pm), bwOwner: own, bwWhy: bwOpen && own ? T('Unlocked for 10 minutes.', '已解鎖 10 分鐘。') : T(...SAY.band), bwCtl: own && !bwOpen ? T(...SAY.ctl) : '', bwBtn: bwOpen ? T('Lock now', '而家鎖返') : T('Unlock for 10 minutes', '解鎖 10 分鐘'), bwFlip: () => this.setState({ bw: bwOpen ? 0 : 1 }),
      l4Open, l4T: T('Level 4 unlocked, ' + l4C + ' left', '第 4 級解鎖咗，仲有 ' + l4C), l4B: T('Lock now', '而家鎖返'), l4Lock: () => this.setState({ re: 1 }), title: p.title || 'Overview', tabs, nodes, litD: M.P[seg] || 'M0 0', segName: SN[lang === 'yue' ? 1 : 0], affects: T('Affects', '影響'), m, mv,
      search: T('Search settings and screens', '搜尋設定同畫面'), rxLabel: T('Regular expression', '正則表達式'), rxOn: s.rx ? 'true' : 'false', flipRx: () => this.setState({ rx: !s.rx }),
      record, recD: RS.d, recW: T(RS.w[0], RS.w[1]), recS: T(RS.s[0], RS.s[1]), recN: RS.n + ' ' + T('on record', '單記錄'), recL: T('Open the record', '睇記錄'), alwC: record === 'war' ? 'r3' : record === 'settling' ? 'r2' : 'r1',
      alw: record === 'war' ? T('Allowance: level 0', '容許：第 0 級') : T('Allowance: level 1', '容許：第 1 級'), lrLabel: T('When changes are written', '幾時寫入變更'), review: T('Review', '檢視'), lri: rev ? 1 : 0, live: rev ? 'false' : 'true', rev: rev ? 'true' : 'false', setLive: () => this.setState({ rev: false }), setRev: () => this.setState({ rev: true }),
      undo: T('Undo', '還原'), redo: T('Redo', '重做'), bell: T('Notifications, 4 unread', '通知，4 則未讀'), more: T('More', '更多'), moreOpen: open, moreOn: open ? 'true' : 'false', flipMore: () => this.setState({ more: !open }),
      viewer: role === 'viewer', locked: pol && role !== 'viewer', roT: T('Ask the owner to change something.', '想改嘢就搵擁有人。'), roWhy: T('Your role is read-only and can look at everything.', '你個角色係唯讀，樣樣睇得。'),
      polT: un ? T('Unlocked for 10 minutes.', '已解鎖 10 分鐘。') : T("Locked so he doesn't get mad.", '鎖住係為咗佢唔好嬲。'), polWhy: un ? T('9:58 left, then the policy locks again.', '剩返 9:58，之後政策再鎖返。') : (role === 'owner' ? T('You are in control.', '話事嘅係你。') + ' ' : '') + T('The policy locks router settings until you unlock them.', '政策鎖住路由器設定，你解鎖就得。'), polBtn: un ? T('Lock now', '即刻鎖返') : T('Unlock for 10 minutes', '解鎖 10 分鐘'), unlock: () => this.setState({ un: !un }),
      who: T('Account: Pat, ', '帳戶：Pat，') + (role === 'owner' ? T('owner', '擁有人') : role === 'operator' ? T('operator', '操作員') : T('viewer', '檢視者')) });
  }
}`;
  return page('Top bar', markup, PR(1176, 200, { title: { editor: 'string', default: 'Overview', section: 'Content' }, pm: { editor: 'string', default: 'overview', section: 'Content' }, tabs: { editor: 'string', default: 'Overview,Traffic,Health', section: 'Content' }, active: { editor: 'number', default: 0, section: 'Content' }, l4: { editor: 'enum', options: ['off', 'locked', 'unlocked'], default: 'off', section: 'Content' }, seg: { editor: 'enum', options: ['all', 'internet', 'router', 'radio', 'wired', 'devices', 'app'], default: 'all', section: 'Content' }, policy: { editor: 'boolean', default: false, section: 'Content' } }), script);
}
