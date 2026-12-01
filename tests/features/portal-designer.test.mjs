// The portal creator: what a design may hold, what a guest is served, who may change it.
import assert from "node:assert/strict";
import { test } from "node:test";
import feature from "../../public/js/features/portal-designer/index.js";
import * as m from "../../public/js/features/portal-designer/model.js";
import { startApp } from "../helpers.mjs";
import { assertModuleListed } from "../nav-kit.mjs";

const API = "/api/x/portal-designer";
const PNG = "data:image/png;base64,iVBORw0KGgo=";
const page = (...blocks) => ({ name: "Test", pages: { welcome: { blocks } } });

test("portal-designer: the module is listed and well formed", async () => {
  await assertModuleListed("portal-designer", feature, { style: true });
});

test("portal-designer: a design keeps only what is known", () => {
  const d = m.cleanDesign({ ...page({ id: "x y", type: "heading", content: { text: "Hi", evil: 1 }, style: { size: 9999, color: "red;}", bg: "#ABCDEF", position: "fixed" } }), other: true });
  const b = d.pages.welcome.blocks[0];
  assert.match(b.id, /^[a-z][a-z0-9]+$/);
  assert.deepEqual(b.content, { text: "Hi" });
  assert.deepEqual(b.style, { size: 200, bg: "#abcdef" });
  assert.equal(d.other, undefined);
  for (const type of ["script", "__proto__", "constructor", undefined]) assert.throws(() => m.cleanDesign(page({ type })), { code: "PORTAL_DESIGN" });
  for (const src of ["https://example.com/x.png", "data:image/svg+xml;base64,PHN2Zz4=", "javascript:alert(1)", `data:image/png;base64,${"A".repeat(m.MAX_IMAGE)}`]) assert.throws(() => m.cleanDesign(page({ type: "image", content: { src } })), { code: "PORTAL_DESIGN" });
  assert.equal(m.cleanDesign(page({ type: "image", content: { src: PNG } })).pages.welcome.blocks[0].content.src, PNG);
  for (const url of ["javascript:alert(1)", "data:text/html,x", 'https://a.example/"><script>']) assert.equal(m.cleanDesign(page({ type: "button", content: { go: "link", url } })).pages.welcome.blocks[0].content.url, "");
  assert.throws(() => m.cleanDesign(page(...Array.from({ length: m.MAX_BLOCKS + 1 }, () => ({ type: "text" })))), /120 blocks/);
  let deep = { type: "section", kids: [] };
  for (let i = 0; i < 8; i += 1) deep = { type: "section", kids: [deep] };
  assert.throws(() => m.cleanDesign(page(deep)), /six levels/);
  for (const v of [null, 1, "x"]) assert.throws(() => m.cleanDesign(v), { code: "PORTAL_DESIGN" });
  const twins = m.cleanDesign(page({ id: "same1", type: "text" }, { id: "same1", type: "text" })).pages.welcome.blocks;
  assert.notEqual(twins[0].id, twins[1].id);
});

test("portal-designer: every template is a clean design and every page of it can be drawn", () => {
  for (const { id, name } of m.TEMPLATES) {
    assert.ok(name.en && name.yue);
    const d = m.template(id);
    assert.deepEqual(m.cleanDesign(d), d);
    for (const p of m.PAGE_IDS) assert.ok(d.pages[p].blocks.length && m.renderPage(d, p, { wifi: "x" }).startsWith("<!doctype html>"));
  }
});

test("portal-designer: words are written out as words, never as markup", () => {
  const evil = "<img src=x onerror=\"alert(1)\">'&";
  const blocks = ["heading", "text", "button", "icon", "wifi", "list", "tick"].map((type) => ({ type, content: { text: `${evil} {wifi}` } }));
  const out = m.renderPage(m.cleanDesign({ ...page(...blocks, { type: "image", content: { src: PNG, alt: evil } }), name: evil }), "welcome", { wifi: "</style><script>1</script>" });
  assert.doesNotMatch(out, /<script|<img src=x/);
  assert.equal((out.match(/<\/style>/g) ?? []).length, 1);
  assert.match(out, /&lt;img src=x/);
});

