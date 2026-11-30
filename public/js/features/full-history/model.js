// Plain data helpers for the full history. No imports, no DOM.
export const matchesWords = (text, q) => String(q).trim().toLowerCase().split(/\s+/).filter(Boolean).every((w) => String(text).toLowerCase().includes(w));

export function humanSpan(from, to) {
  const s = Math.max(0, Math.round((Date.parse(to) - Date.parse(from)) / 1000));
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  return d ? `${d} d ${h} h` : h ? `${h} h ${m} min` : m ? `${m} min` : `${s} s`;
}

// Lines that only differ in their numbers are one group with a count, newest first.
export function groupLogs(items) {
  const groups = new Map();
  for (const r of items) {
    const key = `${r.level}|${r.source}|${String(r.message).replace(/\d+/g, "#")}`;
    const g = groups.get(key);
    if (g) { g.n += 1; if (r.at > g.last) { g.last = r.at; g.message = r.message; } if (r.at < g.first) g.first = r.at; } else groups.set(key, { key, level: r.level, source: r.source, message: r.message, stack: r.stack, n: 1, first: r.at, last: r.at });
  }
  const rank = { error: 0, warn: 1, info: 2 };
  return [...groups.values()].sort((a, b) => (rank[a.level] ?? 3) - (rank[b.level] ?? 3) || b.last.localeCompare(a.last));
}

export const reportText = (groups, { day }) => [`Logs for ${day}`, ...groups.filter((g) => g.level !== "info").slice(0, 80).map((g) => `[${g.level}] ${g.source}, ${g.n} time${g.n === 1 ? "" : "s"}, last ${g.last}: ${g.message}${g.stack ? ` (${g.stack})` : ""}`)].join("\n");

// Where each address sits on a bar of the last `days` days, as fractions.
export function wanSegments(items, { now = Date.now(), days = 30 } = {}) {
  const start = now - days * 86400000;
  return [...items].reverse().flatMap((x) => {
    const a = Math.max(start, Date.parse(x.first));
    const b = Math.min(now, Date.parse(x.last));
    return b < start ? [] : [{ from: (a - start) / (now - start), to: Math.max((a - start) / (now - start) + 0.002, (b - start) / (now - start)), connected: x.connected, text: x.connected ? x.address ?? x.held : "" }];
  });
}
