// The one purpose on every board: the line with his face under a heading, the note on
// bandwidth screens and the short line. Words are in purposewords.mjs, styles in
// theme17.mjs. What he does is a guess, and the title of the line says so.
import { GROUP_MAD, SCREEN_MAD, PURPOSE, PURPOSE_SHORT, BANDWIDTH_WHY, IN_CONTROL, LOCK_WHY, LOCK_TAG } from './purposewords.mjs';

export const j = (w) => w.en + '|' + w.yue;
export const SHORT17 = j(PURPOSE_SHORT), WHY17 = j(LOCK_WHY);
export const TAG17S = LOCK_TAG.en + ' · Super confirmation required|' + LOCK_TAG.yue + ' · 需要超級確認';
export const GUESS17 = 'A guess about his mood. Nothing is measured.|佢心情係估㗎，冇量度過。';
export const face17 = '<span class="pm-face" aria-hidden="true"><i class="l"></i><i class="r"></i><b></b><u class="a"></u><u class="z"></u></span>';
export const BAND = new Set(['bandwidth-control', 'priority-board', 'qos', 'spectrum-editor', 'speed-test', 'top-talkers']);

// Left off on purpose (it would push facts out of a full phone frame): '' in BY_FILE.
// canvas screen id -> screen of the app, or a group (g:), or only the purpose (-)
const BY_NAV = { overview: 'overview', modes: 'modes', household: 'household', leaderboard: 'top-talkers', history: 'history', historymgr: 'history', fullhist: 'full-history', recorder: 'g:home', live: 'g:home', notifications: 'notifications', 'brother-record': 'brother-record', splitview: 'g:app', devices: 'devices', lockip: 'g:devices', parental: 'parental', wifi: 'wifi', aimesh: 'aimesh', wifidiag: 'wifi-diagnostics', guestpro: 'guest-pro', edspec: 'spectrum-editor', edsched: 'g:wifi', internet: 'internet', wanhist: 'g:internet', dsl: 'g:internet', speedlab: 'speed-test', cloud: 'g:internet', lan: 'g:lan', edmap: 'g:lan', edports: 'ports', eddhcp: 'dhcp-map', hardware: 'ports', firewall: 'firewall', edrules: 'firewall', fwinternals: 'firewall', vpn: 'vpn', edvpn: 'vpn', fourkey: 'change-safety', qos: 'qos', edprio: 'priority-board', firmware: 'firmware', fwupload: 'firmware', system: 'system', reboot: 'system', jobs: 'jobs', backup: 'backup', flashbackup: 'backup', usb: 'g:router', entware: 'g:router', sshactions: 'g:router', terminal: 'owner-terminal', services: 'g:router', tools: 'tools', utilities: 'tools', advanced: 'g:router', settings: 'g:app', appearance: 'g:app', appupdate: 'app-update', datafolders: 'g:app', features: 'g:app', applogs: 'logs', records: 'g:app', toolbox: 'g:app', help: 'g:app' };
const BY_FILE = { ModeBuilder: 'mode-builder', Security: 'g:security', Setup: '-', FourKey: 'wifi', LevelScale: 'unlock-ladder', PortalDesigner: 'portal-designer', Purpose: '', PhonePurpose: '', PhoneNarcissism: '', PhoneFoundOut: '', KickBan: 'bandwidth-control', LockIp: '', Routers: '', Phone: '', PhoneWifi: 'wifi', PhoneNav: '', PhoneDevices: 'devices', PhoneGuard: 'history', PhoneTools: 'tools', PhoneSetup: '-', PhoneSettings: 'g:app', PhoneHistory: 'full-history', PhoneWan: 'g:internet', PhoneLogs: 'logs', PhoneSplitView: '', PhoneRecord: 'brother-record', PhoneRecordLevel1: 'wifi', PhoneKeys: 'wifi' };
export const pmId = (spec) => { const f = spec.file.replace('.dc.html', ''); return f in BY_FILE ? BY_FILE[f] : spec.kind === 'phone' ? '' : BY_NAV[spec.nav] ?? 'g:app'; };
export const lineOf = (id) => !id || id === '-' ? null : id.startsWith('g:') ? GROUP_MAD[id.slice(2)] : SCREEN_MAD[id] ?? GROUP_MAD.app;
const ids = [...new Set([...Object.values(BY_NAV), ...Object.values(BY_FILE)])].filter(Boolean);
export const TABLE = Object.fromEntries(ids.map(i => { const l = lineOf(i); return [i, l ? [l.en, l.yue] : null]; }));
export const SAY = { purpose: [PURPOSE.en, PURPOSE.yue], band: [BANDWIDTH_WHY.en, BANDWIDTH_WHY.yue], ctl: [IN_CONTROL.en, IN_CONTROL.yue], guess: GUESS17.split('|'), short: [PURPOSE_SHORT.en, PURPOSE_SHORT.yue] };

// phone boards: the same line as the first thing of the page, and the note after it
export const phoneLine = (L, id) => { const l = lineOf(id); return `<div class="pm-line" title="${L(GUESS17)}">${face17}<div class="pm-words">${l ? `<b>${L(j(l))}</b>` : ''}<span>${L(j(PURPOSE))}</span></div></div>`; };
export const phoneNote = (L, ic) => `<div class="pm-lock">${ic('lock', 18)}<span class="grow">${L(j(BANDWIDTH_WHY))} <sc-if value="{{owner}}" hint-placeholder-val="{{ true }}"><b>${L(j(IN_CONTROL))}</b></sc-if></span><sc-if value="{{owner}}" hint-placeholder-val="{{ true }}"><button class="btn ton sm">${ic('key', 17)}<span>${L('Unlock for 10 minutes|解鎖 10 分鐘')}</span></button></sc-if></div>`;
