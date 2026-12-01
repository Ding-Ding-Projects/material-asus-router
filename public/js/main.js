// App shell: boot, sign-in flow, navigation rail, workspace tabs, search,
// notifications, language and theme switches.
import { purposeLine } from "./features/change-safety/purpose-view.js";
import { $, api, auth, bus, clear, getLang, h, icon, openDialog, setLang, settle, t, tt, toast } from "./core.js";
import { app, dock, renderDock } from "./dock.js";
import { connectScreen, langSwitch, setupScreen, signInScreen } from "./screens/auth.js";
import { domainInfo } from "./screens/common.js";
import { settingsScreen } from "./screens/common.js";
import { devices } from "./screens/devices.js";
import { overview } from "./screens/overview.js";
import { forwarding, lan, parental } from "./screens/lists.js";
import { jobs, logs, tools } from "./screens/tools.js";
import { advanced } from "./screens/advanced.js";
import { history } from "./screens/history.js";
import { aimesh, backup, firmware, maintenance, merlin, system, usb } from "./screens/system.js";
import { featureState, loadFeatures, mountOverlays } from "./features/registry.js";
import { openPalette } from "./palette.js";
import { NAV_GROUPS, sections } from "./nav-model.js";
import { departuresBoard, drawBoards } from "./line-map/board.js";
import { openMap } from "./line-map/map.js";
import { lineIdOf, setNetwork } from "./line-map/network.js";
import { watchPlatform } from "./line-map/platform.js";
import { arrivingPage, plainSign } from "./line-map/sign.js";
import { barPopover, botBar, labelTables, sideNav, stuckSign } from "./shell.js";
import { SCREEN_ID as SPLIT_VIEW, isPane } from "./features/dockview-workspace/workspace-model.js";
import { installApiGuard, loadSafety, mountBadges, mountBar } from "./features/change-safety/safety.js";

// A pane of the split view is this same app without its bars.
const PANE = isPane(location.search, window.parent !== window);
if (PANE) document.documentElement.classList.add("pane");

const root = $("#app");
const generic = (id) => (el) => settingsScreen(el, id);
const SCREENS = { overview, devices, wifi: generic("wifi"), internet: generic("internet"), lan, forwarding, firewall: generic("firewall"), parental, qos: generic("qos"), vpn: generic("vpn"), aimesh, usb, logs, tools, jobs, backup, firmware, system, maintenance, merlin, advanced, history };
const CORE_SCREENS = new Set(Object.keys(SCREENS));
// Every destination once, in the task groups the side bar, the phone menu and the palette share.
function destinations() {
  const core = app.catalog.domains.map((d) => ({ ...d, group: d.group ?? featureState.screens.get(d.id)?.group }));
  const extra = [...featureState.screens].filter(([id]) => !core.some((d) => d.id === id)).map(([id, s]) => ({ ...s, id }));
  const stock = [...CORE_SCREENS].filter((id) => ![...core, ...extra].some((d) => d.id === id)).map((id) => domainInfo(id));
  return [...core, ...stock, ...extra];
}
const railSections = () => sections(destinations());

// Every screen, feature command and feature settings section, for Ctrl+K.
function paletteItems() {
  const items = [];
  for (const { group, items: list } of railSections())
    for (const { id } of list) items.push({ id, icon: domainInfo(id).icon, label: domainInfo(id).label, kind: group.label, run: () => navigate(id) });
  items.push({ id: "line-map", icon: "map", label: { en: "Full map of every screen", yue: "所有畫面嘅全線圖" }, kind: { en: "Command", yue: "指令" }, keywords: "map lines stations 地圖 車站", run: () => openMap() });
  items.push({ id: "theme", icon: "contrast", label: { en: "Switch theme", yue: "轉主題" }, kind: { en: "Command", yue: "指令" }, keywords: "dark light", run: () => applyTheme(THEMES[(THEMES.indexOf(theme()) + 1) % 3]) });
  for (const c of featureState.commands) items.push({ id: c.id, icon: c.icon, label: c.label, kind: { en: "Command", yue: "指令" }, keywords: c.keywords, run: () => c.run(featureState.ctx) });
  for (const section of featureState.settings) items.push({ id: `settings-${section.id}`, icon: section.icon ?? "tune", label: section.label, kind: { en: "Setting", yue: "設定" }, run: () => { app.focusSection = section.id; navigate("feature-settings"); } });
  return items;
}

