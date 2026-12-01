// The narcissism meter: every madness counts once, the past counts too, and nothing lowers it.
import assert from "node:assert/strict";
import { appendFile, readFile, rm } from "node:fs/promises";
import path from "node:path";
import { test } from "node:test";
import * as m from "../../public/js/features/change-safety/narcissism-model.js";
import { NarcissismMeter } from "../../server/changes/narcissism-meter.mjs";
import { startApp } from "../helpers.mjs";

const API = "/api/safety/narcissism";
const apply = async (t, changes, extra = {}) => {
  const p = (await t.owner.post("/api/changes/preview", { changes })).data;
  return t.owner.post("/api/changes/apply", { previewId: p.id, override: true, ...extra });
};

test("narcissism: points and ranks only go up, in both languages", () => {
  assert.equal(m.POINTS[0], 0);
  for (let n = 1; n < m.POINTS.length; n += 1) assert.ok(m.POINTS[n] > m.POINTS[n - 1]);
  for (let n = 1; n < m.RANKS.length; n += 1) assert.ok(m.RANKS[n][0] > m.RANKS[n - 1][0]);
  for (const [from, , text] of m.RANKS) assert.ok(text.en && text.yue && m.rankOf(from).text === text);
  assert.equal(m.rankOf(1e9).next, null);
  assert.equal(m.rankOf(-5).index, 0);
  assert.equal(m.pointsOf(99), m.POINTS[4]);
  assert.match(m.gainText(3).en, /\+20, for good\. Undo does not take it back/);
  assert.match(m.METER_GUESS.en, /not a diagnosis/);
});

test("narcissism: a change adds to it, undo does not take it back, and reading twice counts once", async () => {
  const t = await startApp();
  try {
    assert.equal((await t.owner.get(API)).data.total, 0);
    const done = await apply(t, [{ id: "wl0.ssid", value: "New name" }]);
    assert.equal(done.status, 200, JSON.stringify(done.data));
    const first = (await t.owner.get(API)).data;
    assert.equal(first.total, 100);
    assert.equal((await t.owner.get(API)).data.total, 100);
    const undone = await t.owner.post("/api/safety/undo", { override: true });
    assert.equal(undone.status, 200, JSON.stringify(undone.data));
    const after = (await t.owner.get(API)).data;
    assert.equal(after.total, 100, "the setting went back, the meter did not");
    assert.equal((await t.owner.get("/api/safety/record/summary")).data.narcissism.total, after.total);
  } finally {
    await t.stop();
  }
});

test("narcissism: an incident counts with its own date, and peace or a mistake leaves it", async () => {
  const t = await startApp();
  try {
    const out = await t.owner.post("/api/safety/record/incidents", { level: 3, what: "He lost a call", at: "2021-03-04T10:00:00Z" });
    assert.equal(out.status, 201);
    const id = out.data.incidents[0].id;
    assert.equal((await t.owner.get(API)).data.total, 20);
    await t.owner.post(`/api/safety/record/incidents/${id}/peace`, {});
    await t.owner.post(`/api/safety/record/incidents/${id}/mistake`, {});
    const v = (await t.owner.get(API)).data;
    assert.equal(v.total, 20);
    assert.equal(v.since, "2021-03-04T10:00:00.000Z", "the past from years ago");
    for (const method of ["POST", "PUT", "PATCH", "DELETE"]) assert.ok((await t.owner.request(method, API, {})).status >= 404, `${method} does nothing`);
    assert.equal((await t.owner.get(API)).data.total, 20);
  } finally {
    await t.stop();
  }
});

test("narcissism: undo entries are not counted, the rest is, and a lost history does not lower it", async () => {
  const t = await startApp();
  try {
    const items = [{ oid: "a", changeId: "1", source: "change", at: "2020-01-01T00:00:00Z", subject: "Reboot night", keys: [] }, { oid: "b", changeId: "2", source: "undo", at: "2020-01-02T00:00:00Z", subject: "Undo", keys: [] }];
    let list = items;
    const meter = new NarcissismMeter({ dir: path.join(t.dir, "nm"), history: { list: async ({ impact }) => ({ items: impact === 2 ? list : [] }) }, record: { read: async () => ({ incidents: [] }) } });
    assert.equal((await meter.view()).total, 5);
    await Promise.all([meter.sync(), meter.sync(), meter.sync()]);
    list = [];
    assert.equal((await meter.view()).total, 5);
    await meter.action({ ref: "r1", level: 3, what: "Reboot" });
    await meter.action({ ref: "r1", level: 3, what: "Reboot" });
    assert.equal((await meter.total()).total, 25);
    assert.equal((await meter.total()).intact, true);
    const text = await readFile(meter.file, "utf8");
    await rm(meter.file);
    await appendFile(meter.file, text.replace('"points":20', '"points":0'));
    assert.equal((await meter.total()).intact, false, "a line changed by hand shows");
  } finally {
    await t.stop();
  }
});

test("narcissism: what he brings up is for the owner; the number is for everyone signed in", async () => {
  const t = await startApp();
  try {
    await t.owner.post("/api/users", { name: "Sam", username: "sam", password: "another horse battery", role: "viewer" });
    const sam = t.client();
    await sam.signIn("sam", "another horse battery");
    assert.equal((await sam.get(API)).status, 403);
    assert.equal((await sam.get("/api/safety/record/summary")).data.narcissism.total, 0);
    assert.equal((await t.client().get(API)).status, 401);
  } finally {
    await t.stop();
  }
});

test("narcissism: it is on every warning, after a change, and on three screens", async () => {
  const js = (f) => readFile(new URL(`../../public/js/features/${f}`, import.meta.url), "utf8");
  const safety = await js("change-safety/safety.js");
  for (const rx of [/narcissismGain\(1\)/, /narcissismGain\(2\)/, /narcissismGain\(3\)/, /narcissismGain\(4\)/, /narcissismGain\(level\)/, /nm-toast/]) assert.match(safety, rx);
  assert.match(await js("change-safety/war-prevented.js"), /narcissismGain\(4\)/);
  for (const f of ["change-safety/index.js", "household/index.js", "brother-record/index.js"]) assert.match(await js(f), /narcissismCard\(/, f);
  const css = await readFile(new URL("../../public/style.css", import.meta.url), "utf8");
  assert.match(css, /reduce\)\{\.nm-card \*/);
});
