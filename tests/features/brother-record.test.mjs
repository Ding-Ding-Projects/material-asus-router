// The permanent brother record: it only grows, it says when it was altered, one
// incident lowers what the household allows, and every warning can cite the past.
import assert from "node:assert/strict";
import { appendFile, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { test } from "node:test";
import { broughtUp, incidentsOf, readChain, standing } from "../../server/changes/brother-record.mjs";
import feature from "../../public/js/features/brother-record/index.js";
import { localInput, timelineOf } from "../../public/js/features/brother-record/model.js";
import { PATIENCE_SECONDS, WHY_LIMITS, dayOf, enoughLine, isNuclear, standingText, tooLong } from "../../public/js/features/change-safety/record.js";
import { AREAS, CHECKS, EXPECTATIONS, readChecks } from "../../public/js/features/change-safety/rice.js";
import { startApp } from "../helpers.mjs";
import { assertModuleListed } from "../nav-kit.mjs";

const R = "/api/safety/record";
const fileOf = (t) => path.join(t.dir, "brother-record.jsonl");
const add = (t, body = {}) => t.owner.post(`${R}/incidents`, { what: "The call dropped", level: 3, ...body });
const preview = async (t, changes) => (await t.owner.post("/api/changes/preview", { changes })).data;

test("brother-record: peace, war and settling, and what each allows", () => {
  const settings = { strict: true, strictDays: 14 };
  const now = Date.parse("2026-11-30T12:00:00Z");
  const one = { id: "a", at: "2026-11-20T12:00:00Z", level: 3, peaceAt: null, mistakeAt: null };
  assert.deepEqual([standing([], settings, now).state, standing([], settings, now).cap], ["peace", null]);
  assert.deepEqual([standing([one], settings, now).state, standing([one], settings, now).cap], ["war", 0], "one incident is enough");
  const made = { ...one, peaceAt: "2026-11-25T12:00:00Z" };
  assert.deepEqual([standing([made], settings, now).state, standing([made], settings, now).cap], ["settling", 1]);
  assert.equal(standing([made], settings, now + 10 * 86400000).state, "peace", "the strict time ends");
  assert.equal(standing([made], settings, now + 10 * 86400000).total, 1, "but it is still on the record");
  assert.equal(standing([one], { ...settings, strict: false }, now).cap, null);
  assert.equal(standing([{ ...one, mistakeAt: "2026-11-21T00:00:00Z" }], settings, now).state, "peace");
  assert.equal(standing([one], settings, now).days, 10);
});

test("brother-record: the past is brought up, the same setting first", () => {
  const incidents = [{ at: "2026-01-01", level: 2, what: "old", said: "", keys: [], peaceAt: "x" }, { at: "2026-02-01", level: 4, what: "wrong", said: "", keys: [], mistakeAt: "x" }];
  const changes = [{ at: "2026-03-01", impact: 4, subject: "Network name", keys: ["wl0_ssid"] }, { at: "2026-04-01", impact: 2, subject: "Channel", keys: ["wl0_chanspec"] }];
  assert.deepEqual(broughtUp({ incidents, changes, keys: ["wl0_chanspec"] }).map((p) => p.text), ["Channel", "old", "Network name"]);
  assert.equal(broughtUp({ incidents, changes, keys: ["wl0_chanspec"] })[0].same, true);
  assert.ok(!broughtUp({ incidents, changes }).some((p) => p.text === "wrong"), "a mistake is never mentioned");
  assert.equal(broughtUp({ incidents, changes, limit: 1 }).length, 1);
});

test("brother-record: it only grows, and nothing can take a line out", async () => {
  const t = await startApp();
  try {
    assert.equal((await t.owner.get(R)).data.standing.state, "peace");
    const first = await add(t, { said: "Selfish!", keys: ["wl0_ssid", "<bad>"] });
    assert.equal(first.status, 201);
    const id = first.data.incidents[0].id;
    assert.deepEqual(first.data.incidents[0].keys, ["wl0_ssid"]);
    assert.equal(first.data.standing.state, "war");
    assert.equal((await t.owner.request("DELETE", `${R}/incidents/${id}`)).status, 404);
    assert.equal((await t.owner.post(`${R}/incidents/${id}/note`, { text: "It was during a meeting" })).status, 200);
    const peace = await t.owner.post(`${R}/incidents/${id}/peace`);
    assert.equal(peace.data.standing.state, "settling");
    assert.equal(peace.data.incidents.length, 1, "peace does not remove it");
    assert.equal((await t.owner.post(`${R}/incidents/${id}/peace`)).status, 409);
    const wrong = await t.owner.post(`${R}/incidents/${id}/mistake`);
    assert.ok(wrong.data.incidents[0].mistakeAt);
    assert.equal(wrong.data.standing.total, 0);
    assert.equal((await t.owner.post(`${R}/incidents/nope/note`, { text: "x" })).status, 404);
    for (const body of [{ what: "" }, { what: "x<b>" }, { level: 5 }, { level: 1.5 }, { area: "garden" }, { at: "2999-01-01T00:00:00Z" }, { at: "soon" }, { what: "x".repeat(301) }]) assert.equal((await add(t, body)).status, 400, JSON.stringify(body));
    const chain = readChain(await readFile(fileOf(t), "utf8"));
    assert.deepEqual(chain.events.map((e) => e.kind), ["incident", "note", "peace", "mistake"]);
    assert.equal(chain.intact, true);
    assert.equal(incidentsOf(chain.events)[0].notes.length, 1);
  } finally {
    await t.stop();
  }
});

test("brother-record: many at once are all kept, in one unbroken chain", async () => {
  const t = await startApp();
  try {
    await Promise.all(Array.from({ length: 12 }, (_, i) => add(t, { what: `n${i}` })));
    const chain = readChain(await readFile(fileOf(t), "utf8"));
    assert.equal(chain.events.length, 12);
    assert.equal(chain.intact, true);
  } finally {
    await t.stop();
  }
});

test("brother-record: a change made outside the app shows, and an unreadable record is not peace", async () => {
  const t = await startApp();
  try {
    await add(t, { what: "one" });
    await add(t, { what: "two" });
    const text = await readFile(fileOf(t), "utf8");
    for (const altered of [text.replace('"one"', '"none"'), text.split("\n").slice(1).join("\n"), `${text}not json\n`]) {
      await writeFile(fileOf(t), altered);
      assert.equal((await t.owner.get(R)).data.intact, false);
    }
    await writeFile(fileOf(t), text);
    assert.equal((await t.owner.get(R)).data.intact, true);
    await appendFile(fileOf(t), "");
    t.app.safety.record.file = t.dir; // a folder can not be read as a file
    assert.equal((await t.app.safety.record.cap()).cap, 0);
    assert.equal((await t.owner.get("/api/household/allowance")).data.allowed, 0);
  } finally {
    await t.stop();
  }
});

test("brother-record: one incident lowers the house to Level 0, only the owner goes past it, and quiet changes may wait", async () => {
  const t = await startApp({ safety: { fourKey: true } });
  try {
    const change = [{ id: "qos.down", value: "250000" }];
    const before = await preview(t, change);
    assert.ok(before.impact.level >= 1);
    assert.equal(before.allowance.ok, true);
    assert.equal(before.confirmation.required, false);
    await add(t);
    const after = await preview(t, change);
    assert.equal(after.allowance.ok, false);
    assert.equal(after.allowance.allowed, 0);
    assert.equal(after.confirmation.required, true, "the keys are asked for");
    const refused = await t.owner.post("/api/changes/apply", { previewId: after.id });
    assert.equal(refused.data.code, "ALLOWANCE");
    assert.equal(refused.data.detail.record.state, "war");
    assert.match(refused.data.error, /permanent record/);
    assert.match(refused.data.error, /owner is in control/);
    const wifi = await t.owner.post("/api/changes/apply", { previewId: (await preview(t, [{ id: "wl0.ssid", value: "Harbour Home 2" }])).id });
    assert.equal(wifi.data.code, "ALLOWANCE", "a permanent change too, even with nobody set up");
    await t.owner.post("/api/users", { name: "Alex", username: "alex", password: "another long password", role: "operator" });
    const alex = t.client();
    await alex.signIn("alex", "another long password");
    const p = (await alex.post("/api/changes/preview", { changes: change })).data;
    assert.equal((await alex.post("/api/changes/apply", { previewId: p.id, override: true })).data.code, "OVERRIDE_OWNER");
    assert.equal((await t.owner.post("/api/changes/apply", { previewId: after.id, override: true })).data.code, "CONFIRM_REQUIRED", "the owner may, with the keys");
    const ctx = await t.app.session.context();
    assert.equal((await t.app.safety.allowance(ctx, { ignoreRecord: true })).allowed, 3, "a change that waits for an empty Wi-Fi is not held by the record");
    await t.owner.post(`${R}/settings`, { strict: false });
    assert.equal((await t.owner.get("/api/household/allowance")).data.allowed, 3);
  } finally {
    await t.stop();
  }
});

test("brother-record: what happened is for the owner, the state is for everyone", async () => {
  const t = await startApp();
  try {
    await add(t, { keys: ["wl0_ssid"] });
    await t.owner.post("/api/users", { name: "Alex", username: "alex", password: "another long password", role: "operator" });
    const alex = t.client();
    await alex.signIn("alex", "another long password");
    for (const url of [R, `${R}/export`]) assert.equal((await alex.get(url)).status, 403, url);
    for (const url of [`${R}/incidents`, `${R}/settings`]) assert.equal((await alex.post(url, { what: "x" })).status, 403, url);
    const seen = await alex.get(`${R}/summary`);
    assert.equal(seen.data.standing.state, "war");
    assert.ok(!seen.text.includes("The call dropped") && !seen.data.keys);
    assert.deepEqual((await alex.post("/api/safety/ahead", {})).data.past, []);
    assert.ok((await t.owner.get(`${R}/summary`)).data.keys.wl0_ssid);
    assert.equal((await t.client().get(`${R}/summary`)).status, 401);
  } finally {
    await t.stop();
  }
});

test("brother-record: looking ahead names the level and the past, and changes nothing", async () => {
  const t = await startApp();
  try {
    await add(t, { what: "The name changed", keys: ["wl0_ssid"] });
    const p = await preview(t, [{ id: "wl0.ssid", value: "Harbour Home 2" }]);
    const ahead = (await t.owner.post("/api/safety/ahead", { previewId: p.id })).data;
    assert.equal(ahead.level, 4);
    assert.equal(ahead.past[0].text, "The name changed");
    assert.equal(ahead.past[0].same, true);
    assert.equal((await t.owner.post("/api/safety/ahead", { action: "ping" })).data.level, 0);
    assert.equal((await t.owner.post("/api/safety/ahead", { action: "reboot" })).data.level, 3);
    assert.equal((await t.owner.post("/api/safety/ahead", { action: "nope" })).status, 404);
    assert.equal((await t.owner.post("/api/safety/ahead", { previewId: "gone" })).status, 410);
    assert.equal((await t.owner.get("/api/changes/history")).data.length ?? (await t.owner.get("/api/changes/history")).data.items?.length ?? 0, 0);
  } finally {
    await t.stop();
  }
});

test("brother-record: a past Level 2 change is brought up too, with its date", async () => {
  const t = await startApp();
  try {
    const p = await preview(t, [{ id: "wl0.ssid", value: "Harbour Home 2" }]);
    assert.equal((await t.owner.post("/api/changes/apply", { previewId: p.id })).data.status, "applied");
    const view = (await t.owner.get(R)).data;
    assert.equal(view.changes[0].impact, 4);
    const again = await preview(t, [{ id: "wl0.ssid", value: "Harbour Home 3" }]);
    const ahead = (await t.owner.post("/api/safety/ahead", { previewId: again.id })).data;
    assert.equal(ahead.past[0].kind, "change");
    assert.equal(ahead.past[0].same, true);
    assert.equal(view.standing.state, "peace", "a change alone is not an incident");
  } finally {
    await t.stop();
  }
});

test("brother-record: settings are checked, and the exports hold everything", async () => {
  const t = await startApp();
  try {
    for (const body of [{ warnings: "none" }, { strictDays: -1 }, { strictDays: 1.5 }, { strictDays: 999 }]) assert.equal((await t.owner.post(`${R}/settings`, body)).status, 400, JSON.stringify(body));
    assert.equal((await t.owner.post(`${R}/settings`, { warnings: "some", strictDays: 3 })).data.strictDays, 3);
    assert.equal((await add(t, { what: "A grain of rice", area: "cleanliness" })).data.incidents[0].area, "cleanliness");
    await add(t, { what: "=HYPERLINK(1)" });
    const csv = await t.owner.get(`${R}/export?format=csv`);
    assert.match(csv.headers.get("content-disposition"), /brother-record\.csv/);
    assert.match(csv.text, /"'=HYPERLINK/, "a spreadsheet does not run it");
    assert.equal((await t.owner.get(`${R}/export`)).data.incidents.length, 2);
  } finally {
    await t.stop();
  }
});

test("brother-record: every warning line has both languages, and gets louder", () => {
  assert.equal(enoughLine(0), null);
  for (const state of ["peace", "settling", "war"]) for (const n of [1, 2, 3, 4]) {
    const l = enoughLine(n, state);
    assert.ok(l.en && l.yue && l.en !== l.yue, `${state} ${n}`);
  }
  assert.match(WHY_LIMITS.owner.en, /You are in control.*so your brother doesn't get mad/);
  assert.ok(WHY_LIMITS.owner.yue && WHY_LIMITS.other.yue);
  assert.equal(PATIENCE_SECONDS, 0.1);
  assert.equal(tooLong(5), 50);
  assert.equal(tooLong(90), 900);
  assert.equal(isNuclear(0, "war"), false, "nothing that cuts nobody off");
  assert.equal(isNuclear(1, "peace"), false);
  assert.equal(isNuclear(1, "war"), true);
  assert.equal(isNuclear(2, "peace"), true);
  assert.equal(isNuclear(2, "peace", false), false, "Less warnings");
  assert.equal(isNuclear(3, "peace", false), true, "the router down is always nuclear");
  for (const n of [1, 2]) assert.match(enoughLine(n).en, /0\.1 seconds/);
  assert.match(enoughLine(3).en, /past/);
  assert.match(enoughLine(2).en, /permanent brother record/);
  for (const s of [{ state: "peace", total: 0 }, { state: "peace", total: 2, days: 1 }, { state: "war", open: 1 }, { state: "settling", until: "2026-12-01T00:00:00Z" }, { state: "unreadable" }]) assert.ok(standingText(s).en && standingText(s).yue);
  assert.equal(dayOf("nothing"), "");
});

test("brother-record: the timeline, the search and the module", async () => {
  const view = { incidents: [{ id: "a", at: "2026-02-01", level: 3, what: "Call dropped", said: "Selfish", notes: [{ text: "meeting" }] }], changes: [{ oid: "b", at: "2026-03-01", impact: 4, subject: "Network name" }] };
  assert.deepEqual(timelineOf(view).map((r) => r.id), ["b", "a"]);
  assert.deepEqual(timelineOf(view, { kind: "incident" }).map((r) => r.id), ["a"]);
  assert.deepEqual(timelineOf(view, { q: "MEETING" }).map((r) => r.id), ["a"]);
  assert.deepEqual(timelineOf(view, { q: "x", match: (text) => /net.ork/i.test(text) }).map((r) => r.id), ["b"]);
  assert.deepEqual(timelineOf({ ...view, incidents: [{ ...view.incidents[0], area: "cleanliness" }] }, { kind: "cleanliness" }).map((r) => r.id), ["a"]);
  assert.match(EXPECTATIONS.en, /Even a grain of rice turned around is enough to start a war!/);
  assert.ok(EXPECTATIONS.yue.includes("米"));
  assert.deepEqual(AREAS.map((a) => a.id), ["router", "cleanliness"]);
  assert.equal(CHECKS.length, 6);
  assert.deepEqual(readChecks('{"day":"d","done":["rice","nope"]}', "d"), ["rice"]);
  assert.deepEqual(readChecks('{"day":"d","done":["rice"]}', "e"), [], "a new day starts again");
  assert.deepEqual(readChecks("broken", "d"), []);
  assert.match(localInput(new Date()), /^\d{4}-\d\d-\d\dT\d\d:\d\d$/);
  await assertModuleListed("brother-record", feature, { style: true });
});

test("brother-record: every way of applying a change goes through the warning first", async () => {
  const src = async (p) => readFile(new URL(`../../public/js/${p}`, import.meta.url), "utf8");
  const safety = await src("features/change-safety/safety.js");
  for (const name of ["applyLive", "applyPreviewId", "runAction", "installApiGuard", "stackStep"]) {
    const from = safety.indexOf(`function ${name}(`);
    const body = safety.slice(from, safety.indexOf("\n}\n", from));
    assert.match(body, /await gate\(/, name);
  }
  assert.match((await src("dock.js")).split("const apply = async")[1].slice(0, 200), /await gate\(/);
  assert.match(await src("features/change-safety/history-screen.js"), /await gate\(/);
});
