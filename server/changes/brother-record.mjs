// The permanent brother record: what went wrong at home, kept for good.
//
// One line per event in brother-record.jsonl (in the data folder), only ever added to. Each
// line carries the hash of the line before it, so a change made outside the app
// shows. Nothing is deleted: peace, notes and mistakes are new lines.
//
//   incident   something happened (when, how bad, what, what was said)
//   note       more about an incident
//   peace      the people made up; the incident stays on the record
//   mistake    it was not true; it stays, struck through, and is never mentioned again
//
// While an incident has no peace there is a war, and the household allows Level 0.
// After the last peace it allows Level 1 for a while (14 days unless changed).
import { createHash, randomUUID } from "node:crypto";
import { appendFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";

export const DEFAULTS = { warnings: "lots", strict: true, strictDays: 14 };
export const WAR_ALLOWED = 0;
export const SETTLING_ALLOWED = 1;
const DAY = 24 * 3600 * 1000;
const MAX_EVENTS = 20000;
const FIRST = "0".repeat(64);

const bad = (message, status = 400) => Object.assign(new Error(message), { status, code: "RECORD" });
const hashOf = (event) => createHash("sha256").update(JSON.stringify(event)).digest("hex");
const words = (value, label, max, { empty = false } = {}) => {
  const t = String(value ?? "").trim();
  if (!t && !empty) throw bad(`${label}: write something.`);
  if (t.length > max || /[\x00-\x08\x0b-\x1f<>]/.test(t)) throw bad(`${label}: use ${max} characters or fewer, without < or >.`);
  return t;
};

// Turns the lines of the file into events, and says whether the chain holds.
export function readChain(text) {
  const events = [];
  let intact = true;
  let prev = FIRST;
  for (const line of String(text ?? "").split("\n")) {
    if (!line.trim()) continue;
    try {
      const { hash, ...event } = JSON.parse(line);
      if (event.prev !== prev || hashOf(event) !== hash) intact = false;
      prev = hash;
      events.push(event);
    } catch {
      intact = false;
    }
  }
  return { events, intact, head: prev };
}

// What the events add up to: every incident with its notes, newest first.
export function incidentsOf(events) {
  const byId = new Map();
  for (const e of events) {
    if (e.kind === "incident") byId.set(e.id, { id: e.id, at: e.at, addedAt: e.addedAt, by: e.by, level: e.level, area: e.area ?? "router", what: e.what, said: e.said, keys: e.keys ?? [], notes: [], peaceAt: null, mistakeAt: null });
    const of = byId.get(e.of);
    if (!of) continue;
    if (e.kind === "note") of.notes.push({ at: e.addedAt, by: e.by, text: e.text });
    if (e.kind === "peace") of.peaceAt = e.addedAt;
    if (e.kind === "mistake") of.mistakeAt = e.addedAt;
  }
  return [...byId.values()].sort((a, b) => b.at.localeCompare(a.at));
}

// War, settling or peace, and the most a change may disturb the house because of it.
export function standing(incidents, settings, nowMs) {
  const real = incidents.filter((i) => !i.mistakeAt);
  const open = real.filter((i) => !i.peaceAt);
  const last = real[0] ?? null;
  const days = last ? Math.max(0, Math.floor((nowMs - Date.parse(last.at)) / DAY)) : null;
  const lastPeace = real.reduce((max, i) => Math.max(max, i.peaceAt ? Date.parse(i.peaceAt) : 0), 0);
  const until = lastPeace + settings.strictDays * DAY;
  const state = open.length ? "war" : lastPeace && nowMs < until ? "settling" : "peace";
  const cap = !settings.strict ? null : state === "war" ? WAR_ALLOWED : state === "settling" ? SETTLING_ALLOWED : null;
  return { state, open: open.length, total: real.length, lastAt: last?.at ?? null, days, until: state === "settling" ? new Date(until).toISOString() : null, cap };
}

// What may be brought up: the same setting first, then the worst, then the newest.
export function broughtUp({ incidents, changes, keys = [], limit = 5 }) {
  const same = (list) => list.some((k) => keys.includes(k));
  const all = [
    ...incidents.filter((i) => !i.mistakeAt).map((i) => ({ kind: "incident", at: i.at, level: i.level, area: i.area, text: i.what, said: i.said, open: !i.peaceAt, same: same(i.keys) })),
    ...changes.map((c) => ({ kind: "change", at: c.at, level: c.impact, text: c.subject, said: "", open: false, same: same(c.keys) })),
  ];
  return all.sort((a, b) => Number(b.same) - Number(a.same) || Number(b.kind === "incident") - Number(a.kind === "incident") || b.level - a.level || b.at.localeCompare(a.at)).slice(0, limit);
}

export class BrotherRecord {
  constructor({ store, dir, history, now = () => Date.now() }) {
    this.store = store;
    this.file = path.join(dir, "brother-record.jsonl");
    this.history = history;
    this.now = now;
    this.queue = Promise.resolve();
  }

  settings() {
    return { ...DEFAULTS, ...(this.store.read().brotherRecord ?? {}) };
  }

  async setSettings(body) {
    const next = this.settings();
    if (body.warnings !== undefined) {
      if (!["lots", "some"].includes(body.warnings)) throw bad("Warnings are lots or some.");
      next.warnings = body.warnings;
    }
    if (body.strict !== undefined) next.strict = body.strict === true;
    if (body.strictDays !== undefined) {
      const n = Number(body.strictDays);
      if (!Number.isInteger(n) || n < 0 || n > 365) throw bad("The strict time is a whole number of days from 0 to 365.");
      next.strictDays = n;
    }
    await this.store.update((s) => void (s.brotherRecord = next));
    return next;
  }

  async read() {
    let text = "";
    try {
      text = await readFile(this.file, "utf8");
    } catch (error) {
      // Unreadable is not the same as empty: with no answer the careful guess must not be "peace".
      if (error.code !== "ENOENT") throw error;
    }
    const chain = readChain(text);
    const incidents = incidentsOf(chain.events);
    return { ...chain, incidents, standing: standing(incidents, this.settings(), this.now()) };
  }

  #append(make) {
    const run = this.queue.then(async () => {
      const now = await this.read();
      if (now.events.length >= MAX_EVENTS) throw bad("The record is full.", 409);
      const event = { ...make(now), addedAt: new Date(this.now()).toISOString(), prev: now.head };
      await mkdir(path.dirname(this.file), { recursive: true });
      await appendFile(this.file, `${JSON.stringify({ ...event, hash: hashOf(event) })}\n`, { mode: 0o600 });
      return event;
    });
    this.queue = run.catch(() => {});
    return run;
  }

  async addIncident(body, who) {
    const at = body.at ? Date.parse(body.at) : this.now();
    if (Number.isNaN(at)) throw bad("When it happened must look like 2026-11-25T19:30:00Z.");
    if (at > this.now() + 60000) throw bad("It can not have happened in the future.");
    const level = Number(body.level ?? 2);
    if (!Number.isInteger(level) || level < 0 || level > 4) throw bad("How bad it was is a whole number from 0 to 4.");
    const keys = (Array.isArray(body.keys) ? body.keys : []).map(String).filter((k) => /^[A-Za-z0-9_.-]{1,64}$/.test(k)).slice(0, 20);
    const area = body.area ?? "router";
    if (!["router", "cleanliness"].includes(area)) throw bad("An incident is about the router or about cleanliness.");
    const event = { kind: "incident", id: randomUUID(), at: new Date(at).toISOString(), by: who.name, level, area, what: words(body.what, "What happened", 300), said: words(body.said, "What was said", 300, { empty: true }), keys };
    await this.#append(() => event);
    return this.view();
  }

  async addTo(id, kind, body, who) {
    const text = kind === "note" ? words(body.text, "Note", 300) : undefined;
    await this.#append((now) => {
      const incident = now.incidents.find((i) => i.id === id);
      if (!incident) throw bad("That incident is not on the record.", 404);
      if (kind === "peace" && incident.peaceAt) throw bad("Peace was already made about this.", 409);
      if (kind === "mistake" && incident.mistakeAt) throw bad("This is already marked as a mistake.", 409);
      return { kind, of: id, by: who.name, ...(text ? { text } : {}) };
    });
    return this.view();
  }

  // Past changes that dropped something, from the change history (which keeps everything).
  async pastChanges() {
    const found = [];
    for (const impact of [2, 3, 4]) found.push(...(await this.history.list({ impact, limit: 500 })).items);
    return found.sort((a, b) => b.at.localeCompare(a.at)).map((c) => ({ oid: c.oid, at: c.at, person: c.person, impact: c.impact, subject: c.subject, keys: c.keys }));
  }

  async view() {
    const { incidents, standing: now, intact } = await this.read();
    return { settings: this.settings(), standing: now, intact, incidents, changes: await this.pastChanges() };
  }

  // What every screen shows: the state for everyone, the settings' dates for the owner only.
  async summary(who) {
    const { standing: now, intact, incidents } = await this.read();
    const out = { settings: this.settings(), standing: now, intact };
    if (who.role !== "owner") return out;
    const keys = {};
    const seen = (key, at) => { if (!keys[key] || keys[key] < at) keys[key] = at; };
    for (const c of await this.pastChanges()) for (const k of c.keys) seen(k, c.at);
    for (const i of incidents.filter((x) => !x.mistakeAt)) for (const k of i.keys) seen(k, i.at);
    return { ...out, keys };
  }

  // Before a change: the state, and (for the owner) what may be brought up.
  async ahead(who, keys = []) {
    const { standing: now, incidents } = await this.read();
    const past = who.role === "owner" ? broughtUp({ incidents, changes: await this.pastChanges(), keys }) : [];
    return { standing: now, past, warnings: this.settings().warnings };
  }

  // The cap for the household's allowance. A record that can not be read counts as a war.
  async cap() {
    try {
      return (await this.read()).standing;
    } catch {
      return { state: "unreadable", cap: this.settings().strict ? WAR_ALLOWED : null };
    }
  }

  async export(format) {
    const view = await this.view();
    if (format === "csv") {
      // A leading quote mark keeps a spreadsheet from running a cell as a formula.
      const esc = (v) => { const s = String(v ?? ""); return `"${(/^[=+\-@\t]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`; };
      const rows = [["kind", "when", "level", "area", "what", "said", "peace", "mistake"], ...view.incidents.map((i) => ["incident", i.at, i.level, i.area, i.what, i.said, i.peaceAt, i.mistakeAt]), ...view.changes.map((c) => ["change", c.at, c.impact, "router", c.subject, "", "", ""])];
      return { type: "text/csv; charset=utf-8", body: `${rows.map((r) => r.map(esc).join(",")).join("\n")}\n`, name: "brother-record.csv" };
    }
    return { type: "application/json; charset=utf-8", body: JSON.stringify({ format: "material-asus-router-brother-record", version: 1, exportedAt: new Date(this.now()).toISOString(), ...view }, null, 2), name: "brother-record.json" };
  }
}
