// Split view: several screens side by side. dockview (MIT, pinned and served by
// this app) does the tabs, splits, docking, floating groups and saved layouts;
// each pane is this app's own screen without its bars, in a same-origin frame.
import { domainInfo } from "../../screens/common.js";
import { featureState } from "../registry.js";
import { DEFAULT_LAYOUT, DOCKVIEW, SCREEN_ID, freePanelId, localeOf, paneUrl, panelId, readPaneMessage, screenOf } from "./workspace-model.js";

const label = { en: "Split view", yue: "分割畫面" };
const COMPACT = 600;

// The library is fetched the first time a split view opens, and only once.
let loading = null;
function loadLibrary() {
  if (globalThis["dockview-core"]) return Promise.resolve(globalThis["dockview-core"]);
  loading ??= new Promise((resolve, reject) => {
    const css = Object.assign(document.createElement("link"), { rel: "stylesheet", href: DOCKVIEW.style });
    document.head.prepend(css);
    const script = Object.assign(document.createElement("script"), { src: DOCKVIEW.script });
    script.onload = () => resolve(globalThis["dockview-core"]);
    script.onerror = () => { loading = null; script.remove(); css.remove(); reject(new Error("The docking library did not load.")); };
    document.head.append(script);
  });
  return loading;
}

// The page is put on screen after render() returns, and a layout needs a real size.
async function onScreen(el, gone) {
  while (!gone() && !(el.isConnected && el.clientWidth)) await new Promise((r) => setTimeout(r, 30));
}

function render(ctx) {
  let stop = () => {};
  let left = false;
  const host = ctx.h("div", { class: "sv-dock", "aria-busy": "true" });
  start(ctx, host, () => left).then((f) => { if (left) f?.(); else stop = f ?? stop; }).catch((error) => ctx.toast(error.message, "bad"));
  return () => { left = true; stop(); };
}

