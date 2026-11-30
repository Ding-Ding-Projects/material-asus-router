// The recorder and the full history: every setting is recorded, secrets never
// are, a pass always makes a commit, addresses and faults are kept, only the
// owner reads it, and the browser model is right.
import assert from "node:assert/strict";
import { BUSY_SETTINGS } from "../../server/features/full-history/index.mjs";
import { execFileSync } from "node:child_process";
import { mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { checkFeatureModule } from "../../public/js/features/validate.js";
import feature from "../../public/js/features/full-history/index.js";
import { groupLogs, humanSpan, matchesWords, reportText, wanSegments } from "../../public/js/features/full-history/model.js";
import { askLevel } from "../../public/js/features/super-confirmation/index.js";
import { Recorder } from "../../server/recorder.mjs";
import { cleanText, commandShape, diffSettings, hides, isHidden, isInside, parseSettings, recorderMark, settingFiles } from "../../server/recorder-text.mjs";
import { startApp } from "../helpers.mjs";

test("full-history: the module is well formed", () => assert.equal(checkFeatureModule(feature, "full-history"), null));

test("full-history: a value that may be secret is only ever a fingerprint, and a change still shows", () => {
  const mark = recorderMark("salt");
  for (const key of ["wl0_wpa_psk", "http_passwd", "acc_list", "wgs1_priv", "vpn_crt_server1_key", "pptpd_clientlist", "ddns_passwd_x", "wps_device_pin", "chilli_pass", "wl0_dpp_qrcode", "aae_deviceid", "cfg_group", "DCode","oauth_google_token", "wan0_pppoe_username"]) {
    assert.ok(hides(key), key);
    const shown = mark(key, "Sup3r-secret-value");
    assert.ok(isHidden(shown) && !shown.includes("Sup3r"), key);
    assert.notEqual(shown, mark(key, "another"), "a change shows");
  }
  assert.equal(mark("wl0_ssid", "Harbour Home"), "Harbour Home");
  assert.ok(isHidden(mark("odd_name", "-----BEGIN PRIVATE KEY-----")), "a key under any name is hidden");
  assert.equal(mark("wl0_wpa_psk", ""), "", "empty stays visible");
  assert.ok(!hides("custom_clientlist"));
});

test("full-history: commands and log lines lose their data but keep their shape", () => {
  assert.equal(commandShape("nvram set wl0_wpa_psk='hunter22'; nvram commit"), "nvram set wl0_wpa_psk=(value); nvram commit");
  assert.ok(!commandShape("echo 'my secret' > /jffs/x").includes("secret"));
  assert.match(cleanText("login password=abc123 ok"), /password=\(hidden\) ok/);
  assert.ok(!cleanText("token: xyz").includes("xyz"));
});

test("full-history: settings files read back exactly and differences are listed", () => {
  const mark = recorderMark("s");
  const nvram = new Map([["wl0_ssid", 'A "quoted" = name\nnext'], ["lan_ipaddr", "198.51.100.1"], ["x_one", "1"], ["3rd-party", "merlin"]]);
  const files = settingFiles(nvram, mark);
  const back = parseSettings(files.values());
  assert.deepEqual([...back.keys()].sort(), [...nvram.keys()].sort());
  assert.equal(back.get("wl0_ssid"), nvram.get("wl0_ssid"));
  const after = new Map(back).set("lan_ipaddr", "198.51.100.2");
  after.delete("x_one");
  assert.deepEqual(diffSettings(back, after), [{ key: "lan_ipaddr", old: "198.51.100.1", new: "198.51.100.2" }, { key: "x_one", old: "1", new: null }]);
  assert.ok(isInside("100.64.3.1") && isInside("10.0.0.1") && !isInside("203.0.113.9") && isInside("bad"));
});

test("full-history: every pass commits, changes and addresses are recorded, and a real repository reads back", async () => {
  const dir = await mkdtemp(path.join(os.tmpdir(), "mar-rec-"));
  const nvram = new Map([["wl0_ssid", "One"], ["wl0_wpa_psk", "topsecret-psk"], ["wan0_ipaddr", "203.0.113.5"]]);
  const vault = new Map();
  let wan = { connected: true, ip: "203.0.113.5", gateway: "203.0.113.1", proto: "dhcp", dns: ["192.0.2.53"] };
  let reachable = true;
  let uptime = 500;
  let devices = [{ mac: "AA:BB:CC:00:00:01", ip: "198.51.100.9", name: "nas", iface: "wired", online: true }];
  const session = { configured: true, exec: async (c) => { if (!reachable) throw Object.assign(new Error("No answer"), { code: "UNREACHABLE" }); return { code: 0, stdout: c.startsWith("tail") ? "Nov 25 kernel: link up\n" : "" }; }, async context() { if (!reachable) throw Object.assign(new Error("No answer"), { code: "UNREACHABLE" }); return { nvram: new Map(nvram), catalog: [{ key: "wl0_ssid", id: "wifi.ssid", domain: "wifi", label: { en: "Network name", yue: "網絡名稱" } }], exec: (c) => session.exec(c) }; } };
  let now = Date.parse("2026-11-30T10:00:00Z");
  const rec = new Recorder({ session, vault: { get: (k) => vault.get(k), set: async (k, v) => void vault.set(k, v) }, dir, now: () => now, changedByApp: () => [],
    overview: async () => ({ uptimeSeconds: uptime, load: [0.1, 0.1, 0.1], memory: {}, cpuTempC: 60, radios: [], wan, traffic: {}, info: { model: "M", firmware: "F" } }),
    readDevices: async () => ({ devices, summary: { online: devices.length } }) });
  const step = async () => { now += 300000; const oid = await rec.tick(); assert.match(oid ?? "", /^[0-9a-f]{40}$/, rec.status().lastError?.message); return oid; };
  try {
    const first = await step();
    await step();
    nvram.set("wl0_ssid", "Two");
    nvram.set("wl0_wpa_psk", "another-secret");
    wan = { ...wan, ip: "203.0.113.77" };
    devices = [];
    uptime = 20;
    const third = await step();
    reachable = false;
    await step();
    reachable = true;
    const list = await rec.commits();
    assert.equal(list.length, 4, "one commit for every pass, changed or not");
    assert.deepEqual(list.map((c) => c.changed), [0, 0, 2, 0]);
    assert.ok(list[3].unreadable, "an unreachable router is recorded, not skipped");
    const types = (await rec.events({})).items.map((e) => e.type);
    for (const type of ["first-reading", "setting", "address-changed", "device-left", "router-restarted", "unreadable"]) assert.ok(types.includes(type), type);
    const changes = await rec.compare(first, third);
    assert.deepEqual(changes.map((c) => c.key), ["wl0_ssid", "wl0_wpa_psk"]);
    assert.ok(isHidden(changes[1].new));
    const story = await rec.settingHistory("wl0_ssid");
    assert.deepEqual(story.changes.map((c) => [c.old, c.new, c.by.app]), [["One", "Two", false]]);
    const addresses = await rec.addresses();
    assert.deepEqual(addresses.map((a) => a.address), ["203.0.113.77", "203.0.113.5"]);
    assert.equal(addresses[1].first, "2026-11-30T10:05:00.000Z");
    assert.equal(addresses[1].last, "2026-11-30T10:10:00.000Z");
    const everything = execFileSync("git", ["-C", dir, "log", "-p", "--all"], { encoding: "utf8" });
    assert.ok(!everything.includes("topsecret-psk") && !everything.includes("another-secret"), "no secret in any version");
    execFileSync("git", ["-C", dir, "fsck", "--strict"], { stdio: "pipe" });
    const packed = await rec.pack({ force: true });
    assert.ok(packed.packed > 10);
    execFileSync("git", ["-C", dir, "fsck", "--strict"], { stdio: "pipe" });
    assert.deepEqual((await rec.compare(first, third)).map((c) => c.key), ["wl0_ssid", "wl0_wpa_psk"], "packed versions still read");
    await step();
    assert.ok((await rec.logs({})).items.some((l) => l.source === "recorder" && /could not be read/.test(l.message)));
  } finally {
    await rec.close();
    await rm(dir, { recursive: true, force: true });
  }
});

test("full-history: trouble with the recorder never throws", async () => {
  const rec = new Recorder({ session: { configured: false }, vault: {}, dir: path.join(os.tmpdir(), "x\0y") });
  assert.equal(await rec.tick(), null);
  assert.ok(rec.status().lastError);
});

test("full-history: the app records requests and browser faults, and only the owner reads them", async () => {
  const t = await startApp({ options: undefined, record: { everyMs: 3600000 } });
  try {
    assert.ok(t.app.recorder, "the recorder runs when asked for");
    const now = await t.owner.post("/api/x/full-history/now", {});
    assert.equal(now.status, 200);
    assert.match(now.data.oid, /^[0-9a-f]{40}$/);
    const file = (await import("node:path")).join(t.app.recorder.dir, "events", `${new Date().toISOString().slice(0, 10)}.jsonl`);
    const fs = await import("node:fs/promises");
    for (const key of [...BUSY_SETTINGS, "wl0_ssid"]) await fs.appendFile(file, `${JSON.stringify({ at: new Date().toISOString(), type: "setting", key, old: "1", new: "2" })}
`);
    const all = (await t.owner.get("/api/x/full-history/events?type=setting")).data;
    const calm = (await t.owner.get("/api/x/full-history/events?type=setting&busy=hide")).data;
    assert.equal(all.hidden, 0);
    assert.equal(calm.hidden, 4, "the four that change by themselves");
    assert.equal(all.items.length - calm.items.length, 4, "still recorded, only left out");
    assert.ok(calm.items.some((e) => e.key === "wl0_ssid"));
    await t.owner.get("/api/x/full-history/setting?key=bad%20key");
    await t.owner.post("/api/x/full-history/client-error", { message: "Boom password=abc", where: "js/x.js:1" });
    const logs = (await t.owner.get("/api/x/full-history/logs")).data.items;
    assert.ok(logs.some((l) => l.source === "browser" && /Boom password=\(hidden\)/.test(l.message)));
    assert.ok(logs.some((l) => l.source === "request" && l.status === 400));
    assert.ok((await t.owner.get("/api/x/full-history/keys")).data.keys.includes("wl0_ssid"));
    assert.equal((await t.owner.get("/api/x/full-history/status")).data.pushesAnywhere, false);
    assert.equal((await t.owner.get("/api/x/full-history/addresses")).data.items.length, 1);
    assert.equal((await fetch(`${t.base}/api/x/full-history/logs`)).status, 401);
    assert.equal((await t.owner.get("/api/x/full-history/compare?a=nope&b=nope")).status, 400);
  } finally {
    await t.stop();
  }
});

test("full-history: without being asked for, nothing is recorded", async () => {
  const t = await startApp();
  try {
    assert.equal(t.app.recorder, undefined);
    assert.equal((await t.owner.get("/api/x/full-history/status")).status, 409);
  } finally {
    await t.stop();
  }
});

test("full-history: the model groups repeats, words spans and places addresses", () => {
  const row = (at, level, message) => ({ at, level, source: "s", message });
  const g = groupLogs([row("2026-11-30T01:00:00Z", "info", "read 12 ms"), row("2026-11-30T02:00:00Z", "info", "read 90 ms"), row("2026-11-30T00:00:00Z", "error", "boom")]);
  assert.deepEqual(g.map((x) => [x.level, x.n]), [["error", 1], ["info", 2]]);
  assert.match(reportText(g, { day: "2026-11-30" }), /\[error\] s, 1 time, last/);
  assert.equal(humanSpan("2026-11-30T00:00:00Z", "2026-12-01T05:00:00Z"), "1 d 5 h");
  assert.ok(matchesWords("wl0_ssid", "ssid WL0") && !matchesWords("wl0_ssid", "lan"));
  const now = Date.parse("2026-11-30T00:00:00Z");
  const seg = wanSegments([{ first: "2026-11-29T00:00:00Z", last: "2026-11-30T00:00:00Z", connected: true, address: "203.0.113.1" }, { first: "2026-01-01T00:00:00Z", last: "2026-01-02T00:00:00Z", connected: true }], { now });
  assert.equal(seg.length, 1);
  assert.ok(seg[0].to <= 1.01 && seg[0].from > 0.9);
});

test("full-history: the super confirmation knows how much an ask would disturb the house", () => {
  const entries = [{ key: "wl0_channel", impact: { level: 2 } }, { key: "wan_proto", impact: { level: 3 } }];
  assert.equal(askLevel({ action: "write", affects: ["Writes wl0_channel"] }, entries), 2);
  assert.equal(askLevel({ action: "write", affects: ["Writes wl0_channel, wan_proto"] }, entries), 3);
  assert.equal(askLevel({ action: "reboot" }, entries), 3);
  assert.equal(askLevel({ action: "history.prune", affects: ["Old records go"] }, entries), 0);
});

test("full-history: refreshing never draws the strip again and entrances only play on arrival", async () => {
  const read = (p) => readFile(new URL(`../../public/${p}`, import.meta.url), "utf8");
  const ui = await read("js/features/full-history/index.js");
  assert.match(ui, /if \(print === shownPrint\) return;/);
  assert.match(ui, /syncStrip\(strip/);
  assert.match(await read("js/main.js"), /if \(!again\) \{\s*clearTimeout\(arriving\);/);
  assert.doesNotMatch(await read("js/features/live-charts/chart.js"), /grid\.replaceChildren/);
  const css = await read("style.css");
  for (const rule of css.match(/^tbody tr[^{]*\{[^}]*animation/gm) ?? []) assert.fail(`rows animate outside arrival: ${rule}`);
  assert.ok((await readdir(new URL("../../public/js/features/full-history/", import.meta.url))).includes("style.css"));
});
