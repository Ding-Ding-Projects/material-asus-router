// The in-place redraw (public/js/patch.js): a screen that reads the router again must change only
// what differs, so nothing flickers, while everything a person can press still acts on the newest
// reading. Run in Node with the small DOM stand-in; the look of it is a browser's job.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { installDom } from "./dom-lite.mjs";

const { body } = installDom();
body.isRoot = true;
const { arrange, fingerprint, patch } = await import("../public/js/patch.js");

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const el = (tag, props = {}, ...kids) => {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key === "onClick") node.addEventListener("click", value);
    else node.setAttribute(key, value);
  }
  node.append(...kids);
  return node;
};

test("redraw: an unchanged display keeps every element", () => {
  const box = el("div");
  const draw = () => el("section", { class: "card rise" }, el("b", {}, "Download"), el("span", {}, "5 Mbit/s"));
  patch(box, draw());
  const [card] = box.childNodes;
  const [title, value] = card.childNodes;
  patch(box, draw());
  assert.equal(box.childNodes[0], card);
  assert.equal(card.childNodes[0], title);
  assert.equal(card.childNodes[1], value);
});

test("redraw: a new reading changes text and attributes in place", () => {
  const box = el("div");
  patch(box, el("div", { class: "meter", "data-old": "1" }, el("span", {}, "5")));
  const [meter] = box.childNodes;
  const [span] = meter.childNodes;
  const [word] = span.childNodes;
  patch(box, el("div", { class: "meter warn" }, el("span", {}, "92")));
  assert.equal(box.childNodes[0], meter);
  assert.equal(meter.childNodes[0], span);
  assert.equal(span.childNodes[0], word);
  assert.equal(span.textContent, "92");
  assert.equal(meter.getAttribute("class"), "meter warn");
  assert.equal(meter.getAttribute("data-old"), null);
});

test("redraw: something pressable is replaced, so a press acts on the newest reading", () => {
  const box = el("div");
  const pressed = [];
  const draw = (reading) => el("li", {}, el("button", { onClick: () => pressed.push(reading) }, "Block"));
  patch(box, draw("first"));
  const [row] = box.childNodes;
  const [first] = row.childNodes;
  patch(box, draw("second"));
  assert.equal(box.childNodes[0], row, "the plain row stays");
  assert.notEqual(row.childNodes[0], first, "the button is the new one");
  row.childNodes[0].click();
  assert.deepEqual(pressed, ["second"]);
});

test("redraw: rows come and go without disturbing the others", () => {
  const box = el("ol");
  const rows = (...names) => names.map((name) => el("li", {}, name));
  patch(box, ...rows("a", "b"));
  const [a] = box.childNodes;
  patch(box, ...rows("a", "b", "c"));
  assert.equal(box.childNodes[0], a);
  assert.equal(box.textContent, "abc");
  patch(box, ...rows("a"));
  assert.equal(box.childNodes.length, 1);
  patch(box, null, false, undefined);
  assert.equal(box.childNodes.length, 0);
});

test("redraw: what another feature added to a box, and a section the person opened, stay", () => {
  const box = el("div");
  const draw = () => el("details", { class: "card" }, el("summary", {}, "INPUT"));
  patch(box, draw());
  const [card] = box.childNodes;
  const lock = el("button", { "data-keep": "" }, "lock");
  card.append(lock);
  card.setAttribute("data-lock-key", "firewall: INPUT");
  card.setAttribute("open", "");
  patch(box, draw());
  assert.equal(box.childNodes[0], card);
  assert.ok(card.childNodes.includes(lock));
  assert.equal(card.getAttribute("data-lock-key"), "firewall: INPUT");
  assert.equal(card.getAttribute("open"), "");
});

test("redraw: typing that is not saved yet survives a new reading, and a new value from the router wins", () => {
  const box = el("div");
  const field = (drawn) => {
    const input = el("input");
    input.value = drawn;
    input.marValue = drawn;
    return input;
  };
  patch(box, field("old name"));
  box.childNodes[0].value = "typing";
  patch(box, field("old name"));
  assert.equal(box.childNodes[0].value, "typing");
  patch(box, field("renamed on the router"));
  assert.equal(box.childNodes[0].value, "renamed on the router");
});

test("redraw: rows a screen keeps are moved only when their order changes", () => {
  const box = el("tbody");
  const [a, b] = [el("tr", {}, "a"), el("tr", {}, "b")];
  arrange(box, [a, b]);
  let moves = 0;
  const insert = box.insertBefore.bind(box);
  box.insertBefore = (...args) => ((moves += 1), insert(...args));
  arrange(box, [a, b]);
  assert.equal(moves, 0);
  arrange(box, [b, a]);
  assert.equal(moves, 1);
  assert.equal(box.textContent, "ba");
});

test("redraw: clock fields do not count as a change", () => {
  assert.equal(fingerprint({ at: 1, now: 2, readAt: 3, rows: [1] }), fingerprint({ at: 9, now: 8, readAt: 7, rows: [1] }));
  assert.notEqual(fingerprint({ rows: [1] }), fingerprint({ rows: [2] }));
});

// The screens that redraw on a timer and have to do it in place. A new one is added here when it is written.
const TIMED = {
  "features/full-history/index.js": /if \(print === shownPrint\) return;/,
  "screens/overview.js": /patch\(ui\.wifi\.meta/,
  "screens/tools.js": /patch\(list/,
  "features/app-update/index.js": /ctx\.patch\(body/,
  "features/device-traffic/index.js": /ctx\.patch\(body/,
  "features/dhcp-map/index.js": /ctx\.fingerprint[\s\S]*|ctx\.patch\(grid/,
  "features/firewall-internals/index.js": /ctx\.patch\(body/,
  "features/guest-pro/index.js": /ctx\.patch\(mapBody/,
  "features/hardware/index.js": /ctx\.patch\(card\.bars/,
  "features/household/talkers.js": /patch\(body/,
  "features/latency-monitor/index.js": /ctx\.patch\(body/,
  "features/live-charts/index.js": /ctx\.patch\(stats/,
  "features/map-editor/index.js": /ctx\.patch\(host/,
  "features/modes/index.js": /ctx\.patch\(grid/,
  "features/port-canvas/index.js": /ctx\.patch\(panel/,
  "features/ports/index.js": /ctx\.patch\(roles/,
  "features/priority-board/index.js": /ctx\.patch\(body/,
  "features/rule-canvas/index.js": /ctx\.patch\(lanes/,
  "features/schedule-paint/index.js": /ctx\.patch\(body/,
  "features/system-pro/index.js": /ctx\.patch\(body/,
  "features/top-talkers/index.js": /ctx\.patch\(list/,
  "features/vpn-director-canvas/index.js": /ctx\.patch\(lanes/,
  "features/wifi-diagnostics/index.js": /ctx\.arrange\(body/,
};

test("redraw: the listed timed screens redraw in place", async () => {
  for (const [file, expected] of Object.entries(TIMED)) {
    const source = await readFile(path.join(ROOT, "public", "js", file), "utf8");
    assert.match(source, expected, file);
    assert.match(source, /setInterval|setTimeout/, `${file} is listed because it reads again on a timer`);
  }
});

test("redraw: a change that was applied reads the open screen again without blanking it", async () => {
  const main = await readFile(path.join(ROOT, "public", "js", "main.js"), "utf8");
  assert.match(main, /bus\.on\("changed"[\s\S]{0,200}quiet: true/);
  assert.match(main, /if \(!again\) clear\(content\)/);
});