async function start(ctx, host, gone) {
  const { h, icon, t, tt, toast, openDialog, getLang } = ctx;
  const app = ctx.state;
  const nameOf = (id) => tt(domainInfo(id).label);
  const known = () => {
    const ids = [...app.catalog.domains.map((d) => d.id), ...featureState.screens.keys(), "overview", "devices", "logs"];
    return [...new Set(ids)].filter((id) => id !== SCREEN_ID);
  };

  const searchSlot = h("div", { class: "sv-search" });
  const add = h("button", { class: "btn f" }, icon("add", "sm"), t("Add a screen", "加畫面"));
  const reset = h("button", { class: "btn o" }, icon("restart_alt", "sm"), t("Reset layout", "重設版面"));
  ctx.root.append(h("div", { class: "page sv-page" },
    h("div", { class: "sv-bar" }, h("h1", { class: "h1" }, tt(label)), searchSlot, h("div", { class: "sv-actions" }, add, reset)),
    host));

  let dv;
  try {
    dv = await loadLibrary();
  } catch (error) {
    host.replaceWith(h("section", { class: "card bad" }, h("h2", { class: "h2" }, t("The split view could not open", "分割畫面開唔到")), h("p", {}, error.message), h("div", { class: "actions" }, h("button", { class: "btn f", onClick: () => ctx.navigate(SCREEN_ID) }, t("Try again", "再試")))));
    return () => {};
  }

  await onScreen(host, gone);
  if (gone()) return null;
  host.removeAttribute("aria-busy");

  // One frame per pane. dockview keeps it in place ("always"), so moving a pane never reloads it.
  class Pane {
    constructor(id) {
      this.screen = screenOf(id);
      this.frame = h("iframe", { class: "sv-frame", title: nameOf(this.screen), src: paneUrl(this.screen) });
      this.element = h("div", { class: "sv-pane" }, this.frame);
    }
    init({ api, params }) {
      this.api = api;
      const route = params?.route;
      if (route && route !== this.screen) { this.screen = route; this.frame.src = paneUrl(route); this.frame.title = nameOf(route); }
      panes.add(this);
    }
    moved(route) {
      this.api.updateParameters({ route });
      this.api.setTitle(nameOf(route));
      dock.search.refresh();
      this.frame.title = nameOf(route);
    }
    dispose() { panes.delete(this); }
  }
  const panes = new Set();

  const defaults = (api) => {
    for (const { screen, position } of DEFAULT_LAYOUT) {
      if (!known().includes(screen)) continue;
      const ref = position && api.getPanel(panelId(position.reference));
      api.addPanel({ id: panelId(screen), title: nameOf(screen), component: "screen", renderer: "always", ...(ref ? { position: { referencePanel: ref.id, direction: position.direction } } : {}) });
    }
  };
  let dock;
  const problem = { shown: false };
  dock = dv.createMaterialDockview(host, {
    locale: localeOf(getLang()),
    personId: app.me?.name ?? "me",
    compactBreakpoint: COMPACT,
    createDefaultLayout: defaults,
    dockview: { createComponent: ({ id }) => new Pane(id), defaultRenderer: "always", disableAutoResizing: false },
  });
  // A saved layout may name a screen this app no longer has: those panes go, and an empty layout starts again.
  for (const p of [...dock.api.panels]) if (!known().includes(p.params?.route ?? screenOf(p.id))) { problem.shown = true; dock.api.removePanel(p); }
  if (!dock.api.panels.length) dock.resetLayout();
  for (const p of dock.api.panels) p.api.setTitle(nameOf(p.params?.route ?? screenOf(p.id)));
  if (problem.shown) toast(t("A pane for a screen that is gone was closed.", "有個窗格嘅畫面已經冇咗，所以閂咗。"));
  // The dock brings its own pattern builder, so the app does not add a second one here.
  dock.search.refresh();
  for (const input of dock.search.element.querySelectorAll("input")) input.dataset.regexSkip = "";
  searchSlot.append(dock.search.element);

  const empty = h("div", { class: "empty sv-empty", hidden: true }, icon("view_quilt", "lg"), t("Nothing is open here. Add a screen to begin.", "呢度未開任何畫面，加一個先。"));
  host.append(empty);
  const drawEmpty = () => { empty.hidden = dock.api.panels.length > 0; };
  drawEmpty();

  const open = (screen) => {
    dock.api.addPanel({ id: freePanelId(screen, dock.api.panels.map((p) => p.id)), title: nameOf(screen), component: "screen", renderer: "always" }).api.setActive();
  };
  add.addEventListener("click", () => openDialog((close) => {
    const list = h("div", { class: "grid sv-list" });
    const find = h("input", { type: "search", placeholder: t("Find a screen", "搵畫面"), "aria-label": t("Find a screen", "搵畫面"), onInput: () => draw() });
    const draw = () => {
      const q = find.value.trim().toLowerCase();
      list.replaceChildren(...known().filter((id) => !q || `${id} ${domainInfo(id).label.en} ${domainInfo(id).label.yue}`.toLowerCase().includes(q)).map((id) => h("button", { class: "btn t", onClick: () => { close(); open(id); } }, icon(domainInfo(id).icon, "sm"), nameOf(id))));
      if (!list.children.length) list.append(h("div", { class: "empty" }, t("Nothing found.", "搵唔到。")));
    };
    draw();
    return [h("h2", { class: "h2" }, t("Add a screen", "加畫面")), h("label", { class: "search" }, icon("search"), find), list, h("div", { class: "actions" }, h("button", { class: "btn o", onClick: () => close() }, t("Close", "關閉")))];
  }, { label: t("Add a screen", "加畫面") }));
  reset.addEventListener("click", () => {
    const before = dock.api.toJSON();
    dock.resetLayout();
    toast(t("The layout is back to how it started.", "版面已經變返開頭咁。"));
    const undo = h("button", { class: "btn t", onClick: () => { dock.api.fromJSON(before); undo.remove(); drawEmpty(); } }, icon("undo", "sm"), t("Undo reset", "還原版面"));
    reset.parentNode.querySelector(".sv-undo")?.remove();
    undo.classList.add("sv-undo");
    reset.after(undo);
    setTimeout(() => undo.remove(), 12000);
  });

  const onMessage = (event) => {
    const route = readPaneMessage(event, location.origin);
    if (!route) return;
    for (const p of panes) if (p.frame.contentWindow === event.source) p.moved(route);
  };
  addEventListener("message", onMessage);
  const off = dock.api.onDidLayoutChange(drawEmpty);
  const fit = () => dock.api.layout(host.clientWidth, host.clientHeight);
  const observer = new ResizeObserver(fit);
  observer.observe(host);
  fit();
  return () => {
    removeEventListener("message", onMessage);
    observer.disconnect();
    off.dispose();
    dock.dispose();
    panes.clear();
  };
}

export default {
  id: "dockview-workspace",
  screens: [{ id: SCREEN_ID, group: { en: "Home", yue: "主頁" }, icon: "view_quilt", label, keepsItself: true, render }],
  commands: [{ id: "split-view.open", icon: "view_quilt", label: { en: "Open the split view", yue: "打開分割畫面" }, keywords: "split panes dock layout side by side 分割 窗格 版面", run: (ctx) => ctx.navigate(SCREEN_ID) }],
};