// ---- theme ------------------------------------------------------------------

const THEMES = ["auto", "light", "dark"];
function theme() {
  try {
    return localStorage.getItem("mar.theme") || "auto";
  } catch {
    return "auto";
  }
}
function applyTheme(value = theme()) {
  if (value === "auto") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = value;
  try {
    localStorage.setItem("mar.theme", value);
  } catch {}
}

// ---- boot -------------------------------------------------------------------

async function boot() {
  applyTheme();
  let session;
  try {
    session = await api.get("/api/session");
  } catch (error) {
    return void root.replaceChildren(h("div", { class: "center" }, h("div", { class: "panel" }, plainSign(t("Cannot reach the app", "連唔到程式"), { line: "security", mark: "!" }), h("div", { class: "card" }, h("p", { class: "lede" }, error.message), h("button", { class: "btn f", onClick: boot }, t("Try again", "再試"))))));
  }
  auth.csrf = session.csrf ?? "";
  // The sign-in and connect screens count as started; the full app sets this again once its shell is up.
  window.__marStarted = !(session.signedIn && session.router?.configured);
  if (session.setup === "needed") return setupScreen(root, async () => (await boot()));
  if (!session.signedIn) return signInScreen(root, boot);
  Object.assign(app, { me: session.user, canWrite: session.canWrite, router: session.router, policy: session.policy });
  if (!session.router.configured) return connectScreen(root, boot, { owner: session.user.role === "owner", setup: true });
  try {
    await enterApp();
  } catch (error) {
    // Never leave a blank page: show what failed and the ways out.
    console.error(error);
    root.replaceChildren();
    window.__marBootFailed?.(error);
  }
}

// A visible loading card, so a slow link never looks like a dead button.
function loadingScreen(step, detail = "") {
  const bar = h("div", { class: "load-bar", role: "progressbar", "aria-label": t("Opening your router", "打開緊你嘅路由器"), "aria-valuemin": "0", "aria-valuemax": "100" }, NAV_GROUPS.map((g) => h("i", { class: "lm-stop", "data-line": g.id, "aria-hidden": "true" }, g.line)), h("i", { class: "lm-car", "aria-hidden": "true" }));
  const card = h("section", { class: "card load-card", "aria-busy": "true" },
    h("p", { class: "lede" }, step),
    bar,
    h("p", { class: "load-detail" }, detail),
    purposeLine("overview"));
  root.replaceChildren(h("div", { class: "center" }, h("div", { class: "panel" }, plainSign(t("Opening your router", "打開緊你嘅路由器")), card)));
  return {
    step: (text) => { card.querySelector(".lede").textContent = text; },
    progress: (done, total) => {
      const pct = total ? Math.round((done / total) * 100) : 0;
      bar.style.setProperty("--pct", `${pct}%`);
      bar.style.setProperty("--pct-n", String(pct / 100));
      bar.setAttribute("aria-valuenow", String(pct));
      bar.querySelectorAll(".lm-stop").forEach((el, i, all) => el.classList.toggle("past", pct >= (i / (all.length - 1)) * 100));
      card.querySelector(".load-detail").textContent = done >= total ? t(`Features loaded: ${total}`, `功能已載入：${total}`) : t(`Loading features: ${done} of ${total}`, `載入功能：${done} / ${total}`);
    },
  };
}

