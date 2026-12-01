// Before he finds out: what is listed, who sees it, and that found out counts twice and for good.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import feature, { KIND, SAYS } from "../../public/js/features/found-out/index.js";
import { FoundOut, bugsOf, meddledOf } from "../../server/changes/found-out.mjs";
import { startApp } from "../helpers.mjs";
import { assertModuleListed } from "../nav-kit.mjs";

const API = "/api/safety/found-out";
const L = (x) => ({ en: x, yue: `${x}粵` });

test("found-out: the module is listed, and both kinds speak both languages", async () => {
  await assertModuleListed("found-out", feature, { style: true });
  for (const k of Object.keys(KIND)) assert.ok(KIND[k].name.yue && SAYS[k].en && SAYS[k].yue);
});

test("found-out: only problems are problems, only a change past the limit is played with, and never an undo", () => {
  assert.equal(bugsOf([{ id: "a", kind: "tip" }, { id: "b", kind: "problem", title: L("x"), why: L("y") }]).length, 1);
  const c = (o) => ({ oid: "o", changeId: "1", impact: 2, source: "change", person: "Sam", subject: "s", keys: [], at: "2026-01-01T00:00:00Z", override: "note", ...o });
  assert.equal(meddledOf([c(), c({ override: null }), c({ source: "undo" }), c({ impact: 0 })]).length, 1);
});

test("found-out: knowing it clears the line, found out goes on the record and counts twice, once", async () => {
  const state = {};
  const added = [];
  const meter = [];
  let findings = [{ id: "wl0.narrow", kind: "problem", title: L("Narrow"), why: L("Slow") }, { id: "wl1.tkip", kind: "problem", title: L("Old lock"), why: L("Slow") }];
  const f = new FoundOut({ store: { read: () => structuredClone(state), update: async (fn) => fn(state) }, record: { addIncident: async (b) => added.push(b) }, narcissism: { sync: async () => {}, action: async (a) => meter.push(a) }, history: { list: async () => ({ items: [] }) }, readFindings: async () => findings });
  const v = await f.view();
  assert.equal(v.open, 2);
  assert.equal((await f.know(v.items[0].id)).open, 1);
  const bug = v.items[1];
  const after = await f.found(bug.id, { said: "I KNEW it" }, { name: "Pat" });
  assert.equal(after.open, 0);
  assert.equal(added.length, 1);
  assert.match(added[0].what, /He found a router problem first: /);
  assert.equal(meter[0].times, 1, "once from the incident and once more here");
  await assert.rejects(f.found(bug.id, {}, { name: "Pat" }), { status: 409 });
  await assert.rejects(f.know("nothing"), { status: 404 });
  findings = null;
  assert.equal((await f.view()).readable, false, "a router that can not be read is not a router without problems");
});

test("found-out: the real routes are for the owner, and the meter takes twice the level", async () => {
  const t = await startApp();
  try {
    const v = (await t.owner.get(API)).data;
    assert.equal(v.readable, true);
    if (v.items.length) {
      const before = (await t.owner.get("/api/safety/narcissism")).data.total;
      assert.equal((await t.owner.post(`${API}/${v.items[0].id}/found`, {})).status, 200);
      assert.equal((await t.owner.get("/api/safety/narcissism")).data.total - before, 10);
    }
    await t.owner.post("/api/users", { name: "Sam", username: "sam", password: "another horse battery", role: "operator" });
    const sam = t.client();
    await sam.signIn("sam", "another horse battery");
    assert.equal((await sam.get(API)).status, 403);
    assert.equal((await sam.post(`${API}/x/know`, {})).status, 403);
    assert.equal((await t.client().get(API)).status, 401);
  } finally {
    await t.stop();
  }
});

test("found-out: motion stands still when asked", async () => {
  assert.match(await readFile(new URL("../../public/js/features/found-out/style.css", import.meta.url), "utf8"), /prefers-reduced-motion:reduce/);
});
