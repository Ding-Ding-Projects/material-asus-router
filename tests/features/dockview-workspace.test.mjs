// Workspaces use dockview: the pinned build is the one that is served, the split
// view is well formed, only its own panes may be framed, and no hand-made
// splitter or other docking library appears.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import feature from "../../public/js/features/dockview-workspace/index.js";
import * as model from "../../public/js/features/dockview-workspace/workspace-model.js";
import { startApp } from "../helpers.mjs";
import { assertModuleListed } from "../nav-kit.mjs";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const PINNED = {
  "dockview-core.min.js": "6735cdb073dc1303da474961e039b8e90854605bb17aa9ab2bd01472d05318df",
  "dockview.css": "f8d55092f8a8f8a73386f41f228bfe7f322ef0e7950bd43d47f1e723f089a411",
  "LICENCE.md": "1d56757fdc06c9b33c0f80821efe4f4b11960dd7fb6544232cff61752101f513",
};

async function files(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== "vendor") out.push(...(await files(full))); }
    else if (/\.(mjs|js|css|html)$/.test(e.name)) out.push(full);
  }
  return out;
}

test("dockview-workspace: the pinned build is exactly the one that ships, with its licence", async () => {
  const dir = path.join(ROOT, "public", "vendor", "dockview");
  assert.deepEqual((await readdir(dir)).sort(), Object.keys(PINNED).sort());
  for (const [name, hash] of Object.entries(PINNED)) assert.equal(createHash("sha256").update(await readFile(path.join(dir, name))).digest("hex"), hash, name);
  assert.match(await readFile(path.join(dir, "dockview-core.min.js"), "utf8"), new RegExp(`@version ${model.DOCKVIEW.version.replaceAll(".", "\\.")}`));
  assert.match(await readFile(path.join(dir, "LICENCE.md"), "utf8"), /MIT License/);
});

test("dockview-workspace: no hand-rolled splitter and no other docking library is used", async () => {
  const forbidden = /golden-layout|goldenlayout|flexlayout|rc-dock|lumino|split-grid|splitjs|Split\.js|gridstack|react-split|class\s+\w*Splitter|\.splitter\b|col-resize|row-resize/i;
  for (const file of await files(path.join(ROOT, "public"))) {
    const source = (await readFile(file, "utf8")).replace(/^\s*(\/\/|\*|\/\*).*$/gm, "");
    assert.ok(!forbidden.test(source), `${path.relative(ROOT, file)} looks like a splitter or a docking library`);
    assert.ok(!/dockview-enterprise/.test(source), "only the MIT core");
  }
});

test("dockview-workspace: panes have their own address, names and messages", () => {
  assert.equal(model.screenOf(model.panelId("wifi", 2)), "wifi");
  assert.equal(model.freePanelId("wifi", ["screen:wifi", "screen:wifi#1"]), "screen:wifi#2");
  assert.equal(model.paneUrl("logs"), "/?pane=1#/logs");
  assert.equal(model.paneUrl(model.SCREEN_ID), "/?pane=1#/overview", "a split view never opens inside a pane");
  assert.equal(model.isPane("?pane=1", true), true);
  assert.equal(model.isPane("?pane=1", false), false, "the address alone does not hide the bars");
  const ok = { origin: "http://x", data: { type: "mar-pane", route: "wifi" } };
  assert.equal(model.readPaneMessage(ok, "http://x"), "wifi");
  assert.equal(model.readPaneMessage(ok, "http://y"), null);
  assert.equal(model.readPaneMessage({ ...ok, data: { type: "mar-pane", route: "<b>" } }, "http://x"), null);
  for (const l of model.DEFAULT_LAYOUT) if (l.position) assert.ok(model.DEFAULT_LAYOUT.some((x) => x.screen === l.position.reference));
});

test("dockview-workspace: only a pane of this app may be framed, and only by this app", async () => {
  const t = await startApp();
  try {
    const at = async (p) => (await fetch(`${t.base}${p}`)).headers;
    for (const p of ["/", "/?pane=2", "/api/session?pane=1", "/js/main.js?pane=1"]) {
      const h = await at(p);
      assert.equal(h.get("x-frame-options"), "DENY", p);
      assert.match(h.get("content-security-policy"), /frame-ancestors 'none'/, p);
    }
    const pane = await at("/?pane=1");
    assert.equal(pane.get("x-frame-options"), "SAMEORIGIN");
    assert.match(pane.get("content-security-policy"), /frame-ancestors 'self'/);
    for (const url of [model.DOCKVIEW.script, model.DOCKVIEW.style]) assert.equal((await fetch(`${t.base}${url}`)).status, 200);
  } finally {
    await t.stop();
  }
});

test("dockview-workspace: the module is well formed and listed", async () => {
  await assertModuleListed("dockview-workspace", feature, { style: true });
  assert.equal(feature.screens[0].id, model.SCREEN_ID);
  assert.equal(feature.screens[0].keepsItself, true);
});
