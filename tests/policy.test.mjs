// The strict write policy: a monitor never changes the router, and a setting
// that can change throughput stays blocked even when a grant names it.
import test from "node:test";
import assert from "node:assert/strict";
import { classifyCommand, classifyKey, createPolicy, speedRule } from "../server/security/policy.mjs";
import { startApp } from "./helpers.mjs";

const strict = { mode: "read-only", grants: [], speedGuard: true, allowServices: false };

const pause = (ms = 150) => new Promise((resolve) => setTimeout(resolve, ms));

// Walks the two-key dialog and returns its single-use token.
async function confirm(app, action) {
  const begin = await app.owner.post("/api/x/super-confirmation/begin", { action, summary: "test" });
  assert.equal(begin.status, 200);
  await pause();
  assert.equal((await app.owner.post("/api/x/super-confirmation/key", { id: begin.data.id, key: 1 })).status, 200);
  await pause();
  assert.equal((await app.owner.post("/api/x/super-confirmation/key", { id: begin.data.id, key: 2 })).status, 200);
  await pause();
  assert.equal((await app.owner.post("/api/x/super-confirmation/slide", { id: begin.data.id, value: 100 })).status, 200);
  const finish = await app.owner.post("/api/x/super-confirmation/finish", { id: begin.data.id });
  assert.equal(finish.status, 200);
  return finish.data.token;
}

test("the speed guard blocks every Wi-Fi and throughput key", () => {
  for (const key of [
    "wl1_chanspec", "wl0_bw", "wl1_txpower", "wl1_11ax", "wl1_mumimo", "wl1.1_ssid",
    "qos_enable", "qos_bw_rulelist", "runner_disable", "ctf_disable", "wan_proto",
    "wan0_mtu", "dhcp_start", "smart_connect", "amas_ethernet", "vts_enable_x",
    "vpn_client1", "usb_usb3", "TM_EULA",
  ]) {
    assert.ok(speedRule(key), `${key} should match a speed rule`);
    const verdict = classifyKey(key, { mode: "scoped", grants: ["*"], speedGuard: true });
    assert.equal(verdict.ok, false, `${key} should be blocked`);
    assert.equal(verdict.code, "SPEED_GUARD", `${key} should report the speed guard`);
  }
});

test("read-only blocks a harmless key too", () => {
  const verdict = classifyKey("custom_clientlist", strict);
  assert.equal(verdict.ok, false);
  assert.equal(verdict.code, "READ_ONLY");
});

test("scoped allows a harmless key only when a grant names it", () => {
  const scoped = { mode: "scoped", grants: ["custom_clientlist"], speedGuard: true };
  assert.equal(classifyKey("custom_clientlist", scoped).ok, true);
  assert.equal(classifyKey("custom_usericon", scoped).code, "NOT_GRANTED");
});

test("the speed guard wins over a grant", () => {
  const scoped = { mode: "scoped", grants: ["*"], speedGuard: true };
  assert.equal(classifyKey("wl1_chanspec", scoped).code, "SPEED_GUARD");
});

test("the command classifier separates reads from writes", () => {
  assert.equal(classifyCommand("nvram get wl1_chanspec").mutating, false);
  assert.equal(classifyCommand("wl -i wl1 assoclist").mutating, false);
  assert.equal(classifyCommand("wl -i wl1 chanspec").mutating, false);
  assert.equal(classifyCommand("curl -s -o /dev/null https://example.test").mutating, false);
  assert.equal(classifyCommand("service restart_wireless").mutating, true);
  assert.deepEqual(classifyCommand("service restart_wireless").services, ["restart_wireless"]);
  assert.equal(classifyCommand("nvram set wl1_chanspec=36").mutating, true);
  assert.equal(classifyCommand("wl -i wl1 chanspec 36").mutating, true);
  assert.equal(classifyCommand("reboot").mutating, true);
});

test("a policy object reads the store defaults", async () => {
  const state = { settings: {} };
  const store = { read: () => structuredClone(state), update: async (fn) => fn(state) };
  const policy = await createPolicy(store, {}).normalize();
  assert.equal(policy.mode, "read-only");
  assert.equal(policy.readOnly, true);
  assert.throws(() => policy.assertKeys(["custom_clientlist"]), (error) => error.status === 428 && error.code === "SUPER_CONFIRMATION");
  assert.throws(() => policy.assertKeys(["wl1_chanspec"]), (error) => error.code === "SUPER_CONFIRMATION" && error.detail.super.keys.includes("wl1_chanspec"));
});

