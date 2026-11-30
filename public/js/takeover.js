// A full-screen result for something the app installed or tried to install. A
// success leaves by itself after a few seconds; a failure stays until it is
// dismissed. It only ever shows values it was given. With less motion it is a
// still card, and the person can turn the takeover off and keep the messages.
import { h, icon, t, toast } from "./core.js";

const KEY = "mar.takeover";
export const takeoverOn = () => { try { return localStorage.getItem(KEY) !== "off"; } catch { return true; } };
export const setTakeover = (on) => { try { localStorage.setItem(KEY, on ? "on" : "off"); } catch {} };
export const LEAVES_AFTER_MS = 9000;

export function takeover({ kind = "good", title, text = "", facts = [], actions = [] }) {
  if (!takeoverOn()) {
    toast(`${title}. ${text}`.trim(), kind === "bad" ? "bad" : "");
    return null;
  }
  const before = document.activeElement;
  let timer = null;
  const close = () => {
    clearTimeout(timer);
    if (el.open) el.close();
    el.remove();
    before?.focus?.();
  };
  const el = h("dialog", { class: `tko ${kind}`, "aria-label": title },
    h("div", { class: "tko-line", "aria-hidden": "true" }, h("i"), h("i"), h("i"), h("i"), h("i")),
    h("div", { class: "tko-core", role: kind === "bad" ? "alert" : "status" },
      h("div", { class: "tko-mark", "aria-hidden": "true" }, icon(kind === "bad" ? "error" : "check")),
      h("h2", { class: "tko-title" }, title),
      text ? h("p", { class: "tko-text" }, text) : null,
      facts.length ? h("dl", { class: "tko-facts" }, facts.map(([k, v]) => h("div", {}, h("dt", {}, k), h("dd", {}, v)))) : null,
      h("div", { class: "actions" },
        actions.map((a) => h("button", { class: "btn o", onClick: () => { close(); a.run(); } }, a.label)),
        h("button", { class: "btn f", onClick: close }, kind === "bad" ? t("I have read this", "睇到喇") : t("Done", "完成")))));
  el.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
  if (kind !== "bad") el.addEventListener("click", (e) => { if (e.target === el) close(); });
  document.body.append(el);
  el.showModal();
  el.querySelector(".btn.f").focus();
  if (kind !== "bad") timer = setTimeout(close, LEAVES_AFTER_MS);
  return { el, close };
}

export function takeoverSetting(ctx) {
  const name = ctx.t("Fill the screen when an update finishes", "更新完成時佔滿畫面");
  const sw = ctx.h("button", { class: "sw", role: "switch", "aria-checked": String(takeoverOn()), "aria-label": name, onClick: () => { setTakeover(!takeoverOn()); sw.setAttribute("aria-checked", String(takeoverOn())); } }, ctx.h("i"));
  return ctx.h("div", { class: "setting" }, ctx.h("div", { class: "top" },
    ctx.h("div", { class: "grow" }, ctx.h("div", { class: "t1" }, name), ctx.h("div", { class: "t2" }, ctx.t("Off shows an ordinary message instead. A failure is still listed on the App updates screen.", "關咗就只顯示普通訊息。失敗都會喺程式更新畫面列出。"))),
    ctx.h("div", { class: "ctl" }, sw)));
}
