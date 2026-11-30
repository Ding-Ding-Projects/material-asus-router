// The ten-minute opening: every restriction comes off for a bounded time, the
// owner is the only one who can open it, and a restart always comes back locked.
import assert from "node:assert/strict";
import test from "node:test";
import { createPolicy } from "../../server/security/policy.mjs";
import { startApp } from "../helpers.mjs";

const pause = (ms = 150) => new Promise((resolve) => setTimeout(resolve, ms));

const storeOf = (settings = {}) => ({ read: () => ({ settings }) });

test("the opening lifts the read-only mode and the speed guard, then expires", async () => {
  const policy = createPolicy(storeOf({ writeMode: "read-only", writeGrants: [], speedGuard: true }));
  assert.equal(policy.describe("wl1_chanspec").ok, false, "locked to start with");
  assert.equal(policy.readOnly, true);

  policy.unlockFor(1000, { name: "Pat", userId: "u1" });
  assert.equal(policy.readOnly, false);
  assert.equal(policy.describe("wl1_chanspec").ok, true, "the speed guard is off while open");
  assert.equal(policy.describe("qos_enable").ok, true);
  assert.equal(policy.unlock.active, true);
  assert.equal(policy.unlock.by, "Pat");

  await pause(1100);
  assert.equal(policy.readOnly, true, "it ends by itself");
  assert.equal(policy.describe("wl1_chanspec").ok, false);
});

test("the opening is capped at ten minutes and the owner can end it sooner", () => {
  const policy = createPolicy(storeOf({ writeMode: "read-only" }));
  const opening = policy.unlockFor(60 * 60 * 1000, { name: "Pat", userId: "u1" });
  assert.ok(opening.secondsLeft <= 600, `asked for an hour, got ${opening.secondsLeft} seconds`);
  assert.equal(opening.maxMinutes, 10);
  policy.lock();
  assert.equal(policy.unlock.active, false);
  assert.equal(policy.readOnly, true);
});

test("a new policy object starts locked, so a restart closes the opening", () => {
  const settings = { writeMode: "read-only" };
  const first = createPolicy(storeOf(settings));
  first.unlockFor(600000, { name: "Pat", userId: "u1" });
  assert.equal(first.unlock.active, true);
  const afterRestart = createPolicy(storeOf(settings));
  assert.equal(afterRestart.unlock.active, false);
  assert.equal(afterRestart.describe("wl1_chanspec").ok, false);
});

async function confirm(app, action) {
  const begin = await app.owner.post("/api/x/super-confirmation/begin", { action, summary: "unlock test" });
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

test("unlocking needs the game, the super confirmation and an owner", async () => {
  const t = await startApp({ policy: { mode: "read-only", grants: [], speedGuard: true } });
  try {
    const locked = await t.owner.post("/api/changes/preview", { changes: [{ id: "qos.up", value: "21000" }] });
    assert.equal(locked.status, 428, "a guarded setting is refused while locked");

    assert.equal((await t.client().get("/api/policy/challenge")).status, 401, "signed out cannot ask for a challenge");

    const challenge = await t.owner.get("/api/policy/challenge");
    assert.equal(challenge.status, 200);
    assert.equal(challenge.data.requiredHits, 6);

    const token = await confirm(t, "policy:unlock");

    const tooFew = await t.owner.post("/api/policy/unlock", { token, challengeId: challenge.data.id, hits: 1, elapsedMs: 4000 });
    assert.equal(tooFew.status, 400);
    assert.equal(tooFew.data.code, "TOO_FEW_HITS");

    const fresh = await confirm(t, "policy:unlock");
    const second = await t.owner.get("/api/policy/challenge");
    const unlocked = await t.owner.post("/api/policy/unlock", { token: fresh, challengeId: second.data.id, hits: 6, elapsedMs: 5000 });
    assert.equal(unlocked.status, 200, JSON.stringify(unlocked.data));
    assert.equal(unlocked.data.policy.readOnly, false);
    assert.equal(unlocked.data.policy.unlock.active, true);

    const nowAllowed = await t.owner.post("/api/changes/preview", { changes: [{ id: "qos.up", value: "21000" }] });
    assert.equal(nowAllowed.status, 200, "the same guarded setting is allowed inside the opening");

    const replay = await t.owner.post("/api/policy/unlock", { token: fresh, challengeId: second.data.id, hits: 6, elapsedMs: 5000 });
    assert.equal(replay.status, 403, "a spent token cannot unlock again");

    const lockedAgain = await t.owner.post("/api/policy/lock", {});
    assert.equal(lockedAgain.status, 200);
    assert.equal(lockedAgain.data.policy.readOnly, true);
    assert.equal((await t.owner.post("/api/changes/preview", { changes: [{ id: "qos.up", value: "22000" }] })).status, 428);
  } finally {
    await t.stop();
  }
});

test("a wrong or expired token unlocks nothing, and the game cannot be replayed", async () => {
  const t = await startApp({ policy: { mode: "read-only", grants: [], speedGuard: true } });
  try {
    const challenge = await t.owner.get("/api/policy/challenge");
    const wrongAction = await confirm(t, "local-history.prune");
    const refused = await t.owner.post("/api/policy/unlock", { token: wrongAction, challengeId: challenge.data.id, hits: 6, elapsedMs: 5000 });
    assert.equal(refused.status, 403);
    assert.equal((await t.owner.get("/api/policy")).data.policy.readOnly, true);

    const token = await confirm(t, "policy:unlock");
    const used = await t.owner.get("/api/policy/challenge");
    assert.equal((await t.owner.post("/api/policy/unlock", { token, challengeId: used.data.id, hits: 6, elapsedMs: 5000 })).status, 200);

    const again = await t.owner.post("/api/policy/unlock", { token, challengeId: used.data.id, hits: 6, elapsedMs: 5000 });
    assert.equal(again.status, 403);
  } finally {
    await t.stop();
  }
});

test("the browser module is well formed and the test covers its own folder", async () => {
  const { default: feature } = await import("../../public/js/features/policy-unlock/index.js");
  assert.equal(feature.id, "policy-unlock");
  assert.ok(feature.overlays?.length, "it registers the unlock API for the page");
  assert.ok(feature.commands?.length, "it offers a command");
  assert.ok(feature.toolbar?.length, "it offers a lock control");
});
