// The full map: every line and every station, drawn from the one navigation map. Each line is a run
// of stations that folds back on itself when the window is narrow; the tracks are drawn through the
// stations after they are laid out, so any width, language or text size gives a whole map.
import { app, dock } from "../dock.js";
import { bus, h, icon, t, tt } from "../core.js";
import { network, stationOf } from "./network.js";
import { lineTile, movesNow, nameOf, svg } from "./tile.js";

const NAV = (globalThis.marNav ??= {});
// The lines that share a row when there is room for both.
export const TOGETHER = [["home"], ["devices", "performance"], ["wifi"], ["internet", "app"], ["lan"], ["security"], ["router"]];
const CELL = 100;

// Where station i of a line sits when the line folds every `cols` stations: there, then back.
export const seatOf = (i, cols) => {
  const row = Math.floor(i / cols);
  const col = i % cols;
  return { row, col: row % 2 ? cols - 1 - col : col };
};

// Stations something is happening at: changes that wait, and trouble.
export function marks() {
  const out = new Map();
  for (const c of dock.changes.values()) {
    const entry = app.catalog?.entries?.find((e) => (c.id ? e.id === c.id : e.key === c.key));
    if (entry?.domain) out.set(entry.domain, "wait");
    else if (c.key) out.set("advanced", "wait");
  }
  if (dock.ops.length && !out.size) out.set(app.route, "wait");
  for (const id of NAV.lineMapTrouble?.() ?? []) out.set(id, "bad");
  return out;
}

function nearest(list, from, up) {
  const a = from.getBoundingClientRect();
  let best = null;
  for (const el of list) {
    if (el === from) continue;
    const b = el.getBoundingClientRect();
    const dy = b.top - a.top;
    if (up ? dy > -20 : dy < 20) continue;
    const score = Math.abs(dy) * 2 + Math.abs(b.left - a.left);
    if (!best || score < best[0]) best = [score, el];
  }
  return best?.[1] ?? null;
}

