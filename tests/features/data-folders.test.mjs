// Data folders: the local history of the data folder, what it leaves out, and
// who may see where the data is.
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { checkFeatureModule } from "../../public/js/features/validate.js";
import feature from "../../public/js/features/data-folders/index.js";
import { DataRepo } from "../../server/data-repo.mjs";
import { startApp } from "../helpers.mjs";

test("data-folders: the module is well formed", () => assert.equal(checkFeatureModule(feature, "data-folders"), null));

test("data-folders: settled changes are committed, unchanged folders are not, and short-lived files stay out", async () => {
  const dir = await mkdtemp(path.join(os.tmpdir(), "mar-data-"));
  try {
    const repo = new DataRepo(dir, { settleMs: 5 });
    await writeFile(path.join(dir, "state.json"), "{}");
    await writeFile(path.join(dir, "sessions.json"), "secret session");
    const first = await repo.commit("First");
    assert.match(first, /^[0-9a-f]{40}$/);
    assert.match(await readFile(path.join(dir, ".gitignore"), "utf8"), /sessions\.json/);
    assert.equal(await repo.commit("Again"), null, "nothing changed, nothing saved");
    await writeFile(path.join(dir, "state.json"), '{"a":1,"longer":true}');
    repo.settle("Settings changed");
    repo.settle("Settings changed");
    await new Promise((r) => setTimeout(r, 120));
    const log = await repo.log();
    assert.deepEqual(log.map((c) => c.subject), ["Settings changed", "First"], "quick changes make one commit");
    assert.ok(log.every((c) => !c.files.includes("sessions.json")));
    const usage = await repo.usage();
    assert.ok(usage.total > 0 && usage.groups.some((g) => g.name === "state.json" && g.secret));
    await repo.close();
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("data-folders: trouble with the history never fails the caller", async () => {
  const repo = new DataRepo(path.join(os.tmpdir(), "mar-none", "\0bad"));
  assert.equal(await repo.commit(), null);
  assert.ok(repo.error);
});

test("data-folders: only the owner sees the folder, and a save can be asked for", async () => {
  const t = await startApp();
  try {
    const res = await t.owner.get("/api/x/data-folders/status");
    assert.equal(res.status, 200);
    assert.equal(res.data.history.pushesAnywhere, false);
    assert.ok(res.data.usage.groups.length);
    const saved = await t.owner.post("/api/x/data-folders/commit", {});
    assert.equal(saved.status, 200);
    assert.notEqual((await fetch(`${t.base}/api/x/data-folders/status`)).status, 200, "nobody signed out");
  } finally {
    await t.stop();
  }
});