test("portal-designer: blocks are added, moved, copied and removed without touching the old list", () => {
  const a = m.newBlock("section");
  const b = m.newBlock("text");
  const c = m.newBlock("heading");
  const list = m.insert(m.insert([a], b), c);
  const frozen = JSON.stringify(list);
  const inside = m.move(list, c.id, { parent: a.id, index: 0 });
  assert.equal(m.find(inside, c.id).parent.id, a.id);
  assert.deepEqual(m.move(list, b.id, { parent: null, index: 0 }).map((x) => x.id), [b.id, a.id, c.id]);
  assert.deepEqual(m.move(list, a.id, { parent: null, index: 2 }).map((x) => x.id), [b.id, a.id, c.id], "an index counts the block that moves");
  assert.equal(m.move(inside, a.id, { parent: a.id, index: 0 }), inside, "never inside itself");
  const twice = m.duplicate(inside, a.id);
  assert.equal(m.count(twice), m.count(inside) + 2);
  assert.equal(new Set(JSON.stringify(twice).match(/"id":"[^"]+"/g)).size, m.count(twice), "a copy has its own names");
  assert.equal(m.count(m.remove(inside, a.id)), 1);
  assert.equal(JSON.stringify(list), frozen);
  assert.equal(m.newBlock("columns", 3).kids.length, 3);
});

test("portal-designer: saved, opened again, published, taken down; the page has no script and needs no sign-in", async () => {
  const t = await startApp();
  try {
    const guest = t.client();
    const first = (await t.owner.get(`${API}/state`)).data;
    assert.equal(first.saved, false);
    assert.equal((await guest.get("/portal")).status, 404, "off until it is published");
    assert.equal((await t.owner.post(`${API}/publish`, {})).status, 400, "nothing saved yet");
    const design = m.template("cafe");
    const saved = (await t.owner.post(`${API}/save`, { design })).data;
    assert.deepEqual(saved.design, design);
    assert.equal(saved.versions.length, 1);
    assert.equal((await guest.get("/portal")).status, 404, "saving is not publishing");
    assert.deepEqual((await t.owner.get(`${API}/version/${saved.versions[0].id}`)).data.design, design);
    assert.equal((await t.owner.get(`${API}/version/..%2fdesign`)).status, 400);
    const live = (await t.owner.post(`${API}/publish`, { wifi: "Guests <3" })).data;
    assert.equal(live.published.same, true);
    const res = await guest.get("/portal");
    assert.equal(res.status, 200);
    assert.match(res.text, /Guests &lt;3/);
    assert.doesNotMatch(res.text, /<script/);
    const csp = res.headers.get("content-security-policy");
    const nonce = /style-src 'nonce-([^']+)'/.exec(csp)[1];
    assert.match(csp, /default-src 'none'/);
    assert.doesNotMatch(csp, /script-src|unsafe/);
    assert.ok(res.text.includes(`nonce="${nonce}"`));
    assert.notEqual(/nonce-([^']+)/.exec((await guest.get("/portal")).headers.get("content-security-policy"))[1], nonce);
    assert.equal(res.headers.get("cache-control"), "no-store");
    for (const p of m.PAGE_IDS) assert.equal((await guest.get(`/portal/${p}`)).status, 200);
    for (const p of ["nothing", "..%2f..%2fstate.json", "__proto__"]) assert.equal((await guest.get(`/portal/${p}`)).status, 404);
    assert.equal((await guest.post("/portal", {})).status, 404);
    const next = m.template("night");
    assert.equal((await t.owner.post(`${API}/save`, { design: next })).data.published.same, false, "guests keep the published page until it is published again");
    assert.match((await guest.get("/portal")).text, /Coffee is on/);
    await t.owner.post(`${API}/unpublish`, {});
    assert.equal((await guest.get("/portal")).status, 404);
    assert.equal((await t.owner.post(`${API}/save`, { design: { pages: { welcome: { blocks: [{ type: "script" }] } } } })).status, 400);
    const html = (await t.owner.post(`${API}/export`, { design: next, page: "terms" })).data.html;
    assert.match(html, /formaction="welcome\.html"/);
  } finally {
    await t.stop();
  }
});

test("portal-designer: only the owner saves and publishes, and a guest reads nothing but the page", async () => {
  const t = await startApp();
  try {
    await t.owner.post("/api/users", { name: "Sam", username: "sam", password: "another horse battery", role: "operator" });
    const sam = t.client();
    assert.equal((await sam.signIn("sam", "another horse battery")).status, 200);
    for (const [path, body] of [["save", { design: m.template("home") }], ["publish", {}], ["unpublish", {}]]) assert.equal((await sam.post(`${API}/${path}`, body)).status, 403, path);
    assert.equal((await sam.get(`${API}/state`)).status, 200);
    const guest = t.client();
    for (const path of ["state", "version/1234567890123"]) assert.equal((await guest.get(`${API}/${path}`)).status, 401);
    assert.equal((await guest.post(`${API}/save`, { design: m.template("home") })).status, 401);
  } finally {
    await t.stop();
  }
});
