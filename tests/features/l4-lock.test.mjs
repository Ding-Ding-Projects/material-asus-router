// Level 4 is locked while the brother's devices are on: the server refuses it whatever keys
// come with it, five keys open it for ten minutes, and everything below Level 4 is as it was.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { L4Lock, UNLOCK_MS, devicesOn } from "../../server/changes/l4-lock.mjs";
import { BROTHER_SAYS, minutesLeft } from "../../public/js/features/change-safety/war-prevented.js";
import { refusalText } from "../../public/js/features/change-safety/model.js";
import { startApp } from "../helpers.mjs";

const member = (devices) => ({ members: [{ devices }] });
const make = ({ devices = [{ mac: "x" }], presence, on, now = () => 1000 } = {}) => {
  const state = { settings: on === undefined ? {} : { l4Lock: on } };
  return new L4Lock({ now, session: { context: async () => ({}) }, store: { read: () => structuredClone(state), update: async (fn) => fn(state) }, household: { state: () => member(devices), presence: presence ?? (async () => seen(["Laptop"])) } });
};
const seen = (labels, extra = {}) => ({ routerReadable: true, members: [{ configured: true, name: "Alex", sources: [{ source: "wifi", devices: labels.map((label) => ({ label })) }] }], ...extra });

test("l4-lock: on by default, locked only while a device is on, and careful when it cannot tell", async () => {
  assert.equal((await make().state()).locked, true);
  assert.deepEqual((await make().state()).devices.map((d) => d.label), ["Laptop"]);
  assert.equal((await make({ presence: async () => seen([]) }).state()).locked, false, "nobody's device is on");
  assert.equal((await make({ presence: async () => { throw new Error("no"); } }).state()).locked, true, "a failed reading is not an empty house");
  assert.equal((await make({ presence: async () => seen([], { routerReadable: false }) }).state()).locked, true);
  assert.equal((await make({ devices: [] }).state()).locked, false, "nobody is set up, so nobody's devices can be on");
  assert.equal((await make({ on: false }).state()).locked, false);
  assert.deepEqual(devicesOn({ members: [{ configured: false, sources: [{ source: "wifi", devices: [{ label: "x" }] }] }, { configured: true, sources: [{ source: "homeAssistant", devices: [{ label: "y" }] }] }] }), []);
});

test("l4-lock: an opening lasts ten minutes, and locking or switching on ends it", async () => {
  let now = 1000;
  const l = make({ now: () => now });
  l.unlock();
  assert.equal((await l.state()).locked, false);
  now += UNLOCK_MS - 1;
  assert.equal((await l.state()).locked, false);
  now += 2;
  assert.equal((await l.state()).locked, true);
  l.unlock();
  l.lock();
  assert.equal((await l.state()).locked, true);
  l.unlock();
  await l.setOn(true);
  assert.equal((await l.state()).locked, true);
});

async function home({ fourKey = true } = {}) {
  const t = await startApp({ safety: { fourKey } });
  t.app.household = t.app.safety.household;
  await t.owner.post("/api/household/members", { name: "Alex", nameYue: "阿力", awayAllowance: 3, homeAllowance: 3, allowances: { work: 3, sleep: 3, home: 3 }, devices: [{ mac: "AA:BB:CC:00:11:22", label: "Work laptop" }] });
  await t.owner.request("PUT", "/api/household", { madness: 3 });
  let on = true;
  const real = t.app.safety.household.presence.bind(t.app.safety.household);
  t.app.safety.household.presence = async (ctx) => { const p = await real(ctx); for (const m of p.members) if (m.name === "Alex") Object.assign(m, { state: on ? "home" : "away", sources: [{ source: "wifi", state: on ? "home" : "away", devices: on ? [{ label: "Work laptop" }] : [] }] }); return p; };
  return { t, devices: (value) => { on = value; } };
}
const ssid = async (t, value = "Harbour Home 2") => (await t.owner.post("/api/changes/preview", { changes: [{ id: "wl0.ssid", value }] })).data;

