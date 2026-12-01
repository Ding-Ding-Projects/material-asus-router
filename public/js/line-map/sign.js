// The station sign: what every screen starts with. A dark enamel sign with the line's letter and
// the station's code, its name, where to change, and the line itself with the station before and after.
import { app } from "../dock.js";
import { h, icon, t, tt } from "../core.js";
import { codeOf, interchanges, letterOf, lineIdOf, lineOf, neighbours } from "./network.js";
import { lineTile, nameOf, nameParts } from "./tile.js";

const link = (s, cls, ...kids) => h("a", { class: cls, href: `#/${s.id}`, "data-line": s.line }, kids);

// How far a name has to shrink to stay whole.
export const sizeOf = (text) => {
  const width = [...text].reduce((n, c) => n + (/[　-鿿＀-￯]/.test(c) ? 1.8 : 1), 0);
  return width > 34 ? "xl" : width > 20 ? "l" : "m";
};

// The line under the name: every station a stop, this one held.
function strip(id) {
  const line = lineOf(id);
  const { previous, next } = neighbours(id);
  if (!line || !previous || !next) return null;
  const at = line.stations.findIndex((s) => s.id === id);
  const end = (s, dir) => link(s, `lm-end ${dir}`, dir === "prev" ? icon("arrow_back", "sm") : null,
    h("span", { class: "lm-end-w" }, h("span", { class: "sr" }, dir === "prev" ? t("Previous station", "上一站") : t("Next station", "下一站"), ": "), h("span", { class: "lm-end-n" }, nameOf(s.label))),
    h("b", { class: "lm-code" }, s.code), dir === "next" ? icon("arrow_forward", "sm") : null);
  return h("nav", { class: "lm-strip", "aria-label": t("Stations on this line", "呢條線嘅車站") }, end(previous, "prev"),
    h("span", { class: "lm-stops", "aria-hidden": "true" }, h("i", { class: "lm-track flat" }), line.stations.map((s, i) => h("i", { class: `lm-stop${i === at ? " on" : i < at ? " past" : ""}` }))),
    end(next, "next"));
}

function changeHere(id, about) {
  const list = interchanges(id);
  if (!list.length) return null;
  return h("nav", { class: "lm-change", "aria-label": `${t("Change here for", "轉車去")}${about ? `. ${about}` : ""}` },
    h("span", { class: "lm-change-k", "aria-hidden": "true" }, t("Change here", "喺呢度轉車")),
    h("div", { class: "lm-change-l" }, list.map((s) => link(s, "lm-x", lineTile(s.line, s.code), h("span", { class: "lm-x-n" }, nameOf(s.label))))));
}

// title and lede are ready text; id says which station. fresh: the sign has just been hung.
export function stationSign(title, lede, { id = app.route, group, about = "", fresh = false } = {}) {
  const lineId = lineIdOf(id, group);
  const [main, second] = nameParts(title);
  const code = codeOf(id) || letterOf(lineId);
  const line = lineOf(id);
  return h("div", { class: `lm-sign${fresh ? " fresh" : ""}`, "data-line": lineId },
    h("div", { class: "lm-sign-top" },
      h("span", { class: "lm-badge", "aria-hidden": "true" }, h("b", {}, letterOf(lineId)), h("span", {}, code)),
      h("div", { class: "lm-sign-w" },
        line ? h("p", { class: "lm-line-n" }, h("span", { class: "sr" }, code, " "), tt(line.label)) : null,
        h("h1", { class: `disp lm-name ${sizeOf(main)}` }, main, second ? h("small", {}, second) : null),
        lede ? h("p", { class: "lede" }, lede) : null),
      changeHere(id, about)),
    strip(id));
}

// A sign for the moments without a station: signing in, setting up, loading, an error.
export function plainSign(title, { line = "home", mark = "M", note = null, stops = [], at = -1, level = 1 } = {}) {
  return h("div", { class: "lm-sign plain", "data-line": line },
    h("div", { class: "lm-sign-top" }, h("span", { class: "lm-badge", "aria-hidden": "true" }, h("b", {}, mark), h("span", {}, icon("router", "sm"))),
      h("div", { class: "lm-sign-w" }, h(level === 1 ? "h1" : "p", { class: `disp lm-name ${sizeOf(nameParts(title)[0])}` }, nameParts(title).map((x, i) => (i ? h("small", {}, x) : x))), note ? h("p", { class: "lede" }, note) : null)),
    stops.length ? h("ol", { class: "lm-journey", "aria-label": t("Setup progress", "設定進度") }, h("i", { class: "lm-track flat", "aria-hidden": "true" }), stops.map((s, i) => h("li", { class: i === at ? "on" : i < at ? "done" : "", "aria-current": i === at ? "step" : null }, h("span", { class: "lm-stop", "aria-hidden": "true" }, i < at ? icon("check", "sm") : String(i + 1)), h("span", {}, s)))) : null);
}

// While a screen loads: its sign is up already and the train runs along the line.
export function arrivingPage(id, label) {
  return h("div", { class: "page lm-arrive" }, h("div", { class: "pagehead" }, stationSign(tt(label), "", { id, fresh: true })),
    h("div", { class: "lm-run", "data-line": lineIdOf(id), role: "status" }, h("i", { class: "lm-track flat", "aria-hidden": "true" }), h("i", { class: "lm-car", "aria-hidden": "true" }), h("span", {}, t("Loading…", "載入緊…"))));
}
