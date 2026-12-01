// The Level 4 lock on other boards: the mark beside a Level 4 row, the line under the
// phone strip and the switch on Household. The Tweak level4 (locked, unlocked, off) is on
// the boards whose spec says l4. Styles are in theme13.mjs.
import { TAG17S } from './purpose.mjs';
const svg = (d, s) => `<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
export const SHUT = 'M5 11h14v10H5z M8 11V7a4 4 0 0 1 8 0v4', OPEN = 'M5 11h14v10H5z M8 11V7a4 4 0 0 1 7.6-1.8';
const when = (v, body, def) => `<sc-if value="{{x.${v}}}" hint-placeholder-val="{{ ${def ? 'true' : 'false'} }}">${body}</sc-if>`;

export const mark22 = (C) => when('l4On', `<a class="lk22" aria-label="${C.L(TAG17S)}" href="${C.ph22 ? 'PhoneWarPrevented' : 'WarPrevented'}.dc.html">${svg(SHUT, 14)}<span>${C.L(TAG17S)}</span></a>`, 1) + when('l4Open', `<span class="lk22 o">${svg(OPEN, 14)}<span>${C.L('Unlocked|解鎖咗')}</span></span>`);
// under the phone strip
export const line22 = (L) => when('l4Open', `<div class="ul22 ph22" role="status">${svg(OPEN, 18)}<span>{{x.l4T}}</span><button onClick="{{x.l4Lock}}">${L('Lock now|而家鎖返')}</button></div>`);
export const switch22 = (C) => `<div class="sw22">${C.fld('Lock Level 4 while his devices are on|佢啲裝置開緊嗰陣鎖住第 4 級', C.sw('l4k', 1, 'Lock Level 4 while his devices are on|佢啲裝置開緊嗰陣鎖住第 4 級'))}<p class="t2">{{x.l4Note}}</p>${when('l4Own', `<a class="btn out sm" href="FourKey.dc.html">${svg(SHUT, 18)}<span>${C.L('Unlock for 10 minutes with five keys|用五把匙解鎖 10 分鐘')}</span></a>`, 1)}</div>`;

// values for x.*; a board that has its own logic is not given this one
export function l4Logic22(h) {
  const { T, V, p, owner, set, c } = h; const st = V._re ? 'locked' : p.level4 || 'locked', sw = V.l4k ?? 1, on = !!sw && st === 'locked', open = !!sw && st === 'unlocked';
  return { l4: sw ? st : 'off', l4On: on, l4Open: open, l4T: T('Level 4 unlocked, 9:58 left', '第 4 級解鎖咗，仲有 9:58'), l4Lock: () => set({ _re: 1 }), l4Own: owner && on,
    l4Note: !sw || st === 'off' ? T('Off: Level 4 only asks for its five keys.', '關咗：第 4 級淨係會問五把匙。') : open ? T('Open for a few minutes.', '開緊幾分鐘。') : T('Locked now. Five keys open it for 10 minutes.', '而家鎖住。五把匙可以開 10 分鐘。') };
}
