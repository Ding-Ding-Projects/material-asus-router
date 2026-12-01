// Before he finds out: router problems nobody looked at yet and settings that were played with
// past the household's limit. A line on every page while something is open, and the scene for the
// moment he finds out. What he says is made up; what is listed really is so.
import { narcissismCard, narcissismGain } from "../change-safety/narcissism.js";
import { pointsOf } from "../change-safety/narcissism-model.js";
import { record, loadRecord } from "../change-safety/record.js";
import { boardSource } from "../../line-map/board.js";
import { levelBadge } from "../change-safety/safety.js";

const ID = "found-out";
const API = "/api/safety/found-out";
const label = { en: "Before he finds out", yue: "趕喺佢發現之前" };
const lede = { en: "Router problems you may not know about, and settings that were played with. Better you than him.", yue: "你可能未知嘅路由器問題，同畀人玩過嘅設定。你搵到好過佢搵到。" };
export const SAYS = {
  bug: { en: "You did not even know? I had to find it MYSELF?", yue: "你連呢樣都唔知？要我自己搵出嚟？" },
  meddled: { en: "You touched it. You were told not to touch it. And you thought I would not notice.", yue: "你掂過。叫咗你唔好掂。你仲以為我唔會發現。" },
};
export const KIND = {
  bug: { icon: "bug_report", name: { en: "Router problem", yue: "路由器問題" } },
  meddled: { icon: "tune", name: { en: "Played with a setting", yue: "玩過設定" } },
};

const state = { view: null };
async function load(ctx) {
  try {
    state.view = await ctx.api.get(API);
  } catch {
    state.view = null;
  }
  ctx.bus.emit("found-out");
}

// A searchlight over the house, an eye that opens, and what it fell on.
function scene(ctx, item) {
  const { h, icon } = ctx;
  return h("div", { class: "fo-scene", "aria-hidden": "true" },
    h("div", { class: "fo-beam a" }), h("div", { class: "fo-beam b" }),
    h("div", { class: "fo-eye" }, h("i", { class: "lid" }), h("i", { class: "iris" })),
    h("div", { class: "fo-router" }, h("i"), h("i"), h("b"), h("span", {}, icon(KIND[item.kind].icon, "lg"))),
    h("div", { class: "fo-steps" }, Array.from({ length: 6 }, (_, i) => { const s = h("i"); s.style.setProperty("--i", String(i)); return s; })));
}

export function heFoundOut(ctx, item, { onDone } = {}) {
  const { h, icon, t, tt, api, toast, openDialog } = ctx;
  let said = "";
  let busy = false;
  const points = pointsOf(item.level) * (state.view?.times ?? 2);
  const dlg = openDialog((close) => [
    h("div", { class: "fo", role: "alertdialog", "aria-labelledby": "fo-title" },
      scene(ctx, item),
      h("div", { class: "fo-core" },
        h("h1", { id: "fo-title", class: "disp" }, t("HE FOUND OUT", "佢發現咗")),
        h("p", { class: "fo-what" }, levelBadge(item.level, { label: false }), " ", tt(item.title)),
        h("blockquote", {}, tt(SAYS[item.kind]), " ", h("em", {}, t("made up", "作嘅"))),
        h("p", { class: "fo-pts" }, h("b", { class: "nm-plus" }, `+${points}`), h("span", {}, t("twice the madness, because he found it first. For good.", "因為佢先發現，雙倍嬲。永久。"))),
        h("label", { class: "field" }, h("span", {}, t("What he said (optional)", "佢講過乜（可以唔填）")), h("input", { type: "text", maxlength: "300", onInput: (e) => (said = e.target.value) })),
        h("div", { class: "actions" },
          h("button", { class: "btn o fo-back", type: "button", onClick: () => close(false) }, t("Not yet, hurry", "未，快啲")),
          h("button", { class: "btn d", type: "button", onClick: async () => {
            if (busy) return;
            busy = true;
            try {
              state.view = await api.post(`${API}/${encodeURIComponent(item.id)}/found`, { said });
              await loadRecord();
              close(true);
              onDone?.();
            } catch (error) { busy = false; toast(error.message, "bad"); }
          } }, icon("gavel", "sm"), t("He found out. Put it on the record", "佢發現咗，記低"))))),
  ], { label: t("He found out", "佢發現咗") });
  dlg.sheet.classList.add("fo-sheet");
  return dlg.closed;
}

