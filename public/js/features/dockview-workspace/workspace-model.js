// The split view's plain data: which library build is pinned, the starting
// layout, and how a pane's address and messages look. Needs no browser.

// The pinned dockview build. The tests compare these with the files on disk.
export const DOCKVIEW = {
  version: "8.9.1",
  licence: "MIT",
  source: "the project's dockview fork, commit fa29ad7e41f89a42c1c30de90f27ade8c1edf6a8",
  script: "/vendor/dockview/dockview-core.min.js",
  style: "/vendor/dockview/dockview.css",
};

export const SCREEN_ID = "split-view";
export const PANEL_PREFIX = "screen:";
export const panelId = (screen, n = 0) => `${PANEL_PREFIX}${screen}${n ? `#${n}` : ""}`;
export const screenOf = (id) => String(id).replace(PANEL_PREFIX, "").replace(/#\d+$/, "");

// A free id for another pane of the same screen.
export function freePanelId(screen, taken) {
  const used = new Set(taken);
  let n = 0;
  while (used.has(panelId(screen, n))) n += 1;
  return panelId(screen, n);
}

// Overview on the left, devices at the top right, logs below them. Only screens this app has.
export const DEFAULT_LAYOUT = [
  { screen: "overview" },
  { screen: "devices", position: { reference: "overview", direction: "right" } },
  { screen: "logs", position: { reference: "devices", direction: "below" } },
];

// One pane's address: the same app without its bars. A split view never opens inside a pane.
export const paneUrl = (screen) => `/?pane=1#/${encodeURIComponent(screen === SCREEN_ID ? "overview" : screen)}`;

export const isPane = (search, framed) => Boolean(framed) && new URLSearchParams(search).get("pane") === "1";

// What a pane may tell the page around it: the screen it shows now.
export function readPaneMessage(event, origin) {
  if (event.origin !== origin || event.data?.type !== "mar-pane" || typeof event.data.route !== "string") return null;
  return /^[a-z0-9-]{1,60}$/.test(event.data.route) ? event.data.route : null;
}

export const localeOf = (lang) => ({ yue: "yue", both: "en-yue" })[lang] ?? "en";
