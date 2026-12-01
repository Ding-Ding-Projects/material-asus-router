// The frame around every screen: the line rail at the side, the phone bottom bar with
// its menu sheet, the top bar's popovers and the one-line sign that stays while scrolling.
import { PURPOSE_SHORT } from "./features/change-safety/purpose.js";
import { clear, h, icon, t, tt } from "./core.js";
import { openMap } from "./line-map/map.js";
import { codeOf, lineIdOf, neighbours, stationOf } from "./line-map/network.js";
import { lineTile, nameOf } from "./line-map/tile.js";
import { slideTrain } from "./line-map/train.js";

const kv = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

// Which groups the person opened or closed. A group nobody touched is open only
// while it holds the current screen.
export const navOpen = {
  get: () => kv.get("mar.nav.open", {}),
  toggle(id, open) { kv.set("mar.nav.open", { ...navOpen.get(), [id]: open }); },
};

// The one side bar. It draws plain links; when the tabs feature keeps its tabs on the
// left it draws the list inside instead (class "has-tabs"), so there is never a second column.
export function sideNav({ sections, domainInfo, navigate, route, info }) {
  const list = h("div", { class: "railbody" });
  const find = h("input", { type: "search", "data-search-id": "nav", autocomplete: "off", placeholder: t("Find a screen", "搵畫面"), "aria-label": t("Find a screen", "搵畫面") });
  const foldLabel = t("Make the side bar narrow or wide", "收窄或者展開側欄");
  const fold = h("button", { class: "icb railfold", "aria-label": foldLabel, title: foldLabel, onClick: () => setNarrow(!el.classList.contains("narrow")) }, icon("left_panel_close"));
  const shut = h("button", { class: "icb railshut", "aria-label": t("Close the menu", "關閉選單"), onClick: () => closeMenu(true) }, icon("close"));
  const el = h("nav", { class: "rail", "aria-label": t("Sections", "版面") },
    h("div", { class: "brandrow" }, h("div", { class: "logo" }, icon("router", "lg")), h("div", { class: "brand" }, "Material Asus Router", h("small", {}, `${info.model} · ${info.merlin ? "Merlin" : t("Stock firmware", "原廠韌體")}`), h("small", { class: "pm-short" }, tt(PURPOSE_SHORT))), fold, shut),
    h("button", { type: "button", class: "lm-mapbtn", "aria-haspopup": "dialog", title: t("Full map (M)", "全線圖（M）"), onClick: () => openMap() }, icon("map", "sm"), h("span", { class: "grow" }, t("Full map", "全線圖")), h("kbd", { "aria-hidden": "true" }, "M")),
    h("label", { class: "railfind" }, icon("search", "sm"), find),
    list);

  function setNarrow(on) {
    el.classList.toggle("narrow", on);
    fold.setAttribute("aria-expanded", String(!on));
    fold.firstChild.textContent = on ? "left_panel_open" : "left_panel_close";
    kv.set("mar.nav.narrow", on);
  }
  function closeMenu(refocus = false) {
    if (!el.classList.contains("open")) return;
    el.classList.remove("open");
    const menu = document.querySelector(".botbar .menu");
    menu?.setAttribute("aria-expanded", "false");
    if (refocus) menu?.focus();
  }
  setNarrow(kv.get("mar.nav.narrow", false) === true);

  const matches = (d) => {
    const text = `${d.label.en}\n${d.label.yue}\n${d.id}`;
    const rx = globalThis.marNav?.regex?.stateOf(find);
    if (rx?.mode === "regex") {
      const m = globalThis.marNav.regex.matcherFor(find);
      return !m.error && m.test(text);
    }
    return find.value.trim().toLowerCase().split(/\s+/).filter(Boolean).every((w) => text.toLowerCase().includes(w));
  };

  function draw() {
    if (el.classList.contains("has-tabs")) return;
    const q = find.value.trim() !== "";
    const opened = navOpen.get();
    const keep = list.scrollTop;
    const out = [];
    for (const { group, items } of sections()) {
      const shown = items.map((d) => domainInfo(d.id)).filter((d) => !q || matches(d));
      if (!shown.length) continue;
      const here = items.some((d) => d.id === route());
      const open = q || (opened[group.id] ?? here);
      out.push(groupHead({ group, count: shown.length, open, here, onToggle() { if (el.classList.contains("narrow")) { setNarrow(false); navOpen.toggle(group.id, true); } else navOpen.toggle(group.id, !open); draw(); } }));
      if (open)
        out.push(h("div", { class: "navgroup", role: "group", "data-line": group.id, "aria-label": tt(group.label) }, shown.map((d) =>
          h("a", { class: `navi ${d.supported === false ? "off" : ""} ${d.id === route() ? "on" : ""}`, href: `#/${d.id}`, "data-id": d.id, "aria-current": d.id === route() ? "page" : "false", title: tt(d.label), onClick: (e) => { e.preventDefault(); closeMenu(); navigate(d.id); } }, icon(d.icon, "sm"), h("span", { class: "mar-label" }, tt(d.label)), h("b", { class: "lm-code", "aria-hidden": "true" }, codeOf(d.id))))));
    }
    if (!out.length) out.push(h("div", { class: "empty" }, t("No screen matches.", "冇畫面配對。")));
    clear(list).append(...out);
    list.scrollTop = keep;
    slideTrain(list);
  }
  find.addEventListener("input", draw);
  find.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && find.value) { find.value = ""; find.dispatchEvent(new Event("input", { bubbles: true })); }
    if (e.key === "Enter") list.querySelector(".mar-tab-main, .mar-closed, .navi")?.click();
  });
  el.addEventListener("keydown", (e) => { if (e.key === "Escape" && e.target !== find) closeMenu(true); });
  return { el, draw, closeMenu };
}

