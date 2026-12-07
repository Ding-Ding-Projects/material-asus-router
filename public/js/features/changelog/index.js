// The changelog viewer: every release with its version, date, categorised
// changes and full commit SHA as a link that is checked against GitHub when
// the computer is online. Each change is dated by its commit. A calendar picks
// days with ranges, single or several days, whole weeks or months, weekdays,
// an exclude switch and ready-made ranges; typed dates, categories and a regex
// search compose with it, and the filtered view can be copied or saved as
// Markdown with its range, selection and SHAs.
import { markdownView } from "../../markdown-view.js";
import {
  addDays, addMonths, describe, dayMatches, endOfMonth, endOfWeek, isFiltering, isoWeek, monthGrid, monthOf,
  orderRange, presets, startOfMonth, startOfWeek, todayIso, weekdayNames,
} from "./calendar.js";

const label = { en: "Changelog", yue: "更新記錄" };
const group = { en: "Help", yue: "幫助" };
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

async function render(ctx) {
  const { api, h, icon, t, toast } = ctx;
  const today = todayIso();
  const view = {
    from: "", to: "", days: new Set(), weekdays: new Set(), exclude: false,
    q: "", regex: false, categories: new Set(), dateBy: "commit", mode: "range",
    month: startOfMonth(today), focus: today, anchor: "", drag: null,
    all: null, errors: [], error: "", verified: new Map(),
  };
  const list = h("div", { class: "cl-list" });
  const summary = h("p", { class: "muted", role: "status" });
  const dateError = h("p", { class: "cl-error", role: "alert" });
  const calBox = h("div", { class: "cl-calwrap" });
  const chipBox = h("div", { class: "cl-chips" });
  const selLine = h("p", { class: "cl-selline", "aria-live": "polite" });

  // The typed dates stay; they and the calendar edit the same range.
  const typed = {};
  const dateInput = (key, name) => {
    typed[key] = h("input", { class: "field", inputmode: "numeric", maxlength: "10", placeholder: "2026-11-25", "aria-label": name, onInput: (e) => { view[key] = e.target.value.trim(); view.days.clear(); validate(); } });
    const pick = h("input", { class: "cl-cal", type: "date", "aria-label": `${name} (${t("calendar", "日曆")})`, onChange: (e) => { view[key] = e.target.value; typed[key].value = e.target.value; if (e.target.value) view.month = startOfMonth(e.target.value); validate(); } });
    typed[`${key}Pick`] = pick;
    return h("div", { class: "cl-date" }, h("span", {}, name), h("div", { class: "cl-datebox" }, typed[key], pick));
  };
  const syncTyped = () => {
    for (const key of ["from", "to"]) {
      if (typed[key] && document.activeElement !== typed[key]) typed[key].value = view[key];
      if (typed[`${key}Pick`]) typed[`${key}Pick`].value = /^\d{4}-\d{2}-\d{2}$/.test(view[key]) ? view[key] : "";
    }
  };

  // The server checks typed dates and explains a part date or a backwards range.
  let checking = 0;
  async function validate() {
    const mine = ++checking;
    const params = new URLSearchParams({ from: view.from, to: view.to });
    const res = await api.get(`/api/x/changelog/releases?${params}`);
    if (mine !== checking) return;
    view.errors = res.errors ?? [];
    paint();
  }

  const dayOf = (r, x) => (view.dateBy === "release" ? r.date : x.date ?? r.date);

  function searchTest() {
    view.error = "";
    if (!view.q) return () => true;
    if (!view.regex) return (text) => text.toLowerCase().includes(view.q.toLowerCase());
    if (view.q.length > 120) return (view.error = t("Use 120 characters or fewer.", "請用 120 個字元或以下。")), null;
    try {
      const re = new RegExp(view.q, "i");
      return (text) => re.test(text);
    } catch (error) {
      return (view.error = error.message), null;
    }
  }

  // Changes that pass the search and the category chips, before any date filter.
  function candidates() {
    const data = view.all;
    if (!data?.present) return [];
    const ok = searchTest();
    if (!ok) return [];
    return data.releases.map((r) => ({ ...r, categories: r.categories.filter((c) => !view.categories.size || view.categories.has(c.name)).map((c) => ({ ...c, changes: c.changes.filter((x) => ok(`${r.version} ${c.name} ${x.text} ${x.shas.join(" ")}`)) })).filter((c) => c.changes.length) })).filter((r) => r.categories.length);
  }

  function matches() {
    if (view.errors.length) return [];
    return candidates().map((r) => ({ ...r, categories: r.categories.map((c) => ({ ...c, changes: c.changes.filter((x) => dayMatches(view, dayOf(r, x))) })).filter((c) => c.changes.length) })).filter((r) => r.categories.length);
  }

  function countsByDay() {
    const counts = new Map();
    for (const r of candidates()) for (const c of r.categories) for (const x of c.changes) { const d = dayOf(r, x); counts.set(d, (counts.get(d) ?? 0) + 1); }
    return counts;
  }

  // Selecting days.
  function setRange(a, b) {
    [view.from, view.to] = orderRange(a, b);
    view.days.clear();
    view.errors = [];
  }
  function toggleDay(day) {
    if (view.days.has(day)) view.days.delete(day);
    else view.days.add(day);
    view.from = view.to = "";
    view.errors = [];
  }
  function pickDay(day, { shift = false, toggle = false } = {}) {
    view.focus = day;
    if (monthOf(day) !== monthOf(view.month)) view.month = startOfMonth(day);
    if (toggle || view.mode === "days") toggleDay(day);
    else if (shift && view.anchor) setRange(view.anchor, day);
    else if (view.mode === "week") setRange(startOfWeek(day), endOfWeek(day));
    else if (view.mode === "month") setRange(startOfMonth(day), endOfMonth(day));
    else if (view.anchor && view.from === view.anchor && view.to === view.anchor && day !== view.anchor) setRange(view.anchor, day);
    else setRange(day, day);
    if (!shift && !toggle) view.anchor = day;
    commit();
  }
  function clearDates() {
    view.from = view.to = "";
    view.days.clear();
    view.weekdays.clear();
    view.exclude = false;
    view.anchor = "";
    view.errors = [];
    commit();
  }
  function commit() {
    syncTyped();
    paint();
    if (view.from || view.to) validate();
  }

  function jumpToChange(direction) {
    const days = [...countsByDay().keys()].sort();
    const next = direction > 0 ? days.find((d) => d > view.focus) : days.reverse().find((d) => d < view.focus);
    if (!next) return toast(t("No more days with changes that way.", "嗰個方向冇其他有更新嘅日子。"));
    view.focus = next;
    view.month = startOfMonth(next);
    paint(true);
  }

  const monthName = (m) => t(`${MONTHS[Number(m.slice(5, 7)) - 1]} ${m.slice(0, 4)}`, `${m.slice(0, 4)}年${Number(m.slice(5, 7))}月`);
  const longDay = (d) => t(`${Number(d.slice(8))} ${MONTHS[Number(d.slice(5, 7)) - 1]} ${d.slice(0, 4)}`, `${d.slice(0, 4)}年${Number(d.slice(5, 7))}月${Number(d.slice(8))}日`);

  function onGridKey(e) {
    const steps = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    let next = null;
    if (steps[e.key]) next = addDays(view.focus, steps[e.key]);
    else if (e.key === "PageUp") next = addMonths(view.focus, e.shiftKey ? -12 : -1);
    else if (e.key === "PageDown") next = addMonths(view.focus, e.shiftKey ? 12 : 1);
    else if (e.key === "Home") next = startOfWeek(view.focus);
    else if (e.key === "End") next = endOfWeek(view.focus);
    else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      return pickDay(view.focus, { shift: e.shiftKey, toggle: e.ctrlKey || e.metaKey });
    } else if (e.key === "Escape") return clearDates();
    if (!next) return;
    e.preventDefault();
    view.focus = next;
    view.month = startOfMonth(next);
    if (e.shiftKey && steps[e.key] && view.anchor) setRange(view.anchor, next);
    if (e.shiftKey && steps[e.key]) syncTyped();
    paint(true);
  }

  function calendar() {
    const counts = countsByDay();
    const max = Math.max(1, ...counts.values());
    const names = weekdayNames(ctx.getLang?.() === "yue" ? "yue" : "en");
    const years = new Set([today.slice(0, 4), view.month.slice(0, 4)]);
    for (const d of counts.keys()) years.add(d.slice(0, 4));
    const yearList = [...years].sort();
    const nav = (iconName, title, onClick) => h("button", { class: "btn icon sm o", type: "button", title, "aria-label": title, onClick }, icon(iconName, "sm"));
    const moveMonth = (n) => { view.month = addMonths(view.month, n); view.focus = monthOf(view.focus) === monthOf(view.month) ? view.focus : view.month; paint(); };

    const head = h("div", { class: "cl-calhead" },
      nav("keyboard_double_arrow_left", t("Previous year", "上一年"), () => moveMonth(-12)),
      nav("chevron_left", t("Previous month", "上個月"), () => moveMonth(-1)),
      h("button", { class: "btn t sm cl-monthbtn", type: "button", title: t("Select the whole month", "揀成個月"), onClick: () => { setRange(startOfMonth(view.month), endOfMonth(view.month)); commit(); } }, monthName(view.month)),
      nav("chevron_right", t("Next month", "下個月"), () => moveMonth(1)),
      nav("keyboard_double_arrow_right", t("Next year", "下一年"), () => moveMonth(12)),
      h("select", { class: "field cl-sel", "aria-label": t("Month", "月份"), onChange: (e) => { view.month = `${view.month.slice(0, 4)}-${e.target.value}-01`; paint(); } }, MONTHS.map((m, i) => { const v = String(i + 1).padStart(2, "0"); return h("option", { value: v, ...(v === view.month.slice(5, 7) ? { selected: true } : {}) }, t(m, `${i + 1}月`)); })),
      h("select", { class: "field cl-sel", "aria-label": t("Year", "年份"), onChange: (e) => { view.month = `${e.target.value}-${view.month.slice(5, 7)}-01`; paint(); } }, yearList.map((y) => h("option", { value: y, ...(y === view.month.slice(0, 4) ? { selected: true } : {}) }, y))),
      h("button", { class: "btn o sm", type: "button", onClick: () => { view.month = startOfMonth(today); view.focus = today; paint(true); } }, icon("today", "sm"), t("Today", "今日")),
      nav("first_page", t("Previous day with changes", "上一個有更新嘅日子"), () => jumpToChange(-1)),
      nav("last_page", t("Next day with changes", "下一個有更新嘅日子"), () => jumpToChange(1)));

    const weekdayRow = h("div", { class: "cl-row cl-wdrow", role: "row" },
      h("span", { class: "cl-wk muted", role: "columnheader", title: t("Week number", "第幾個星期") }, t("Wk", "週")),
      names.map((n, i) => h("button", { type: "button", role: "columnheader", class: `cl-wd${view.weekdays.has(i) ? " on" : ""}`, "aria-pressed": String(view.weekdays.has(i)), title: t("Only show this weekday (press again to stop)", "只顯示呢個星期幾（再撳取消）"), onClick: () => { if (view.weekdays.has(i)) view.weekdays.delete(i); else view.weekdays.add(i); commit(); } }, n)));

    const rows = monthGrid(view.month).map((week) => h("div", { class: "cl-row", role: "row" },
      h("button", { type: "button", class: "cl-wk", role: "rowheader", title: t("Select this week", "揀呢個星期"), "aria-label": t(`Week ${isoWeek(week[0])}, select it`, `第 ${isoWeek(week[0])} 週，揀佢`), onClick: () => { setRange(week[0], week[6]); commit(); } }, String(isoWeek(week[0]))),
      week.map((d) => {
        const n = counts.get(d) ?? 0;
        const inRange = view.from && view.to && d >= view.from && d <= view.to;
        const picked = view.days.has(d);
        const showing = isFiltering(view) && dayMatches(view, d);
        const cls = ["cl-day", monthOf(d) !== monthOf(view.month) && "out", d === today && "today", n && "has", inRange && "range", d === view.from && "start", d === view.to && "end", picked && (view.exclude ? "excluded" : "picked"), showing && "match"].filter(Boolean).join(" ");
        const words = [longDay(d), n ? t(`${n} changes`, `${n} 項更新`) : t("no changes", "冇更新"), (inRange || (picked && !view.exclude)) && t("selected", "已揀"), picked && view.exclude && t("left out", "已排除"), d === today && t("today", "今日")].filter(Boolean).join(", ");
        return h("button", {
          type: "button", role: "gridcell", class: cls, "data-day": d, tabindex: d === view.focus ? "0" : "-1",
          "aria-label": words, "aria-selected": String(Boolean(inRange || picked)),
          style: n ? `--heat:${(0.25 + 0.75 * (n / max)).toFixed(2)}` : "",
          onFocus: () => { view.focus = d; },
          onClick: (e) => { if (view.drag?.moved) return; pickDay(d, { shift: e.shiftKey, toggle: e.ctrlKey || e.metaKey }); },
          onPointerdown: (e) => { if (e.button === 0 && !e.shiftKey && !e.ctrlKey && !e.metaKey && view.mode === "range") view.drag = { start: d, moved: false }; },
          onPointerenter: () => { if (view.drag && (view.drag.moved || d !== view.drag.start)) { view.drag.moved = true; view.anchor = view.drag.start; view.focus = d; setRange(view.drag.start, d); syncTyped(); paint(true); } },
        }, h("span", { class: "cl-dn" }, String(Number(d.slice(8)))), n ? h("span", { class: "cl-count" }, String(n)) : "");
      })));

    // A strip of the twelve months of the shown year, with their change counts.
    const year = view.month.slice(0, 4);
    const strip = h("div", { class: "cl-strip", "aria-label": t(`Months of ${year}`, `${year}年各月`) }, MONTHS.map((m, i) => {
      const key = `${year}-${String(i + 1).padStart(2, "0")}`;
      let n = 0;
      for (const [d, c] of counts) if (d.startsWith(key)) n += c;
      return h("button", { type: "button", class: `chip${key === monthOf(view.month) ? " on" : ""}`, title: t("Go to this month; Shift selects from the shown month to this one", "去呢個月；Shift 由而家顯示嘅月揀到呢個月"),
        onClick: (e) => { if (e.shiftKey) { const [a, b] = orderRange(`${key}-01`, view.month); setRange(startOfMonth(a), endOfMonth(b)); view.month = `${key}-01`; commit(); } else { view.month = `${key}-01`; paint(); } } },
        t(m.slice(0, 3), `${i + 1}月`), n ? h("span", { class: "cl-mcount" }, String(n)) : "");
    }));

    const grid = h("div", { class: "cl-grid", role: "grid", "aria-label": t(`Calendar, ${MONTHS[Number(view.month.slice(5, 7)) - 1]} ${year}`, `日曆，${year}年${Number(view.month.slice(5, 7))}月`), onKeydown: onGridKey }, weekdayRow, rows);
    return [head, strip, grid];
  }

  function chips() {
    const seg = (items, value, onPick, name) => h("div", { class: "seg", role: "radiogroup", "aria-label": name }, items.map(([id, en, yue]) => h("button", { type: "button", role: "radio", "aria-checked": String(value === id), class: value === id ? "on" : "", onClick: () => onPick(id) }, t(en, yue))));
    const kinds = [...new Set((view.all?.releases ?? []).flatMap((r) => r.categories.map((c) => c.name)))];
    return [
      h("div", { class: "cl-chiprow" },
        h("span", { class: "k" }, t("Clicking a day", "撳一日")),
        seg([["range", "Picks a range", "揀範圍"], ["days", "Adds or removes days", "加減日子"], ["week", "Picks its week", "揀成個星期"], ["month", "Picks its month", "揀成個月"]], view.mode, (id) => { view.mode = id; paint(); }, t("What clicking a day does", "撳一日會做咩"))),
      h("div", { class: "cl-chiprow" },
        h("span", { class: "k" }, t("Date each change by", "每項更新用邊個日期")),
        seg([["commit", "Its commit", "佢嘅 commit"], ["release", "Its release", "佢嘅版本"]], view.dateBy, (id) => { view.dateBy = id; paint(); }, t("Date each change by", "每項更新用邊個日期"))),
      h("div", { class: "cl-chiprow", role: "group", "aria-label": t("Ready-made ranges", "預設範圍") },
        h("span", { class: "k" }, t("Ranges", "範圍")),
        presets(today).map((p) => h("button", { type: "button", class: `chip${view.from === p.from && view.to === p.to && !view.days.size ? " on" : ""}`, onClick: () => { setRange(p.from, p.to); view.month = startOfMonth(p.to); view.focus = p.to; commit(); } }, t(p.en, p.yue))),
        h("button", { type: "button", class: "chip", onClick: () => { const days = [...countsByDay().keys()].sort(); if (!days.length) return; setRange(days[0], days.at(-1)); view.month = startOfMonth(days.at(-1)); commit(); } }, t("Every day with changes", "所有有更新嘅日子"))),
      h("div", { class: "cl-chiprow", role: "group", "aria-label": t("Weekdays", "星期幾") },
        h("span", { class: "k" }, t("Weekdays", "星期幾")),
        h("button", { type: "button", class: `chip${[0, 1, 2, 3, 4].every((d) => view.weekdays.has(d)) && view.weekdays.size === 5 ? " on" : ""}`, onClick: () => { view.weekdays = new Set([0, 1, 2, 3, 4]); commit(); } }, t("Monday to Friday", "星期一至五")),
        h("button", { type: "button", class: `chip${view.weekdays.size === 2 && view.weekdays.has(5) && view.weekdays.has(6) ? " on" : ""}`, onClick: () => { view.weekdays = new Set([5, 6]); commit(); } }, t("Weekends", "週末")),
        h("button", { type: "button", class: "chip", onClick: () => { view.weekdays.clear(); commit(); } }, t("Any day", "任何一日"))),
      h("div", { class: "cl-chiprow" },
        h("label", { class: "cl-rx" }, h("input", { type: "checkbox", checked: view.exclude, onChange: (e) => { view.exclude = e.target.checked; commit(); } }), t("Leave the picked days out instead", "改為排除揀咗嘅日子")),
        h("button", { type: "button", class: "btn o sm", onClick: clearDates, disabled: !isFiltering(view) }, icon("event_busy", "sm"), t("Clear dates", "清除日期"))),
      kinds.length > 1 ? h("div", { class: "cl-chiprow", role: "group", "aria-label": t("Kinds of change", "更新類別") },
        h("span", { class: "k" }, t("Kinds", "類別")),
        kinds.map((c) => h("button", { type: "button", class: `chip${view.categories.has(c) ? " on" : ""}`, "aria-pressed": String(view.categories.has(c)), onClick: () => { if (view.categories.has(c)) view.categories.delete(c); else view.categories.add(c); paint(); } }, c))) : "",
    ];
  }

  const shortSha = (s) => s.slice(0, 7);
  async function verify(sha, badge) {
    if (!view.verified.has(sha)) {
      try {
        view.verified.set(sha, (await api.get(`/api/x/changelog/verify?sha=${sha}`)).state);
      } catch {
        view.verified.set(sha, "unverified");
      }
    }
    const state = view.verified.get(sha);
    badge.className = `tag ${state === "verified" ? "good" : state === "not-found" ? "bad" : "warn"}`;
    badge.textContent = state === "verified" ? t("on GitHub", "喺 GitHub") : state === "not-found" ? t("not found on GitHub", "GitHub 搵唔到") : t("not checked (offline?)", "未檢查（離線？）");
  }

  function paint(refocus = false) {
    const data = view.all;
    const err = view.errors[0];
    dateError.textContent = err ? err.message : "";
    if (!data?.present) {
      summary.textContent = "";
      return list.replaceChildren(h("div", { class: "empty" }, icon("history_edu", "lg"), t("CHANGELOG.md was not found next to the app, so there is nothing to show.", "喺程式旁邊搵唔到 CHANGELOG.md，所以冇嘢可以顯示。")));
    }
    ctx.patch(calBox, ...calendar());
    ctx.patch(chipBox, ...chips());
    if (refocus) calBox.querySelector(`[data-day="${view.focus}"]`)?.focus();
    selLine.textContent = isFiltering(view) ? t(`Showing changes ${describe(view)}.`, `顯示：${describe(view)}。`) : t("No date filter: every day is shown.", "冇日期篩選：顯示所有日子。");
    const rows = matches();
    const count = rows.reduce((n, r) => n + r.categories.reduce((m, c) => m + c.changes.length, 0), 0);
    summary.textContent = view.error || (err ? "" : t(`${rows.length} releases, ${count} changes shown.`, `顯示 ${rows.length} 個版本、${count} 項更新。`));
    list.replaceChildren(...(rows.length ? rows.map((r) => h("section", { class: "card" },
      h("div", { class: "cl-head" }, h("h2", { class: "h2" }, r.version), h("span", { class: "muted" }, r.date)),
      r.categories.map((c) => h("div", {}, h("div", { class: "k" }, c.name), h("ul", { class: "cl-changes" }, c.changes.map((x) => h("li", {}, markdownView(x.text, { label: t("Change", "改動") }), h("span", { class: "cl-when muted", title: x.dateSource === "commit" ? t("Date of the commit", "commit 嘅日期") : t("No commit date is known, so this is the release date", "唔知 commit 日期，所以用版本日期") }, " ", dayOf(r, x)), x.shas.map((sha) => { const badge = h("span", { class: "tag" }, "..."); verify(sha, badge); return h("span", { class: "cl-ref" }, " ", h("a", { href: `https://github.com/${data.repo}/commit/${sha}`, target: "_blank", rel: "noopener noreferrer", title: sha }, shortSha(sha)), " ", badge); })))))))) : err ? [] : [h("div", { class: "empty" }, icon("search_off", "lg"), t("No change matches.", "冇符合嘅更新。"))]));
  }

  function asMarkdown() {
    const rows = matches();
    const range = `${view.from || "start"} to ${view.to || "now"}`;
    const extra = [view.days.size || view.weekdays.size ? describe({ ...view, from: "", to: "" }) : "", view.categories.size ? `kinds ${[...view.categories].join(", ")}` : ""].filter(Boolean).join("; ");
    return [`# Changelog (${range}${extra ? `; ${extra}` : ""}${view.q ? `, search ${view.regex ? "regex " : ""}"${view.q}"` : ""})`, "", ...rows.flatMap((r) => [`## ${r.version} - ${r.date}`, ...r.categories.flatMap((c) => [`### ${c.name}`, ...c.changes.map((x) => `- ${x.text} [${dayOf(r, x)}]${x.shas.length ? ` (${x.shas.join(", ")})` : ""}`)]), ""])].join("\n");
  }

  const stopDrag = () => { if (view.drag) setTimeout(() => { if (view.drag?.moved) { view.drag = null; commit(); } else view.drag = null; }, 0); };
  calBox.addEventListener("pointerup", stopDrag);
  calBox.addEventListener("pointerleave", stopDrag);
  ctx.bus?.on?.("lang", () => paint());

  const search = h("input", { class: "field", type: "search", "aria-label": t("Search the changelog", "搜尋更新記錄"), placeholder: t("Search changes, versions or commits", "搜尋更新、版本或 commit"), onInput: (e) => { view.q = e.target.value; paint(); } });
  const regexBox = h("input", { type: "checkbox", onChange: (e) => { view.regex = e.target.checked; paint(); } });
  ctx.root.append(ctx.page(label, { en: "What changed in each release, with the commit that made each change and the day it was made.", yue: "每個版本改咗咩，以及每項改動嘅 commit 同日期。" },
    h("section", { class: "card tone" },
      h("div", { class: "cl-filters" }, dateInput("from", t("From", "由")), dateInput("to", t("To", "至"))),
      dateError,
      h("details", { class: "cl-calcard", open: "" },
        h("summary", {}, icon("calendar_month", "sm"), t("Calendar", "日曆"), h("span", { class: "muted cl-hint" }, t("Click, drag, Shift-click a range, Ctrl-click several days; arrow keys, Page Up and Page Down move, Enter picks, Escape clears.", "撳、拖、Shift 撳揀範圍、Ctrl 撳揀幾日；方向鍵、Page Up 同 Page Down 移動，Enter 揀，Escape 清除。"))),
        calBox, chipBox, selLine),
      h("div", { class: "cl-search" }, search, h("label", { class: "cl-rx" }, regexBox, t("Regex", "正則"))),
      summary,
      h("div", { class: "actions" },
        h("button", { class: "btn t sm", onClick: () => navigator.clipboard?.writeText(asMarkdown()).then(() => toast(t("Copied the filtered view.", "已複製篩選後嘅內容。")), () => toast(t("Copy is not available here.", "呢度用唔到複製。"), "bad")) }, icon("content_copy", "sm"), t("Copy filtered view", "複製篩選結果")),
        h("button", { class: "btn t sm", onClick: () => { const a = h("a", { href: URL.createObjectURL(new Blob([asMarkdown()], { type: "text/markdown;charset=utf-8" })), download: "changelog-view.md" }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); } }, icon("download", "sm"), t("Save as Markdown", "儲存做 Markdown")))),
    list));
  view.all = await api.get("/api/x/changelog/releases");
  const latest = [...countsByDay().keys()].sort().at(-1);
  if (latest && monthOf(latest) !== monthOf(today) && !countsByDay().has(today)) { view.month = startOfMonth(latest); view.focus = latest; }
  paint();
}

export default {
  id: "changelog",
  screens: [{ id: "changelog", group, icon: "history_edu", label, render }],
  commands: [{ id: "changelog.open", icon: "history_edu", label: { en: "Open the changelog (Help)", yue: "開啟更新記錄（幫助）" }, keywords: "release notes versions commits what's new calendar dates", run: (ctx) => ctx.navigate("changelog") }],
};
