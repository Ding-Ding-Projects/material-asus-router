// Level 4: what stays changed. Which settings and actions it covers, that no
// household setting allows it, that only the owner can override a set up
// household, and that its extra key and longer hold are enforced by the server.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { Confirmations, PERMANENT_HOLD_MS } from "../../server/changes/confirm.mjs";
import { LEVELS, MOST_ALLOWED, PERMANENT, impactOfAction, impactOfItem, levelInfo } from "../../server/changes/impact.mjs";
import * as model from "../../public/js/features/change-safety/model.js";
import * as words from "../../public/js/features/change-safety/words.js";
import { startApp } from "../helpers.mjs";

const level = (key, extra = {}) => impactOfItem({ key, ...extra }).level;

test("change-safety-level4: the Wi-Fi identity, the mode, a removed node and a reset are permanent", () => {
  for (const key of ["wl0_ssid", "wl1_ssid", "wl_ssid", "wl0_wpa_psk", "wl1_auth_mode_x", "wl0_closed", "smart_connect_x", "sw_mode", "cfg_relist", "restore_defaults"]) assert.equal(level(key), 4, key);
  for (const name of ["aimesh-pro.remove-node", "anything.factory-reset", "x.erase-nvram"]) assert.equal(impactOfAction(name).level, 4, name);
  assert.equal(PERMANENT, 4);
  assert.equal(LEVELS.length, 5);
  assert.equal(levelInfo(99).level, 4);
  assert.match(levelInfo(4).about.en, /selfish/);
  assert.match(levelInfo(4).about.yue, /自私/);
});

test("change-safety-level4: what heals by itself is not permanent", () => {
  assert.equal(level("wl0.1_ssid"), 1, "a guest network name is a small blip");
  assert.equal(level("wl0_chanspec"), 2);
  assert.equal(level("wl0_radio"), 2);
  assert.equal(level("lan_ipaddr"), 3);
  assert.equal(impactOfAction("reboot").level, 3);
  assert.equal(impactOfAction("aimesh-pro.reboot-node", { risk: "destructive" }).level, 3);
});

test("change-safety-level4: the server wants the fifth key and the longer hold, whatever the browser says", () => {
  let now = 1000;
  const c = new Confirmations({ now: () => now });
  const proof = (extra) => ({ nonce: begin.nonce, ackPeople: ["p"], typed: "Network name", holdMs: PERMANENT_HOLD_MS, chord: true, ...extra });
  let begin = c.begin({ userId: "u", target: "preview:1", impact: 4, shortName: "Network name", people: [{ id: "p", name: "P" }] });
  assert.equal(begin.steps.hold.minMs, PERMANENT_HOLD_MS);
  assert.deepEqual(begin.steps.permanent, { required: true });
  now += 6000;
  const verify = (p) => c.verify({ userId: "u", target: "preview:1", proof: p });
  assert.throws(() => verify(proof({ permanent: true, holdMs: 1600 })), { code: "CONFIRM_HOLD" });
  assert.throws(() => verify(proof({})), { code: "CONFIRM_PERMANENT" });
  assert.throws(() => verify(proof({ permanent: "yes" })), { code: "CONFIRM_PERMANENT" });
  assert.equal(verify(proof({ permanent: true })).impact, 4);
  begin = c.begin({ userId: "u", target: "preview:1", impact: 3, shortName: "Network name", people: [{ id: "p", name: "P" }] });
  assert.equal(begin.steps.hold.minMs, 1500);
  assert.equal(begin.steps.permanent, undefined, "lower levels are as they were");
});

test("change-safety-level4: the most anyone can allow is 3, and the keys are always asked", async () => {
  assert.equal(MOST_ALLOWED, 3);
  const t = await startApp({ safety: { fourKey: true } });
  try {
    assert.equal((await t.owner.request("PUT", "/api/household", { madness: 4 })).status, 400, "level 4 can not be chosen");
    assert.equal((await t.owner.request("PUT", "/api/household", { madness: 3 })).status, 200);
    const preview = (await t.owner.post("/api/changes/preview", { changes: [{ id: "wl0.ssid", value: "Harbour Home 2" }] })).data;
    assert.equal(preview.impact.level, 4);
    assert.equal(preview.confirmation.required, true, "even with the most madness allowed");
    const refused = await t.owner.post("/api/changes/apply", { previewId: preview.id });
    assert.ok(refused.status >= 400, "nothing is written without the keys");
    const guest = (await t.owner.post("/api/changes/preview", { changes: [{ id: "wl0.1.ssid", value: "Guests" }] })).data;
    if (guest.impact) assert.ok(guest.impact.level < 4);
  } finally {
    await t.stop();
  }
});

