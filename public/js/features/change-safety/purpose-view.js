// The purpose, drawn: a line with his face for every page, and the note on bandwidth controls.
// The face and its motion are in style.css, so the sign-in screen has them too.
import { h, icon, t, tt } from "../../core.js";
import { BANDWIDTH_OPEN, BANDWIDTH_WHY, IN_CONTROL, PURPOSE, madLine } from "./purpose.js";

export const madFace = () => h("span", { class: "pm-face", "aria-hidden": "true" }, h("i", { class: "l" }), h("i", { class: "r" }), h("b"), h("u", { class: "a" }), h("u", { class: "z" }));

// Under every heading. What he does is a guess and the title says so.
export function purposeLine(id, group) {
  return h("div", { class: "pm-line", title: t("A guess about his mood. Nothing is measured.", "佢心情係估㗎，冇量度過。") }, madFace(),
    h("div", { class: "pm-words" }, id ? h("b", {}, tt(madLine(id, group))) : null, h("span", {}, tt(PURPOSE))));
}

// On every screen that shares out the internet.
export const BANDWIDTH_SCREENS = new Set(["qos", "qos-pro", "bandwidth-control", "priority-board", "device-traffic", "top-talkers", "speed-test", "spectrum-editor", "slow-wifi", "latency-monitor", "live-charts"]);
// It only says locked while they are.
export const bandwidthLocked = (policy) => Boolean(policy && !policy.unlock?.active && (policy.readOnly || policy.speedGuard));
export function bandwidthNote(policy, owner, unlock) {
  const locked = bandwidthLocked(policy);
  return h("div", { class: "pm-lock" }, icon(locked ? "lock" : "lock_open", "sm"),
    h("span", { class: "grow" }, tt(locked ? BANDWIDTH_WHY : BANDWIDTH_OPEN), " ", owner && locked ? h("b", {}, tt(IN_CONTROL)) : null),
    owner && locked && unlock ? h("button", { class: "btn t sm", type: "button", onClick: unlock }, icon("lock_open", "sm"), t("Unlock for 10 minutes", "解鎖 10 分鐘")) : null);
}
