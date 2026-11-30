// The record screen's plain data. Needs no browser.
export const KINDS = [
  ["all", { en: "All", yue: "全部" }],
  ["incident", { en: "Incidents", yue: "出事" }],
  ["cleanliness", { en: "Cleanliness", yue: "清潔" }],
  ["change", { en: "Past changes", yue: "以前嘅改動" }],
];

// Incidents and past changes in one list, newest first, after the filter and the search.
export function timelineOf(view, { kind = "all", q = "", match = null } = {}) {
  const rows = [
    ...view.incidents.map((i) => ({ kind: "incident", id: i.id, at: i.at, level: i.level, area: i.area ?? "router", text: i.what, said: i.said, notes: i.notes, peaceAt: i.peaceAt, mistakeAt: i.mistakeAt })),
    ...view.changes.map((c) => ({ kind: "change", id: c.oid, at: c.at, level: c.impact, area: "router", text: c.subject, said: "", notes: [] })),
  ];
  const needle = q.trim().toLowerCase();
  const fits = match ?? ((text) => text.toLowerCase().includes(needle));
  return rows
    .filter((r) => kind === "all" || r.kind === kind || r.area === kind)
    .filter((r) => !q || fits([r.at, r.text, r.said, ...r.notes.map((n) => n.text)].join(" ")))
    .sort((a, b) => b.at.localeCompare(a.at));
}

// A date as a datetime-local field wants it, in the person's own time.
export const localInput = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
