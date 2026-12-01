// The one purpose of the app is said everywhere, and it says locked only while something is.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { NAV_GROUPS } from "../../public/js/nav-model.js";
import * as p from "../../public/js/features/change-safety/purpose.js";
import { SPEED_RULES, classifyKey } from "../../server/security/policy.mjs";

const js = (f) => readFile(new URL(`../../public/${f}`, import.meta.url), "utf8");
const both = (x) => x.en && x.yue && x.en !== x.yue;

test("purpose: one purpose, nothing else, in both languages", () => {
  assert.match(p.PURPOSE.en, /one purpose.*brother getting mad.*Nothing else/);
  assert.match(p.BANDWIDTH_WHY.en, /locked for one reason only: so your brother doesn't get mad\. Nothing else/);
  for (const x of [p.PURPOSE, p.PURPOSE_SHORT, p.BANDWIDTH_WHY, p.BANDWIDTH_OPEN, p.LOCK_WHY, p.IN_CONTROL, p.LOCK_TAG, ...p.AFTER, ...Object.values(p.GROUP_MAD), ...Object.values(p.SCREEN_MAD)]) assert.ok(both(x), x.en);
});

test("purpose: every screen of the side bar has a line, and every part has its own", () => {
  assert.deepEqual(Object.keys(p.GROUP_MAD).sort(), NAV_GROUPS.map((g) => g.id).sort());
  for (const g of NAV_GROUPS) for (const id of g.ids) assert.ok(p.madLine(id, g.id).en);
  assert.equal(p.madLine("not-a-screen", "not-a-part"), p.GROUP_MAD.app);
  assert.equal(p.afterLine(-5.5), p.AFTER[1]);
});

test("purpose: every lock gives the reason, bandwidth ones the bandwidth reason, and keeps the technical one", () => {
  for (const rule of SPEED_RULES) {
    const why = ["wireless", "mesh", "traffic-control", "internet-path"].includes(rule.id) ? p.BANDWIDTH_WHY : p.LOCK_WHY;
    assert.ok(rule.reason.en.endsWith(why.en) && rule.reason.yue.endsWith(why.yue), rule.id);
    assert.match(rule.reason.en, /^Changes /);
  }
  assert.ok(classifyKey("some_key", { mode: "read-only", speedGuard: false }).reason.en.endsWith(p.LOCK_WHY.en));
});

test("purpose: it is on every page head, the sign-in, the loading card, the side bar, the Unkick page and the locked tag", async () => {
  for (const [f, rx] of [["js/signal.js", /purposeLine\(id/], ["js/screens/auth.js", /purposeLine\(\)/], ["js/main.js", /purposeLine\("overview"\)/], ["js/shell.js", /PURPOSE_SHORT/], ["js/controls.js", /LOCK_TAG/], ["js/unkick.js", /one purpose/], ["unkick.html", /one purpose/], ["js/features/household/index.js", /purposeLine\("household"\)/], ["js/features/change-safety/history-screen.js", /purposeLine\("change-safety"\)/], ["js/features/super-confirmation/index.js", /LOCK_WHY/]]) assert.match(await js(f), rx, f);
});

test("purpose: the bandwidth note says locked only while it is", async () => {
  const src = await js("js/features/change-safety/purpose-view.js");
  const fn = new Function(`${/export (const bandwidthLocked = .*;)/.exec(src)[1]} return bandwidthLocked;`)();
  assert.equal(fn({ readOnly: true }), true);
  assert.equal(fn({ speedGuard: true, unlock: { active: false } }), true);
  assert.equal(fn({ readOnly: true, speedGuard: true, unlock: { active: true } }), false);
  assert.equal(fn({ readOnly: false, speedGuard: false }), false);
  assert.equal(fn(null), false);
});

test("purpose: the motion stands still when asked", async () => {
  const css = await js("style.css");
  assert.match(css, /prefers-reduced-motion:reduce\)\{\.pm-face/);
  assert.match(css, /\.still \.pm-face/);
});
