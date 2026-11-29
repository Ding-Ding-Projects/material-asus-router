import { parseRows, formatRows, isIpv4, isMac } from "../kit.mjs";
import { isEntityId } from "../../changes/homeassistant.mjs";

const KEY = "qos_bw_rulelist";
const clock = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
const bad = (message, status = 400) => Object.assign(new Error(message), { status });
const identity = r => r?.hostKey && JSON.stringify([r.host, r.port, r.hostKey]);
const rulesFor = (s, key) => s.limitConditions?.[key] ?? {};

export function condition({ days, start, end, entity, expected }) {
  if (start || end) {
    if (!clock.test(start) || !clock.test(end) || start === end || !Array.isArray(days) || !days.length ||
      !days.every(d => Number.isInteger(d) && d >= 0 && d <= 6)) throw bad("Choose days and two different times.");
  } else if (!entity) throw bad("Choose a time window or a Home Assistant entity.");
  if (entity && (!isEntityId(entity) || typeof expected !== "string" || !expected.trim() || expected.length > 80 || ["unknown", "unavailable"].includes(expected))) throw bad("Choose an entity and an available state.");
  return { days: start ? [...new Set(days)] : [], start: start || "", end: end || "", entity: entity || "", expected: entity ? expected : "" };
}

export function inWindow(rule, date) {
  if (!rule.start) return true;
  const time = [date.getHours(), date.getMinutes()].map(n => String(n).padStart(2, "0")).join(":");
  const day = date.getDay();
  if (rule.start < rule.end) return rule.days.includes(day) && time >= rule.start && time < rule.end;
  return (rule.days.includes(day) && time >= rule.start) || (rule.days.includes((day + 6) % 7) && time < rule.end);
}

export function createLimitConditions(app) {
  let busy = false;
  let closed = false;
  let status = "";
  let statusKey;
  async function tick(date = new Date()) {
    if (busy || closed) return;
    busy = true;
    try {
      const state = app.store.read();
      const key = identity(state.router);
      const rules = rulesFor(state, key);
      statusKey = key;
      status = "";
      if (!key || !state.owner || !Object.keys(rules).length) return;
      const values = await app.session.nvram({ fresh: true });
      if (values.get("qos_enable") !== "1" || values.get("qos_type") !== "2") { status = "Waiting for bandwidth limiter mode."; return; }
      const original = values.get(KEY);
      const rows = parseRows(original);
      for (const [device, rule] of Object.entries(rules)) {
        const matches = rows.filter(row => row[1]?.toUpperCase() === device);
        if (matches.length !== 1) continue;
        let on = inWindow(rule, date);
        if (on && rule.entity) {
          const actual = await app.safety.household.haState(rule.entity).catch(() => null);
          if (!actual || ["unknown", "unavailable"].includes(actual)) { status = "Home Assistant state unavailable. Affected devices keep their current limit."; continue; }
          on = actual === rule.expected;
        }
        matches[0][0] = on ? "1" : "0";
      }
      const updated = formatRows(rows);
      if (updated === original || !rows.length) return;
      const who = { userId: state.owner.id, name: state.owner.name, role: "owner" };
      const stillCurrent = () => {
        const now = app.store.read();
        return !closed && identity(now.router) === key && JSON.stringify(rulesFor(now, key)) === JSON.stringify(rules);
      };
      if (!stillCurrent()) return;
      const view = await app.safety.previewChange({ changes: [{ id: "qos-pro.limiter.rules", value: updated }] }, who);
      if (!stillCurrent() || view.items.find(i => i.key === KEY)?.old !== original) return;
      await app.safety.commit(view.id, { who });
    } catch (error) { status = error.message; }
    finally { busy = false; }
  }
  const timer = setInterval(tick, 30000);
  timer.unref();
  return { tick, close() { closed = true; clearInterval(timer); }, status(key) { return key === statusKey ? status : ""; } };
}

export function mountConditions(api) {
  const endpoint = "/limit-conditions";
  function scope(app, who) {
    if (who.role !== "owner") throw bad("Only the owner can manage automatic limits.", 403);
    const key = identity(app.store.read().router);
    if (!key) throw bad("Connect a trusted router first.", 409);
    return key;
  }
  api.get(endpoint, async ({ app, who }) => {
    const key = scope(app, who);
    const rows = parseRows((await app.session.nvram({ fresh: true })).get(KEY));
    return { devices: rows.map(r => r[1]?.toUpperCase()).filter(Boolean), rules: rulesFor(app.store.read(), key), zone: Intl.DateTimeFormat().resolvedOptions().timeZone, status: app.limitConditions.status(key) };
  });
  api.post(endpoint, async ({ app, who, body }) => {
    const key = scope(app, who);
    const device = String(body.device ?? "").toUpperCase();
    if (!isMac(device) && !isIpv4(device)) throw bad("Choose a device.");
    const rule = body.remove === true ? null : condition(body);
    if (rule) {
      const rows = parseRows((await app.session.nvram({ fresh: true })).get(KEY));
      if (rows.filter(r => r[1]?.toUpperCase() === device).length !== 1) throw bad("Save exactly one limit for this device first.");
    }
    await app.store.update(s => {
      if (identity(s.router) !== key) throw bad("Router changed. Reload this screen.", 409);
      const rules = ((s.limitConditions ??= {})[key] ??= {});
      if (rule) rules[device] = rule;
      else delete rules[device];
    });
    return { ok: true };
  });
}
