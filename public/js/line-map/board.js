// The departures board: one place, under the sign, that says what matters now. Other modules give it
// rows; the words in a row are always theirs. The worst row comes first, two show until asked for more.
//
// A row: { id, rank, flap: { en, yue }, el, tone? }  rank: higher is worse; el: the row's own words and action.
import { bus, getLang, h, icon, openDialog, patch, t } from "../core.js";
import { motionOf, movesNow } from "./tile.js";

const KEY = "mar.board.all";
const sources = new Map();
let all = false;
try { all = localStorage.getItem(KEY) === "1"; } catch {}

// A row that belongs to the whole app (the record, what he could find out, waiting changes).
export function boardSource(id, build) {
  sources.set(id, build);
  drawBoards();
  return () => { if (sources.get(id) === build) sources.delete(id); drawBoards(); };
}

export const worstFirst = (rows) => rows.filter((r) => r?.el).map((r, i) => [r, i]).sort((a, b) => b[0].rank - a[0].rank || a[1] - b[1]).map(([r]) => r);
export const PHONE = "(max-width: 720px)";
const phone = () => Boolean(globalThis.matchMedia?.(PHONE).matches);

// The state word in flaps, one cell a letter. The row's own words carry the meaning, so this is drawn only.
function flaps(pair) {
  const lang = getLang();
  const words = lang === "both" && pair.en !== pair.yue ? [pair.en, pair.yue] : [lang === "yue" ? pair.yue : pair.en];
  return h("span", { class: `lm-flaps${words.length > 1 ? " two" : ""}`, "aria-hidden": "true" }, words.map((w) => h("span", { class: "lm-word" }, [...w].map((c) => h("i", { class: c === " " ? "gap" : "" }, c)))));
}

const rowOf = (r) => h("li", { class: "lm-row", "data-key": r.id, "data-tone": r.tone ?? "" }, flaps(r.flap), r.el);

function flip(list, before) {
  for (const li of list.children) {
    const cells = [...li.querySelectorAll(".lm-flaps i")];
    const text = cells.map((c) => c.textContent).join("");
    const was = before.get(li.dataset.key);
    if (was === undefined || was === text || !movesNow()) continue;
    const { duration } = motionOf("live-pulse", 340);
    if (!duration) continue;
    cells.forEach((c, i) => { if (was[i] !== c.textContent) c.animate?.([{ transform: "rotateX(90deg)" }, { transform: "none" }], { duration: 340, delay: i * 35, easing: "cubic-bezier(.3,1.4,.5,1)", fill: "backwards" }); });
  }
}
const textOf = (list) => new Map([...list.children].map((li) => [li.dataset.key, [...li.querySelectorAll(".lm-flaps i")].map((c) => c.textContent).join("")]));

// own(): the rows of this page, read again every time the board is drawn.
export function departuresBoard(own = () => []) {
  const list = h("ul", { class: "lm-rows" });
  const more = h("button", { type: "button", class: "lm-more", onClick: () => {
    if (phone()) return void openSheet(rows);
    all = !all;
    try { localStorage.setItem(KEY, all ? "1" : "0"); } catch {}
    drawBoards();
  } });
  const el = h("section", { class: "lm-board", "data-fresh": "", "aria-label": t("What matters now", "而家要知嘅嘢") }, list, more);
  const rows = () => worstFirst([...own(), ...[...sources.values()].flatMap((f) => f() ?? [])]);
  const draw = () => {
    const found = rows();
    const limit = phone() ? 1 : all ? found.length : 2;
    const shown = found.slice(0, limit);
    const before = textOf(list);
    patch(list, ...shown.map(rowOf));
    flip(list, before);
    el.hidden = !found.length;
    more.hidden = found.length <= (phone() ? 1 : 2);
    const open = all && !phone();
    if (!phone()) more.setAttribute("aria-expanded", String(open)); else more.setAttribute("aria-haspopup", "dialog");
    patch(more, icon(open ? "expand_less" : "expand_more", "sm"), h("span", {}, open ? t("Show less", "收返埋") : t(`Show all ${found.length}`, `睇晒 ${found.length} 行`)));
  };
  el.lmDraw = draw;
  draw();
  return el;
}

// On a phone the board is one row; the rest opens as a sheet that keeps itself current.
function openSheet(rows) {
  const list = h("ul", { class: "lm-rows" });
  const board = h("section", { class: "lm-board sheeted" }, list);
  const draw = () => patch(list, ...rows().map(rowOf));
  board.lmDraw = draw;
  draw();
  const dialog = openDialog((close) => {
    // A row's action goes somewhere else, so the sheet steps aside first.
    list.addEventListener("click", (e) => { if (e.target.closest("button, a")) close(true); }, true);
    return [h("h2", { class: "h2" }, t("What matters now", "而家要知嘅嘢")), board, h("div", { class: "actions" }, h("button", { class: "btn f", onClick: () => close() }, t("Close", "關閉")))];
  }, { label: t("What matters now", "而家要知嘅嘢") });
  return dialog;
}

let queued = false;
export function drawBoards() {
  if (queued || !globalThis.document?.querySelectorAll) return;
  queued = true;
  queueMicrotask(() => { queued = false; for (const el of document.querySelectorAll(".lm-board")) el.lmDraw?.(); });
}
for (const name of ["record", "found-out", "dock", "safety", "notices", "board"]) bus.on(name, drawBoards);
globalThis.matchMedia?.(PHONE).addEventListener?.("change", drawBoards);
