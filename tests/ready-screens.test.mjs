// The screens the documentation calls ready. Each core screen is drawn in Node
// against a real app and its pretend router (tests/dom-lite.mjs), and one
// setting of every settings screen is changed through the change engine, read
// back the way the screen reads it, and undone. It proves the screens draw and
// their settings work on the pretend router, not how they look and not how a
// real router behaves.
import assert from "node:assert/strict";
import { test } from "node:test";
import { installDom, text } from "./dom-lite.mjs";
import { startApp, waitFor } from "./helpers.mjs";

const { body } = installDom();
body.isRoot = true;
document.documentElement = document.createElement("html");
globalThis.MutationObserver ??= class { observe() {} disconnect() {} };
const { app, dock } = await import("../public/js/dock.js");
const { auth } = await import("../public/js/core.js");
const screenFiles = {
  overview: await import("../public/js/screens/overview.js"),
  devices: await import("../public/js/screens/devices.js"),
  lists: await import("../public/js/screens/lists.js"),
  system: await import("../public/js/screens/system.js"),
  tools: await import("../public/js/screens/tools.js"),
  advanced: await import("../public/js/screens/advanced.js"),
  history: await import("../public/js/screens/history.js"),
  common: await import("../public/js/screens/common.js"),
};
const draw = (t, name) => screenFiles[t][name];
const generic = (id) => (root) => screenFiles.common.settingsScreen(root, id);

// The page's own requests, sent to the app under test with the owner's session.
const realFetch = globalThis.fetch;
function usePage(t) {
  auth.csrf = t.owner.csrf;
  globalThis.fetch = (url, options = {}) => realFetch(String(url).startsWith("/") ? t.base + url : url, { ...options, headers: { ...options.headers, Cookie: t.owner.cookie } });
}

async function mount(t, draws) {
  app.me = { name: "Pat", role: "owner" };
  app.canWrite = true;
  app.catalog = (await t.owner.get("/api/catalog")).data;
  app.router = (await t.owner.get("/api/router")).data;
  app.featureScreens = {};
  dock.clear?.();
  const root = document.createElement("main");
  body.append(root);
  const stop = await draws(root);
  return { root, stop: () => { if (typeof stop === "function") stop(); root.remove(); } };
}

const done = (t, record) => (["guarded", "applying"].includes(record.status)
  ? waitFor(async () => {
      const next = (await t.owner.get(`/api/changes/history/${record.id}`)).data;
      return ["guarded", "applying"].includes(next.status) ? null : next;
    })
  : record);

// One ordinary setting for every settings screen: [screen, entry, new value].
const ONE_OF_EACH = [
  ["wifi", "wl0.ssid", "Harbour Upstairs"],
  ["wifi", "wl0.channel", null],
  ["internet", "wan.dns1", "198.51.100.53"],
  ["internet", "ddns.host", "pat.example.net"],
  ["lan", "dhcp.lease", "7200"],
  ["forwarding", "fw.forwarding", null],
  ["firewall", "fw.ping", null],
  ["parental", "parental.enabled", null],
  ["qos", "qos.up", "45000"],
  ["vpn", "vpn.openvpn.port", "1199"],
  ["vpn", "vpn.wireguard.port", "51999"],
  ["usb", "usb.media", null],
  ["system", "sys.ntp", "time.example.net"],
  ["merlin", "merlin.scripts", null],
];

test("ready screens: a setting of every settings screen applies, reads back on its screen and undoes", async () => {
  const t = await startApp({ safety: { history: false } });
  try {
    const read = async (screen, id) => (await t.owner.get(`/api/domain/${screen}`)).data.entries.find((e) => e.id === id);
    for (const [screen, id, given] of ONE_OF_EACH) {
      const entry = await read(screen, id);
      assert.ok(entry && !entry.disabled, `${screen} shows ${id}`);
      const before = entry.value;
      const choices = entry.options ? entry.options.map(([v]) => v) : Object.values(entry.values ?? {});
      const value = given ?? choices.find((v) => v !== before);
      assert.notEqual(value, undefined, `${id} has another value to choose`);
      const preview = await t.owner.post("/api/changes/preview", { changes: [{ id, value }] });
      assert.equal(preview.status, 200, `${id}: ${preview.text}`);
      assert.deepEqual([preview.data.items[0].old, preview.data.items[0].new], [before, value], `${id}: the preview shows old and new`);
      const record = await done(t, (await t.owner.post("/api/changes/apply", { previewId: preview.data.id })).data);
      assert.equal(record.status, "applied", id);
      assert.equal((await read(screen, id)).value, value, `${screen} reads ${id} back from the router`);
      const undo = await t.owner.post(`/api/changes/${record.id}/undo`);
      const undone = await done(t, (await t.owner.post("/api/changes/apply", { previewId: undo.data.id })).data);
      assert.equal(undone.status, "applied", `${id}: undo`);
      assert.equal((await read(screen, id)).value, before, `${id} is back`);
    }
  } finally {
    await t.stop();
  }
});