// One line's heading: its letter tile, its name and how many stations. The tabs feature draws the same one.
export function groupHead({ group, count, open, here, onToggle }) {
  return h("button", { type: "button", class: `navsec${here ? " here" : ""}`, "data-line": group.id, "aria-expanded": String(Boolean(open)), title: tt(group.label), onClick: onToggle },
    lineTile(group.id), h("span", { class: "grow" }, tt(group.label)), h("span", { class: "navct" }, String(count)), icon("expand_more", "sm"));
}

// The phone bottom bar: a piece of the current line. The station before, this one (it opens the
// menu with every line and tab), the station after, the full map and search.
export function botBar({ domainInfo, navigate, route, rail }) {
  const el = h("nav", { class: "botbar", "aria-label": t("This line", "呢條線") });
  const stop = (s, cls, say) => {
    const id = s?.id ?? "overview";
    return h("button", { type: "button", class: `lm-bb ${cls}`, "data-line": s?.line ?? "home", "aria-label": `${say}: ${tt(domainInfo(id).label)}`, onClick: () => { rail.classList.remove("open"); navigate(id); } }, h("i", { class: "lm-dot", "aria-hidden": "true" }), h("b", { class: "lm-code", "aria-hidden": "true" }, s?.code ?? ""), h("span", { "aria-hidden": "true" }, nameOf(domainInfo(id).label)));
  };
  function draw() {
    const here = route();
    const { previous, next } = neighbours(here);
    el.dataset.line = lineIdOf(here);
    const places = ["previous", "current", "next", "map", "search"];
    const parts = {
      previous: stop(previous, "prev", t("Previous station", "上一站")),
      current: h("button", { type: "button", class: "lm-bb menu on", "aria-current": "page", "aria-expanded": String(rail.classList.contains("open")), "aria-label": `${t("Menu", "選單")}: ${tt(domainInfo(here).label)}`, onClick(e) {
        const open = rail.classList.toggle("open");
        e.currentTarget.setAttribute("aria-expanded", String(open));
        if (open) rail.querySelector(".railshut")?.focus();
      } }, h("i", { class: "lm-dot here", "aria-hidden": "true" }), h("b", { class: "lm-code", "aria-hidden": "true" }, stationOf(here)?.code ?? ""), h("span", { "aria-hidden": "true" }, t("Menu", "選單"))),
      next: stop(next, "next", t("Next station", "下一站")),
      map: h("button", { type: "button", class: "lm-bb tool", "aria-haspopup": "dialog", onClick: () => { rail.classList.remove("open"); openMap(); } }, icon("map"), h("span", {}, t("Map", "地圖"))),
      search: h("button", { type: "button", class: "lm-bb tool", onClick: () => { rail.classList.remove("open"); window.scrollTo(0, 0); document.querySelector(".bar .search input")?.focus(); } }, icon("search"), h("span", {}, t("Search", "搜尋"))),
    };
    clear(el).append(h("i", { class: "lm-track flat", "aria-hidden": "true" }), ...places.map((x) => parts[x]));
  }
  return { el, draw };
}

