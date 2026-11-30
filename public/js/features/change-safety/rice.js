// Super high expectations: one grain of rice turned around, or a router light
// out for 0.1 seconds, and the alarm spreads. Drawn with plain elements; the
// motion is in features/brother-record/style.css and stands still when asked.
import { h, icon, t, tt } from "../../core.js";

export const EXPECTATIONS = { en: "He has super high expectations. Even a grain of rice turned around is enough to start a war!", yue: "佢要求超高，連一粒米調轉咗都夠開戰！" };

export const AREAS = [
  { id: "router", icon: "router", label: { en: "Router", yue: "路由器" } },
  { id: "cleanliness", icon: "cleaning_services", label: { en: "Cleanliness", yue: "清潔" } },
];
export const areaOf = (id) => AREAS.find((a) => a.id === id) ?? AREAS[0];

// Where the grains lie in the bowl: left %, top %, angle. The last one is the grain that turns.
export const GRAINS = [[12, 46, -8], [24, 30, 6], [26, 56, -4], [38, 20, 10], [40, 42, -12], [42, 64, 4], [54, 28, -6], [56, 54, 8], [66, 18, -10], [68, 42, 5], [70, 62, -7], [80, 34, 9], [50, 8, 0]];

const rings = () => h("span", { class: "hx-rings", "aria-hidden": "true" }, h("i"), h("i"), h("i"));

export function riceBowl() {
  const grains = GRAINS.map(([x, y, a], n) => {
    const g = h("i", { class: n === GRAINS.length - 1 ? "turns" : "" });
    g.style.setProperty("--x", `${x}%`);
    g.style.setProperty("--y", `${y}%`);
    g.style.setProperty("--a", `${a}deg`);
    return g;
  });
  return h("div", { class: "hx-pic hx-rice", "aria-hidden": "true" }, rings(), h("div", { class: "hx-grains" }, grains), h("div", { class: "hx-bowl" }));
}

export function routerBlink() {
  return h("div", { class: "hx-pic hx-router", "aria-hidden": "true" }, rings(), h("div", { class: "hx-antennas" }, h("i"), h("i"), h("i")), h("div", { class: "hx-box" }, h("b"), h("b"), h("b", { class: "out" }), h("b")));
}

// The whole scene, on the record screen.
export function expectationsScene() {
  return h("section", { class: "card hx-scene" },
    h("h2", { class: "h2 hx-title" }, icon("priority_high"), t("Super high expectations", "要求超高")),
    h("p", { class: "hx-line" }, tt(EXPECTATIONS)),
    h("div", { class: "hx-two" },
      h("figure", {}, riceBowl(), h("figcaption", {}, h("b", {}, icon("cleaning_services", "sm"), t("Cleanliness", "清潔")), t("One grain turned around.", "調轉咗一粒米。"))),
      h("figure", {}, routerBlink(), h("figcaption", {}, h("b", {}, icon("router", "sm"), t("Router", "路由器")), t("One light out for 0.1 seconds.", "一粒燈熄咗 0.1 秒。")))));
}

// The small form every warning carries.
export const riceLine = () => h("p", { class: "hx-small" }, h("span", { class: "hx-grain", "aria-hidden": "true" }), h("span", {}, tt(EXPECTATIONS)));

// ---- the cleanliness check --------------------------------------------------------------------

export const CHECKS = [
  { id: "rice", icon: "rice_bowl", label: { en: "No grain of rice out of place", yue: "冇一粒米放錯位" } },
  { id: "table", icon: "table_restaurant", label: { en: "Table wiped", yue: "抹咗枱" } },
  { id: "cups", icon: "local_cafe", label: { en: "Cups away", yue: "杯放好咗" } },
  { id: "floor", icon: "water_drop", label: { en: "Floor dry", yue: "地下乾爽" } },
  { id: "shoes", icon: "steps", label: { en: "Shoes straight", yue: "鞋擺正咗" } },
  { id: "bin", icon: "delete", label: { en: "Bin emptied", yue: "倒咗垃圾" } },
];
const KEY = "mar.cleancheck";
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
// Kept in this browser for one day, then it starts again.
export function readChecks(text, day) {
  try {
    const saved = JSON.parse(text);
    return saved?.day === day && Array.isArray(saved.done) ? saved.done.filter((id) => CHECKS.some((c) => c.id === id)) : [];
  } catch {
    return [];
  }
}

export function cleanCheck() {
  let done = [];
  try { done = readChecks(localStorage.getItem(KEY), today()); } catch {}
  const status = h("p", { class: "hx-status", role: "status" });
  const card = h("section", { class: "card hx-clean" });
  const draw = () => {
    card.classList.toggle("shine", done.length === CHECKS.length);
    status.textContent = done.length === CHECKS.length ? t("Spotless. Not even a grain of rice.", "一塵不染，一粒米都冇。") : t(`${CHECKS.length - done.length} left before he sees it`, `佢見到之前仲有 ${CHECKS.length - done.length} 樣`);
  };
  card.append(
    h("h2", { class: "h2" }, icon("cleaning_services", "sm"), " ", t("Cleanliness check", "清潔檢查")),
    h("p", { class: "t2" }, t("Tick these before he sees it. Kept in this browser and cleared every day.", "佢見到之前剔晒佢。只存喺呢個瀏覽器，每日清一次。")),
    h("div", { class: "hx-checks" }, CHECKS.map((c) => h("label", {}, h("input", { type: "checkbox", checked: done.includes(c.id), onChange: (e) => {
      done = e.target.checked ? [...done, c.id] : done.filter((x) => x !== c.id);
      try { localStorage.setItem(KEY, JSON.stringify({ day: today(), done })); } catch {}
      draw();
    } }), icon(c.icon, "sm"), h("span", {}, tt(c.label))))),
    status);
  draw();
  return card;
}