async function render(ctx) {
  const { h, icon, t, tt, api, toast, patch, bus, state: app } = ctx;
  if (app.me?.role !== "owner") return void ctx.root.append(ctx.page(label, lede, h("div", { class: "note" }, icon("lock"), t("Only the owner sees this list.", "只有擁有人睇到呢個名單。"))));
  const host = h("div", { class: "fo-list", "aria-busy": "true" }, h("p", { class: "muted" }, t("Looking at the router...", "睇緊路由器...")));
  const head = h("div", {});
  const draw = () => {
    const v = state.view;
    host.setAttribute("aria-busy", "false");
    if (!v) return patch(host, h("div", { class: "note bad" }, icon("error"), t("The list can not be read.", "讀唔到個名單。")));
    patch(head,
      h("section", { class: `card fo-hero ${v.open ? "open" : ""}` }, h("div", { class: "fo-eye small", "aria-hidden": "true" }, h("i", { class: "lid" }), h("i", { class: "iris" })),
        h("div", { class: "grow" }, h("h2", { class: "disp" }, v.open ? t(`${v.open} ${v.open === 1 ? "thing" : "things"} he could find`, `${v.open} 樣嘢佢可能會搵到`) : t("Nothing for him to find", "冇嘢畀佢搵到")),
          h("p", {}, v.readable ? t("Look at each one before he does. Once he finds it, it counts twice and never goes away.", "趕喺佢之前睇晒。佢一搵到就計雙倍，永遠唔走。") : t("The router can not be read right now, so problems may be missing from this list.", "而家讀唔到路由器，名單可能唔齊。"))),
        h("button", { class: "btn f", type: "button", onClick: () => load(ctx) }, icon("refresh", "sm"), t("Look again", "再睇"))));
    patch(host, ...(v.items.length ? v.items.map((i) => h("article", { class: `fo-item ${i.kind} ${i.foundAt ? "found" : i.knownAt ? "known" : "open"}` },
      h("span", { class: "fo-ic", "aria-hidden": "true" }, icon(KIND[i.kind].icon)),
      h("div", { class: "grow" }, h("p", { class: "t1" }, levelBadge(i.level, { label: false }), " ", tt(i.title)), h("p", { class: "t2" }, tt(i.why)), h("p", { class: "t2 mono" }, `${tt(KIND[i.kind].name)} · ${i.at.slice(0, 10)}`)),
      i.foundAt ? h("span", { class: "tag bad" }, icon("visibility", "sm"), t("He found out", "佢發現咗")) : h("div", { class: "fo-acts" },
        i.knownAt ? h("span", { class: "tag good" }, icon("check", "sm"), t("You know", "你知道")) : h("button", { class: "btn o sm", type: "button", onClick: async () => { try { state.view = await api.post(`${API}/${encodeURIComponent(i.id)}/know`, {}); bus.emit("found-out"); } catch (error) { toast(error.message, "bad"); } } }, icon("check", "sm"), t("I know now", "我知道喇")),
        i.kind === "bug" ? h("button", { class: "btn o sm", type: "button", onClick: () => ctx.navigate("slow-wifi") }, icon("build", "sm"), t("Fix it", "整返好")) : h("button", { class: "btn o sm", type: "button", onClick: () => ctx.navigate("history") }, icon("undo", "sm"), t("Change history", "改動記錄")),
        h("button", { class: "btn d sm", type: "button", onClick: () => heFoundOut(ctx, i, { onDone: () => bus.emit("found-out") }) }, icon("visibility", "sm"), t("He found out", "佢發現咗"))))) : [h("div", { class: "empty" }, icon("visibility_off", "lg"), t("No problems and no played-with settings. Stay quiet.", "冇問題，亦冇人玩過設定。保持安靜。"))]));
    patch(meter, narcissismCard(record.narcissism));
  };
  const meter = h("div", {});
  ctx.root.append(ctx.page(label, lede, head, h("section", { class: "card" }, host), meter, narcissismGain(2)));
  const off = bus.on("found-out", draw);
  await load(ctx);
  return () => off();
}

export default {
  id: ID,
  screens: [{ id: ID, group: { en: "Home", yue: "主頁" }, icon: "visibility", label, render }],
  commands: [{ id: "found-out.open", icon: "visibility", label: { en: "See what he could find out", yue: "睇下佢會發現啲乜" }, keywords: "brother found out bug problem setting secret 發現 問題", run: (ctx) => ctx.navigate(ID) }],
  // One line on every page while something is open, and one message for something new.
  overlays: [{ id: "found-out.strip", mount(ctx) {
    if (ctx.state.me?.role !== "owner") return undefined;
    const { h, icon, t, bus } = ctx;
    const open = () => state.view?.open ?? 0;
    const unboard = boardSource("found-out", () => open() === 0 ? [] : [{ id: "found-out", rank: 60, tone: "warn", flap: { en: `${open()} UNSEEN`, yue: `未睇 ${open()}` },
      el: h("button", { type: "button", class: "fo-strip", onClick: () => ctx.navigate(ID) }, icon("visibility", "sm"), h("span", { class: "grow" }, t(`${open()} ${open() === 1 ? "thing" : "things"} he could find out before you look`, `${open()} 樣嘢，你未睇，佢可能先發現`)), icon("chevron_right", "sm")) }]);
    let last = null;
    const draw = () => {
      if (last !== null && open() > last) ctx.toast(t("Something new he could find out. Look before he does.", "有新嘢佢可能會發現，快啲睇。"), "bad");
      last = open();
    };
    // The full map marks this station while something is open, and the record's while there is a war.
    (globalThis.marNav ??= {}).lineMapTrouble = () => [open() ? ID : null, ["war", "unreadable"].includes(record.standing.state) ? "brother-record" : null].filter(Boolean);
    const off = bus.on("found-out", draw);
    const look = () => { if (document.visibilityState !== "hidden") load(ctx); };
    // The first look waits, so opening the app stays quick.
    const first = setTimeout(look, 8000);
    const poll = setInterval(look, 10 * 60 * 1000);
    const changed = bus.on("changed", () => setTimeout(look, 4000));
    return () => { clearTimeout(first); clearInterval(poll); off(); changed(); unboard(); };
  } }],
};
