// Two-key super confirmation. Another feature asks for it with
//   ctx.bus.emit("superconfirm:ask", { action, title, affects: [text], respond(token | null) })
// and gets a single-use token only after: key 1 pressed, key 2 held, and the
// slider dragged the whole way. Escape and "Emergency exit" always cancel, and
// nothing happens until every step has finished. If this feature is missing the
// ask is left unclaimed and the caller must treat that as "no".
//
// The scene is built once and then only changes state: each key turns, the line
// charges one section at a time, the bolt follows the slider, and the line
// connects at the end. With less motion every state is a still picture.
import { LOCK_WHY } from "../change-safety/purpose.js";
import { warnBrother } from "../change-safety/safety.js";

const HOLD_MS = 700;

// How much the settings named in an ask would disturb the house, from the catalogue's own ratings.
export function askLevel(detail, entries = []) {
  if (Number.isInteger(detail.level)) return detail.level;
  const words = new Set(`${detail.action ?? ""} ${(detail.affects ?? []).join(" ")}`.split(/[^\w.]+/));
  return entries.reduce((most, e) => (words.has(e.key) ? Math.max(most, e.impact?.level ?? 0) : most), /\breboot|restart-router\b/.test(detail.action ?? "") ? 3 : 0);
}

async function ask(ctx, detail) {
  const { api, h, icon, t, openDialog } = ctx;
  detail.claimed = true;
  const opener = document.activeElement;
  const level = askLevel(detail, ctx.state?.catalog?.entries);
  // The setting's own name, when the ask names one; the dialog's title is no name for a change.
  const named = (ctx.state?.catalog?.entries ?? []).find((e) => (detail.affects ?? []).some((a) => String(a).split(/[^\w.]+/).includes(e.key)));
  if ((await warnBrother(level, { name: named ? ctx.tt(named.label) : "", keys: named ? [named.key] : [], chain: true })) !== true) {
    opener?.focus?.();
    return detail.respond(null);
  }
  const state = { id: null, key1: false, key2: false, done: false, busy: false };
  let timer = null;

  const status = h("p", { class: "sc-status", role: "status" });
  const sections = [0, 1, 2].map(() => h("i"));
  const bolt = h("span", { class: "sc-bolt" }, icon("bolt"));
  const line = h("div", { class: "sc-line", "aria-hidden": "true" }, sections, bolt, h("span", { class: "sc-end" }, icon("lock")));
  const cylinder = (n) => h("span", { class: `sc-cyl c${n}`, "aria-hidden": "true" }, h("span", { class: "sc-plug" }, icon("key")));
  const text1 = h("span", {}, "");
  const text2 = h("span", {}, "");
  const holdFill = h("i", {});
  const key1 = h("button", { type: "button", class: "sc-key", "aria-pressed": "false", onClick: () => step(1) }, cylinder(1), text1);
  const key2 = h("button", { type: "button", class: "sc-key hold", "aria-pressed": "false" }, cylinder(2), text2, h("span", { class: "sc-holdbar", "aria-hidden": "true" }, holdFill));
  const slider = h("input", { type: "range", min: "0", max: "100", value: "0", class: "sc-slider", "aria-label": t("Slide all the way to confirm", "拉到盡頭確認") });
  const exit = h("button", { class: "btn o sc-exit", onClick: () => dialog.close(null) }, icon("emergency_home", "sm"), t("Emergency exit", "緊急退出"));
  const scene = h("div", { class: "sc-scene" },
    h("div", { class: "sc-rings", "aria-hidden": "true" }, h("i"), h("i"), h("i")),
    h("h2", { class: "sc-title" }, icon("shield_lock"), h("span", {}, detail.title ?? t("Confirm a destructive action", "確認破壞性動作"))),
    h("p", { class: "sc-why" }, ctx.tt(LOCK_WHY)),
    h("div", { class: "sc-what" }, h("strong", {}, t("This will:", "呢個動作會：")), h("ul", { class: "sc-list" }, (detail.affects ?? []).map((l) => h("li", {}, l)))),
    h("div", { class: "sc-keys" }, key1, key2),
    line,
    h("div", { class: "sc-slide" }, slider),
    status,
    h("div", { class: "actions" }, exit));
  const dialog = openDialog(() => [scene], { label: detail.title ?? "Confirm" });
  dialog.sheet.classList.add("sc-sheet");

  function paint() {
    scene.dataset.step = state.done ? "done" : state.key1 && state.key2 ? "slide" : state.key1 || state.key2 ? "one" : "idle";
    key1.disabled = !state.id || state.key1 || state.busy || state.done;
    key2.disabled = !state.id || state.key2 || state.done;
    slider.disabled = !(state.key1 && state.key2) || state.done || state.busy;
    exit.disabled = state.done;
    for (const [el, on] of [[key1, state.key1], [key2, state.key2]]) { el.classList.toggle("on", on); el.setAttribute("aria-pressed", String(on)); }
    text1.textContent = state.key1 ? t("Key 1 turned", "鑰匙 1 已轉") : t("Turn key 1", "轉鑰匙 1");
    text2.textContent = state.key2 ? t("Key 2 turned", "鑰匙 2 已轉") : t("Hold key 2", "撳住鑰匙 2");
    sections.forEach((s, i) => s.classList.toggle("on", [state.key1, state.key2, state.done][i]));
    say(state.done
      ? t("Confirmed. The action is running now.", "已確認。動作而家執行。")
      : state.key1 && state.key2
        ? t("Both keys turned. Slide all the way to the right. Nothing has happened yet.", "兩條鑰匙都轉咗。拉到最右。仲未有任何動作。")
        : t("Nothing has happened yet. Turn both keys, then slide.", "仲未有任何動作。先轉兩條鑰匙，再拉掣。"));
  }
  const say = (text) => { if (status.textContent !== text) status.textContent = text; };
  const at = (value) => { slider.value = String(value); scene.style.setProperty("--p", `${value}%`); };

  const startHold = (event) => {
    if (key2.disabled || state.busy || (event.type === "keydown" && (event.repeat || ![" ", "Enter"].includes(event.key)))) return;
    if (event.type === "keydown") event.preventDefault();
    key2.classList.add("holding");
    clearTimeout(timer);
    timer = setTimeout(() => step(2), HOLD_MS);
  };
  const stopHold = () => { clearTimeout(timer); key2.classList.remove("holding"); };
  key2.addEventListener("pointerdown", startHold);
  key2.addEventListener("keydown", startHold);
  for (const name of ["pointerup", "pointerleave", "keyup", "blur"]) key2.addEventListener(name, stopHold);
  slider.addEventListener("input", () => scene.style.setProperty("--p", `${slider.value}%`));
  const finishSlide = async () => {
    const value = Number(slider.value);
    if (value >= 100) return step("slider");
    if (value === 0) return;
    at(0);
    api.post("/api/x/super-confirmation/slide", { id: state.id, value }).catch(() => {});
  };
  slider.addEventListener("change", finishSlide);

  async function step(which) {
    if (state.busy || state.done) return;
    state.busy = true;
    paint();
    let problem = null;
    try {
      if (!state.id) throw Object.assign(new Error(t("Not ready yet. Try again in a moment.", "未準備好，請稍後再試。")), { status: 0 });
      if (which === 1) state.key1 = (await api.post("/api/x/super-confirmation/key", { id: state.id, key: 1 })).key1;
      if (which === 2) state.key2 = (await api.post("/api/x/super-confirmation/key", { id: state.id, key: 2 })).key2;
      if (which === "slider") {
        await api.post("/api/x/super-confirmation/slide", { id: state.id, value: 100 });
        const out = await api.post("/api/x/super-confirmation/finish", { id: state.id });
        state.done = true;
        at(100);
        setTimeout(() => dialog.close(out.token), 1400);
      }
    } catch (error) {
      problem = error.message;
      at(0);
      scene.classList.remove("refuse");
      void scene.offsetWidth;
      scene.classList.add("refuse");
      if (error.status === 410) {
        state.id = null;
        state.key1 = state.key2 = false;
        begin();
      }
    }
    state.busy = false;
    paint();
    if (problem) say(problem);
  }

  // The confirmation is begun as soon as the dialog opens, so the first key press is never "too fast".
  function begin() {
    return api.post("/api/x/super-confirmation/begin", { action: detail.action, summary: (detail.affects ?? []).join("; ") }).then((out) => {
      state.id = out.id;
      paint();
      if (document.activeElement === document.body || dialog.sheet.contains(document.activeElement)) key1.focus();
    }, () => {});
  }
  paint();
  begin();

  dialog.closed.then(async (token) => {
    clearTimeout(timer);
    if (!token && state.id) await api.post("/api/x/super-confirmation/cancel", { id: state.id }).catch(() => {});
    opener?.focus?.();
    detail.respond(typeof token === "string" ? token : null);
  });
}

export default {
  id: "super-confirmation",
  overlays: [{ id: "super-confirmation.listener", mount: (ctx) => ctx.bus.on("superconfirm:ask", (detail) => { detail.claimed = true; ask(ctx, detail).catch(() => detail.respond(null)); }) }],
  commands: [{ id: "super-confirmation.try", icon: "shield_lock", label: { en: "Try the two-key confirmation", yue: "試用雙鑰確認" }, keywords: "confirm destructive keys slider", run: (ctx) => ask(ctx, { action: "super-confirmation.demo", title: ctx.t("Practice confirmation", "練習確認"), affects: [ctx.t("Nothing. This is practice and changes no setting.", "冇嘢會改變。呢個係練習，唔會改任何設定。")], respond: (token) => ctx.toast(token ? ctx.t("Practice finished.", "練習完成。") : ctx.t("Cancelled. Nothing happened.", "已取消，冇任何動作。")) }) }],
};
