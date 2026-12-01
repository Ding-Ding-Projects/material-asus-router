// What he could find out before you: router problems nobody has looked at, and settings that were
// played with although the household said no. It only reads the router. Marking a problem as known
// is kept; "he found out" adds an incident to the permanent record and twice the points of its
// level to the narcissism meter.
import { createHash } from "node:crypto";

export const BUG_LEVEL = 2;
const bad = (message, status = 400) => Object.assign(new Error(message), { status, code: "FOUND_OUT" });
const refOf = (text) => createHash("sha256").update(text).digest("hex").slice(0, 16);
export const FOUND_TIMES = 2;

// A change somebody made past what the household allows, with the note they left for going on.
export function meddledOf(commits) {
  return commits.filter((c) => c.override && c.source !== "undo" && c.impact >= 1).map((c) => ({ id: `change-${c.changeId || c.oid}`, kind: "meddled", at: c.at, level: Math.min(4, c.impact), title: { en: c.subject, yue: c.subject }, why: { en: `${c.person} went past the household's limit.`, yue: `${c.person} 越過咗屋企嘅限制。` }, keys: c.keys }));
}
export function bugsOf(findings) {
  return findings.filter((f) => f.kind === "problem").map((f) => ({ id: `bug-${refOf(f.id)}`, kind: "bug", at: null, level: BUG_LEVEL, title: f.title, why: f.why, keys: [] }));
}

export class FoundOut {
  constructor({ store, record, narcissism, history, readFindings, now = () => Date.now() }) {
    Object.assign(this, { store, record, narcissism, history, readFindings, now });
  }

  #saved() {
    return this.store.read().foundOut ?? {};
  }

  async view() {
    let bugs = [];
    let readable = true;
    try {
      bugs = bugsOf(await this.readFindings());
    } catch {
      // A router that can not be read is not a router without problems.
      readable = false;
    }
    const changes = [];
    for (const impact of [1, 2, 3, 4]) changes.push(...(await this.history.list({ impact, limit: 500 })).items);
    const saved = this.#saved();
    const stamp = new Date(this.now()).toISOString();
    const items = [...bugs, ...meddledOf(changes)].map((i) => ({ ...i, at: i.at ?? saved[i.id]?.firstSeen ?? stamp, knownAt: saved[i.id]?.knownAt ?? null, foundAt: saved[i.id]?.foundAt ?? null }));
    const fresh = items.filter((i) => i.kind === "bug" && !saved[i.id]);
    if (fresh.length) await this.store.update((s) => { s.foundOut ??= {}; for (const i of fresh) s.foundOut[i.id] = { firstSeen: stamp }; });
    items.sort((a, b) => Number(Boolean(a.foundAt || a.knownAt)) - Number(Boolean(b.foundAt || b.knownAt)) || b.level - a.level || b.at.localeCompare(a.at));
    return { readable, items: items.slice(0, 200), open: items.filter((i) => !i.knownAt && !i.foundAt).length, times: FOUND_TIMES };
  }

  async #item(id) {
    const item = (await this.view()).items.find((i) => i.id === id);
    if (!item) throw bad("That is not on the list any more.", 404);
    return item;
  }

  async #mark(id, what) {
    await this.store.update((s) => {
      s.foundOut ??= {};
      s.foundOut[id] = { ...s.foundOut[id], ...what };
      // Bounded: the oldest bugs nobody sees any more go first.
      const ids = Object.keys(s.foundOut);
      for (const old of ids.slice(0, Math.max(0, ids.length - 500))) delete s.foundOut[old];
    });
  }

  async know(id) {
    await this.#item(id);
    await this.#mark(id, { knownAt: new Date(this.now()).toISOString() });
    return this.view();
  }

  async found(id, body, who) {
    const item = await this.#item(id);
    if (item.foundAt) throw bad("He already found out about this.", 409);
    await this.#mark(id, { foundAt: new Date(this.now()).toISOString() });
    const clean = (v) => String(v).replace(/[<>\x00-\x1f]/g, " ").slice(0, 200);
    const what = `${item.kind === "bug" ? "He found a router problem first" : "He found out about a setting"}: ${clean(item.title.en)}`;
    const said = String(body.said ?? "").trim();
    await this.record.addIncident({ level: item.level, what: what.slice(0, 300), said: said.slice(0, 300), keys: item.keys }, who);
    await this.narcissism.sync().catch(() => {});
    await this.narcissism.action({ ref: `found-${id}`, level: item.level, what, times: FOUND_TIMES - 1 }).catch(() => {});
    return this.view();
  }
}
