// The signal line: the path from the internet to the devices. Every page head
// carries the small one with the part that page is about lit.
import { h, icon, t } from "./core.js";
import { app } from "./dock.js";
import { SEGMENTS, segmentsFor } from "./nav-model.js";

const PARTS = {
  internet: ["public", ["Internet", "互聯網"]],
  router: ["router", ["Router", "路由器"]],
  wifi: ["wifi", ["Wi-Fi", "Wi-Fi"]],
  lan: ["lan", ["Local network", "本地網絡"]],
  devices: ["devices", ["Devices", "裝置"]],
};

export function miniLine(id, declared) {
  const lit = segmentsFor(id, declared);
  if (!lit.length) return null;
  const names = lit.map((s) => t(...PARTS[s][1]));
  return h("div", { class: "sigmini", role: "img", "aria-label": `${t("This page is about", "呢頁關於")}: ${names.join(", ")}`, title: names.join(" · ") },
    SEGMENTS.map((s, i) => [
      i ? h("i", { class: lit.includes(s) && lit.includes(SEGMENTS[i - 1]) ? "on" : "" }) : null,
      h("span", { class: lit.includes(s) ? "on" : "" }, icon(PARTS[s][0], "sm")),
    ]));
}

// The slim bar that says why a page cannot be edited, or that it can for now.
export function policyBar() {
  const opening = app.policy?.unlock;
  const unlockApi = globalThis.marNav?.policyUnlock;
  if (opening?.active) {
    const left = Math.max(1, Math.ceil(opening.secondsLeft / 60));
    return h("div", { class: "policybar open" }, icon("lock_open", "sm"),
      h("span", { class: "grow" }, t(`Unlocked. Every restriction is off for ${left} more minute${left === 1 ? "" : "s"}.`, `已解鎖。所有限制都關咗，仲有 ${left} 分鐘。`)),
      unlockApi ? h("button", { class: "btn o sm", onClick: () => unlockApi.lock() }, t("Lock now", "而家上鎖")) : null);
  }
  if (app.policy?.readOnly)
    return h("div", { class: "policybar" }, icon("lock", "sm"),
      h("span", { class: "grow" }, t("Read-only, so your brother doesn't get mad, not because you can't control it. The owner can unlock it.", "唯讀係為咗你兄弟唔好嬲，唔係話你控制唔到。擁有人可以解鎖。")),
      unlockApi ? h("button", { class: "btn t sm", onClick: () => unlockApi.open() }, t("Unlock for 10 minutes", "解鎖 10 分鐘")) : null);
  return null;
}

export function pageHead(title, lede, { id = app.route, group, extra, policy = false } = {}) {
  return h("div", { class: "pagehead rise" },
    h("div", { class: "pagehead-row" },
      h("div", { class: "grow" }, h("h1", { class: "disp" }, title), lede ? h("p", { class: "lede" }, lede) : null),
      miniLine(id, group)),
    policy ? policyBar() : null,
    policy && !app.canWrite ? h("div", { class: "policybar" }, icon("visibility", "sm"), h("span", { class: "grow" }, t("View only. Your account cannot change settings.", "只可以睇。你嘅帳戶唔可以改設定。"))) : null,
    extra);
}
