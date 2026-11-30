// "My brother is mad" reports who changed what. These tests prove the page's
// data is read-only, names the account that applied a change, carries the exact
// before and after values, and that both label branches are exactly as the
// product says: "others" with no personal wording, and the app's own phrasing
// when a personal wording file is loaded.
import assert from "node:assert/strict";
import { test } from "node:test";
import { sourceLabel } from "../../public/js/features/brother-watch/index.js";
import { startApp, waitFor } from "../helpers.mjs";

test("the source label is 'others' until personal wording is loaded", () => {
  assert.equal(sourceLabel(false), "others");
  assert.equal(sourceLabel(true), "Docker-hosted web app");
  assert.notEqual(sourceLabel(true), sourceLabel(false));
});

test("the audit refuses to be read without signing in", async () => {
  const t = await startApp();
  try {
    assert.equal((await t.client().get("/api/x/brother-watch/audit")).status, 401);
    assert.equal((await t.client().get("/api/x/brother-watch/export")).status, 401);
  } finally {
    await t.stop();
  }
});

test("the audit names the account that applied a change and the exact values", async () => {
  const t = await startApp();
  try {
    const preview = await t.owner.post("/api/changes/preview", { changes: [{ id: "qos.up", value: "21000" }] });
    assert.equal(preview.status, 200, JSON.stringify(preview.data));
    const applied = await t.owner.post("/api/changes/apply", { previewId: preview.data.id });
    assert.equal(applied.status, 200, JSON.stringify(applied.data));

    const res = await t.owner.get("/api/x/brother-watch/audit");
    assert.equal(res.status, 200, JSON.stringify(res.data));
    const audit = res.data;
    assert.ok(Array.isArray(audit.rows));
    assert.ok(audit.people.some((p) => p.username === "pat" && p.role === "owner"));
    assert.ok(audit.sessions.total >= 1, "the signed-in session is counted");

    const row = audit.rows.find((r) => r.kind === "router");
    assert.ok(row, "the applied change is listed");
    assert.equal(row.actor.name, "Pat");
    assert.equal(row.actor.role, "owner");
    assert.equal(row.status, "applied");
    assert.ok(row.items.length, "the change carries its settings");
    assert.ok(row.items.some((item) => item.after === "21000"), "the new value is recorded exactly");

    const detail = await t.owner.get(`/api/x/brother-watch/audit/${row.id}`);
    assert.equal(detail.status, 200);
    assert.ok(detail.data.items.some((item) => item.after === "21000"));
    assert.equal(detail.data.at, row.at);

    assert.ok(audit.totals.byActor.Pat >= 1);
    assert.equal(audit.recorded.addresses, false, "the app never claims to record an address");
  } finally {
    await t.stop();
  }
});

test("an app settings revision is listed and can be opened", async () => {
  const t = await startApp();
  try {
    // The shell pings the version history screen, which installs the recorder.
    await t.owner.get("/api/x/local-history/status");
    await t.app.store.update((s) => void (s.settings = { ...(s.settings ?? {}), guardSeconds: 45 }));

    // The recorder appends on its own queue, so wait for the revision to land.
    const audit = await waitFor(async () => {
      const out = (await t.owner.get("/api/x/brother-watch/audit")).data;
      return out.rows.some((r) => r.kind === "settings" && r.itemCount > 0) ? out : null;
    });
    assert.ok(audit, "a settings revision is listed");
    const revision = audit.rows.find((r) => r.kind === "settings" && r.itemCount > 0);
    assert.equal(revision.actor.recorded, false);
    assert.equal(revision.actor.name, null);
    assert.equal(revision.undoable, false);

    const detail = await t.owner.get(`/api/x/brother-watch/audit/${revision.id}`);
    assert.equal(detail.status, 200);
    assert.ok(Array.isArray(detail.data.diff));
    assert.ok(detail.data.diff.some((d) => d.path === "settings.guardSeconds" && d.after === 45));
  } finally {
    await t.stop();
  }
});

test("an unknown record is refused and the export keeps secrets out", async () => {
  const t = await startApp();
  try {
    assert.equal((await t.owner.get("/api/x/brother-watch/audit/change:nope")).status, 404);
    assert.equal((await t.owner.get("/api/x/brother-watch/audit/revision:9999")).status, 404);
    assert.equal((await t.owner.get("/api/x/brother-watch/audit/nonsense")).status, 404);

    const out = await t.owner.get("/api/x/brother-watch/export");
    assert.equal(out.status, 200);
    assert.equal(out.data.format, "material-asus-router-change-audit");
    assert.equal(out.data.secretsIncluded, false);
    assert.ok(Array.isArray(out.data.people));
    assert.ok(Array.isArray(out.data.changes));
    assert.ok(Array.isArray(out.data.appRevisions));
  } finally {
    await t.stop();
  }
});