// A small panel that hangs from a top bar button. It stays in the page while closed, so
// features that look for a control in the bar always find it.
export function barPopover({ label, trigger, body }) {
  const panel = h("div", { class: "barpop", role: "dialog", "aria-label": label, hidden: true });
  const close = (refocus = false) => {
    panel.hidden = true;
    button.setAttribute("aria-expanded", "false");
    if (refocus) button.focus();
  };
  const button = trigger(() => {
    panel.hidden = !panel.hidden;
    button.setAttribute("aria-expanded", String(!panel.hidden));
    if (!panel.hidden) panel.querySelector("button:not([disabled])")?.focus();
  });
  panel.append(...[body(() => close())].flat(Infinity).filter(Boolean));
  const el = h("div", { class: "barpop-host" }, button, panel);
  const outside = (e) => { if (!panel.hidden && !el.contains(e.target)) close(); };
  document.addEventListener("pointerdown", outside, true);
  el.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) { e.stopPropagation(); close(true); } });
  return { el, panel, close, dispose: () => document.removeEventListener("pointerdown", outside, true) };
}

// Every table in the page names its cells, so a phone can show rows as lists.
export function labelTables(root) {
  const label = (table) => {
    if (table.querySelector("tbody td[colspan]") || table.closest("[data-keep-table]")) return;
    const heads = [...table.querySelectorAll("thead th")].map((x) => x.textContent.trim());
    if (!heads.length) return;
    table.parentElement.classList.add("stack");
    for (const tr of table.querySelectorAll("tbody tr")) [...tr.children].forEach((td, i) => { if (heads[i] && td.getAttribute("data-label") !== heads[i]) td.setAttribute("data-label", heads[i]); });
  };
  const scan = () => root.querySelectorAll(".tbl > table").forEach(label);
  let queued = false;
  const observer = new MutationObserver(() => { if (!queued) { queued = true; queueMicrotask(() => { queued = false; scan(); }); } });
  observer.observe(root, { childList: true, subtree: true });
  return () => observer.disconnect();
}

// Once the sign has scrolled away, one line of it stays under the top bar.
export function stuckSign() {
  const el = h("div", { class: "lm-mini", "aria-hidden": "true", hidden: true });
  const show = () => {
    const sign = document.querySelector("#content .lm-sign");
    const gone = sign ? sign.getBoundingClientRect().bottom < 60 : false;
    if (gone && el.dataset.id !== location.hash) {
      el.dataset.id = location.hash;
      el.dataset.line = sign.dataset.line;
      el.replaceChildren(lineTile(sign.dataset.line, codeOf(location.hash.replace(/^#\//, "")) || undefined), h("span", {}, sign.querySelector(".lm-name")?.firstChild?.textContent ?? ""));
    }
    el.hidden = !gone;
    if (!gone) el.dataset.id = "";
  };
  let queued = false;
  const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; show(); }); } };
  window.addEventListener("scroll", onScroll, { passive: true });
  return { el, dispose: () => window.removeEventListener("scroll", onScroll) };
}
