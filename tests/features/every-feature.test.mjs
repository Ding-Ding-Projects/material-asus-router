// The completeness inventory: nothing left out, nothing listed twice, every row
// that is not finished says why, and every screen it opens exists.
import assert from "node:assert/strict";
import { readdir } from "node:fs/promises";
import { test } from "node:test";
import { checkFeatureModule } from "../../public/js/features/validate.js";
import feature from "../../public/js/features/every-feature/index.js";
import { INVENTORY, STATES, counts } from "../../public/js/features/every-feature/inventory.js";
import { NAV_GROUPS } from "../../public/js/nav-model.js";

// Written by hand: the required features of an app like this one.
const REQUIRED = "language funny-emoji personal-vocabulary vocabulary-drop-apply school-mode narration action-sound-effects scheduled-settings display-name adhd-modes dim-sum material-design workflow-navigation motion live-charts update-coming-soon appearance-editor color-picker logo-customization overlay-panels collapse-filters accessibility-sizing functional-ui onboarding-wizard extension-support tabs dockview-workspace regex-search command-palette context-menus menu-shortcuts rich-controls guided-forms info-icon-guidance settings-explanations settings-quick-add data-folder-choice blank-editors super-confirmation element-locks support-tickets unlock-ladder authenticator qr-pairing honest-monetization first-account-owner local-history full-history exports bulk-actions changelog offline-docs rendered-provider-text notifications rich-text-editor file-converter base64-tools quicktype-studio virtual-disk-manager minecraft-server-manager minecraft-world-generator ollama-suite external-editor download-handoff forge-publishing progress-recovery drawesome-drawing completeness-parity front-provenance installation-animations auto-updates vendored-fonts interactive-setup app-icon".split(" ");

test("every-feature: the module is well formed", () => assert.equal(checkFeatureModule(feature, "every-feature"), null));

test("every-feature: every required feature is listed once, with a state and both languages", () => {
  assert.deepEqual(INVENTORY.map((x) => x.id).sort(), [...REQUIRED].sort());
  for (const x of INVENTORY) {
    assert.ok(STATES.includes(x.state), x.id);
    assert.ok(x.title.en && x.title.yue, x.id);
    if (x.state !== "built") assert.ok(x.missing, `${x.id} says what is missing or why it does not apply`);
    else assert.equal(x.missing, null, `${x.id} is built, so nothing is missing`);
  }
  assert.equal(Object.values(counts()).reduce((a, b) => a + b, 0), INVENTORY.length);
});

test("every-feature: the known gaps are not dressed up as built", () => {
  assert.equal(INVENTORY.find((x) => x.id === "dockview-workspace").state, "partial");
  for (const id of ["forge-publishing"]) assert.equal(INVENTORY.find((x) => x.id === id).state, "missing", id);
});

test("every-feature: every screen it opens exists", async () => {
  const folders = new Set(await readdir(new URL("../../public/js/features/", import.meta.url)));
  const core = new Set(NAV_GROUPS.flatMap((g) => g.ids));
  for (const x of INVENTORY) if (x.screen) assert.ok(core.has(x.screen) || folders.has(x.screen) || ["setup", "shortcuts", "map", "extensions"].includes(x.screen), `${x.id} opens ${x.screen}`);
});