test("change-safety-level4: a set up household is over its limit, and only the owner can override", async () => {
  const t = await startApp({ safety: { fourKey: false } });
  try {
    const made = await t.owner.post("/api/household/members", { name: "Alex", nameYue: "阿力", awayAllowance: 3, homeAllowance: 3, allowances: { work: 3, sleep: 3, home: 3 }, devices: [{ mac: "AA:BB:CC:00:11:22", name: "Phone" }] });
    assert.ok(made.status < 300, JSON.stringify(made.data));
    await t.owner.request("PUT", "/api/household", { madness: 3 });
    const preview = (await t.owner.post("/api/changes/preview", { changes: [{ id: "wl0.ssid", value: "Harbour Home 2" }] })).data;
    assert.equal(preview.allowance.ok, false);
    const refused = await t.owner.post("/api/changes/apply", { previewId: preview.id });
    assert.equal(refused.data.code, "ALLOWANCE");
    assert.equal(refused.data.detail.impact, 4);
    const forced = await t.owner.post("/api/changes/apply", { previewId: preview.id, override: true });
    assert.ok(forced.status < 300, JSON.stringify(forced.data));
  } finally {
    await t.stop();
  }
});

test("change-safety-level4: the browser knows the level, its fifth key and that the words are made up", async () => {
  assert.equal(model.levelOf(4).icon, "sentiment_extremely_dissatisfied");
  const detail = { nonce: "n", steps: { acknowledge: { people: [{ id: "p" }] }, typeName: { shortName: "X" }, hold: { minMs: 4000 }, permanent: { required: true } } };
  const input = { acked: ["p"], typed: "X", holdMs: 4100, chord: true };
  assert.equal(model.keyState(detail, input).ready, false);
  assert.equal(model.keyState(detail, { ...input, permanent: true }).ready, true);
  assert.equal(model.buildProof(detail, { ...input, permanent: true }).permanent, true);
  assert.ok(!("permanent" in model.buildProof({ ...detail, steps: { ...detail.steps, permanent: undefined } }, input)));
  assert.match(model.outageText(4).en, /by hand/);
  const ui = await readFile(new URL("../../public/js/features/change-safety/safety.js", import.meta.url), "utf8");
  assert.match(ui, /t\("made up", "作出嚟"\)/, "every word is stamped as made up");
  assert.match(ui, /l4-back"\)\?\.focus\(\{ preventScroll: true \}\)/, "going back has the focus");
  const css = await readFile(new URL("../../public/js/features/change-safety/style.css", import.meta.url), "utf8");
  assert.match(css, /\.warn4\.still \.l4-word/, "there is a calm still frame");
});

test("change-safety-words: Level 2, 3 and 4 have words, work leads during working hours, and each call moves on", () => {
  for (const level of [0, 1]) assert.deepEqual(words.pickWords(level), [], "a small change has no words");
  for (const level of [2, 3, 4]) {
    assert.equal(words.pickWords(level).length, words.WORDS_SHOWN[level]);
    for (let turn = 0; turn < 60; turn += 1) for (const atWork of [true, false]) {
      const got = words.pickWords(level, { atWork, turn }).map((w) => w.en);
      assert.equal(new Set(got).size, got.length, `no repeats in one warning: ${level} ${turn}`);
    }
    assert.ok(words.WORK_WORDS.includes(words.pickWords(level, { atWork: true })[0]), "the meeting leads");
    assert.notDeepEqual(words.pickWords(level, { turn: 0 }), words.pickWords(level, { turn: 1 }));
    assert.ok(words.thinkFirst(level).length >= 2);
    assert.ok(words.thinkFirst(level, true).includes(words.THINK.meeting));
  }
  assert.ok(words.pickWords(2).some((w) => words.WORK_WORDS.includes(w)), "a call can be at any time");
  const all = [...words.WORK_WORDS, ...Object.values(words.WORD_SETS).flat(), ...Object.values(words.THINK)];
  assert.ok(all.length >= 40);
  for (const w of all) assert.ok(w.en && /[\u4e00-\u9fff]/.test(w.yue), w.en);
  assert.ok(words.STAY_WORDS.some((w) => /Selfish/.test(w.en) && /自私/.test(w.yue)));
});

test("change-safety-words: working hours come only from the schedule that was read", () => {
  assert.equal(words.someoneAtWork(null), null);
  assert.equal(words.someoneAtWork({ people: [{ name: "Alex", block: { kind: "home" } }] }), null);
  assert.equal(words.someoneAtWork({ people: [{ name: "Alex", block: { kind: "work" } }] }).name, "Alex");
});
