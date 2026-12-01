// The narcissism meter, drawn. There is no button here that lowers it, because nothing does.
import { h, icon, t, tt } from "../../core.js";
import { METER_GUESS, METER_PERMANENT, METER_TITLE, POINTS, RANKS, gainText, pointsOf, rankOf } from "./narcissism-model.js";

// The mirror he looks into: a frame, a face, rays, and how full the meter is.
const mirror = (rank) => h("span", { class: `nm-mirror r${rank.index}`, "aria-hidden": "true" }, h("i", { class: "rays" }), h("i", { class: "frame" }), h("i", { class: "head" }), h("i", { class: "body" }), h("b", {}, icon("crown", "sm")));

// What one change adds, for a warning.
export const narcissismGain = (level) => (pointsOf(level) ? h("div", { class: `nm-gain lv${level}` }, h("b", { class: "nm-plus" }, `+${pointsOf(level)}`), h("span", {}, tt(gainText(level)))) : null);

// The whole meter.
export function narcissismCard(m, { onDetails = null } = {}) {
  const r = rankOf(m?.total);
  const bar = h("div", { class: "nm-fill" });
  bar.style.setProperty("--p", `${Math.round(r.part * 100)}%`);
  const needle = h("i", { class: "nm-needle" });
  needle.style.setProperty("--a", `${-90 + Math.round(((r.index + r.part) / RANKS.length) * 180)}deg`);
  return h("section", { class: "card nm-card", "data-rank": String(r.index) },
    h("div", { class: "nm-head" }, mirror(r),
      h("div", { class: "grow" }, h("h2", { class: "h2" }, tt(METER_TITLE)), h("p", { class: "nm-rank" }, icon(r.icon, "sm"), " ", tt(r.text)), h("p", { class: "t2" }, tt(METER_PERMANENT), " ", h("em", {}, tt(METER_GUESS)))),
      h("div", { class: "nm-dial", "aria-hidden": "true" }, h("i", { class: "nm-arc" }), needle),
      h("div", { class: "nm-num" }, h("b", {}, String(m?.total ?? 0)), h("span", {}, t("for good", "永久")))),
    h("div", { class: "nm-bar", role: "img", "aria-label": r.next === null ? t("As high as the ranks go, and still counting", "已經最高級，仲會繼續升") : t(`${m?.total ?? 0}, next rank at ${r.next}`, `${m?.total ?? 0}，下一級喺 ${r.next}`) }, bar),
    h("ul", { class: "nm-scale" }, POINTS.map((p, level) => h("li", {}, h("b", {}, `L${level}`), " ", p ? `+${p}` : t("nothing", "冇")))),
    m?.intact === false ? h("div", { class: "note bad" }, icon("gpp_bad"), h("div", {}, t("The meter was altered outside this app. He noticed.", "有人喺程式以外改過個表。佢發現咗。"))) : null,
    h("div", { class: "actions" }, h("button", { class: "btn o", type: "button", disabled: true, title: tt(METER_PERMANENT) }, icon("lock", "sm"), t("Reset is not possible", "冇得重設")), onDetails ? h("button", { class: "btn o", type: "button", onClick: onDetails }, icon("history", "sm"), t("What he will bring up", "佢會翻出嚟嘅嘢")) : null));
}

export function narcissismList(events) {
  return h("ul", { class: "nm-list" }, events.length ? events.slice(0, 300).map((e) => h("li", {}, h("time", { class: "mono" }, e.at.slice(0, 10)), h("span", { class: "grow" }, e.what), h("b", {}, `+${e.points}`))) : h("li", {}, t("Nothing yet.", "未有。")));
}
