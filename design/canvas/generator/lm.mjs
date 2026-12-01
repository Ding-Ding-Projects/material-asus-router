// The line map: every task group is a line, every screen a station. The data of the lines,
// the station sign, the departures board and the phone bar, shared by shell.mjs (desktop),
// kit.mjs (phone) and the concept boards. Spec: design/line-map.md. Styles: theme20.mjs.
import fs from 'node:fs';
import { GROUPS } from './shell.mjs';
import { SAY } from './purpose.mjs';

export const LETTER = { home: 'h', devices: 'd', wifi: 'w', internet: 'n', lan: 'l', security: 's', perf: 'p', router: 'r', app: 'a' };
export const lineOfNav = (nav) => { const g = GROUPS.find(q => q[5].some(r => r[0] === nav)); return g ? LETTER[g[0]] : 'a'; };
// nav id -> [letter, code, en, yue, file, line en, line yue, previous nav, next nav]
export const stations = () => Object.fromEntries(GROUPS.flatMap(g => g[5].map((r, i) => [r[0], [LETTER[g[0]], LETTER[g[0]].toUpperCase() + (i + 1), r[1], r[2], r[3], g[1], g[2], (g[5][i - 1] || [''])[0], (g[5][i + 1] || [''])[0]]])));
export const XCH = { h: ['devices', 'wifi', 'qos'], d: ['household', 'wifi', 'eddhcp'], w: ['devices', 'qos', 'hardware'], n: ['firewall', 'qos', 'lan'], l: ['devices', 'firewall', 'internet'], s: ['lan', 'devices', 'internet'], p: ['internet', 'wifi', 'household'], r: ['history', 'appupdate', 'hardware'], a: ['history', 'notifications', 'system'] };
export const TOKENS = () => fs.readFileSync(new URL('../line-map-tokens.css', import.meta.url), 'utf8').replace(/@media \(prefers-color-scheme:dark\)\{[\s\S]*?\}\}\n/g, '').replace(/^:root\[data-theme="dark"\]\{[^}]*\}\n/gm, '').replace(/:root\[data-theme="dark"\] \[class\*="ln-"\],/g, '').replace(/--lm-paper:oklch\(\.955 \.008 90\);--lm-wall:oklch\(\.92 \.012 90\);/, '--lm-paper:oklch(calc(.955 - var(--dark) * .765) .009 calc(90 + var(--dark) * 160));--lm-wall:oklch(calc(.915 - var(--dark) * .69) .012 calc(90 + var(--dark) * 160));');

