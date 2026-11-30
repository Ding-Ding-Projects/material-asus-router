// Full history: reads back what the recorder keeps (every setting, the line, the
// internet addresses, the devices and the logs). The owner only: logs say a lot.
import { compileRegex } from "../kit.mjs";

const ID = "full-history";
const bad = (message, status = 400) => Object.assign(new Error(message), { status });
const owner = (who) => { if (who?.role !== "owner") throw bad("Only the owner can read the full history.", 403); };
const iso = (value, name) => {
  if (!value) return null;
  const t = Date.parse(value);
  if (Number.isNaN(t)) throw bad(`${name} is not a date.`);
  return new Date(t).toISOString();
};
const limitOf = (value, fallback, max) => Math.min(Math.max(Math.trunc(Number(value)) || fallback, 1), max);
const recorderOf = (app) => { if (!app.recorder) throw bad("The recorder is not running here.", 409); return app.recorder; };
// A test for the search box: plain words, or one bounded pattern.
function matcher(query) {
  const re = compileRegex(query.regex);
  const words = String(query.q ?? "").slice(0, 200).toLowerCase().split(/\s+/).filter(Boolean);
  return (o) => {
    const text = JSON.stringify(o).slice(0, 4000);
    return (!re || re.test(text)) && words.every((w) => text.toLowerCase().includes(w));
  };
}

// Settings that change by themselves on almost every pass. They are still recorded; the timeline can leave them out.
export const BUSY_SETTINGS = ["sys_uptime_now", "app_login_timestamp", "cfg_device_list", "asus_device_list"];

export default {
  id: ID,
  domainMeta: [],
  routes(api) {
    const own = (fn) => async ({ app, who, query }) => { owner(who); return fn(recorderOf(app), query, app); };
    api.get("/status", own(async (r) => ({ ...r.status(), size: await r.size(), days: { events: await r.days("events"), logs: await r.days("logs") } })));
    api.get("/commits", own(async (r, q) => { const items = await r.commits({ since: iso(q.since, "From"), until: iso(q.until, "To") }); return { items: items.slice(-limitOf(q.limit, 600, 5000)), total: items.length }; }));
    api.get("/events", own(async (r, q) => {
      const find = matcher(q);
      let hidden = 0;
      const test = q.busy !== "hide" ? find : (e) => {
        if (find && !find(e)) return false;
        if (e.type !== "setting" || !BUSY_SETTINGS.includes(e.key)) return true;
        hidden += 1;
        return false;
      };
      return { ...(await r.events({ since: iso(q.since, "From"), until: iso(q.until, "To"), type: q.type || null, limit: limitOf(q.limit, 200, 2000), test })), hidden };
    }));
    api.get("/logs", own(async (r, q) => r.logs({ day: q.day || null, level: q.level || null, source: q.source || null, limit: limitOf(q.limit, 300, 2000), test: matcher(q) })));
    api.get("/addresses", own(async (r) => ({ items: await r.addresses() })));
    api.get("/readings", own(async (r, q) => r.readings({ day: q.day, limit: limitOf(q.limit, 300, 600) })));
    api.get("/keys", own(async (r) => ({ keys: r.keys() })));
    api.get("/setting", own(async (r, q, app) => {
      const key = String(q.key ?? "");
      if (!/^[\w.:@/+-]{1,120}$/.test(key)) throw bad("That is not a setting name.");
      const entry = app.session.configured ? (await app.session.catalog().catch(() => [])).find((e) => e.key === key) : null;
      return { ...(await r.settingHistory(key)), entryId: entry?.id ?? null, label: entry?.label ?? null };
    }));
    api.get("/compare", own(async (r, q) => ({ a: q.a, b: q.b, changes: await r.compare(q.a, q.b) })));
    api.post("/now", async ({ app, who }) => { owner(who); const r = recorderOf(app); const oid = await r.tick(); return { oid, ...r.status() }; });
    api.post("/pack", async ({ app, who }) => { owner(who); return recorderOf(app).pack({ force: true }); });
    // Faults seen by the browser. Any signed-in person's browser may report one; it is cleaned and bounded.
    const reports = new Map();
    api.post("/client-error", async ({ app, who, body }) => {
      const minute = Math.floor(Date.now() / 60000);
      const seen = reports.get(who.userId);
      const n = seen?.minute === minute ? seen.n + 1 : 1;
      reports.set(who.userId, { minute, n });
      if (n <= 20) app.recorder?.log("error", "browser", `${String(body.message ?? "").slice(0, 300)} at ${String(body.where ?? "").slice(0, 160)}`, { screen: String(body.screen ?? "").slice(0, 40), width: Number(body.width) || null, stack: String(body.stack ?? "").split("\n").slice(0, 6).join(" | ").slice(0, 500) });
      return { ok: n <= 20 };
    });
  },
};
