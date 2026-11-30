// "My brother is mad": the who-changed-what page.
//
// It reads the app's own records and never writes: the router change ledger,
// which names the account that applied each change with the value before and
// after, the app settings revisions, the accounts and the signed-in sessions.
//
// The badge on each row names where the change came from. With no personal
// wording file loaded it reads "others". With a personal wording file loaded it
// reads the person's own name for a self-hosted web app, because the page layer
// rewords every visible label; the shipped personal wording file maps that
// phrase to its own term. Nothing private is written into this file.
const VOCAB_KEY = "mar.voice.vocab.v1";
const SOURCE_PHRASE = "Docker-hosted web app";

// Pure, so a test can check both branches without a browser.
export const sourceLabel = (loaded) => (loaded ? SOURCE_PHRASE : "others");

export function wordingLoaded() {
  try {
    const raw = globalThis.localStorage?.getItem(VOCAB_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    const words = parsed?.words ?? parsed?.entries;
    return Boolean(words && typeof words === "object" && Object.keys(words).length);
  } catch {
    return false;
  }
}

const NAV = () => globalThis.marNav ?? {};
const RISK_CLASS = { low: "", network: "warn", destructive: "bad" };
// Only settings that really had a value before or after, so a settings revision
// is not shown as a pair of empty arrows.
const valuesOf = (row) => (row.items ?? []).filter((item) => item.before !== null || item.after !== null);

// A revision lists changed paths rather than values; show a short taste of them.
const keysOf = (row) => {
  const keys = (row.items ?? []).map((item) => item.key).filter(Boolean);
  const shown = keys.slice(0, 2).join(", ");
  const more = (row.itemCount ?? keys.length) - Math.min(2, keys.length);
  return more > 0 ? `${shown} +${more} more` : shown;
};

const ACTION_TEXT = {
  baseline: ["First record", "第一個記錄"],
  settings: ["Settings", "設定"],
  "feature-state": ["Feature data", "功能資料"],
  restore: ["Restore", "還原"],
  label: ["Label", "標籤"],
  change: ["Other", "其他"],
};

const actionTextOf = (action) => ACTION_TEXT[action] ?? null;

async function render(ctx) {
  const { api, h, icon, t, toast } = ctx;
  const title = { en: "My brother is mad", yue: "我細佬嬲咗" };
  const lede = {
    en: "Who changed the router's settings, when, and the exact value before and after. This page only reads the records.",
    yue: "邊個改咗路由器嘅設定、幾時改、改之前同之後嘅值係乜。呢頁只會睇記錄，唔會改任何嘢。",
  };

  const view = { rows: [], people: [], sessions: { total: 0 }, totals: null, recorded: null, q: "", kinds: new Set(), actors: new Set(), error: "", at: "" };
  const root = h("div", { class: "bw" });
  const head = h("section", { class: "card tone" });
  const list = h("div", { class: "bw-list" });
  const info = h("p", { class: "muted", role: "status" });
  const chips = h("div", { class: "chips", role: "group", "aria-label": t("Filter by kind of change", "按改動種類篩選") });
  const sourceBadge = h("span", { class: "tag good bw-src" });

  const search = h("input", {
    type: "search",
    class: "field",
    id: "bw-search",
    "aria-label": t("Search this log", "搵呢個記錄"),
    placeholder: t("Search a person, a setting, a value or a time", "搵人物、設定、值或者時間"),
    onInput: (e) => {
      view.q = e.target.value;
      paint();
    },
  });

  const kindLabel = (kind) => (kind === "router" ? t("Router change", "路由器改動") : t("App settings", "應用設定"));
  const actionText = (row) => {
    const known = actionTextOf(row.action);
    return known ? t(known[0], known[1]) : row.action;
  };
  const timeText = (at) => (at ? `${at.replace("T", " ").slice(0, 19)} UTC` : t("time not recorded", "冇記錄時間"));
  const actorText = (row) => row.actor.name ?? t("unrecorded", "未記錄");
  const rowText = (row) =>
    [
      row.at,
      actorText(row),
      row.actor.role ?? "",
      kindLabel(row.kind),
      row.action,
      row.note,
      ...(row.items ?? []).flatMap((item) => [item.key, item.label?.en ?? "", item.label?.yue ?? "", item.before ?? "", item.after ?? ""]),
    ]
      .join(" ")
      .toLowerCase();

  function rowsNow() {
    let rows = view.rows.filter((row) => (!view.kinds.size || view.kinds.has(row.kind)) && (!view.actors.size || view.actors.has(row.actor.name ?? "__none")));
    if (!view.q) return rows;
    const rx = NAV().regex;
    const state = rx?.stateOf?.(search);
    if (state?.mode === "regex") {
      const matcher = rx.matcherFor(search);
      if (matcher.error) {
        view.error = ctx.getLang() === "en" ? matcher.error.en : matcher.error.yue;
        return [];
      }
      view.error = "";
      return rows.filter((row) => matcher.test(rowText(row)));
    }
    view.error = "";
    const needle = view.q.toLowerCase();
    return rows.filter((row) => rowText(row).includes(needle));
  }

  function chip(textValue, on, toggle) {
    return h("button", { class: `chip ${on ? "on" : ""}`, "aria-pressed": String(on), onClick: toggle }, textValue);
  }

  function paintHead() {
    const loaded = wordingLoaded();
    const label = sourceLabel(loaded);
    sourceBadge.textContent = label;
    sourceBadge.setAttribute("aria-label", t(`Change made in ${label}`, `改動來自${label}`));
    const totals = view.totals ?? { rows: 0, changes: 0, revisions: 0, byKind: {}, byActor: {} };
    head.replaceChildren(
      h("h2", { class: "h2" }, icon("manage_history", "sm"), " ", t("Who changed what", "邊個改咗啲乜")),
      h("p", { class: "bw-badge-line" },
        t("Source of every change:", "每個改動嘅來源："),
        " ",
        sourceBadge,
        " ",
        h("span", { class: "muted" },
          loaded
            ? t("your personal wording is loaded, so this page uses your words.", "你嘅個人用字已經載入，所以呢頁用你嘅字。")
            : t("Load a personal wording file and this page shows your own name for it instead.", "載入個人用字檔案之後，呢頁會改用你嘅叫法。"))),
      h("p", { class: "muted" },
        t(
          `${totals.changes} router change${totals.changes === 1 ? "" : "s"} and ${totals.revisions} app settings revision${totals.revisions === 1 ? "" : "s"} recorded. ${view.people.length} account${view.people.length === 1 ? "" : "s"}, ${view.sessions.total} signed-in session${view.sessions.total === 1 ? "" : "s"}.`,
          `記錄咗 ${totals.changes} 個路由器改動同 ${totals.revisions} 個應用設定版本。${view.people.length} 個帳戶，${view.sessions.total} 個已登入工作階段。`,
        )),
      h("div", { class: "bw-people" },
        view.people.map((person) =>
          h("div", { class: "bw-person" },
            h("strong", {}, person.name),
            " ",
            h("span", { class: "mono muted" }, `@${person.username}`),
            " ",
            h("span", { class: "tag" }, person.role),
            " ",
            h("span", { class: "muted" }, t(`${person.sessions} session${person.sessions === 1 ? "" : "s"}`, `${person.sessions} 個工作階段`))))),
      view.recorded
        ? h("p", { class: "muted small" }, t(view.recorded.note, "呢個應用只會記錄係邊個帳戶改咗路由器設定。佢唔會記錄改動嚟自邊個位址或者瀏覽器；而應用自己寫嘅設定版本冇帳戶名。"))
        : null,
      h("p", { class: "muted small" }, t(`Read at ${timeText(view.at)}.`, `喺 ${timeText(view.at)} 讀取。`)),
    );
  }

  function paint() {
    paintHead();
    const rows = rowsNow();
    info.textContent =
      view.error ||
      (view.q || view.kinds.size || view.actors.size
        ? t(`${rows.length} of ${view.rows.length} records shown`, `${view.rows.length} 個記錄入面顯示 ${rows.length} 個`)
        : t(`${view.rows.length} record${view.rows.length === 1 ? "" : "s"}`, `${view.rows.length} 個記錄`));

    chips.replaceChildren(
      ...[...new Set(view.rows.map((row) => row.kind))].map((kind) =>
        chip(`${kindLabel(kind)} ${view.rows.filter((row) => row.kind === kind).length}`, view.kinds.has(kind), () => {
          view.kinds.has(kind) ? view.kinds.delete(kind) : view.kinds.add(kind);
          paint();
        })),
      ...[...new Set(view.rows.map((row) => row.actor.name ?? "__none"))].map((name) =>
        chip(`${name === "__none" ? t("unrecorded", "未記錄") : name} ${view.rows.filter((row) => (row.actor.name ?? "__none") === name).length}`, view.actors.has(name), () => {
          view.actors.has(name) ? view.actors.delete(name) : view.actors.add(name);
          paint();
        })),
    );

    list.replaceChildren(
      ...(rows.length
        ? rows.slice(0, 200).map((row) =>
            h("div", { class: "row bw-row" },
              h("div", { class: "grow" },
                h("div", { class: "bw-line" },
                  h("strong", { title: row.at ? new Date(row.at).toLocaleString() : "" }, timeText(row.at)),
                  h("span", { class: "tag" }, actorText(row)),
                  row.actor.role ? h("span", { class: "tag muted" }, row.actor.role) : null,
                  h("span", { class: "tag" }, kindLabel(row.kind)),
                  h("span", { class: `tag ${RISK_CLASS[row.risk] ?? ""}` }, row.risk),
                  row.status !== "applied" ? h("span", { class: "tag" }, row.status) : null),
                h("div", {}, actionText(row) || t("Change", "改動")),
                valuesOf(row).length
                  ? h("div", { class: "muted mono bw-values" }, valuesOf(row).slice(0, 3).map((item) => `${item.key}: ${item.before ?? "-"} -> ${item.after ?? "-"}`).join("   "))
                  : h("div", { class: "muted mono" }, keysOf(row)),
                row.note ? h("div", { class: "muted" }, row.note) : null),
              h("button", { class: "btn t sm", onClick: () => detail(row) }, icon("difference", "sm"), t("Details", "詳情"))))
        : [h("div", { class: "empty" }, icon("history", "lg"), t("Nothing recorded yet.", "仲未有記錄。"))]),
    );
  }

  async function detail(row) {
    let full;
    try {
      full = await api.get(`/api/x/brother-watch/audit/${row.id}`);
    } catch (error) {
      return toast(error.message, "bad");
    }
    const items = (full.items ?? []).map((item) =>
      h("tr", {},
        h("td", {}, ctx.tt(item.label), h("div", { class: "mono muted small" }, item.key)),
        h("td", { class: "mono" }, item.secret ? t("(hidden)", "（隱藏）") : item.before ?? t("(empty)", "（空）")),
        h("td", { class: "mono" }, item.secret ? t("(hidden)", "（隱藏）") : item.after ?? t("(empty)", "（空）"))));
    const diff = (full.diff ?? []).map((change) =>
      h("tr", {},
        h("td", { class: "mono" }, change.path),
        h("td", { class: "mono" }, change.before === undefined ? "-" : String(change.before)),
        h("td", { class: "mono" }, change.after === undefined ? "-" : String(change.after))));

    ctx.openDialog((close) => [
      h("h2", { class: "h2" }, timeText(full.at)),
      h("p", {},
        t("Changed by", "改動者"),
        ": ",
        h("strong", {}, full.actor.name ?? t("unrecorded", "未記錄")),
        full.actor.role ? ` (${full.actor.role})` : "",
        full.actor.userId ? h("span", { class: "mono muted small" }, ` ${full.actor.userId}`) : null),
      h("p", {},
        t("Source", "來源"),
        ": ",
        h("span", { class: "tag good bw-src" }, sourceLabel(wordingLoaded())),
        " ",
        h("span", { class: "tag" }, kindLabel(full.kind)),
        " ",
        h("span", { class: `tag ${RISK_CLASS[full.risk] ?? ""}` }, full.risk),
        " ",
        h("span", { class: "tag" }, full.status)),
      full.note ? h("p", { class: "muted" }, full.note) : null,
      full.diff
        ? diff.length
          ? h("div", { class: "tbl bw-detail" }, h("table", {}, h("thead", {}, h("tr", {}, h("th", {}, t("Path", "路徑")), h("th", {}, t("Before", "之前")), h("th", {}, t("After", "之後")))), h("tbody", {}, diff)))
          : h("p", { class: "muted" }, t("This revision changed nothing it records.", "呢個版本冇記錄任何改動。"))
        : items.length
          ? h("div", { class: "tbl bw-detail" }, h("table", {}, h("thead", {}, h("tr", {}, h("th", {}, t("Setting", "設定")), h("th", {}, t("Before", "之前")), h("th", {}, t("After", "之後")))), h("tbody", {}, items)))
          : h("p", { class: "muted" }, t("This record has no values to show.", "呢個記錄冇值可以顯示。")),
      h("div", { class: "actions" }, h("button", { class: "btn f", onClick: () => close() }, t("Close", "閂埋"))),
    ], { label: t("Change details", "改動詳情") });
  }

  async function load() {
    try {
      const out = await api.get("/api/x/brother-watch/audit");
      view.rows = out.rows ?? [];
      view.people = out.people ?? [];
      view.sessions = out.sessions ?? { total: 0 };
      view.totals = out.totals;
      view.recorded = out.recorded;
      view.at = out.generatedAt;
      paint();
    } catch (error) {
      view.error = error.message;
      info.textContent = error.message;
    }
  }

  root.append(
    head,
    h("section", { class: "card" },
      h("div", { class: "bw-tools" },
        search,
        h("button", { class: "btn o", onClick: () => load() }, icon("refresh", "sm"), t("Read again", "重新讀取")),
        h("button", {
          class: "btn t",
          onClick: async () => {
            try {
              const out = await api.get("/api/x/brother-watch/export");
              const a = h("a", { href: URL.createObjectURL(new Blob([JSON.stringify(out, null, 2)], { type: "application/json" })), download: "change-audit.json" });
              a.click();
              setTimeout(() => URL.revokeObjectURL(a.href), 4000);
              toast(t("Exported, secrets hidden.", "已匯出，機密已隱藏。"));
            } catch (error) {
              toast(error.message, "bad");
            }
          },
        }, icon("download", "sm"), t("Export", "匯出"))),
      chips,
      info,
      list));

  ctx.root.append(ctx.page(title, lede, root));
  paint();
  await load();
  // A dialog opened from a row must close when the screen goes away.
  const off = ctx.bus?.on?.("lang", () => paint());
  const offVocab = ctx.bus?.on?.("vocab", () => paintHead());
  queueMicrotask(() => NAV().regex?.attach?.(search));
  return () => {
    off?.();
    offVocab?.();
  };
}

export default {
  id: "brother-watch",
  screens: [{ id: "brother-watch", group: { en: "Records", yue: "記錄" }, icon: "manage_history", label: { en: "My brother is mad", yue: "我細佬嬲咗" }, render }],
  commands: [
    {
      id: "brother-watch.open",
      icon: "manage_history",
      label: { en: "Open: who changed what", yue: "開啟：邊個改咗啲乜" },
      keywords: "audit who changed blame log history blame my brother is mad",
      run: (ctx) => ctx.navigate("brother-watch"),
    },
  ],
};
