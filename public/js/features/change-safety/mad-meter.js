// How mad he gets in a meeting, per level. Even one second lights him up, so
// Level 1 is already most of the way. It is a guess and says so: nothing here
// is measured, and nobody's meeting is read.
import { h, icon, t, tt } from "../../core.js";

const w = (en, yue) => ({ en, yue });
export const FLAMES = 10;
export const MEETING_TITLE = w("How mad he gets in a meeting", "開會斷線佢有幾嬲");
export const MEETING_MAD = [
  { lit: 0, text: w("Calm. Nobody in the meeting notices.", "冷靜。開會冇人察覺。") },
  { lit: 7, text: w("Even one second lights him up. He freezes mid-word.", "一秒都夠着火。講到一半停格。") },
  { lit: 8, text: w("Dropped from the meeting. Everyone waits for him, and he burns.", "跌出會議。全部人等佢，佢火滾。") },
  { lit: 9, text: w("The meeting is over. The boss has seen it.", "個會完咗。老細睇到晒。") },
  { lit: 10, text: w("Off the scale. Every meeting from now on.", "爆燈。以後每個會都係。") },
];
export const meetingMad = (level) => MEETING_MAD[Math.min(Math.max(Math.trunc(Number(level)) || 0, 0), MEETING_MAD.length - 1)];

const flames = (lit) => Array.from({ length: FLAMES }, (_, i) => { const f = h("i", { class: i < lit ? "on" : "" }, icon("local_fire_department", "sm")); f.style.setProperty("--i", String(i)); return f; });
// A video call that freezes, then burns.
const call = (level) => h("span", { class: `mm-call ${level > 0 ? "hot" : ""}`, "aria-hidden": "true" }, h("i", { class: "head" }), h("i", { class: "body" }), h("b", {}, icon("videocam_off", "sm")), h("span", { class: "fire" }, icon("local_fire_department")));

// One level, for a warning.
export function madMeter(level, { title = true } = {}) {
  const m = meetingMad(level);
  return h("section", { class: `mm lv${level}`, "aria-label": tt(MEETING_TITLE) },
    call(level),
    h("div", { class: "mm-body" },
      title ? h("b", { class: "mm-title" }, tt(MEETING_TITLE)) : null,
      h("div", { class: "mm-flames", role: "img", "aria-label": t(`${m.lit} of ${FLAMES} flames`, `${FLAMES} 團火着咗 ${m.lit} 團`) }, flames(m.lit)),
      h("p", {}, tt(m.text), " ", h("em", {}, t("a guess, not a measurement", "估㗎，唔係量度")))));
}

// Every level, side by side.
export const madScale = () => h("div", { class: "mm-scale" }, h("h3", { class: "h3" }, tt(MEETING_TITLE)), MEETING_MAD.map((_, level) => h("div", { class: "mm-row" }, h("b", { class: "mm-lv" }, `L${level}`), madMeter(level, { title: false }))));
