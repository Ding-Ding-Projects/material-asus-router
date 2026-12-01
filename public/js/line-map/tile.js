// The small pieces the rail, the sign, the map and the phone bar are drawn with.
import { getLang, h, tt } from "../core.js";
import { letterOf } from "./network.js";

const CJK = /[㐀-鿿]/;

// The letter tile. The letter says the line; the colour and the pattern only repeat it.
export const lineTile = (lineId, text = letterOf(lineId), cls = "") => h("span", { class: `lm-tile ${cls}`.trim(), "data-line": lineId, "aria-hidden": "true" }, h("b", {}, text));

// With both languages on, a name is two lines: the second one smaller.
export function nameParts(text) {
  const all = String(text ?? "");
  if (getLang() !== "both") return [all];
  for (const gap of ["\n", " · "]) {
    const at = all.indexOf(gap);
    if (at > 0 && !CJK.test(all.slice(0, at)) && CJK.test(all.slice(at))) return [all.slice(0, at), all.slice(at + gap.length)];
  }
  return [all];
}
export function nameOf(label) {
  const parts = nameParts(tt(label));
  return [parts[0], parts[1] ? h("small", {}, parts[1]) : null];
}

// A stretch of track: the line's colour and pattern.
export const track = (cls = "") => h("i", { class: `lm-track ${cls}`.trim(), "aria-hidden": "true" });

export const SVG = "http://www.w3.org/2000/svg";
export function svg(tag, attrs = {}, ...kids) {
  const el = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== null && v !== undefined) el.setAttribute(k, String(v));
  el.append(...kids);
  return el;
}

// Nothing moves when the person, the system or the app's own motion settings say so.
export function movesNow() {
  const root = document.documentElement;
  if (root.dataset.motion === "reduced" || root.classList.contains("calm") || root.classList.contains("still")) return false;
  return !globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}
// A duration and a curve from the motion editor's own variables.
export function motionOf(kind, ms, ease = "cubic-bezier(.3,.7,.2,1)") {
  const css = getComputedStyle(document.documentElement);
  const raw = css.getPropertyValue(`--mo-${kind}-d`).trim();
  const set = raw.endsWith("ms") ? parseFloat(raw) : raw.endsWith("s") ? parseFloat(raw) * 1000 : NaN;
  return { duration: Number.isFinite(set) ? (set === 0 ? 0 : Math.max(ms, set)) : ms, easing: css.getPropertyValue(`--mo-${kind}-ease`).trim() || ease, fill: "backwards" };
}
