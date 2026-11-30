// The recorder. Every five minutes it reads every router setting and the state
// of the line, writes what it saw and everything the app logged into a local
// version-control repository in the data folder, and commits. It only ever
// reads from the router, it never sends anything anywhere, and trouble with it
// never reaches the rest of the app.
//
//   settings/<family>.txt     every setting, secret values as fingerprints
//   events/<day>.jsonl        what changed: settings, address, devices, restarts
//   readings/<day>/<hour>.jsonl   the line, load, memory, heat, radios, devices
//   logs/<day>/<hour>.jsonl   the app's own log and new router log lines
//   wan/addresses.jsonl       every internet address and how long it lasted
//   .index/commits.jsonl      not committed: one line for each commit, for speed
import fs from "node:fs";
import path from "node:path";
import { randomBytes } from "node:crypto";
import git from "isomorphic-git";
import { cleanText, commandGroup, commandShape, diffSettings, isInside, parseSettings, recorderMark, settingFiles } from "./recorder-text.mjs";

const fsp = fs.promises;
export const EVERY_MS = 5 * 60 * 1000;
const SALT_KEY = "history.salt";
const AUTHOR = { name: "Recorder", email: "recorder@localhost" };
const MAX_LOG = 4000;
const SLOW_MS = 2500;
const PACK_AT = 8000;
const DAY = /^\d{4}-\d{2}-\d{2}$/;

const dayOf = (at) => at.slice(0, 10);
const hourOf = (at) => at.slice(11, 13);
const line = (o) => `${JSON.stringify(o)}\n`;
const readLines = async (file) => (await fsp.readFile(file, "utf8").catch(() => "")).split("\n").filter(Boolean).flatMap((l) => { try { return [JSON.parse(l)]; } catch { return []; } });

export class Recorder {
  constructor({ session, vault, dir, overview, readDevices, changedByApp = () => [], everyMs = EVERY_MS, now = () => Date.now() }) {
    Object.assign(this, { session, vault, dir, overview, readDevices, changedByApp, everyMs, now });
    this.buffer = [];
    this.dropped = 0;
    this.counts = new Map();
    this.timer = null;
    this.queue = Promise.resolve();
    this.state = { last: null, nextAt: null, lastError: null, running: false, commits: 0, packedAt: null };
    this.settings = null;
    this.devices = null;
    this.uptime = null;
    this.syslogTail = null;
    this.wan = null;
    this.startedAt = new Date(now()).toISOString();
  }

  // ---- what the app tells it ------------------------------------------------