// ---- the departures board: what is worth saying, worst first. Runs in the page (its text is
// put into both shells), so it only uses its argument.
export function boardRows(o) {
  const { T, pm, say, rs, rk, role, pol, un, bw, bwOpen, l4T, pend, found, acts } = o; const rows = []; const own = role === 'owner';
  const cells = (en, yue) => Array.from(T(en, yue).split(' · ')[0]).slice(0, 10).map((c, i) => ({ c: c === ' ' ? ' ' : c, s: '--k:' + i }));
  const add = (w, k, f, b, t, act, href, go) => rows.push({ w, cls: 'dr ' + k, cells: cells(f[0], f[1]), flap: T(f[0], f[1]), b, t, hasT: !!t, hasA: !!act && !!href, hasB: !!act && !!go, a: act || '', href: href || '#', go: go || (() => {}) });
  const rec = [rs.w[0], rs.w[1]], recT = T(rs.s[0], rs.s[1]) + ' ' + rs.n + ' ' + T('on record', '單記錄') + '. ' + T('Narcissism 522, for good.', '自戀 522，永久。');
  if (rk !== 'none') add(rk === 'war' ? 0 : rk === 'settling' ? 3 : 8, 'rec ' + rk, rec, T(rs.w[0], rs.w[1]), recT, T('Open the record', '睇記錄'), acts.record);
  if (role === 'viewer') add(1, 'lock', ['LOCKED', '鎖住'], T('Ask the owner to change something.', '想改嘢就搵擁有人。'), T('Your role is read-only and can look at everything.', '你個角色係唯讀，樣樣睇得。'));
  if (pol && role !== 'viewer') add(1, 'lock', un ? ['OPEN', '解鎖'] : ['LOCKED', '鎖住'], un ? T('Unlocked for 10 minutes.', '已解鎖 10 分鐘。') : T("Locked so he doesn't get mad.", '鎖住係為咗佢唔好嬲。'), un ? T('9:58 left, then the policy locks again.', '剩返 9:58，之後政策再鎖返。') : (own ? T('You are in control.', '話事嘅係你。') + ' ' : '') + T('The policy locks router settings until you unlock them.', '政策鎖住路由器設定，你解鎖就得。'), un ? T('Lock now', '即刻鎖返') : T('Unlock for 10 minutes', '解鎖 10 分鐘'), '', acts.unlock);
  if (bw) add(1.5, 'lock', bwOpen && own ? ['OPEN', '解鎖'] : ['LOCKED', '鎖住'], bwOpen && own ? T('Unlocked for 10 minutes.', '已解鎖 10 分鐘。') : T(say.band[0], say.band[1]), own && !bwOpen ? T(say.ctl[0], say.ctl[1]) : '', own ? (bwOpen ? T('Lock now', '而家鎖返') : T('Unlock for 10 minutes', '解鎖 10 分鐘')) : '', '', acts.band);
  if (l4T) add(.5, 'lock', ['OPEN', '解鎖'], l4T, '', T('Lock now', '而家鎖返'), '', acts.l4);
  if (pm) add(2, 'bro', ['MAD', '嬲'], pm[0] ? T(pm[0][0], pm[0][1]) : T(say.purpose[0], say.purpose[1]), pm[0] ? T(say.purpose[0], say.purpose[1]) : '');
  if (own && found) add(4, 'fnd', ['LOOK', '睇下'], found === 1 ? T('1 thing he could find out before you look', '1 樣嘢，你未睇，佢可能先發現') : T(found + ' things he could find out before you look', found + ' 樣嘢，你未睇，佢可能先發現'), '', T('Look', '睇'), acts.found);
  if (pend > 0) add(5, 'wai', [pend + ' WAIT', pend + ' 等緊'], pend === 1 ? T('1 change is waiting', '1 項變更等緊') : T(pend + ' changes are waiting', pend + ' 項變更等緊'), '', T('Review', '檢視'), acts.review);
  return rows.sort((x, y) => x.w - y.w);
}
const row = (k) => `<div class="{{${k}.cls}}"><span class="flap" aria-hidden="true"><sc-for list="{{${k}.cells}}" as="cc" hint-placeholder-count="5"><i style="{{cc.s}}">{{cc.c}}</i></sc-for></span><span class="dw"><b>{{${k}.b}}</b><sc-if value="{{${k}.hasT}}" hint-placeholder-val="{{ true }}"><span>{{${k}.t}}</span></sc-if></span><sc-if value="{{${k}.hasA}}" hint-placeholder-val="{{ false }}"><a class="da" href="{{${k}.href}}">{{${k}.a}}</a></sc-if><sc-if value="{{${k}.hasB}}" hint-placeholder-val="{{ false }}"><button class="da" onClick="{{${k}.go}}">{{${k}.a}}</button></sc-if></div>`;
export const boardHtml = `<sc-if value="{{bdOn}}" hint-placeholder-val="{{ true }}"><section class="dep" aria-label="{{bdName}}"><sc-for list="{{bdRows}}" as="rr" hint-placeholder-count="2">${row('rr')}</sc-for><sc-if value="{{bdHas}}" hint-placeholder-val="{{ true }}"><button class="dall" aria-expanded="{{bdAria}}" onClick="{{bdFlip}}">{{bdMore}}</button></sc-if></section></sc-if>`;
// phone: one row and, opened, a sheet with all of them
export const boardPhone = (ic, L) => `<sc-if value="{{bdOn}}" hint-placeholder-val="{{ true }}"><button class="dep pho" aria-expanded="{{bdAria}}" onClick="{{bdFlip}}"><sc-for list="{{bdOne}}" as="rr" hint-placeholder-count="1"><span class="{{rr.cls}}"><span class="flap" aria-hidden="true"><sc-for list="{{rr.cells}}" as="cc" hint-placeholder-count="5"><i style="{{cc.s}}">{{cc.c}}</i></sc-for></span><span class="dw"><b>{{rr.b}}</b></span></span></sc-for><span class="dn">{{bdN}}</span></button></sc-if>`;
export const boardSheet = (ic, L) => `<sc-if value="{{bdAll}}" hint-placeholder-val="{{ false }}"><div class="scrim end lmsh"><div class="bsheet dep" role="dialog" aria-modal="true" aria-label="{{bdName}}"><header><h2>{{bdName}}</h2><button class="da" onClick="{{bdFlip}}">${L('Close|閂')}</button></header><sc-for list="{{bdRowsAll}}" as="rr" hint-placeholder-count="4">${row('rr')}</sc-for></div></div></sc-if>`;
// phone boards and the screen they are
export const PNAVOF = { Phone: 'overview', PhoneWifi: 'wifi', PhoneNav: 'settings', PhoneDevices: 'devices', PhoneGuard: 'history', PhoneTools: 'tools', PhoneSetup: 'settings', PhoneSettings: 'settings', PhoneHistory: 'fullhist', PhoneWan: 'wanhist', PhoneLogs: 'applogs', PhoneSplitView: 'splitview', PhoneRecord: 'brother-record', PhoneRecordLevel1: 'wifi', PhoneKeys: 'wifi', KickBan: 'kick', LockIp: 'lockip', Routers: 'system', PhonePurpose: 'brother-record', PhoneNarcissism: 'brother-record', PhoneFoundOut: 'brother-record', PhoneLineMap: 'wifi' };