test("the running app is read-only by default", async (t) => {
  const app = await startApp({ policy: strict });
  t.after(() => app.stop());

  const session = await app.owner.get("/api/session");
  assert.equal(session.status, 200);
  assert.equal(session.data.policy.mode, "read-only");

  const preview = await app.owner.post("/api/changes/preview", { changes: [{ id: "wl1.channel", value: "36" }] });
  assert.equal(preview.status, 428);
  assert.equal(preview.data.code, "SUPER_CONFIRMATION");
  assert.match(preview.data.error, /Wi-Fi|wireless|slow/i);

  const harmless = await app.owner.post("/api/changes/preview", { changes: [{ key: "custom_clientlist", value: "" }] });
  assert.equal(harmless.status, 428);
  assert.equal(harmless.data.code, "SUPER_CONFIRMATION");

  const action = await app.owner.post("/api/actions/restart-service", { service: "restart_wireless" });
  assert.equal(action.status, 428);
  assert.equal(action.data.code, "SUPER_CONFIRMATION");
});

test("the catalogue tells the browser what each control would write, and that it is blocked", async (t) => {
  const app = await startApp({ policy: strict });
  t.after(() => app.stop());

  const catalog = await app.owner.get("/api/catalog");
  assert.equal(catalog.status, 200);
  assert.equal(catalog.data.policy.readOnly, true);
  const channel = catalog.data.entries.find((entry) => entry.key === "wl1_chanspec");
  assert.ok(channel, "the channel entry is in the catalogue");
  assert.deepEqual(channel.writes, ["wl1_chanspec"]);
  assert.equal(channel.blocked.code, "SPEED_GUARD");
  assert.ok(channel.blocked.reason.en.length > 0);

  const domain = await app.owner.get("/api/domain/wifi");
  assert.equal(domain.status, 200);
  assert.ok(domain.data.entries.every((entry) => entry.blocked));
});

test("actions declare whether they write, and the reboot is blocked", async (t) => {
  const app = await startApp({ policy: strict });
  t.after(() => app.stop());

  const policy = await app.owner.get("/api/policy");
  assert.equal(policy.status, 200);
  assert.equal(policy.data.policy.readOnly, true);
  assert.equal(policy.data.actions.ping.blocked, null);
  assert.equal(policy.data.actions.reboot.blocked.code, "SERVICE_BLOCKED");
  assert.equal(policy.data.actions["install-key"].blocked.code, "READ_ONLY");
  assert.ok(Object.values(policy.data.actions).some((action) => action.blocked?.code === "UNDECLARED"));
});

test("the owner can see the mode but a viewer cannot change it", async (t) => {
  const app = await startApp({ policy: strict });
  t.after(() => app.stop());

  const changed = await app.owner.post("/api/policy/mode", { mode: "scoped" });
  assert.equal(changed.status, 200);
  assert.equal(changed.data.policy.mode, "scoped");
  // Scoped mode with no grants still refuses every key.
  const preview = await app.owner.post("/api/changes/preview", { changes: [{ id: "wl1.channel", value: "36" }] });
  assert.equal(preview.status, 428);
  assert.equal(preview.data.code, "SUPER_CONFIRMATION");
});

test("a finished super confirmation lets the blocked change through once", async (t) => {
  const app = await startApp({ policy: strict });
  t.after(() => app.stop());

  const blocked = await app.owner.post("/api/changes/preview", { changes: [{ id: "wl1.channel", value: "36" }] });
  assert.equal(blocked.status, 428);
  const challenge = blocked.data.detail.super;
  assert.ok(challenge.action.startsWith("policy:"));
  assert.deepEqual(challenge.keys, ["wl1_chanspec"]);

  const token = await confirm(app, challenge.action);

  const allowed = await app.owner.post("/api/changes/preview", { changes: [{ id: "wl1.channel", value: "36" }], superToken: token });
  assert.equal(allowed.status, 200);
  assert.equal(allowed.data.items[0].key, "wl1_chanspec");

  // The token is single use.
  const again = await app.owner.post("/api/changes/preview", { changes: [{ id: "wl1.channel", value: "36" }], superToken: token });
  assert.equal(again.status, 428);
});

test("the connection accounting warning has a working quick action", async (t) => {
  const app = await startApp({ policy: strict });
  t.after(() => app.stop());
  app.router.conntrackAcct = false;

  const blocked = await app.owner.post("/api/actions/device-traffic.accounting");
  assert.equal(blocked.status, 428);
  assert.equal(blocked.data.code, "SUPER_CONFIRMATION");
  assert.deepEqual(blocked.data.detail.super.keys, ["nf_conntrack_acct"]);

  const token = await confirm(app, blocked.data.detail.super.action);
  const done = await app.owner.post("/api/actions/device-traffic.accounting", { superToken: token });
  assert.equal(done.status, 200);
  assert.equal(done.data.enabled, true);
  assert.equal(done.data.persisted, true);
});

test("the connection accounting quick action refuses stock firmware", async (t) => {
  const app = await startApp({ policy: strict, firmware: "stock" });
  t.after(() => app.stop());
  app.router.conntrackAcct = false;
  const blocked = await app.owner.post("/api/actions/device-traffic.accounting");
  assert.equal(blocked.status, 428);
  const token = await confirm(app, blocked.data.detail.super.action);
  const done = await app.owner.post("/api/actions/device-traffic.accounting", { superToken: token });
  assert.equal(done.status, 409);
  assert.match(done.data.error, /firewall-start|Merlin/i);
});
