// Every feature: the completeness inventory as a page. It says what is built,
// what is only partly built and what is missing, and opens the screen each one
// lives on. The list is written by hand in inventory.js.
import { INVENTORY, STATES, counts } from "./inventory.js";

const label = { en: "Every feature", yue: "所有功能" };
const NAMES = { built: ["Built", "已完成"], partial: ["Partly built", "部分完成"], missing: ["Missing", "未有"], "not-applicable": ["Does not apply", "不適用"] };
const ICONS = { built: "check_circle", partial: "timelapse", missing: "radio_button_unchecked", "not-applicable": "do_not_disturb_on" };
const TONE = { built: "good", partial: "warn", missing: "bad", "not-applicable": "" };

function render(ctx) {
  const { h, icon, t, tt, clear } = ctx;
  let only = "all";
  const n = counts();
  const search = h("input", { class: "field", type: "search", "data-search-id": "every-feature", "aria-label": t("Search features", "搜尋功能"), placeholder: t("Search features", "搜尋功能"), onInput: paint });
  const chips = h("div", { class: "chips", role: "group", "aria-label": t("Show", "顯示") });
  const list = h("div", { class: "ef-list" });
  const bar = h("div", { class: "ef-bar", role: "img", "aria-label": STATES.map((s) => `${t(...NAMES[s])}: ${n[s]}`).join(", ") }, STATES.map((s) => { const i = h("i", { class: s }); i.style.setProperty("flex-grow", String(n[s])); return i; }));

  function paint() {
    const rx = globalThis.marNav?.regex?.stateOf(search);
    const m = rx?.mode === "regex" ? globalThis.marNav.regex.matcherFor(search) : null;
    const words = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const hit = (x) => { const text = `${x.title.en} ${x.title.yue} ${x.id} ${x.missing ?? ""}`; return m ? !m.error && m.test(text) : words.every((w) => text.toLowerCase().includes(w)); };
    clear(chips).append(...["all", ...STATES].map((s) => h("button", { type: "button", class: `chip ${only === s ? "on" : ""}`, "aria-pressed": String(only === s), onClick: () => { only = s; paint(); } }, s === "all" ? `${t("All", "全部")} ${INVENTORY.length}` : `${t(...NAMES[s])} ${n[s]}`)));
    const rows = INVENTORY.filter((x) => (only === "all" || x.state === only) && hit(x));
    clear(list).append(...(rows.length ? rows.map((x) => h("div", { class: "row" },
      icon(ICONS[x.state], "sm"),
      h("div", { class: "grow" }, h("div", { class: "t1" }, tt(x.title)), x.missing ? h("div", { class: "t2" }, x.missing) : null),
      h("span", { class: `tag ${TONE[x.state]}` }, t(...NAMES[x.state])),
      x.screen ? h("button", { type: "button", class: "btn t sm", "aria-label": `${t("Open", "打開")} ${tt(x.title)}`, onClick: () => ctx.navigate(x.screen) }, t("Open", "打開")) : null)) : [h("div", { class: "empty" }, t("Nothing matches.", "冇符合嘅功能。"))]));
  }
  ctx.root.append(ctx.page(label, { en: "What this app is meant to have, what is there, and what is not yet. Built means it works here and has a test; it does not mean every click has been captured.", yue: "程式應該有啲咩、有咩、未有咩。已完成代表呢度用得到而且有測試，唔代表每一下撳都影過相。" },
    h("section", { class: "card rise" }, h("div", { class: "ef-sum" }, STATES.map((s) => h("div", {}, h("div", { class: "big" }, String(n[s])), h("div", { class: "k" }, t(...NAMES[s]))))), bar),
    h("section", { class: "card rise" }, search, chips, list)));
  paint();
}

export default {
  id: "every-feature",
  screens: [{ id: "every-feature", group: { en: "Help", yue: "幫助" }, icon: "checklist", label, render }],
  commands: [{ id: "every-feature.open", icon: "checklist", label: { en: "See every feature and what is missing", yue: "睇晒所有功能同未有嘅" }, keywords: "inventory completeness missing features", run: (ctx) => ctx.navigate("every-feature") }],
};
