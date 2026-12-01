// The narcissism meter: how much of it you will get, per madness. It only ever goes up.
//
// One line per event in narcissism-meter.jsonl (in the data folder), only ever added to, each with
// the hash of the line before it. Undoing a change puts the setting back and leaves the meter where
// it is, making peace or marking a mistake too, and there is no way to reset it. What was already in
// the change history and on the record when the meter was first read counts, with its own date:
// the past from years ago is brought up as well. It is a household joke, not a diagnosis.
import { createHash } from "node:crypto";
import { appendFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { POINTS } from "../../public/js/features/change-safety/narcissism-model.js";
import { readChain } from "./brother-record.mjs";

const hashOf = (event) => createHash("sha256").update(JSON.stringify(event)).digest("hex");

export class NarcissismMeter {
  constructor({ dir, history, record, now = () => Date.now() }) {
    Object.assign(this, { file: path.join(dir, "narcissism-meter.jsonl"), history, record, now });
    this.queue = Promise.resolve();
  }

  async read() {
    try {
      return readChain(await readFile(this.file, "utf8"));
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
      return readChain("");
    }
  }

  // Adds what is not on the meter yet. A ref counts once, so reading twice never counts twice.
  #add(make) {
    const run = this.queue.then(async () => {
      const chain = await this.read();
      const seen = new Set(chain.events.map((e) => e.ref));
      let prev = chain.head;
      let text = "";
      for (const e of await make()) {
        const points = (POINTS[e.level] ?? 0) * (e.times ?? 1);
        if (!points || seen.has(e.ref)) continue;
        seen.add(e.ref);
        const event = { ref: e.ref, kind: e.kind, at: e.at, level: e.level, points, what: String(e.what ?? "").slice(0, 160), keys: e.keys ?? [], addedAt: new Date(this.now()).toISOString(), prev };
        prev = hashOf(event);
        text += `${JSON.stringify({ ...event, hash: prev })}\n`;
      }
      if (text) {
        await mkdir(path.dirname(this.file), { recursive: true });
        await appendFile(this.file, text, { mode: 0o600 });
      }
    });
    this.queue = run.catch(() => {});
    return run;
  }

  // Every change that disturbed the house and every incident. An undo is not a new madness.
  sync() {
    return this.#add(async () => {
      const found = [];
      for (const level of [1, 2, 3, 4])
        for (let offset = 0; ; offset += 500) {
          const { items } = await this.history.list({ impact: level, limit: 500, offset });
          for (const c of items) if (c.source !== "undo") found.push({ ref: `change:${c.changeId || c.oid}`, kind: "change", at: c.at, level, what: c.subject, keys: c.keys });
          if (items.length < 500) break;
        }
      for (const i of (await this.record.read()).incidents) found.push({ ref: `incident:${i.id}`, kind: "incident", at: i.at, level: i.level, what: i.what, keys: i.keys });
      return found.sort((a, b) => a.at.localeCompare(b.at));
    });
  }

  // Something that is not a setting, such as a reboot.
  action({ ref, level, what, times = 1 }) {
    return this.#add(async () => [{ ref: `action:${ref}`, kind: "action", at: new Date(this.now()).toISOString(), level, what, times }]);
  }

  async total() {
    // The past is put on the meter once, the first time anybody looks.
    await (this.synced ??= this.sync().catch(() => { this.synced = null; }));
    const { events, intact } = await this.read();
    return { total: events.reduce((n, e) => n + (e.points || 0), 0), count: events.length, intact, since: events.reduce((min, e) => (!min || e.at < min ? e.at : min), null) };
  }

  async view() {
    await this.sync();
    const { events } = await this.read();
    return { ...(await this.total()), events: events.map(({ ref, kind, at, level, points, what }) => ({ ref, kind, at, level, points, what })).sort((a, b) => b.at.localeCompare(a.at)) };
  }
}