// The map as one element. go(id) is called when a station is chosen; a plain link works too.
export function mapView({ go } = {}) {
  const lines = network().lines;
  const marked = marks();
  const search = h("input", { type: "search", "data-search-id": "line-map", autocomplete: "off", "aria-label": t("Find a station", "搵車站"), placeholder: t("Find a station", "搵車站") });
  const status = h("span", { class: "lm-map-n", role: "status" });
  const draws = svg("svg", { class: "lm-map-draw", "aria-hidden": "true" });
  const rows = h("div", { class: "lm-map-lines" });

  const station = (s) => {
    const mark = marked.get(s.id);
    const here = s.id === app.route;
    const note = mark === "bad" ? t("Needs a look", "要睇下") : mark === "wait" ? t("Changes waiting", "有改動等緊") : "";
    return h("a", {
      class: `lm-st${here ? " here" : ""}${mark ? ` mark ${mark}` : ""}`, href: `#/${s.id}`, "data-id": s.id, "data-line": s.line, "aria-current": here ? "page" : null, title: tt(s.label), tabindex: "-1",
      onClick: (e) => { if (go && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); go(s.id); } },
    },
      h("i", { class: "lm-dot", "aria-hidden": "true" }), h("span", { class: "lm-st-w" }, h("b", { class: "lm-code" }, s.code), h("span", { class: "lm-st-n" }, nameOf(s.label)),
        here ? h("span", { class: "lm-you" }, t("You are here", "你喺度")) : null, note ? h("span", { class: "lm-st-m" }, note) : null));
  };
  const blocks = new Map(lines.map((l) => {
    const stops = l.stations.map(station);
    const box = h("ol", { class: "lm-stopsbox" }, stops.map((el) => h("li", {}, el)));
    const head = lineTile(l.id, l.letter, "big");
    const el = h("section", { class: "lm-l", "data-line": l.id, "aria-label": `${l.letter} ${tt(l.label)}` }, h("div", { class: "lm-l-h" }, head, h("span", { class: "lm-l-n" }, nameOf(l.label))), box);
    return [l.id, { line: l, stops, box, head, el, cols: 1 }];
  }));
  for (const row of TOGETHER) {
    const mine = row.map((id) => blocks.get(id)?.el).filter(Boolean);
    if (mine.length) rows.append(h("div", { class: "lm-map-row" }, mine));
  }
  const canvas = h("div", { class: "lm-map-canvas" }, draws, rows);
  const all = [...blocks.values()].flatMap((b) => b.stops);

  function layout() {
    const width = canvas.clientWidth;
    if (!width) return;
    const unit = parseFloat(getComputedStyle(rows).fontSize) / 13;
    const cell = CELL * Math.max(1, unit);
    for (const row of rows.children) {
      const mine = [...blocks.values()].filter((b) => row.contains(b.el));
      const head = mine[0].head.parentElement.getBoundingClientRect().width || 120;
      const stacked = width < 720;
      const room = Math.max(2, Math.floor((width - (stacked ? 56 : head + 40)) / cell));
      const side = mine.length > 1 && mine.reduce((n, b) => n + b.stops.length + 1.6, 0) <= room + 1.6 && !stacked;
      row.classList.toggle("side", side);
      rows.classList.toggle("stacked", stacked);
      for (const b of mine) {
        b.cols = side ? b.stops.length : Math.min(b.stops.length, room);
        b.box.style.setProperty("grid-template-columns", `repeat(${side ? b.cols : room}, minmax(0, 1fr))`);
        if (side) b.el.style.setProperty("flex", `${b.cols} 1 0`);
        else b.el.style.removeProperty("flex");
        b.stops.forEach((el, i) => {
          const seat = seatOf(i, b.cols);
          el.parentElement.style.setProperty("grid-column", String(seat.col + 1));
          el.parentElement.style.setProperty("grid-row", String(seat.row + 1));
        });
      }
    }
    draw();
  }

  function draw() {
    const base = canvas.getBoundingClientRect();
    const zoom = base.width / (canvas.offsetWidth || 1) || 1;
    const at = (el) => {
      const r = el.getBoundingClientRect();
      return [(r.left - base.left + r.width / 2) / zoom, (r.top - base.top + r.height / 2) / zoom];
    };
    const width = canvas.clientWidth;
    const height = rows.offsetHeight;
    draws.setAttribute("viewBox", `0 0 ${width} ${height}`);
    draws.setAttribute("width", width);
    draws.setAttribute("height", height);
    const kids = [];
    // The trunk the first line of every row starts from.
    const heads = [...rows.children].map((row) => at(row.querySelector(".lm-tile")));
    if (heads.length > 1) kids.push(svg("path", { class: "lm-trunk", d: `M${heads[0][0]} ${heads[0][1]}V${heads.at(-1)[1]}` }));
    for (const b of blocks.values()) {
      const d = pathOf(at(b.head), b.stops.map((el) => at(el.querySelector(".lm-dot"))));
      kids.push(svg("g", { class: "lm-path", "data-line": b.line.id }, svg("path", { class: "fill", d, pathLength: movesNow() ? 1 : null }), svg("path", { class: "pat", d })));
    }
    draws.replaceChildren(...kids);
  }

  // Find: what matches stays bright, the rest steps back.
  const matches = (s) => {
    const text = `${s.label.en}\n${s.label.yue}\n${s.id}\n${s.code}`;
    const rx = NAV.regex?.stateOf(search);
    if (rx?.mode === "regex") {
      const m = NAV.regex.matcherFor(search);
      return !m.error && m.test(text);
    }
    return search.value.trim().toLowerCase().split(/\s+/).filter(Boolean).every((w) => text.toLowerCase().includes(w));
  };
  const hits = () => all.filter((el) => !el.classList.contains("dim"));
  const seek = () => {
    const q = search.value.trim() !== "";
    let n = 0;
    for (const el of all) {
      const on = !q || matches(stationOf(el.dataset.id));
      el.classList.toggle("dim", !on);
      el.classList.toggle("hit", q && on);
      if (on) n += 1;
    }
    canvas.classList.toggle("seeking", q);
    status.textContent = q ? t(`${n} station${n === 1 ? "" : "s"}`, `${n} 個車站`) : "";
    if (q) hits()[0]?.scrollIntoView({ block: "nearest" });
  };
  const roving = (el, focus = true) => {
    if (!el) return;
    for (const x of all) x.tabIndex = x === el ? 0 : -1;
    if (!focus) return;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: "nearest", inline: "nearest" });
  };
  search.addEventListener("input", seek);
  search.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && search.value.trim()) {
      e.preventDefault();
      hits()[0]?.click();
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      roving(search.value.trim() ? hits()[0] : all.find((x) => x.tabIndex === 0));
    }
  });
  canvas.addEventListener("keydown", (e) => {
    const el = e.target.closest?.(".lm-st");
    if (!el || e.altKey || e.ctrlKey || e.metaKey) return;
    const { stops, cols } = blocks.get(el.dataset.line);
    const i = stops.indexOf(el);
    // Right and left follow what is seen: on a row that runs back, right is toward the line's start.
    const step = Math.floor(i / cols) % 2 === 1 ? -1 : 1;
    const to = { ArrowRight: () => stops[i + step], ArrowLeft: () => stops[i - step], ArrowDown: () => nearest(all, el, false), ArrowUp: () => nearest(all, el, true) ?? search, Home: () => stops[0], End: () => stops.at(-1) }[e.key];
    if (!to) return;
    e.preventDefault();
    const next = to();
    if (next === search) search.focus();
    else roving(next);
  });
  roving(all.find((el) => el.dataset.id === app.route) ?? all[0], false);

  const key = (cls, text) => h("span", {}, h("i", { class: `lm-dot ${cls}`, "aria-hidden": "true" }), text);
  const el = h("div", { class: "lm-map-in" },
    h("div", { class: "lm-map-find" }, h("label", { class: "search" }, icon("search"), search), status,
      h("p", { class: "lm-map-key" }, key("", t("Station", "車站")), key("here", t("You are here", "你喺度")), key("wait", t("Changes waiting", "有改動等緊")), key("bad", t("Needs a look", "要睇下")), h("span", {}, t("Arrow keys move along the lines.", "用方向鍵沿住條線行。")))),
    h("div", { class: "lm-map-scroll" }, canvas));
  const seen = globalThis.ResizeObserver ? new ResizeObserver(() => layout()) : null;
  seen?.observe(canvas);
  document.fonts?.ready?.then(() => el.isConnected && layout());
  return { el, search, layout, current: () => all.find((x) => x.tabIndex === 0), stop: () => seen?.disconnect() };
}

