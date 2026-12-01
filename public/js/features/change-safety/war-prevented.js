// "War prevented": what is shown when somebody tries a Level 4 change while the
// brother's devices are on. Nothing has been written. The drawing is plain
// elements; its motion is in style.css, slow and without any strobe.
import { narcissismGain } from "./narcissism.js";
import { madMeter } from "./mad-meter.js";
import { bus, h, icon, openDialog, t, tt } from "../../core.js";

export const BROTHER_SAYS = {
  en: "I will launch every single energy and get mad with all madness possible, until the world explodes down!",
  yue: "我會發射晒所有能量，用盡一切嬲，嬲到成個世界爆落去！",
};

export const l4 = { on: true, locked: false, unlockedUntil: null, devices: [], known: true };
export const setL4 = (state) => { if (state) { Object.assign(l4, state); bus.emit("l4"); } };
export const minutesLeft = (until, now = Date.now()) => {
  const s = Math.max(0, Math.round((Date.parse(until) - now) / 1000));
  return Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}` : "0:00";
};

const times = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
const part = (cls, i, ...kids) => { const el = h("span", { class: cls }, kids); el.style.setProperty("--i", String(i)); return el; };

function scene() {
  return h("div", { class: "wp-sky", "aria-hidden": "true" },
    times(26, (i) => part("wp-star", i)),
    times(3, (i) => part("wp-cloud", i, h("i", { class: "stem" }), h("i", { class: "cap" }), h("i", { class: "ring" }))),
    times(9, (i) => part("wp-missile", i, h("i", { class: "trail" }), h("i", { class: "body" }), h("i", { class: "pop" }))),
    times(8, (i) => part("wp-beam", i)),
    times(4, (i) => part("wp-sign", i, h("i"), h("i"), h("i"), h("b"))),
    h("div", { class: "wp-globe" }, h("i", { class: "sea" }), h("i", { class: "land a" }), h("i", { class: "land b" }), times(4, (i) => part("crack", i))),
    h("div", { class: "wp-dome" }, times(3, (i) => part("wave", i))));
}

// Resolves "unlock", "later" or false.
export async function warPrevented({ devices = [], known = true, owner = false, name = "", later = false, still = false } = {}) {
  const dlg = openDialog((close) => [
    h("div", { class: `wp ${still ? "still" : ""}`, role: "alertdialog", "aria-labelledby": "wp-title", "aria-describedby": "wp-facts" },
      scene(),
      h("div", { class: "wp-core" },
        h("div", { class: "wp-shield", "aria-hidden": "true" }, icon("verified_user", "lg")),
        h("h1", { id: "wp-title", class: "disp wp-title" }, t("War prevented", "戰爭已阻止")),
        name ? h("p", { class: "wp-name" }, name) : null,
        h("div", { class: "wp-talk" }, h("div", { class: "wp-face", "aria-hidden": "true" }, icon("sentiment_extremely_dissatisfied")), h("blockquote", { class: "wp-says" }, h("p", {}, tt(BROTHER_SAYS)), h("em", {}, t("made up", "作出嚟")))),
        madMeter(4),
        narcissismGain(4),
        h("ul", { id: "wp-facts", class: "wp-facts" },
          h("li", {}, icon("devices", "sm"), devices.length ? t(`His devices are on: ${devices.map((d) => d.label).join(", ")}`, `佢啲裝置開緊：${devices.map((d) => d.label).join("、")}`) : known ? t("His devices are on.", "佢啲裝置開緊。") : t("Cannot tell whether his devices are on, so the careful answer is yes.", "睇唔到佢啲裝置有冇開，所以小心啲當有。")),
          h("li", {}, icon("lock", "sm"), t("Level 4 is locked while they are on.", "佢啲裝置開緊嗰陣，第 4 級會鎖住。")),
          h("li", {}, icon("check_circle", "sm"), t("Nothing was changed.", "乜都冇改過。"))),
        h("p", { class: "why-limits" }, icon("volunteer_activism", "sm"), owner ? t("You are in control. This lock is only here so your brother doesn't get mad.", "話事嘅係你。呢個鎖淨係為咗你兄弟唔好嬲。") : t("The owner can unlock it. It is here so nobody at home gets mad.", "擁有人可以解鎖。佢係為咗屋企人唔好嬲。")),
        h("div", { class: "actions" },
          h("button", { class: "btn f wp-back", onClick: () => close(false) }, icon("handshake", "sm"), t("Good, keep the peace", "好，求其太平")),
          later ? h("button", { class: "btn o wp-later", onClick: () => close("later") }, icon("nights_stay", "sm"), t("Wait until nobody is on the Wi-Fi", "等到冇人用 Wi-Fi 先")) : null,
          owner ? h("button", { class: "btn d", onClick: () => close("unlock") }, icon("key", "sm"), t("Unlock for 10 minutes with five keys", "用五把匙解鎖 10 分鐘")) : null))),
  ], { label: t("War prevented", "戰爭已阻止") });
  dlg.sheet.parentNode.classList.add("fs-warning");
  dlg.sheet.classList.add("fs", "wp-sheet");
  dlg.sheet.querySelector(".wp-back")?.focus({ preventScroll: true });
  return (await dlg.closed) ?? false;
}