  log(level, source, message, extra = {}) {
    if (this.buffer.length >= MAX_LOG) return void (this.dropped += 1);
    this.buffer.push({ at: new Date(this.now()).toISOString(), level, source, message: cleanText(message), ...extra });
  }
  #count(kind, name, ms) {
    const key = `${kind} ${name}`;
    const c = this.counts.get(key) ?? { kind, name, n: 0, ms: 0, max: 0 };
    c.n += 1;
    c.ms += ms;
    c.max = Math.max(c.max, ms);
    if (this.counts.size < 600 || this.counts.has(key)) this.counts.set(key, c);
  }
  // Routine reads are counted; refusals, changes and slow answers are written one by one.
  http({ method, path: where, status, ms, who }) {
    this.#count("request", `${method} ${where}`, ms);
    if (status >= 400 || ms > SLOW_MS || !["GET", "HEAD"].includes(method))
      this.log(status >= 500 ? "error" : status >= 400 || ms > SLOW_MS ? "warn" : "info", "request", `${method} ${where} answered ${status} in ${Math.round(ms)} ms`, { status, ms: Math.round(ms), who: who ?? null });
  }
  watchSession() {
    const raw = this.session.exec.bind(this.session);
    this.session.exec = async (command, options) => {
      const started = performance.now();
      try {
        const result = await raw(command, options);
        const ms = performance.now() - started;
        this.#count("command", commandGroup(command), ms);
        if (result.code !== 0 || ms > SLOW_MS) this.log(ms > SLOW_MS ? "warn" : "info", "router command", `${commandShape(command)} ended ${result.code} in ${Math.round(ms)} ms`, { code: result.code, ms: Math.round(ms), error: result.code ? cleanText(result.stderr).slice(0, 200) : undefined });
        return result;
      } catch (error) {
        this.log("error", "router command", `${commandShape(command)}: ${error.message}`, { code: error.code ?? null });
        throw error;
      }
    };
  }

  // ---- the repository --------------------------------------------------------

  async #init() {
    this.ready ??= (async () => {
      await fsp.mkdir(path.join(this.dir, ".index"), { recursive: true, mode: 0o700 });
      if (!(await fsp.access(path.join(this.dir, ".git", "HEAD")).then(() => true, () => false))) await git.init({ fs, dir: this.dir, defaultBranch: "main" });
      await fsp.writeFile(path.join(this.dir, ".gitignore"), ".index/\n", { mode: 0o600 });
      this.state.commits = (await readLines(this.file(".index/commits.jsonl"))).length;
      const families = (await fsp.readdir(this.file("settings")).catch(() => [])).filter((f) => f.endsWith(".txt"));
      if (families.length) this.settings = parseSettings(await Promise.all(families.map((f) => fsp.readFile(this.file(`settings/${f}`), "utf8"))));
      this.wan = (await readLines(this.file("wan/addresses.jsonl"))).at(-1) ?? null;
    })().catch((error) => { this.ready = null; throw error; });
    return this.ready;
  }
  file(rel) {
    return path.join(this.dir, ...rel.split("/"));
  }
  async #put(rel, text, { append = false } = {}) {
    await fsp.mkdir(path.dirname(this.file(rel)), { recursive: true });
    await (append ? fsp.appendFile : fsp.writeFile)(this.file(rel), text, { mode: 0o600 });
    this.touched.add(rel);
  }

  start() {
    this.watchSession();
    this.log("info", "app", "The app started", { node: process.version, platform: process.platform, version: process.env.APP_VERSION ?? null, revision: process.env.SOURCE_REVISION ?? null });
    this.#schedule(Math.min(20000, this.everyMs));
  }
  #schedule(ms) {
    clearTimeout(this.timer);
    this.state.nextAt = new Date(this.now() + ms).toISOString();
    this.timer = setTimeout(async () => {
      const began = this.now();
      await this.tick();
      if (this.timer) this.#schedule(Math.max(1000, this.everyMs - (this.now() - began)));
    }, ms);
    this.timer.unref?.();
  }

  // One pass. Never throws. Returns the commit id, or null when it could not be made.
  tick() {
    const run = this.queue.then(() => this.#tick());
    this.queue = run.catch(() => {});
    return run;
  }

  async #tick() {
    if (this.closed) return null;
    this.state.running = true;
    this.touched = new Set();
    const at = new Date(this.now()).toISOString();
    const events = [];
    let changed = [];
    let reading = null;
    try {
      await this.#init();
      if (this.session.configured) {
        try {
          const ctx = await this.session.context({ fresh: true });
          changed = await this.#settings(ctx, at, events);
          reading = await this.#reading(ctx, at, events);
          await this.#syslog(ctx);
        } catch (error) {
          this.log("error", "recorder", `The router could not be read: ${error.message}`, { code: error.code ?? null });
          events.push({ at, type: "unreadable", detail: cleanText(error.message), code: error.code ?? null });
        }
      }
      await this.#put(`readings/${dayOf(at)}/${hourOf(at)}.jsonl`, line(reading ?? { at, unreadable: true }), { append: true });
      if (events.length) await this.#put(`events/${dayOf(at)}.jsonl`, events.map(line).join(""), { append: true });
      await this.#logs(at);
      const oid = await this.#commit(at, changed, events);
      this.state.last = { at, oid, changed: changed.length, events: events.length, settings: this.settings?.size ?? 0 };
      this.state.lastError = null;
      return oid;
    } catch (error) {
      this.state.lastError = { at, message: cleanText(error.message) };
      return null;
    } finally {
      this.state.running = false;
    }
  }

  async #salt() {
    let salt = this.vault.get(SALT_KEY);
    if (!salt) {
      salt = randomBytes(24).toString("base64");
      await this.vault.set(SALT_KEY, salt);
    }
    return salt;
  }

  async #settings(ctx, at, events) {
    const files = settingFiles(ctx.nvram, recorderMark(await this.#salt()));
    const next = parseSettings(files.values());
    const first = !this.settings;
    const changed = first ? [] : diffSettings(this.settings, next);
    for (const [rel, text] of files) if ((await fsp.readFile(this.file(rel), "utf8").catch(() => null)) !== text) await this.#put(rel, text);
    for (const name of await fsp.readdir(this.file("settings")).catch(() => [])) if (!files.has(`settings/${name}`)) { await fsp.rm(this.file(`settings/${name}`), { force: true }); this.touched.add(`settings/${name}`); }
    if (first) events.push({ at, type: "first-reading", detail: `${next.size} settings` });
    const mine = this.changedByApp();
    for (const c of changed) {
      const by = mine.find((m) => m.key === c.key && Math.abs(Date.parse(m.at) - Date.parse(at)) < this.everyMs * 2);
      const label = ctx.catalog.find((e) => e.key === c.key);
      events.push({ at, type: "setting", ...c, id: label?.id ?? null, label: label?.label ?? null, area: label?.domain ?? null, by: by ? { app: true, user: by.user } : { app: false } });
    }
    this.settings = next;
    return changed;
  }

  async #reading(ctx, at, events) {
    const o = await this.overview(ctx);
    const d = await this.readDevices(ctx);
    if (this.uptime !== null && o.uptimeSeconds < this.uptime) events.push({ at, type: "router-restarted", detail: `up for ${o.uptimeSeconds} s` });
    this.uptime = o.uptimeSeconds;
    const online = new Map(d.devices.filter((x) => x.online).map((x) => [x.mac, x]));
    if (this.devices) {
      for (const [mac, x] of online) if (!this.devices.has(mac)) events.push({ at, type: "device-joined", mac, name: x.name, ip: x.ip, link: x.iface === "wireless" ? x.band : "wired" });
      for (const [mac, x] of this.devices) if (!online.has(mac)) events.push({ at, type: "device-left", mac, name: x.name, ip: x.ip });
    }
    this.devices = online;
    await this.#address(ctx, o, at, events);
    return { at, uptime: o.uptimeSeconds, load: o.load, memory: o.memory, cpuTempC: o.cpuTempC, radios: o.radios, wan: o.wan, traffic: o.traffic, info: { model: o.info.model, firmware: o.info.firmware }, devices: d.summary, online: [...online.values()].map((x) => ({ mac: x.mac, ip: x.ip, link: x.iface === "wireless" ? x.band : "wired", rssi: x.rssi })) };
  }

  // The public address: what the router holds, or what it learned about itself
  // when the provider shares addresses. Nothing outside is asked.
  async #address(ctx, o, at, events) {
    const held = o.wan.ip || "";
    const learned = ctx.nvram.get("wan0_realip_state") === "2" ? ctx.nvram.get("wan0_realip_ip") ?? "" : "";
    const address = !o.wan.connected ? null : !isInside(held) ? held : learned && !isInside(learned) ? learned : null;
    const now = { connected: o.wan.connected, address, held: o.wan.connected ? held : null, shared: Boolean(o.wan.connected && isInside(held)), gateway: o.wan.gateway ?? null, proto: o.wan.proto ?? null, dns: o.wan.dns ?? [] };
    const was = this.wan;
    const same = was && was.connected === now.connected && was.address === now.address && was.held === now.held;
    if (same) {
      // The newest row's "last seen" moves on; every earlier row is never touched.
      const rows = await readLines(this.file("wan/addresses.jsonl"));
      rows[rows.length - 1] = { ...rows.at(-1), ...now, last: at };
      this.wan = rows.at(-1);
      await this.#put("wan/addresses.jsonl", rows.map(line).join(""));
      return;
    }
    this.wan = { first: at, last: at, ...now };
    await this.#put("wan/addresses.jsonl", line(this.wan), { append: true });
    if (was) events.push({ at, type: now.connected ? (was.connected ? "address-changed" : "internet-back") : "internet-lost", old: was.address ?? was.held, new: now.address ?? now.held });
  }

  async #syslog(ctx) {
    const result = await ctx.exec("tail -n 400 /tmp/syslog.log").catch(() => null);
    if (!result || result.code !== 0) return;
    const lines = result.stdout.split("\n").filter(Boolean);
    const from = this.syslogTail ? lines.lastIndexOf(this.syslogTail) + 1 : Math.max(0, lines.length - 50);
    for (const l of lines.slice(from)) this.log(/\b(error|fail|warn|crit|panic|oops)/i.test(l) ? "warn" : "info", "router log", l);
    this.syslogTail = lines.at(-1) ?? this.syslogTail;
  }

  async #logs(at) {
    const counts = [...this.counts.values()].sort((a, b) => b.n - a.n).map((c) => ({ at, level: "info", source: `${c.kind} totals`, message: `${c.name}: ${c.n} in this interval, ${Math.round(c.ms / c.n)} ms on average, ${Math.round(c.max)} ms at most`, n: c.n, avgMs: Math.round(c.ms / c.n), maxMs: Math.round(c.max) }));
    this.counts.clear();
    const rows = [...this.buffer.splice(0), ...counts];
    if (this.dropped) rows.push({ at, level: "warn", source: "recorder", message: `${this.dropped} log lines did not fit in this interval` });
    this.dropped = 0;
    if (!rows.length) rows.push({ at, level: "info", source: "recorder", message: "Nothing else happened in this interval" });
    const files = new Map();
    for (const r of rows) { const rel = `logs/${dayOf(r.at)}/${hourOf(r.at)}.jsonl`; files.set(rel, (files.get(rel) ?? "") + line(r)); }
    for (const [rel, text] of files) await this.#put(rel, text, { append: true });
  }

  async #commit(at, changed, events) {
    const opts = { fs, dir: this.dir };
    await git.add({ ...opts, filepath: ".gitignore" });
    for (const rel of this.touched) {
      if (await fsp.access(this.file(rel)).then(() => true, () => false)) await git.add({ ...opts, filepath: rel });
      else await git.remove({ ...opts, filepath: rel });
    }
    const what = [changed.length ? `${changed.length} setting${changed.length === 1 ? "" : "s"} changed` : "No setting changed", ...events.filter((e) => e.type !== "setting").slice(0, 3).map((e) => e.type)].join(", ");
    const body = changed.slice(0, 200).map((c) => `- ${c.key}: ${c.old ?? "(not set)"} -> ${c.new ?? "(not set)"}`).join("\n");
    const stamp = { ...AUTHOR, timestamp: Math.floor(Date.parse(at) / 1000), timezoneOffset: 0 };
    const oid = await git.commit({ ...opts, message: `${what}\n\n${body}`.trim(), author: stamp, committer: stamp });
    await fsp.appendFile(this.file(".index/commits.jsonl"), line({ oid, at, changed: changed.length, events: events.filter((e) => e.type !== "setting").map((e) => e.type), unreadable: events.some((e) => e.type === "unreadable") }));
    this.state.commits += 1;
    if (this.state.commits % 100 === 0) await this.pack().catch((error) => this.log("warn", "recorder", `Packing failed: ${error.message}`));
    return oid;
  }

  // Many small object files become one pack. The old files are only removed after every one reads back from the pack.
  async pack({ force = false } = {}) {
    const objects = this.file(".git/objects");
    const loose = [];
    for (const a of await fsp.readdir(objects)) if (/^[0-9a-f]{2}$/.test(a)) for (const b of await fsp.readdir(path.join(objects, a))) if (/^[0-9a-f]{38}$/.test(b)) loose.push(a + b);
    if (!loose.length || (!force && loose.length < PACK_AT)) return { packed: 0, loose: loose.length };
    const { filename } = await git.packObjects({ fs, dir: this.dir, oids: loose, write: true });
    const { oids } = await git.indexPack({ fs, dir: this.dir, filepath: `.git/objects/pack/${filename}` });
    const inPack = new Set(oids);
    if (!loose.every((o) => inPack.has(o))) throw new Error("the pack does not hold every object");
    const aside = this.file(".index/aside");
    await fsp.mkdir(aside, { recursive: true });
    for (const o of loose) await fsp.rename(path.join(objects, o.slice(0, 2), o.slice(2)), path.join(aside, o));
    try {
      for (const o of loose) await git.readObject({ fs, dir: this.dir, oid: o, format: "wrapped", cache: (this.packCache ??= {}) });
    } catch (error) {
      for (const o of loose) await fsp.rename(path.join(aside, o), path.join(objects, o.slice(0, 2), o.slice(2))).catch(() => {});
      throw error;
    } finally {
      this.packCache = null;
    }
    await fsp.rm(aside, { recursive: true, force: true });
    this.state.packedAt = new Date(this.now()).toISOString();
    return { packed: loose.length, loose: 0 };
  }

  // ---- reading it back ---------------------------------------------------------

  async commits({ since = null, until = null } = {}) {
    await this.#init();
    return (await readLines(this.file(".index/commits.jsonl"))).filter((c) => (!since || c.at >= since) && (!until || c.at <= until));
  }
  async days(kind) {
    await this.#init();
    return [...new Set((await fsp.readdir(this.file(kind)).catch(() => [])).map((n) => n.slice(0, 10)).filter((d) => DAY.test(d)))].sort().reverse();
  }
  async events({ since, until, limit = 500, type = null, test = null } = {}) {
    const out = [];
    for (const day of await this.days("events")) {
      if ((since && day < since.slice(0, 10)) || (until && day > until.slice(0, 10))) continue;
      for (const e of (await readLines(this.file(`events/${day}.jsonl`))).reverse()) {
        if ((since && e.at < since) || (until && e.at > until) || (type && e.type !== type) || (test && !test(e))) continue;
        out.push(e);
        if (out.length >= limit) return { items: out, more: true };
      }
    }
    return { items: out, more: false };
  }
  async #hours(kind, { day, limit, test }) {
    const out = [];
    for (const d of day ? [day] : await this.days(kind))
      for (const h of (await fsp.readdir(this.file(`${kind}/${d}`)).catch(() => [])).filter((n) => /^\d{2}\.jsonl$/.test(n)).sort().reverse())
        for (const r of (await readLines(this.file(`${kind}/${d}/${h}`))).reverse()) {
          if (!test(r)) continue;
          out.push(r);
          if (out.length >= limit) return { items: out, more: true };
        }
    return { items: out, more: false };
  }
  async logs({ day = null, level = null, source = null, limit = 300, test = () => true } = {}) {
    if (day && !DAY.test(day)) throw Object.assign(new Error("Days look like 2026-11-30."), { status: 400 });
    await this.#init();
    // What is still waiting for the next commit is shown too.
    const waiting = [...this.buffer].reverse();
    const ok = (r) => (!level || r.level === level) && (!source || r.source === source) && test(r);
    const now = waiting.filter((r) => (!day || dayOf(r.at) === day) && ok(r)).slice(0, limit);
    const rest = await this.#hours("logs", { day, limit: Math.max(0, limit - now.length) || 1, test: ok });
    return { items: [...now, ...rest.items].slice(0, limit), more: rest.more };
  }
  async readings({ day, limit = 300 }) {
    if (!DAY.test(day ?? "")) throw Object.assign(new Error("Days look like 2026-11-30."), { status: 400 });
    return this.#hours("readings", { day, limit, test: () => true });
  }
  async addresses() {
    await this.#init();
    return (await readLines(this.file("wan/addresses.jsonl"))).reverse();
  }
  async settingsAt(oid) {
    if (!/^[0-9a-f]{40}$/.test(String(oid))) throw Object.assign(new Error("That is not a version id."), { status: 400 });
    await this.#init();
    try {
      const { tree } = await git.readTree({ fs, dir: this.dir, oid, filepath: "settings" });
      const texts = await Promise.all(tree.map(async (e) => Buffer.from((await git.readBlob({ fs, dir: this.dir, oid: e.oid })).blob).toString("utf8")));
      return parseSettings(texts);
    } catch (error) {
      if (error.code === "NotFoundError") return new Map();
      throw Object.assign(new Error("That version could not be read."), { status: 404, cause: error });
    }
  }
  async compare(a, b) {
    return diffSettings(await this.settingsAt(a), await this.settingsAt(b));
  }
  async settingHistory(key) {
    const { items } = await this.events({ type: "setting", limit: 1000, test: (e) => e.key === key });
    await this.#init();
    return { key, now: this.settings?.get(key) ?? null, known: Boolean(this.settings?.has(key)), changes: items, since: (await this.commits())[0]?.at ?? null };
  }
  keys() {
    return [...(this.settings?.keys() ?? [])];
  }
  async size() {
    let bytes = 0;
    let files = 0;
    const walk = async (d) => { for (const e of await fsp.readdir(d, { withFileTypes: true }).catch(() => [])) { const p = path.join(d, e.name); if (e.isDirectory()) await walk(p); else { files += 1; bytes += (await fsp.stat(p).catch(() => ({ size: 0 }))).size; } } };
    await walk(this.dir);
    return { bytes, files };
  }
  status() {
    return { ...this.state, everyMs: this.everyMs, startedAt: this.startedAt, waiting: this.buffer.length, folder: this.dir, settings: this.settings?.size ?? 0, pushesAnywhere: false };
  }
  async close() {
    clearTimeout(this.timer);
    this.timer = null;
    await this.queue;
    this.closed = true;
  }
}
