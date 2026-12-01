// What every page starts with: the station sign, and the departures board with the rows that
// belong to this page (his mad line, the bandwidth note, the lock) and the changes that wait.
import { h, icon, t } from "./core.js";
import { app, dock, reviewPending } from "./dock.js";
import { BANDWIDTH_SCREENS, bandwidthLocked, bandwidthNote, purposeLine } from "./features/change-safety/purpose-view.js";
import { lots } from "./features/change-safety/record.js";
import { boardSource, departuresBoard } from "./line-map/board.js";
import { stationSign } from "./line-map/sign.js";
import { groupOf, segmentsFor } from "./nav-model.js";

const PARTS = {
  internet: ["Internet", "互聯網"],
  router: ["Router", "路由器"],
  wifi: ["Wi-Fi", "Wi-Fi"],
  lan: ["Local network", "本地網絡"],
  devices: ["Devices", "裝置"],
};

// Which part of the path from the internet to the devices a page is about, in words.
export function aboutLine(id, declared) {
  const lit = segmentsFor(id, declared);
  return lit.length ? `${t("This page is about", "呢頁關於")}: ${lit.map((s) => t(...PARTS[s])).join(", ")}` : "";
}

// The slim bar that says why a page cannot be edited, or that it can for now.
export function policyBar() {
  const opening = app.policy?.unlock;
  const unlockApi = globalThis.marNav?.policyUnlock;
  if (opening?.active) {
    const left = Math.max(1, Math.ceil(opening.secondsLeft / 60));
    return h("div", { class: "policybar open" }, icon("lock_open", "sm"),
      h("span", { class: "grow" }, t(`Unlocked. Every restriction is off for ${left} more minute${left === 1 ? "" : "s"}, and so is the only thing keeping your brother calm.`, `已解鎖。所有限制都關咗，仲有 ${left} 分鐘，即係冇嘢令你兄弟唔嬲。`)),
      unlockApi ? h("button", { class: "btn o sm", onClick: () => unlockApi.lock() }, t("Lock now", "而家上鎖")) : null);
  }
  if (app.policy?.readOnly)
    return h("div", { class: "policybar" }, icon("lock", "sm"),
      h("span", { class: "grow" }, t("Read-only for one reason only: so your brother doesn't get mad. Nothing else. You are in control, the owner can unlock it.", "唯讀得一個原因：唔好畀你兄弟嬲，冇第二樣。話事嘅係你，擁有人可以解鎖。")),
      unlockApi ? h("button", { class: "btn t sm", onClick: () => unlockApi.open() }, t("Unlock for 10 minutes", "解鎖 10 分鐘")) : null);
  return null;
}

// The rows this page puts on the board. Every sentence is the one its own feature writes.
function pageRows(id, group, policy) {
  const rows = [];
  if (lots()) rows.push({ id: "brother", rank: 40, tone: "hot", flap: { en: "BROTHER", yue: "兄弟" }, el: purposeLine(id, groupOf(id, group)) });
  if (BANDWIDTH_SCREENS.has(id)) {
    const locked = bandwidthLocked(app.policy);
    rows.push({ id: "bandwidth", rank: locked ? 48 : 20, tone: locked ? "warn" : "", flap: locked ? { en: "LOCKED", yue: "鎖住" } : { en: "OPEN", yue: "開咗" }, el: bandwidthNote(app.policy, app.me?.role === "owner", globalThis.marNav?.policyUnlock ? () => globalThis.marNav.policyUnlock.open() : null) });
  }
  if (!policy) return rows;
  const opening = app.policy?.unlock?.active;
  rows.push({ id: "lock", rank: opening ? 70 : 50, tone: opening ? "hot" : "warn", flap: opening ? { en: "UNLOCKED", yue: "解咗鎖" } : { en: "READ ONLY", yue: "唯讀" }, el: policyBar() });
  if (!app.canWrite) rows.push({ id: "view", rank: 45, flap: { en: "VIEW ONLY", yue: "淨係睇" }, el: h("div", { class: "policybar" }, icon("visibility", "sm"), h("span", { class: "grow" }, t("View only. Your account cannot change settings.", "只可以睇。你嘅帳戶唔可以改設定。"))) });
  return rows;
}

// Changes that wait have a row as well as the bar at the bottom.
boardSource("waiting", () => {
  const n = app.canWrite ? dock.count() : 0;
  if (!n) return [];
  const lines = dock.lines();
  return [{ id: "waiting", rank: 80, tone: "warn", flap: { en: `${n} WAITING`, yue: `等緊 ${n}` }, el: h("div", { class: "lm-wait" }, icon("edit_note", "sm"), h("span", { class: "grow" }, t(`${n} change${n === 1 ? "" : "s"} waiting`, `${n} 項改動等緊`), h("span", { class: "lm-dim" }, ` ${lines.slice(0, 2).join(" · ")}${lines.length > 2 ? " …" : ""}`)), h("button", { type: "button", class: "btn t sm", onClick: () => reviewPending() }, icon("fact_check", "sm"), t("Review", "檢查"))) }];
});

export function pageHead(title, lede, { id = app.route, group, extra, policy = false } = {}) {
  return h("div", { class: "pagehead" },
    stationSign(title, lede, { id, group, about: aboutLine(id, group) }),
    departuresBoard(() => pageRows(id, group, policy)),
    extra);
}
