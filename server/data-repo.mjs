// The app's data folder as a local version-control repository. Settled changes
// are committed a few seconds after the last one, in the background, and never
// hold up or fail the change that caused them. Nothing here ever leaves the
// folder: there is no remote and no push. Driven by isomorphic-git, plain
// JavaScript, so no git program is run.
import fs from "node:fs";
import path from "node:path";
import git from "isomorphic-git";

const fsp = fs.promises;
export const IGNORE = ["# Rebuildable, short-lived or kept as its own repository", "history/", "sessions.json", "*.tmp", "*.lock", "*.log", "cache/", ""].join("\n");
const AUTHOR = { name: "Material Asus Router", email: "app@localhost" };
const SECRET_FILES = new Set(["vault.key", "vault.json", "state.json"]);
export const SETTLE_MS = 4000;

// Every file under a folder with its size, without following links.
async function walk(dir, base = "") {
  const out = [];
  for (const entry of await fsp.readdir(path.join(dir, base), { withFileTypes: true }).catch(() => [])) {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) out.push(...(await walk(dir, rel)));
    else if (entry.isFile()) out.push({ path: rel, size: (await fsp.stat(path.join(dir, rel)).catch(() => ({ size: 0 }))).size });
  }
  return out;
}

export class DataRepo {
  constructor(dir, { settleMs = SETTLE_MS } = {}) {
    this.dir = dir;
    this.settleMs = settleMs;
    this.queue = Promise.resolve();
    this.timer = null;
    this.error = null;
    this.ready = null;
  }

  #serial(fn) {
    const run = this.queue.then(fn);
    this.queue = run.catch(() => {});
    return run;
  }

  #init() {
    this.ready ??= (async () => {
      await fsp.mkdir(path.join(this.dir, ".git"), { recursive: true, mode: 0o700 });
      const has = await fsp.access(path.join(this.dir, ".git", "HEAD")).then(() => true, () => false);
      if (!has) await git.init({ fs, dir: this.dir, defaultBranch: "main" });
      const ignore = path.join(this.dir, ".gitignore");
      if (!(await fsp.access(ignore).then(() => true, () => false))) await fsp.writeFile(ignore, IGNORE, { mode: 0o600 });
    })().catch((error) => {
      this.ready = null;
      throw error;
    });
    return this.ready;
  }

  // Called on every saved change; many quick changes make one commit.
  settle(why = "Settings changed") {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.commit(why), this.settleMs);
    this.timer.unref?.();
  }

  // Commits what changed. Returns the commit id, or null when nothing did. Never throws.
  commit(why = "Settings changed") {
    clearTimeout(this.timer);
    return this.#serial(async () => {
      try {
        await this.#init();
        const changed = [];
        for (const [file, head, work, stage] of await git.statusMatrix({ fs, dir: this.dir })) {
          if (head === 1 && work === 1 && stage === 1) continue;
          if (work === 0) await git.remove({ fs, dir: this.dir, filepath: file });
          else await git.add({ fs, dir: this.dir, filepath: file });
          changed.push(file);
        }
        if (!changed.length) return null;
        const oid = await git.commit({ fs, dir: this.dir, author: AUTHOR, message: `${why}\n\n${changed.map((f) => `- ${f}`).join("\n")}` });
        this.error = null;
        return oid;
      } catch (error) {
        this.error = error.message;
        return null;
      }
    });
  }

  log(depth = 20) {
    return this.#serial(async () => {
      try {
        await this.#init();
        return (await git.log({ fs, dir: this.dir, depth })).map((c) => ({ id: c.oid, at: new Date(c.commit.author.timestamp * 1000).toISOString(), subject: c.commit.message.split("\n")[0], files: c.commit.message.split("\n").filter((l) => l.startsWith("- ")).map((l) => l.slice(2)) }));
      } catch (error) {
        if (error.code === "NotFoundError") return [];
        this.error = error.message;
        return [];
      }
    });
  }

  // What is in the folder, largest first, with the space left on its disk.
  async usage() {
    const files = await walk(this.dir);
    const groups = new Map();
    for (const f of files) {
      const top = f.path.startsWith(".git/") ? ".git" : f.path.split("/")[0];
      const g = groups.get(top) ?? { name: top, size: 0, files: 0, secret: SECRET_FILES.has(top) };
      g.size += f.size;
      g.files += 1;
      groups.set(top, g);
    }
    const disk = await fsp.statfs(this.dir).then((s) => ({ free: s.bavail * s.bsize, total: s.blocks * s.bsize }), () => null);
    return { total: files.reduce((n, f) => n + f.size, 0), files: files.length, groups: [...groups.values()].sort((a, b) => b.size - a.size), disk };
  }

  close() {
    clearTimeout(this.timer);
    return this.queue;
  }
}

// One repository per store. Every saved change to the app's state settles into a commit.
const repos = new WeakMap();
export function repoOf(app, options) {
  let repo = repos.get(app.store);
  if (!repo) {
    repos.set(app.store, (repo = new DataRepo(app.store.dir, options)));
    const raw = app.store.update.bind(app.store);
    app.store.update = async (fn) => {
      const result = await raw(fn);
      repo.settle();
      return result;
    };
  }
  return repo;
}
