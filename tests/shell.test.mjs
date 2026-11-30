// The frame around every screen: one side bar, one navigation map, and the
// pieces that go with it.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { NAV_GROUPS, SEGMENTS, groupOf, sections, segmentsFor } from "../public/js/nav-model.js";
import { countByLink, flowSeconds } from "../public/js/screens/overview.js";
import { emojify } from "../public/js/markdown-view.js";
import { startApp } from "./helpers.mjs";

const read = (p) => readFile(new URL(`../${p}`, import.meta.url), "utf8");

test("every destination is in exactly one of the nine groups, and an unknown one still has a place", async () => {
  assert.equal(NAV_GROUPS.length, 9);
  const listed = NAV_GROUPS.flatMap((g) => g.ids);
  assert.equal(new Set(listed).size, listed.length, "no screen is listed twice");
  for (const g of NAV_GROUPS) assert.ok(g.icon && g.label.en && g.label.yue, g.id);
  const t = await startApp();
  try {
    const dests = (await t.owner.get("/api/catalog")).data.domains;
    const out = sections([...dests, ...dests]).flatMap((s) => s.items.map((d) => d.id));
    assert.deepEqual([...out].sort(), [...new Set(dests.map((d) => d.id))].sort(), "each appears once, none is lost");
  } finally {
    await t.stop();
  }
  assert.equal(groupOf("brand-new", { en: "Wi-Fi", yue: "Wi-Fi" }), "wifi");
  assert.equal(groupOf("brand-new"), "app");
});

test("the signal line lights only the part a screen is about", () => {
  assert.deepEqual(segmentsFor("wifi"), ["wifi"]);
  assert.deepEqual(segmentsFor("firewall"), ["internet", "router"]);
  assert.deepEqual(segmentsFor("overview"), SEGMENTS);
  assert.deepEqual(segmentsFor("base64-tools"), []);
});

test("the tabs and the section links share one left column", async () => {
  const tabs = await read("public/js/features/tabs/index.js");
  assert.match(tabs, /if \(inRail\(\)\) body\.replaceChildren\(strip\);/, "docked left the strip goes inside the side bar");
  assert.doesNotMatch(tabs, /shell\.insertBefore\(strip, main\)/, "it is never a second column beside it");
  const shell = await read("public/js/shell.js");
  assert.match(shell, /if \(el\.classList\.contains\("has-tabs"\)\) return;/, "and the plain links step aside");
  const main = await read("public/js/main.js");
  assert.equal(main.match(/sideNav\(/g).length, 1);
});

test("the flow on the line follows the traffic and stops without any", () => {
  assert.equal(flowSeconds(0), 0);
  assert.ok(flowSeconds(1e5) > flowSeconds(1e8), "more traffic moves faster");
  assert.ok(flowSeconds(1e12) >= 0.5 && flowSeconds(1) <= 6);
  const n = countByLink([{ online: true, iface: "wired" }, { online: false, iface: "wired" }, { online: true, iface: "wireless", band: "5 GHz" }]);
  assert.equal(n.wired, 1);
  assert.equal(n.bands.get("5 GHz"), 1);
});

test("notes written by others keep unknown shortcodes as they are", () => {
  assert.equal(emojify("Ship it :rocket: :not_a_real_one:"), "Ship it 🚀 :not_a_real_one:");
});

test("a failed update result stays until it is dismissed and can be turned off", async () => {
  const src = await read("public/js/takeover.js");
  assert.match(src, /if \(kind !== "bad"\) timer = setTimeout\(close, LEAVES_AFTER_MS\);/);
  assert.match(src, /if \(!takeoverOn\(\)\)/);
  assert.equal(src.match(/setTimeout\(/g).length, 1, "nothing else closes it by itself");
});

test("the published image carries the documentation and the changelog the app reads", async () => {
  const docker = await read("Dockerfile");
  for (const line of ["COPY docs/articles ./docs/articles", "COPY docs/wiki ./docs/wiki", "COPY CHANGELOG.md ./CHANGELOG.md"]) assert.ok(docker.includes(line), line);
  const ignore = (await read(".dockerignore")).split(/\r?\n/);
  assert.ok(!ignore.includes("docs") && ignore.includes("!docs/articles") && ignore.includes("!docs/wiki"));
});
