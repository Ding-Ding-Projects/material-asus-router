// The portal creator's server half: one design, its versions, and the published
// copy that /portal serves to anybody on the home network. Publishing never
// writes to the router, and guests are never asked for anything: the page has no
// script, stores nothing, and its only form is a tick and a button.
import { randomBytes } from "node:crypto";
import { mkdir, readFile, readdir, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { MAX_DESIGN, PAGE_IDS, bad, cleanDesign, renderPage, template } from "../../../public/js/features/portal-designer/model.js";

const ID = "portal-designer";
const MAX_VERSIONS = 50;
const owner = (who) => {
  if (who.role !== "owner") throw Object.assign(new Error("Only the owner can change the guest portal."), { status: 403, code: "OWNER_ONLY" });
};
const dirOf = (app) => path.join(app.store.dir, "portal");
const read = async (file) => {
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
};
// Replaced in one step, so a crash never leaves half a design behind.
async function write(file, value) {
  await mkdir(path.dirname(file), { recursive: true, mode: 0o700 });
  await writeFile(`${file}.tmp`, JSON.stringify(value), { mode: 0o600 });
  await rename(`${file}.tmp`, file);
}

const published = async (app) => {
  const saved = await read(path.join(dirOf(app), "published.json")).catch(() => null);
  return saved?.on ? saved : null;
};

// The page at /portal and /portal/<page>. Anybody may read it; it is off until it is published.
export async function servePortal(app, req, res, pathname) {
  const id = pathname.replace(/^\/portal\/?/, "") || "welcome";
  const live = ["GET", "HEAD"].includes(req.method) && PAGE_IDS.includes(id) ? await published(app) : null;
  const nonce = randomBytes(16).toString("base64");
  res.setHeader("Content-Security-Policy", `default-src 'none'; style-src 'nonce-${nonce}'; img-src data:; form-action 'self'; base-uri 'none'; frame-ancestors 'none'`);
  res.setHeader("Cache-Control", "no-store");
  if (!live) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return void res.end("There is no guest page here.\n");
  }
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(req.method === "HEAD" ? "" : renderPage(live.design, id, { wifi: live.wifi, nonce }));
}

export default {
  id: ID,
  domainMeta: [],
  routes(api) {
    const state = async (app) => {
      const dir = dirOf(app);
      const design = await read(path.join(dir, "design.json"));
      const live = await published(app);
      const versions = (await readdir(path.join(dir, "versions")).catch(() => [])).filter((f) => /^\d+\.json$/.test(f)).map((f) => Number(f.slice(0, -5))).sort((a, b) => b - a);
      return { design: design?.design ?? template("home"), saved: Boolean(design), savedAt: design?.at ?? null, published: live ? { at: live.at, wifi: live.wifi, same: JSON.stringify(live.design) === JSON.stringify(design?.design) } : null, versions: versions.map((n) => ({ id: n, at: new Date(n).toISOString() })) };
    };
    api.get("/state", async ({ app }) => state(app));

    api.post("/save", async ({ app, who, body }) => {
      owner(who);
      const design = cleanDesign(body.design);
      const dir = dirOf(app);
      const at = Date.now();
      await write(path.join(dir, "versions", `${at}.json`), { design, by: who.name, label: String(body.label ?? "").slice(0, 60) });
      await write(path.join(dir, "design.json"), { design, at: new Date(at).toISOString(), by: who.name });
      const old = (await readdir(path.join(dir, "versions"))).filter((f) => /^\d+\.json$/.test(f)).sort().slice(0, -MAX_VERSIONS);
      for (const f of old) await rm(path.join(dir, "versions", f), { force: true });
      await app.store.update(() => {}); // settles the data folder's own history
      return state(app);
    }, { limit: MAX_DESIGN * 2 });

    api.get("/version/:id", async ({ app, params }) => {
      if (!/^\d{10,16}$/.test(params.id)) throw bad("That is not a version.");
      const v = await read(path.join(dirOf(app), "versions", `${params.id}.json`));
      if (!v) throw Object.assign(new Error("That version is gone."), { status: 404 });
      return { design: cleanDesign(v.design) };
    });

    api.post("/publish", async ({ app, who, body }) => {
      owner(who);
      const saved = await read(path.join(dirOf(app), "design.json"));
      if (!saved) throw bad("Save the design first.");
      await write(path.join(dirOf(app), "published.json"), { on: true, at: new Date().toISOString(), wifi: String(body.wifi ?? "").replace(/[\x00-\x1f]/g, "").slice(0, 32) || "Guest Wi-Fi", design: cleanDesign(saved.design) });
      return state(app);
    });
    api.post("/unpublish", async ({ app, who }) => {
      owner(who);
      await write(path.join(dirOf(app), "published.json"), { on: false });
      return state(app);
    });

    // A single page as a file, for a router or a server that takes its own portal page.
    api.post("/export", async ({ body }) => ({ html: renderPage(cleanDesign(body.design), PAGE_IDS.includes(body.page) ? body.page : "welcome", { wifi: String(body.wifi ?? "").slice(0, 32) || "Guest Wi-Fi", hrefOf: (id) => `${id}.html` }) }), { limit: MAX_DESIGN * 2 });
  },
};