test("l4-lock: a Level 4 change is refused while his devices are on, and nothing is written", async () => {
  const { t, devices } = await home({ fourKey: false });
  try {
    const before = t.router.nvram.wl0_ssid;
    const p = await ssid(t);
    const ahead = (await t.owner.post("/api/safety/ahead", { previewId: p.id })).data;
    assert.equal(ahead.l4.locked, true);
    for (const body of [{}, { override: true }, { override: true, confirmation: { nonce: "x" } }]) {
      const r = await t.owner.post("/api/changes/apply", { previewId: p.id, ...body });
      assert.equal(r.data.code, "L4_LOCKED", JSON.stringify(r.data));
      assert.equal(r.status, 423);
      assert.match(r.data.error, /War prevented/);
      assert.equal(r.data.detail.l4.devices[0].label, "Work laptop");
    }
    assert.equal((await t.owner.post("/api/changes/live", { changes: [{ id: "wl0.ssid", value: "Harbour Home 3" }], override: true })).data.code, "L4_LOCKED");
    assert.equal(t.router.nvram.wl0_ssid, before);
    const small = (await t.owner.post("/api/changes/preview", { changes: [{ id: "qos.down", value: "250000" }] })).data;
    assert.equal((await t.owner.post("/api/changes/apply", { previewId: small.id })).data.status, "applied", "below Level 4 nothing changed");
    devices(false);
    assert.equal((await t.owner.get("/api/safety/l4")).data.locked, false);
    assert.notEqual((await t.owner.post("/api/changes/apply", { previewId: (await ssid(t)).id })).data.code, "L4_LOCKED");
  } finally {
    await t.stop();
  }
});

test("l4-lock: unlocking and switching off take the five keys, and only the owner's", async () => {
  const { t } = await home();
  try {
    for (const kind of ["unlock", "off"]) {
      const r = await t.owner.post(`/api/safety/l4/${kind}`, {});
      assert.equal(r.data.code, "CONFIRM_REQUIRED");
      assert.ok(r.data.detail.confirmation.steps.permanent, "the fifth key");
      assert.equal(r.data.detail.confirmation.impact, 4);
      assert.ok((await t.owner.post(`/api/safety/l4/${kind}`, { confirmation: { nonce: "made up" } })).status >= 400);
    }
    const other = (await t.owner.post("/api/safety/l4/off", {})).data.detail.confirmation;
    assert.ok((await t.owner.post("/api/safety/l4/unlock", { confirmation: { nonce: other.nonce } })).status >= 400, "keys for one thing do not open another");
    const s = (await t.owner.get("/api/safety/l4")).data;
    assert.deepEqual([s.on, s.locked], [true, true]);
    await t.owner.post("/api/users", { name: "Sam", username: "sam", password: "another long password", role: "operator" });
    const sam = t.client();
    await sam.signIn("sam", "another long password");
    for (const kind of ["unlock", "off", "on", "lock"]) assert.equal((await sam.post(`/api/safety/l4/${kind}`, {})).status, 403, kind);
    const seenBySam = (await sam.get("/api/safety/l4")).data;
    assert.equal(seenBySam.locked, true);
    assert.deepEqual(seenBySam.devices, [], "whose devices are on is for the owner");
    assert.equal((await t.client().get("/api/safety/l4")).status, 401);
  } finally {
    await t.stop();
  }
});

test("l4-lock: the real five keys open it, the change still asks for its own, and locking closes it", async () => {
  const { t } = await home();
  try {
    const c = (await t.owner.post("/api/safety/l4/unlock", {})).data.detail.confirmation;
    t.app.safety.confirm.now = () => Date.now() + 10000;
    const proof = { nonce: c.nonce, ackPeople: c.steps.acknowledge.people.map((p) => p.id), typed: c.steps.typeName.shortName, holdMs: c.steps.hold.minMs, chord: true, permanent: true };
    const opened = await t.owner.post("/api/safety/l4/unlock", { confirmation: proof });
    assert.equal(opened.status, 200, JSON.stringify(opened.data));
    assert.equal(opened.data.locked, false);
    assert.ok(opened.data.unlockedUntil);
    const r = await t.owner.post("/api/changes/apply", { previewId: (await ssid(t)).id, override: true });
    assert.equal(r.data.code, "CONFIRM_REQUIRED", "unlocking is not confirming");
    assert.equal((await t.owner.post("/api/safety/l4/lock", {})).data.locked, true);
    assert.equal((await t.owner.post("/api/changes/apply", { previewId: (await ssid(t)).id, override: true })).data.code, "L4_LOCKED");
  } finally {
    await t.stop();
  }
});

test("l4-lock: the scene says it outright, and every road to Level 4 passes it", async () => {
  assert.match(BROTHER_SAYS.en, /launch every single energy.*all madness possible.*world explodes down/);
  assert.ok(BROTHER_SAYS.yue);
  assert.equal(minutesLeft(new Date(61000).toISOString(), 0), "1:01");
  assert.equal(minutesLeft("nothing"), "0:00");
  assert.ok(refusalText({ code: "L4_LOCKED" }).yue);
  const src = await readFile(new URL("../../public/js/features/change-safety/safety.js", import.meta.url), "utf8");
  for (const name of ["gate", "warnBrother", "guarded"]) {
    const from = src.indexOf(`function ${name}(`);
    assert.match(src.slice(from, src.indexOf("\n}\n", from)), /passL4\(/, name);
  }
});