async function enterApp() {
  window.__marArmGuard?.();
  const loading = loadingScreen(t("Reading the router's settings...", "讀緊路由器設定..."));
  try {
    app.catalog = await api.get("/api/catalog");
  } catch (error) {
    if (error.code === "HOST_KEY_CHANGED" || error.code === "HOST_KEY_UNKNOWN")
      return connectScreen(root, boot, { owner: app.me.role === "owner", warning: error.message });
    return root.replaceChildren(h("div", { class: "center" }, h("div", { class: "panel" }, h("div", { class: "langbar" }, langSwitch()), plainSign(t("Cannot reach the router", "連唔到路由器"), { line: "security", mark: "!" }), h("section", { class: "card bad" },
      h("p", { class: "lede" }, error.message), purposeLine("router", "router"),
      h("div", { class: "actions" }, app.me.role === "owner" ? h("button", { class: "btn o", onClick: () => connectScreen(root, boot, { owner: true }) }, t("Change router", "更換路由器")) : null, h("button", { class: "btn f", onClick: boot }, icon("refresh", "sm"), t("Try again", "再試")))))));
  }
  installApiGuard();
  await loadSafety(app.me);
  loading.step(t("Loading the app's features...", "載入緊程式功能..."));
  await loadFeatures({ navigate, reserved: CORE_SCREENS, onProgress: loading.progress });
  for (const d of app.catalog.domains) if (!SCREENS[d.id]) SCREENS[d.id] = generic(d.id);
  for (const [id, screen] of featureState.screens) SCREENS[id] = screen.render;
  buildShell();
  navigate(location.hash.replace(/^#\//, "") || "overview", { replace: true });
  window.__marStarted = true;
  try {
    if (sessionStorage.getItem("mar.boot.cleared")) {
      sessionStorage.removeItem("mar.boot.cleared");
      toast(t("Saved settings on this browser were cleared. Your sign-in and the router were not touched.", "已清除呢個瀏覽器儲存嘅設定。你嘅登入同路由器都冇改過。"));
    }
  } catch {}
}

// ---- shell ------------------------------------------------------------------

let content;
let arriving = null;
let cleanup = null;
let token = 0;
let tabs = [];

function loadTabs() {
  try {
    tabs = JSON.parse(localStorage.getItem("mar.tabs") || "[]").filter((id) => SCREENS[id]);
  } catch {
    tabs = [];
  }
  if (!tabs.length) tabs = ["overview", "devices"];
}
const saveTabs = () => {
  if (PANE) return;
  try {
    localStorage.setItem("mar.tabs", JSON.stringify(tabs));
  } catch {}
};

function buildShell() {
  // A rebuilt shell (after signing in again, switching routers or trying again) must not leave the
  // previous one's window-wide listeners behind, or a dropped file would be handled twice.
  shell.dispose();
  shell.dispose = () => {};
  loadTabs();
  setNetwork(railSections());
  (globalThis.marNav ??= {}).lineMapGo = (id) => navigate(id);
  const side = sideNav({ sections: railSections, domainInfo, navigate, route: () => app.route, info: app.catalog.info });
  const rail = side.el;
  const tabBar = h("div", { class: "tabs", role: "tablist", "aria-label": t("Open screens", "已開啟嘅畫面") });
  const results = h("div", { class: "results", hidden: true, role: "listbox" });
  const search = h("input", { type: "search", placeholder: t("Search", "搜尋"), "aria-label": t("Search settings and screens", "搜尋設定同畫面"), autocomplete: "off", onInput: () => showResults(search, results), onKeydown: (e) => { if (e.key === "Escape") { search.value = ""; results.hidden = true; } if (e.key === "Enter") results.querySelector("button")?.click(); } });
  const safetyHost = h("div", { class: "safety-bar" });
  const bell = h("button", { class: "icb", "aria-label": t("Notifications", "通知"), onClick: showNotices }, icon("notifications"), h("span", { class: "dotb", hidden: true }));
  const avatar = () => h("span", { class: "avatar" }, app.me.name.slice(0, 1).toUpperCase());
  const moreLabel = t("More controls", "更多控制");
  const more = barPopover({
    label: moreLabel,
    trigger: (toggle) => h("button", { class: "icb more-btn", "aria-haspopup": "true", "aria-expanded": "false", "aria-label": moreLabel, title: moreLabel, onClick: toggle }, icon("tune")),
    body: (close) => [
      h("div", { class: "more-safety" }),
      h("div", { class: "more-grid" },
        h("button", { class: "icb moreitem", "aria-label": t("Command palette (Ctrl+K)", "指令面板（Ctrl+K）"), onClick: () => { close(); openPalette(paletteItems()); } }, icon("bolt"), h("span", {}, t("Command palette", "指令面板"))),
        featureState.toolbar.map((b) => h("button", { class: "icb moreitem", "aria-label": tt(b.label), title: tt(b.label), onClick: () => { close(); b.onClick(featureState.ctx); } }, icon(b.icon), h("span", {}, tt(b.label)))),
        h("button", { class: "icb moreitem", "aria-label": t("Theme", "主題"), title: t("Theme", "主題"), onClick: () => applyTheme(THEMES[(THEMES.indexOf(theme()) + 1) % 3]) }, icon("contrast"), h("span", {}, t("Switch theme", "轉主題")))),
      h("div", { class: "more-row" }, h("span", { class: "t2" }, t("Language", "語言")),
        h("div", { class: "seg", role: "radiogroup", "aria-label": t("Language", "語言") }, [["en", "EN"], ["yue", "粵"], ["both", "EN+粵"]].map(([id, label]) => h("button", { role: "radio", "aria-checked": String(getLang() === id), class: getLang() === id ? "on" : "", onClick: () => setLang(id) }, label)))),
    ],
  });
  const account = barPopover({
    label: t("Account", "帳戶"),
    trigger: (toggle) => h("button", { class: "icb acct-btn", "aria-haspopup": "true", "aria-expanded": "false", "aria-label": `${t("Account", "帳戶")}: ${app.me.name}`, title: `${app.me.name} · ${app.me.role}`, onClick: toggle }, avatar()),
    body: (close) => [
      h("div", { class: "acct" }, avatar(), h("div", { class: "grow" }, h("div", { class: "t1" }, app.me.name), h("div", { class: "t2" }, `${app.me.role} · ${app.catalog.info.model}`))),
      h("button", { class: "btn t", onClick: () => { close(); navigate("feature-settings"); } }, icon("tune", "sm"), t("Settings", "設定")),
      h("button", { class: "btn o", onClick: signOut }, icon("logout", "sm"), t("Sign out", "登出")),
    ],
  });
  const mapButton = h("button", { class: "icb lm-mapicon", "aria-haspopup": "dialog", "aria-label": t("Full map (M)", "全線圖（M）"), title: t("Full map (M)", "全線圖（M）"), onClick: () => openMap() }, icon("map"));
  const stuck = stuckSign();
  const bar = h("div", { class: "bar" }, h("label", { class: "search" }, icon("search"), search), safetyHost, mapButton, bell, more.el, account.el, results, stuck.el);
  // On a phone the Live switch, undo, redo and the household chip live in More, so the bar stays one row.
  const phone = window.matchMedia("(max-width: 900px)");
  const placeSafety = () => { if (phone.matches) more.panel.querySelector(".more-safety").append(safetyHost); else bar.insertBefore(safetyHost, mapButton); };
  phone.addEventListener?.("change", placeSafety);
  placeSafety();
  content = h("main", { id: "content" });
  const bottom = botBar({ domainInfo, navigate, route: () => app.route, rail });
  const dockEl = h("div", { class: "dock", hidden: true, role: "region", "aria-label": t("Changes waiting", "等緊嘅改動") });
  root.replaceChildren(h("div", { class: "shell" }, rail, h("div", { class: "main" }, tabBar, bar, content)), bottom.el, dockEl);
  const drawTabs = () => {
    setNetwork(railSections());
    bottom.draw();
    side.draw();
    clear(tabBar).append(...tabs.map((id) => h("div", { class: `tabcell ${id === app.route ? "on" : ""}`, role: "presentation" },
      h("button", { class: "tab", role: "tab", "aria-selected": String(id === app.route), onClick: () => navigate(id) }, icon(domainInfo(id).icon, "sm"), tt(domainInfo(id).label)),
      tabs.length > 1 ? h("button", { class: "x", "aria-label": `${t("Close", "關閉")} ${tt(domainInfo(id).label)}`, onClick: () => closeTab(id) }, icon("close", "sm")) : null)),
      h("button", { class: "tab new", "aria-label": t("Open another screen", "開另一個畫面"), onClick: openMenu }, icon("add")));
  };
  const drawBell = () => { const dot = bell.querySelector(".dotb"); dot.hidden = app.unseen === 0; dot.textContent = String(app.unseen); };
  shell.drawTabs = drawTabs;
  drawTabs();
  drawBell();
  renderDock(dockEl);
  const sweep = h("div", { class: "sweep", "aria-hidden": "true" });
  document.body.append(sweep);
  const playSweep = () => { sweep.classList.remove("go"); void sweep.offsetWidth; sweep.classList.add("go"); };
  const offs = [bus.on("changed", playSweep), () => sweep.remove(), bus.on("dock", () => renderDock(dockEl)), bus.on("safety", () => renderDock(dockEl)), bus.on("notices", drawBell), bus.on("lang", () => queueMicrotask(() => { shell.dispose(); buildShell(); navigate(app.route, { replace: true }); })), bus.on("changed", () => api.get("/api/catalog").then((c) => { app.catalog = c; if (app.route !== "overview") navigate(app.route, { replace: true, keepScroll: true, quiet: true }); }).catch(() => {}))];
  const stopTables = labelTables(content);
  const stopPlatform = watchPlatform(content);
  const stopOverlays = PANE ? () => {} : mountOverlays();
  const stopSafety = mountBar(safetyHost, { onOpenHistory: (id) => navigate(id) });
  const stopBadges = mountBadges(() => app.catalog.entries);
  shell.dispose = () => { phone.removeEventListener?.("change", placeSafety); stopTables(); stopPlatform(); stuck.dispose(); more.dispose(); account.dispose(); offs.forEach((f) => f()); stopOverlays(); stopSafety(); stopBadges(); };
  document.addEventListener("click", (e) => { if (!results.contains(e.target) && e.target !== search) results.hidden = true; }, { capture: true });
}

const shell = { drawTabs() {}, dispose() {} };

function closeTab(id) {
  tabs = tabs.filter((x) => x !== id);
  saveTabs();
  if (app.route === id) navigate(tabs[0]);
  else shell.drawTabs();
}

function openMenu() {
  openDialog((close) => [
    h("h2", { class: "h2" }, t("Open a screen", "開啟畫面")),
    h("div", { class: "grid" }, destinations().map(({ id }) => h("button", { class: "btn t", onClick: () => { close(); navigate(id); } }, icon(domainInfo(id).icon, "sm"), tt(domainInfo(id).label)))),
    h("div", { class: "actions" }, h("button", { class: "btn o", onClick: () => close() }, t("Close", "關閉"))),
  ]);
}

function showNotices() {
  app.unseen = 0;
  bus.emit("notices");
  openDialog((close) => [
    h("h2", { class: "h2" }, t("Notifications", "通知")),
    app.notices.length ? app.notices.map((n) => h("div", { class: "row" }, icon(n.kind === "good" ? "check_circle" : "info"), h("div", { class: "grow" }, n.text), h("span", { class: "muted" }, n.at.toLocaleTimeString()))) : h("div", { class: "empty" }, icon("notifications_off", "lg"), t("Nothing new.", "冇新通知。")),
    h("div", { class: "actions" }, h("button", { class: "btn f", onClick: () => close() }, t("Close", "關閉"))),
  ]);
}

function showResults(input, box) {
  const q = input.value.trim().toLowerCase();
  clear(box);
  if (!q) return void (box.hidden = true);
  const screens = [...app.catalog.domains, ...Object.values(app.featureScreens ?? {}).filter((f) => !app.catalog.domains.some((d) => d.id === f.id))];
  const doms = screens.filter((d) => `${d.label.en} ${d.label.yue} ${d.id}`.toLowerCase().includes(q)).slice(0, 4);
  const ents = app.catalog.entries.filter((e) => `${e.label.en} ${e.label.yue} ${e.key} ${e.help.en}`.toLowerCase().includes(q)).slice(0, 10);
  const go = (domain, entry) => () => { input.value = ""; box.hidden = true; app.focusEntry = entry; navigate(domain); };
  box.append(
    ...doms.map((d) => h("button", { role: "option", onClick: go(d.id) }, icon(d.icon, "sm"), tt(d.label))),
    ...ents.map((e) => h("button", { role: "option", onClick: go(e.domain, e.id) }, icon("tune", "sm"), h("span", {}, tt(e.label), h("span", { class: "t2" }, `  ${tt(domainInfo(e.domain).label)}${e.groupLabel ? ` · ${tt(e.groupLabel)}` : ""}`)))),
  );
  if (!box.children.length) box.append(h("div", { class: "empty" }, t("Nothing found.", "搵唔到。")));
  box.hidden = false;
}

async function signOut() {
  try {
    await api.post("/api/logout");
  } catch {}
  auth.csrf = "";
  dock.clear();
  shell.dispose();
  app.me = null;
  content = null;
  boot();
}

// ---- navigation ---------------------------------------------------------------

// quiet: the screen already showing is read again after a change. The old picture stays until the
// new one is ready, and the swap neither replays entry animations nor closes opened sections.
export async function navigate(id, { replace = false, keepScroll = false, quiet = false } = {}) {
  const start = window.scrollY;
  if (!SCREENS[id] || (PANE && id === SPLIT_VIEW)) id = "overview";
  // A screen that keeps itself current (the split view) is left as it is when something changed.
  if (quiet && id === app.route && featureState.screens.get(id)?.keepsItself) return;
  if (PANE) window.parent.postMessage({ type: "mar-pane", route: id }, location.origin);
  const again = quiet && id === app.route && Boolean(content.querySelector(".page"));
  app.route = id;
  if (!tabs.includes(id)) tabs.push(id);
  saveTabs();
  const hash = `#/${id}`;
  if (location.hash !== hash) history_(hash, replace);
  shell.drawTabs();
  const mine = ++token;
  cleanup?.();
  cleanup = null;
  if (!again) clear(content).append(arrivingPage(id, domainInfo(id).label));
  const shellEl = document.querySelector(".shell");
  if (shellEl) shellEl.dataset.line = lineIdOf(id, domainInfo(id).group);
  const holder = h("div", {});
  try {
    const result = await SCREENS[id](holder);
    if (mine !== token) return void (typeof result === "function" && result());
    cleanup = typeof result === "function" ? result : null;
    // Read just before the swap: the person may have scrolled or opened a section while it loaded.
    const scroll = again ? window.scrollY : start;
    const opened = again ? [...content.querySelectorAll("details")].map((d) => d.open) : [];
    // A screen that draws its own head still has the board.
    if (!PANE && !holder.querySelector(".lm-board")) holder.prepend(h("div", { class: "lm-lone" }, departuresBoard()));
    clear(content).append(holder);
    drawBoards();
    // Entrances play once, when a page arrives; nothing that refreshes later replays them.
    if (!again) {
      clearTimeout(arriving);
      content.classList.add("arriving");
      arriving = setTimeout(() => content?.classList.remove("arriving"), 1600);
    }
    if (again) {
      const sections = [...holder.querySelectorAll("details")];
      if (sections.length === opened.length) sections.forEach((d, i) => (d.open = opened[i]));
      settle(holder);
    }
    window.scrollTo(0, keepScroll ? scroll : 0);
    if (app.focusSection) {
      const el = document.getElementById(`fs-${app.focusSection}`);
      app.focusSection = null;
      el?.scrollIntoView({ block: "start" });
      el?.classList.add("flash");
    }
    if (app.focusEntry) {
      const el = document.getElementById(`s-${app.focusEntry}`);
      app.focusEntry = null;
      el?.scrollIntoView({ block: "center" });
      el?.classList.add("flash");
    }
  } catch (error) {
    if (mine !== token) return;
    clear(content).append(h("div", { class: "page" }, h("section", { class: "card bad" }, h("h2", { class: "h2" }, t("This screen could not load", "呢個畫面載入唔到")), h("p", {}, error.message), h("div", { class: "actions" }, h("button", { class: "btn f", onClick: () => navigate(id) }, icon("refresh", "sm"), t("Try again", "再試"))))));
  }
}

function history_(hash, replace) {
  if (replace) window.history.replaceState(null, "", hash);
  else window.history.pushState(null, "", hash);
}

window.addEventListener("popstate", () => app.me && content && navigate(location.hash.replace(/^#\//, "") || "overview", { replace: true }));
bus.on("signedout", () => { if (app.me) { app.me = null; toast(t("You were signed out. Sign in again.", "你已被登出，請重新登入。"), "bad"); boot(); } });
bus.on("lang", () => { if (!app.me || !content) boot(); });

// Language and theme chosen in the page around a pane reach the pane too.
if (PANE) window.addEventListener("storage", (e) => { if (e.key === "mar.lang" && e.newValue) setLang(e.newValue); else if (e.key === "mar.theme") applyTheme(); });

boot();

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k" && app.me && content && !document.querySelector("dialog[open]")) {
    e.preventDefault();
    openPalette(paletteItems());
  }
});
