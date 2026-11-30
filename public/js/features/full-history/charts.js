// The two drawings of the full history: a day of commits, and the addresses bar.
import { wanSegments } from "./model.js";

// One mark for each commit, taller when more settings changed; a gap is a gap.
export function dayStrip(h, commits, { since, label, onPick }) {
  const start = Date.parse(since);
  const most = Math.max(1, ...commits.map((c) => c.changed));
  const marks = commits.map((c) => {
    const name = `${new Date(c.at).toLocaleTimeString([], { hour12: false, hour: "2-digit", minute: "2-digit" })}, ${c.changed}`;
    const b = h("button", { type: "button", class: `fh-mark${c.changed ? " hot" : ""}${c.events.length ? " ev" : ""}${c.unreadable ? " off" : ""}`, title: name, "aria-label": name, onClick: () => onPick(c) });
    b.dataset.oid = c.oid;
    b.style.setProperty("--x", `${(((Date.parse(c.at) - start) / 86400000) * 100).toFixed(3)}%`);
    b.style.setProperty("--h", `${c.unreadable ? 18 : 22 + (c.changed / most) * 78}%`);
    return b;
  });
  return h("div", { class: "fh-day-strip", role: "group", "aria-label": label }, marks, h("div", { class: "fh-hours", "aria-hidden": "true" }, [0, 6, 12, 18, 24].map((n) => h("span", {}, `${String(n).padStart(2, "0")}:00`))));
}

export function WanBar(h, items, { label }) {
  const bar = h("div", { class: "fh-wanbar", role: "img", "aria-label": label }, wanSegments(items).map((s, i) => {
    const el = h("i", { class: s.connected ? (i % 2 ? "b" : "a") : "off", title: s.text });
    el.style.setProperty("--l", `${s.from * 100}%`);
    el.style.setProperty("--w", `${(s.to - s.from) * 100}%`);
    return el;
  }));
  return h("div", {}, h("div", { class: "t2" }, label), bar);
}

// Puts a new strip in place of the old one, but keeps every mark that is already there.
export function syncStrip(host, build) {
  const next = build();
  const old = host.firstElementChild;
  if (!old || old.getAttribute("aria-label")?.length === 0) return void host.replaceChildren(next);
  const have = new Map([...old.querySelectorAll(".fh-mark")].map((m) => [m.dataset.oid, m]));
  const want = [...next.querySelectorAll(".fh-mark")];
  if (!want.some((m) => have.has(m.dataset.oid))) return void host.replaceChildren(next);
  const keep = new Set(want.map((m) => m.dataset.oid));
  for (const [oid, m] of have) if (!keep.has(oid)) m.remove();
  const hours = old.querySelector(".fh-hours");
  for (const m of want) if (have.has(m.dataset.oid)) have.get(m.dataset.oid).style.setProperty("--h", m.style.getPropertyValue("--h")); else old.insertBefore(m, hours);
  old.setAttribute("aria-label", next.getAttribute("aria-label"));
}
