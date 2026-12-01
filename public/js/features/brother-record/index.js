// The permanent brother record: what went wrong at home, kept for good, with
// the past changes that may be brought up beside it. Nothing can be deleted;
// peace, notes and mistakes are added. The warnings read the same record.
import { levelBadge, refreshAllowance, reportIncident } from "../change-safety/safety.js";
import { STATE_ICON, dayOf, enoughLine, loadRecord, record, recordRow, standingText, whyLine } from "../change-safety/record.js";
import { narcissismCard, narcissismList } from "../change-safety/narcissism.js";
import { AREAS, areaOf, cleanCheck, expectationsScene } from "../change-safety/rice.js";
import { boardSource } from "../../line-map/board.js";
import { KINDS, localInput, timelineOf } from "./model.js";

const ID = "brother-record";
const label = { en: "Permanent brother record", yue: "兄弟永久記錄" };
const lede = { en: "0.1 seconds offline is enough for World War 3, and it stays here for good. Even the past is mentioned.", yue: "斷 0.1 秒就夠打第三次世界大戰，永久留喺度。連以前啲嘢都會翻出嚟講。" };

async function render(ctx) {
  const { api, h, icon, t, tt, toast, patch, openDialog, bus, state: app } = ctx;
  const owner = app.me?.role === "owner";
  if (!owner) {
    await loadRecord();
    ctx.root.append(ctx.page(label, lede, h("section", { class: "card br-hero", "data-state": record.standing.state }, h("span", { class: "br-seal", "aria-hidden": "true" }, icon(STATE_ICON[record.standing.state], "lg")), h("div", { class: "grow" }, h("h2", { class: "disp" }, tt(standingText(record.standing))), h("p", {}, t("What happened is for the owner only.", "發生咗乜只有擁有人先睇到。"))))));
    return undefined;
  }
  let view = await api.get("/api/safety/record");
  let meter = await api.get("/api/safety/narcissism").catch(() => null);
  const filter = { q: "", kind: "all" };
  const fail = (error) => toast(error.message, "bad");

  const hero = h("div", {});
  const list = h("div", { class: "br-list" });
  const found = h("p", { class: "muted", role: "status" });
  const search = h("input", { type: "search", id: "br-search", "aria-label": t("Search the record", "搵記錄"), placeholder: t("Search what happened, what was said or a date", "搵發生咗乜、講過乜或者日期"), onInput: (e) => { filter.q = e.target.value; drawList(); } });
  const kinds = h("div", { class: "seg", role: "radiogroup", "aria-label": t("What to show", "睇邊樣") });

  async function refresh(next) {
    view = next ?? (await api.get("/api/safety/record"));
    meter = await api.get("/api/safety/narcissism").catch(() => meter);
    await loadRecord();
    refreshAllowance();
    draw();
  }
  async function send(url, body, done) {
    try {
      await refresh(await api.post(url, body));
      if (done) toast(done);
      return true;
    } catch (error) {
      fail(error);
      return false;
    }
  }

  function drawHero() {
    const s = view.standing;
    const rule = s.cap === null
      ? view.settings.strict ? t("The household's own limit applies.", "用返屋企自己嘅限度。") : t("Strict rules are switched off.", "嚴格規則已經關咗。")
      : t(`Until this is over, a change may disturb the house up to Level ${s.cap}. More than that needs the owner and the keys. A change that waits until nobody is on the Wi-Fi is still allowed.`, `未完之前，改動最多只可以去到級數 ${s.cap}，再高要擁有人同鎖匙。等到冇人用 Wi-Fi 先做嘅改動仍然得。`);
    patch(hero,
      h("section", { class: "card br-hero", "data-state": s.state },
        h("span", { class: "br-seal", "aria-hidden": "true" }, icon(STATE_ICON[s.state], "lg")),
        h("div", { class: "grow" }, h("h2", { class: "disp" }, tt(standingText(s))), h("p", {}, rule), whyLine(true)),
        h("div", { class: "br-num" }, h("b", {}, String(s.total)), h("span", {}, t("on record", "單喺記錄")))),
      view.intact ? null : h("div", { class: "note bad" }, icon("gpp_bad"), h("div", {}, t("The record was altered outside this app: a line does not match the one before it. What is shown may not be everything.", "有人喺程式以外改過記錄：有一行同前一行對唔上，所以見到嘅可能唔齊。"))),
      h("div", { class: "actions br-actions" },
        h("button", { class: "btn f", onClick: () => addDialog() }, icon("gavel", "sm"), t("Put something on the record", "記低一單")),
        h("a", { class: "btn o", href: "/api/safety/record/export?format=json" }, icon("download", "sm"), "JSON"),
        h("a", { class: "btn o", href: "/api/safety/record/export?format=csv" }, icon("download", "sm"), "CSV")));
  }

  const meterHost = h("div", {});
  function drawMeter() {
    if (!meter) return patch(meterHost, h("div", { class: "note bad" }, icon("error"), h("div", {}, t("The narcissism meter can not be read.", "讀唔到自戀表。"))));
    patch(meterHost, narcissismCard(meter, { onDetails: () => openDialog((close) => [
      h("h2", { class: "h2" }, t("What he will bring up", "佢會翻出嚟嘅嘢")),
      h("p", {}, t(`${meter.count} things since ${meter.since ? dayOf(meter.since) : "today"}, ${meter.total} in total. None of it ever goes away.`, `由 ${meter.since ? dayOf(meter.since) : "今日"} 到而家 ${meter.count} 件，合共 ${meter.total}。永遠唔會走。`)),
      narcissismList(meter.events),
      h("div", { class: "actions" }, h("button", { class: "btn f", onClick: () => close(true) }, t("Close", "關閉"))),
    ], { label: t("What he will bring up", "佢會翻出嚟嘅嘢") }) }));
  }

  function drawList() {
    patch(kinds, ...KINDS.map(([id, text]) => h("button", { role: "radio", "aria-checked": String(filter.kind === id), class: filter.kind === id ? "on" : "", onClick: () => { filter.kind = id; drawList(); } }, tt(text))));
    const rx = globalThis.marNav?.regex;
    const st = rx?.stateOf?.(search);
    let match = null;
    if (filter.q && st?.mode === "regex") {
      const m = rx.matcherFor(search);
      if (m.error) { patch(list); found.textContent = tt(m.error); return; }
      match = (text) => m.test(text);
    }
    const rows = timelineOf(view, { kind: filter.kind, q: filter.q, match });
    found.textContent = filter.q ? t(`${rows.length} found`, `搵到 ${rows.length} 項`) : t(`${rows.length} ${rows.length === 1 ? "entry" : "entries"}`, `${rows.length} 項`);
    patch(list, ...(rows.length ? rows.slice(0, 300).map(rowEl) : [h("div", { class: "empty" }, icon("history_edu", "lg"), filter.q || filter.kind !== "all" ? t("Nothing found.", "搵唔到。") : t("The record is empty. Keep it that way.", "記錄係空白，保持落去。"))]));
  }

  function rowEl(r) {
    const incident = r.kind === "incident";
    return h("article", { class: `br-row ${r.kind} ${r.mistakeAt ? "mistake" : ""} ${incident && !r.peaceAt && !r.mistakeAt ? "open" : ""}` },
      h("div", { class: "br-when" }, h("time", {}, dayOf(r.at)), levelBadge(r.level, { label: false }), h("span", { class: "br-area" }, icon(areaOf(r.area).icon, "sm"), tt(areaOf(r.area).label))),
      h("div", { class: "grow" },
        h("p", { class: "t1" }, r.text),
        r.said ? h("p", { class: "br-said" }, `"${r.said}"`) : null,
        (r.notes ?? []).map((n) => h("p", { class: "t2" }, icon("sticky_note_2", "sm"), ` ${dayOf(n.at)}: ${n.text}`)),
        incident
          ? h("div", { class: "br-row-actions" },
              r.mistakeAt ? null : r.peaceAt ? h("span", { class: "tag good" }, icon("handshake", "sm"), t(`Peace since ${dayOf(r.peaceAt)}`, `${dayOf(r.peaceAt)} 和解`)) : h("button", { class: "btn f sm", onClick: () => send(`/api/safety/record/incidents/${r.id}/peace`, {}, t("Peace. It stays on the record.", "和解咗，但係會留喺記錄。")) }, icon("handshake", "sm"), t("We made peace", "和解咗")),
              h("button", { class: "btn o sm", onClick: () => noteDialog(r) }, icon("edit_note", "sm"), t("Add a note", "加註")),
              r.mistakeAt ? h("span", { class: "tag" }, t("Marked as a mistake, never mentioned", "已標記搞錯，唔會再提")) : h("button", { class: "btn o sm", onClick: () => mistakeDialog(r) }, t("This was a mistake", "搞錯咗")))
          : null),
      h("em", { class: "br-stamp" }, incident ? t("really happened", "真係發生過") : t("he may bring this up", "佢可能會提")));
  }

  function addDialog(draft = {}) {
    const input = { at: localInput(new Date()), level: draft.level ?? 2, area: draft.area ?? "router", what: draft.what ?? "", said: "", keys: draft.keys ?? [] };
    const dlg = openDialog((close, draw) => [
      h("h2", { class: "h2" }, t("Put something on the record", "記低一單")),
      h("div", { class: "note warn" }, icon("gavel"), h("div", {}, t("This can not be deleted. You can make peace, add a note or mark it as a mistake later.", "呢個刪唔到。之後可以和解、加註或者標記搞錯。"))),
      h("label", { class: "field" }, h("span", {}, t("When it happened", "幾時發生")), h("input", { type: "datetime-local", value: input.at, max: localInput(new Date()), onInput: (e) => (input.at = e.target.value) })),
      h("div", { class: "field" }, h("span", {}, t("How bad it was", "有幾大鑊")), h("div", { class: "seg br-levels", role: "radiogroup", "aria-label": t("How bad it was", "有幾大鑊") }, [0, 1, 2, 3, 4].map((n) => h("button", { type: "button", role: "radio", "aria-checked": String(input.level === n), class: input.level === n ? "on" : "", onClick: () => { input.level = n; draw(); } }, levelBadge(n, { label: false }))))),
      h("div", { class: "field" }, h("span", {}, t("About", "關於")), h("div", { class: "seg", role: "radiogroup", "aria-label": t("About", "關於") }, AREAS.map((a) => h("button", { type: "button", role: "radio", "aria-checked": String(input.area === a.id), class: input.area === a.id ? "on" : "", onClick: () => { input.area = a.id; draw(); } }, icon(a.icon, "sm"), tt(a.label))))),
      h("label", { class: "field" }, h("span", {}, t("What happened", "發生咗乜")), h("textarea", { rows: "3", maxlength: "300", value: input.what, onInput: (e) => (input.what = e.target.value) })),
      h("label", { class: "field" }, h("span", {}, t("What he said (optional)", "佢講過乜（可以唔填）")), h("input", { type: "text", maxlength: "300", value: input.said, onInput: (e) => (input.said = e.target.value) })),
      input.keys.length ? h("p", { class: "t2" }, icon("link", "sm"), " ", t("About: ", "關於："), h("span", { class: "mono" }, input.keys.join(", "))) : null,
      h("div", { class: "actions" }, h("button", { class: "btn o", onClick: () => close(null) }, t("Cancel", "取消")),
        h("button", { class: "btn d", onClick: async () => {
          const ok = await send("/api/safety/record/incidents", { ...input, at: new Date(input.at).toISOString() }, t("It is on the record for good.", "已經永久記低。"));
          if (ok) close(true);
        } }, icon("gavel", "sm"), t("Put it on the record", "永久記低"))),
    ], { label: t("Put something on the record", "記低一單") });
    return dlg.closed;
  }

  function noteDialog(r) {
    let text = "";
    openDialog((close) => [
      h("h2", { class: "h2" }, t("Add a note", "加註")),
      h("label", { class: "field" }, h("span", {}, t("Note", "註")), h("textarea", { rows: "3", maxlength: "300", onInput: (e) => (text = e.target.value) })),
      h("div", { class: "actions" }, h("button", { class: "btn o", onClick: () => close(null) }, t("Cancel", "取消")), h("button", { class: "btn f", onClick: async () => { if (await send(`/api/safety/record/incidents/${r.id}/note`, { text })) close(true); } }, t("Add", "加"))),
    ], { label: t("Add a note", "加註") });
  }

  async function mistakeDialog(r) {
    const yes = await ctx.confirmDialog({ title: t("Mark as a mistake?", "標記搞錯？"), body: t("It stays here struck through, and no warning mentions it again. This can not be taken back.", "會劃咗留喺度，警告唔會再提。呢個收唔返。"), confirm: t("It was a mistake", "搞錯咗"), danger: true });
    if (yes) send(`/api/safety/record/incidents/${r.id}/mistake`, {});
  }

  function settingsCard() {
    const save = (body) => api.post("/api/safety/record/settings", body).then(() => refresh()).catch(fail);
    const s = view.settings;
    const strictName = t("Be strict after an incident", "出事之後嚴格啲");
    return h("section", { class: "card" }, h("h2", { class: "h2" }, t("Warnings", "警告")),
      h("div", { class: "row" }, h("div", { class: "grow" }, h("b", {}, t("How many warnings", "幾多警告")), h("div", { class: "t2" }, t("Lots: even a small blip asks first. Less: only Level 2 and up.", "多：閃一閃都先問。少：第 2 級或以上先問。"))),
        h("div", { class: "seg", role: "radiogroup", "aria-label": t("How many warnings", "幾多警告") }, [["lots", t("Lots", "多")], ["some", t("Less", "少")]].map(([id, text]) => h("button", { role: "radio", "aria-checked": String(s.warnings === id), class: s.warnings === id ? "on" : "", onClick: () => save({ warnings: id }) }, text)))),
      h("div", { class: "row" }, h("div", { class: "grow" }, h("b", {}, strictName), h("div", { class: "t2" }, t("Level 0 while there is a war, Level 1 for a while after peace.", "開戰期間級數 0，和解之後一段時間級數 1。"))), h("button", { class: "sw", role: "switch", "aria-checked": String(s.strict), "aria-label": strictName, onClick: () => save({ strict: !s.strict }) }, h("i"))),
      h("label", { class: "row" }, h("span", { class: "grow" }, h("b", {}, t("Days of strictness after peace", "和解之後嚴格幾多日"))), h("input", { type: "number", class: "field br-days", min: "0", max: "365", value: String(s.strictDays), onChange: (e) => save({ strictDays: Number(e.target.value) }) })),
      h("ul", { class: "br-lines" }, [1, 2, 3, 4].map((n) => h("li", {}, levelBadge(n, { label: false }), " ", tt(enoughLine(n, view.standing.state))))));
  }
  const settingsHost = h("div", {});
  function draw() {
    drawHero();
    drawMeter();
    drawList();
    patch(settingsHost, settingsCard());
  }
  ctx.root.append(ctx.page(label, lede, hero, meterHost, expectationsScene(),
    h("section", { class: "card" }, h("div", { class: "br-tools" }, h("label", { class: "search" }, icon("search"), search), kinds), found, list), cleanCheck(), settingsHost));
  draw();

  const takeDraft = () => {
    const draft = reportIncident.draft;
    reportIncident.draft = null;
    if (draft) addDialog(draft);
  };
  takeDraft();
  const offs = [bus.on("record:draft", () => queueMicrotask(takeDraft)), bus.on("changed", () => refresh().catch(() => {}))];
  return () => offs.forEach((f) => f());
}

export default {
  id: ID,
  screens: [{ id: ID, group: { en: "Home", yue: "主頁" }, icon: "gavel", label, render }],
  commands: [
    { id: "brother-record.open", icon: "gavel", label: { en: "Open the permanent brother record", yue: "打開兄弟永久記錄" }, keywords: "brother record war peace incident past 兄弟 記錄 開戰 和解", run: (ctx) => ctx.navigate(ID) },
    { id: "brother-record.add", icon: "gavel", label: { en: "Put something on the brother record", yue: "喺兄弟記錄記低一單" }, keywords: "incident war record 出事 記低", run: () => reportIncident({}) },
  ],
  // The line under the top bar, on every screen.
  overlays: [{ id: "brother-record.strip", mount(ctx) {
    const unboard = boardSource("record", () => [recordRow(() => ctx.navigate(ID))]);
    loadRecord();
    const poll = setInterval(loadRecord, 60000);
    const off = ctx.bus.on("changed", loadRecord);
    return () => { clearInterval(poll); off(); unboard(); };
  } }],
};