// A line from its tile through its stations, with a diagonal lead and round turns where it folds.
export function pathOf(start, pts) {
  if (!pts.length) return "";
  const n = (v) => Math.round(v * 10) / 10;
  const [sx, sy] = start;
  const [fx, fy] = pts[0];
  const drop = Math.abs(fy - sy);
  let d = `M${n(sx)} ${n(sy)}`;
  d += drop < 2 ? `H${n(fx)}` : `H${n(Math.max(sx, fx - drop - 8))}L${n(Math.min(fx, Math.max(sx + drop, fx - 8)))} ${n(fy)}H${n(fx)}`;
  for (let i = 1; i < pts.length; i += 1) {
    const [x0, y0] = pts[i - 1];
    const [x, y] = pts[i];
    if (Math.abs(y - y0) < 3) {
      d += `L${n(x)} ${n(y)}`;
      continue;
    }
    // Folding: out past the last station, round, and back.
    const side = pts[i - 2] && pts[i - 2][0] > x0 ? -1 : 1;
    const r = Math.min(16, Math.abs(y - y0) / 2);
    const out = x0 + side * 26;
    d += `H${n(out - side * r)}Q${n(out)} ${n(y0)} ${n(out)} ${n(y0 + r)}V${n(y - r)}Q${n(out)} ${n(y)} ${n(out - side * r)} ${n(y)}H${n(x)}`;
  }
  return d;
}

let opened = null;
// Opens the map; closing it gives the focus back to where it was.
export function openMap({ navigate = NAV.lineMapGo } = {}) {
  if (opened || !network().lines.length) return null;
  const before = document.activeElement;
  const dialog = h("dialog", { class: "lm-map", "aria-label": t("Full map", "全線圖") });
  const offs = [];
  let gone = false;
  const close = (id) => {
    if (gone) return;
    gone = true;
    opened = null;
    offs.forEach((f) => f());
    view.stop();
    if (dialog.open) dialog.close();
    dialog.remove();
    if (id) navigate?.(id);
    else if (before?.isConnected) before.focus?.({ preventScroll: true });
  };
  const view = mapView({ go: (id) => close(id) });
  const shut = h("button", { type: "button", class: "icb lm-map-x", "aria-label": t("Close the map", "關閉地圖"), title: t("Close the map", "關閉地圖"), onClick: () => close() }, icon("close"));
  dialog.append(h("div", { class: "lm-map-head" }, h("span", { class: "lm-badge", "aria-hidden": "true" }, icon("map")), h("h2", { class: "disp" }, t("Full map", "全線圖")), shut), view.el);
  dialog.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
  // Escape in the search box first empties it.
  dialog.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || e.target !== view.search || !view.search.value) return;
    e.preventDefault();
    e.stopPropagation();
    view.search.value = "";
    view.search.dispatchEvent(new Event("input", { bubbles: true }));
  });
  offs.push(bus.on("lang", () => close()), bus.on("signedout", () => close()));
  document.body.append(dialog);
  dialog.classList.toggle("moves", movesNow());
  dialog.showModal();
  opened = { close };
  view.layout();
  const now = view.current();
  now?.focus({ preventScroll: true });
  now?.scrollIntoView({ block: "center" });
  return opened;
}

(NAV.defineShortcut ?? ((d) => (NAV.shortcutQueue ??= []).push(d)))({
  id: "line-map.open", keys: "M", label: { en: "Open the full map", yue: "打開全線圖" },
  when: () => !document.querySelector("dialog[open]") && Boolean(document.querySelector(".shell")),
  run: () => openMap(),
});
