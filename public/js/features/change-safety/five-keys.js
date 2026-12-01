// The key confirmation's picture: a vault whose cylinders turn as the keys are
// done, and the brother's status beside it. Both are built once and then only
// change state, so nothing restarts while somebody is working through the keys.
import { bus, h, icon, patch, t, tt } from "../../core.js";
import { STATE_ICON, WHY_LIMITS, record, standingText } from "./record.js";

const w = (en, yue) => ({ en, yue });
export const SKY_HIGH = w("Your brother's expectations are sky high. Even an atom growing wrong will start a war!", "你兄弟要求高到上天，連一粒原子生錯咗都會開戰！");

// ---- the brother's status (pure) ------------------------------------------------------------

const WHERE = {
  home: ["home", w("is home", "喺屋企")],
  away: ["directions_walk", w("is away", "唔喺屋企")],
  unknown: ["help", w("may be home", "可能喺屋企")],
};
const DOING = {
  work: ["work", w("Working hours now", "而家係返工時間")],
  sleep: ["bedtime", w("Sleeping time now", "而家係瞓覺時間")],
  home: ["weekend", w("No meeting on the schedule now", "時間表而家冇會議")],
};

// What is known about each person set up in the household, and nothing that is not.
export function statusOf({ allowance, presence, level }) {
  const people = (allowance?.people ?? []).map((p) => {
    const member = (presence?.members ?? []).find((m) => m.id === p.id);
    const devices = (member?.sources ?? []).filter((s) => s.source === "wifi").flatMap((s) => s.devices ?? []).map((d) => d.label);
    const kind = DOING[p.block?.kind] ? p.block.kind : "home";
    return { id: p.id, name: p.name, nameYue: p.nameYue ?? p.name, where: WHERE[p.presence] ? p.presence : "unknown", kind, from: p.block?.from ?? null, to: p.block?.to ?? null, devices, allowed: p.allowed };
  });
  const configured = allowance?.configured === true && people.length > 0;
  return { configured, people, allowed: allowance?.allowed ?? null, level, over: allowance ? level > allowance.allowed : false, mood: people.some((p) => p.kind === "work" && p.where !== "away") ? "work" : people.some((p) => p.kind === "sleep" && p.where !== "away") ? "sleep" : people.some((p) => p.where === "home") ? "home" : people.length && people.every((p) => p.where === "away") ? "away" : "unknown" };
}

const chip = (ic, text, tone = "") => h("span", { class: `bs-chip ${tone}` }, icon(ic, "sm"), text);

export function brotherStatus(safety, level) {
  const house = h("div", { class: "bs-house", "aria-hidden": "true" }, h("i", { class: "roof" }), h("i", { class: "wall" }), h("i", { class: "lamp" }), h("i", { class: "door" }), h("span", { class: "bs-waves" }, h("i"), h("i"), h("i")), h("span", { class: "bs-meet" }, icon("videocam", "sm")));
  const body = h("div", { class: "bs-body", role: "status" });
  const el = h("section", { class: "bs", "aria-label": t("Brother status", "兄弟狀態") }, house, body);
  const draw = () => {
    const s = statusOf({ allowance: safety.allowance, presence: safety.presence, level });
    const st = record.standing;
    el.setAttribute("data-mood", s.mood);
    el.setAttribute("data-record", st.state);
    patch(body,
      h("b", { class: "bs-title" }, t("Brother status", "兄弟狀態")),
      s.configured
        ? s.people.map((p) => h("div", { class: "bs-person" },
            chip(WHERE[p.where][0], `${t(p.name, p.nameYue)} ${tt(WHERE[p.where][1])}`, p.where),
            chip(DOING[p.kind][0], `${tt(DOING[p.kind][1])}${p.from ? ` (${p.from}–${p.to})` : ""}`, p.kind),
            chip("devices", p.devices.length ? t(`On the Wi-Fi: ${p.devices.slice(0, 3).join(", ")}`, `連住 Wi-Fi：${p.devices.slice(0, 3).join("、")}`) : t("No device of his seen on the Wi-Fi", "睇唔到佢有裝置連住 Wi-Fi"))))
        : chip("help", t("Not set up in Household, so he may be home", "「屋企」未設定，佢可能喺屋企"), "unknown"),
      h("div", { class: "bs-person" },
        chip("speed", s.allowed === null ? t(`This change is Level ${level}`, `呢個改動係級數 ${level}`) : t(`Level ${s.allowed} keeps the peace, this is Level ${level}`, `級數 ${s.allowed} 先太平，呢個係級數 ${level}`), s.over ? "over" : "ok"),
        chip(STATE_ICON[st.state] ?? "gavel", tt(standingText(st)), st.state)),
      h("p", { class: "bs-sky" }, tt(SKY_HIGH)),
      h("p", { class: "bs-why" }, icon("volunteer_activism", "sm"), tt(safety.owner === true ? WHY_LIMITS.owner : WHY_LIMITS.other)));
  };
  draw();
  const offs = [bus.on("safety", draw), bus.on("record", draw)];
  return { el, stop: () => offs.forEach((f) => f()) };
}

// ---- the vault -------------------------------------------------------------------------------

// Where each of `count` cylinders stands round the core, in degrees from the top.
export const angles = (count) => Array.from({ length: count }, (_, i) => (360 / count) * i);

export function vault(count) {
  const segments = angles(count).map((a) => { const s = h("i", { class: "vt-seg" }, h("b")); s.style.setProperty("--a", `${a}deg`); s.style.setProperty("--span", `${360 / count - 6}deg`); return s; });
  const keys = angles(count).map((a, i) => { const k = h("span", { class: "vt-key" }, h("span", { class: "vt-beam" }), h("span", { class: "vt-cyl" }, h("span", { class: "vt-plug" }, icon("key", "sm")), h("em", {}, String(i + 1)))); k.style.setProperty("--a", `${a}deg`); return k; });
  const num = h("b", { class: "vt-num" }, `0/${count}`);
  const el = h("div", { class: "vt", "aria-hidden": "true" }, h("div", { class: "vt-halo" }), h("div", { class: "vt-hold" }), segments, keys, h("div", { class: "vt-core" }, h("span", { class: "vt-lock" }, icon("lock", "lg"), icon("lock_open", "lg")), num), h("div", { class: "vt-burst" }));
  return {
    el,
    set(done) {
      const n = done.filter(Boolean).length;
      done.forEach((on, i) => { keys[i].classList.toggle("on", on); segments[i].classList.toggle("on", on); });
      el.classList.toggle("open", n === count);
      num.textContent = `${n}/${count}`;
    },
    hold: (ratio) => el.style.setProperty("--hold", String(ratio)),
  };
}