// What each screen must show, in words that come from the pretend router or the screen itself.
const DRAWN = [
  ["overview", draw("overview", "overview"), [/RT-AX86U/, /Running for/, /Load, 1, 5 and 15 minutes/, /Connected/]],
  ["devices", draw("devices", "devices"), [/Lock IP/, /showing \d+/]],
  ["wifi", generic("wifi"), [/Network name/, /Guest network/]],
  ["internet", generic("internet"), [/Connection type|Connection/, /Dynamic DNS/]],
  ["lan", draw("lists", "lan"), [/Reserved addresses/, /Lease time/]],
  ["forwarding", draw("lists", "forwarding"), [/New rule/, /Only from/]],
  ["firewall", generic("firewall"), [/Answer ping from the internet/, /IPv6 firewall/]],
  ["parental", draw("lists", "parental"), [/Blocked devices/]],
  ["qos", generic("qos"), [/Traffic priority/]],
  ["vpn", generic("vpn"), [/OpenVPN server/, /WireGuard server/]],
  ["aimesh", draw("system", "aimesh"), [/Main router|Mesh node/]],
  ["usb", draw("system", "usb"), [/Sharing/]],
  ["logs", draw("tools", "logs"), [/\d+ of \d+ lines/, /Problems/]],
  ["tools", draw("tools", "tools"), [/Trace route/, /Wake a device/]],
  ["jobs", draw("tools", "jobs"), [/When \(minute hour day month weekday\)/]],
  ["backup", draw("system", "backup"), [/Download backup/, /Choose a backup file/, /Include passwords and keys/]],
  ["firmware", draw("system", "firmware"), [/Asuswrt-Merlin/, /does not flash firmware/]],
  ["system", draw("system", "system"), [/Time zone/, /How this app signs in to the router/, /Safety net length/, /Add person/]],
  ["maintenance", draw("system", "maintenance"), [/Restart the whole router/, /Press and hold to restart/]],
  ["merlin", draw("system", "merlin"), [/Custom scripts/, /Add-ons/]],
  ["advanced", draw("advanced", "advanced"), [/\d+ of \d+ settings/, /wl0_ssid|Add setting/]],
  ["history", draw("history", "history"), [/Nothing has been changed yet|Undo/]],
];

test("ready screens: every core screen draws the pretend router's readings and its controls", async () => {
  const t = await startApp({ safety: { history: false } });
  try {
    usePage(t);
    for (const [id, draws, words] of DRAWN) {
      const screen = await mount(t, draws);
      try {
        const shown = await waitFor(() => { const s = text(screen.root); return words.every((w) => w.test(s)) ? s : null; }, { timeoutMs: 4000 }).catch(() => text(screen.root));
        for (const w of words) assert.match(shown, w, `${id} shows ${w}`);
      } finally {
        screen.stop();
      }
    }
  } finally {
    globalThis.fetch = realFetch;
    await t.stop();
  }
});

test("ready screens: on stock firmware the Merlin screens stay visible and say why they are off", async () => {
  const t = await startApp({ firmware: "stock", safety: { history: false } });
  try {
    usePage(t);
    for (const [draws, words] of [[draw("tools", "jobs"), /need Asuswrt-Merlin/], [draw("system", "merlin"), /stock ASUS firmware/], [draw("system", "firmware"), /Stock ASUS firmware/]]) {
      const screen = await mount(t, draws);
      assert.match(text(screen.root), words);
      screen.stop();
    }
  } finally {
    globalThis.fetch = realFetch;
    await t.stop();
  }
});

test("ready screens: the change history lists an applied change with its old and new value and an Undo button", async () => {
  const t = await startApp({ safety: { history: false } });
  try {
    const preview = await t.owner.post("/api/changes/preview", { changes: [{ id: "qos.up", value: "45000" }] });
    await done(t, (await t.owner.post("/api/changes/apply", { previewId: preview.data.id })).data);
    usePage(t);
    const screen = await mount(t, draw("history", "history"));
    const shown = text(screen.root);
    assert.match(shown, /→ 45000/);
    assert.match(shown, /Pat/);
    assert.ok(screen.root.querySelectorAll("button").some((b) => /Undo/.test(text(b))));
    screen.stop();
  } finally {
    globalThis.fetch = realFetch;
    await t.stop();
  }
});

test("ready screens: the log filter and the problem filter narrow the lines, and the devices filter narrows the list", async () => {
  const t = await startApp({ safety: { history: false } });
  try {
    usePage(t);
    const logs = await mount(t, draw("tools", "logs"));
    const count = () => Number(/(\d+) of \d+ lines/.exec(text(logs.root))[1]);
    const all = count();
    const box = logs.root.querySelectorAll("input").find((i) => i.getAttribute("type") === "search");
    box.value = "no such words anywhere";
    box.fire("input");
    assert.equal(count(), 0);
    box.value = "";
    box.fire("input");
    assert.equal(count(), all);
    logs.root.querySelectorAll("button").find((b) => text(b) === "Problems").click();
    assert.ok(count() < all, "only the problem lines are left");
    logs.stop();

    const devices = await mount(t, draw("devices", "devices"));
    const rows = () => Number(/showing (\d+)/.exec(text(devices.root))[1]);
    const before = rows();
    const find = devices.root.querySelectorAll("input").find((i) => i.getAttribute("type") === "search");
    find.value = "zzzz";
    find.fire("input");
    assert.equal(rows(), 0);
    find.value = "";
    find.fire("input");
    assert.equal(rows(), before);
    devices.stop();
  } finally {
    globalThis.fetch = realFetch;
    await t.stop();
  }
});
