// "My brother is mad": one read-only page that answers who changed what.
//
// It joins the three records the app already keeps:
//   - the router change ledger (state.history), which names the account that
//     applied each change and the exact value before and after,
//   - the app settings revisions (history/revisions.jsonl), which record what
//     the app's own saved state did but not always who did it,
//   - the accounts and the signed-in sessions.
//
// Nothing here writes, undoes, restores or prunes. Every route is a read.
import { readFile } from "node:fs/promises";
import path from "node:path";
import { diffSnapshots, readHistoryFile } from "../kit.mjs";

const ID = "brother-watch";
const MAX_ITEMS = 400;

// The recorded settings revisions, read straight from the isolated file. The
// Version history feature is what writes them; this page never does.
const revisionsOf = (app) => readHistoryFile(app.store.dir);

const text = (label) => {
  if (!label) return { en: "", yue: "" };
  if (typeof label === "string") return { en: label, yue: label };
  return { en: label.en ?? label.yue ?? "", yue: label.yue ?? label.en ?? "" };
};

const peopleOf = (state) =>
  [state.owner, ...(state.users ?? [])]
    .filter(Boolean)
    .map((u) => ({ id: u.id, name: u.name ?? u.username, username: u.username, role: u.id === state.owner?.id ? "owner" : u.role, createdAt: u.createdAt ?? null }));

const roleOf = (people, userId) => people.find((p) => p.id === userId)?.role ?? null;
const nameOf = (people, userId) => people.find((p) => p.id === userId)?.name ?? null;

async function sessionsOf(app) {
  let saved = [];
  try {
    saved = JSON.parse(await readFile(path.join(app.store.dir, "sessions.json"), "utf8")).sessions ?? [];
  } catch {
    // No file only means nobody is signed in.
  }
  const now = Date.now();
  const live = saved.filter((s) => s?.expires > now);
  const byUser = {};
  for (const s of live) byUser[s.userId] = (byUser[s.userId] ?? 0) + 1;
  return { total: live.length, byUser };
}

// One router change, trimmed to what the page shows and the dialog expands.
function changeOf(record, { people, undoStack }) {
  const items = (record.items ?? []).slice(0, MAX_ITEMS).map((item) => ({
    key: item.key ?? "",
    label: text(item.label),
    secret: Boolean(item.secret),
    before: item.old ?? null,
    after: item.new ?? null,
  }));
  const name = record.user ?? nameOf(people, record.userId) ?? null;
  return {
    id: `change:${record.id}`,
    kind: "router",
    at: record.at ?? record.createdAt ?? "",
    actor: {
      recorded: Boolean(name),
      name,
      userId: record.userId ?? null,
      role: roleOf(people, record.userId),
    },
    action: record.items?.[0]?.label ? text(record.items[0].label).en : "Router change",
    risk: record.risk ?? "low",
    status: record.status ?? "applied",
    note: record.note ?? "",
    mode: record.mode ?? null,
    source: record.source ?? null,
    undoOf: record.undoOf ?? null,
    undoable: Boolean(undoStack.includes(record.id)) && record.status === "applied",
    itemCount: (record.items ?? []).length,
    items: items.slice(0, 8),
  };
}

// One app settings revision, which never recorded an actor for most writes.
function revisionOf(revision, { people }) {
  const name = revision.user ?? null;
  return {
    id: `revision:${revision.rev}`,
    kind: "settings",
    at: revision.at ?? "",
    actor: { recorded: Boolean(name), name, userId: null, role: null },
    action: revision.action ?? "change",
    risk: "low",
    status: "recorded",
    note: revision.label ?? "",
    mode: null,
    source: "app",
    undoOf: revision.restoredFrom ? `revision:${revision.restoredFrom}` : null,
    undoable: false,
    itemCount: (revision.changed ?? []).length,
    items: (revision.changed ?? []).slice(0, 8).map((key) => ({ key, label: text(key), secret: false, before: null, after: null })),
  };
}

export default {
  id: ID,
  domainMeta: [],

  routes(api) {
    // Who exists, who is signed in, and every recorded change, newest first.
    api.get("/audit", async ({ app }) => {
      const state = app.store.read();
      const people = peopleOf(state);
      const sessions = await sessionsOf(app);
      const stacks = state.safety?.stacks ?? {};
      const undoStack = Object.values(stacks).flatMap((stack) => stack?.undo ?? []);
      const { revisions } = await revisionsOf(app).catch(() => ({ revisions: [] }));

      const changes = (app.engine?.history?.() ?? []).map((record) => changeOf(record, { people, undoStack }));
      const revisionsView = revisions.map((revision) => revisionOf(revision, { people }));
      const rows = [...changes, ...revisionsView].sort((a, b) => (a.at < b.at ? 1 : a.at > b.at ? -1 : 0));

      const byKind = {};
      const byActor = {};
      for (const row of rows) {
        byKind[row.kind] = (byKind[row.kind] ?? 0) + 1;
        const key = row.actor.name ?? "unrecorded";
        byActor[key] = (byActor[key] ?? 0) + 1;
      }

      return {
        generatedAt: new Date().toISOString(),
        people: people.map((person) => ({ ...person, sessions: sessions.byUser[person.id] ?? 0 })),
        sessions,
        rows,
        totals: { rows: rows.length, changes: changes.length, revisions: revisionsView.length, byKind, byActor },
        recorded: {
          routerChanges: changes.length,
          appRevisions: revisionsView.length,
          addresses: false,
          note: "The app records which account made a router change. It does not record the address or browser a change came from, and an app settings revision made by the app itself carries no account.",
        },
      };
    });

    // One row, in full: every value, the note and the exact timing.
    api.get("/audit/:id", async ({ app, params, bad }) => {
      const wanted = String(params.id ?? "");
      const state = app.store.read();
      const people = peopleOf(state);

      if (wanted.startsWith("change:")) {
        const id = wanted.slice("change:".length);
        const record = app.engine?.get?.(id);
        if (!record) throw bad("That change is not in the history.", 404);
        const stacks = state.safety?.stacks ?? {};
        const undoStack = Object.values(stacks).flatMap((stack) => stack?.undo ?? []);
        return {
          ...changeOf(record, { people, undoStack }),
          at: record.at ?? "",
          items: (record.items ?? []).map((item) => ({
            key: item.key ?? "",
            label: text(item.label),
            secret: Boolean(item.secret),
            before: item.old ?? null,
            after: item.new ?? null,
          })),
          restarts: record.restarts ?? [],
          guard: record.guard ?? null,
          impact: record.impact ?? 0,
          override: record.override ?? null,
          canUndo: Boolean(record.canUndo),
          undone: Boolean(record.undone),
        };
      }

      if (wanted.startsWith("revision:")) {
        const rev = Number(wanted.slice("revision:".length));
        const { revisions } = await revisionsOf(app);
        const revision = revisions.find((r) => r.rev === rev);
        if (!revision) throw bad("That revision does not exist.", 404);
        const parent = revisions.find((r) => r.rev === revision.parent);
        return {
          ...revisionOf(revision, { people }),
          at: revision.at ?? "",
          parent: revision.parent ?? null,
          restoredFrom: revision.restoredFrom ?? null,
          changed: revision.changed ?? [],
          diff: parent ? diffSnapshots(parent.snapshot, revision.snapshot) : [],
        };
      }

      throw bad("Pick a change or a revision from the list.", 404);
    });

    // The whole record as one file, values included, secrets still hidden.
    api.get("/export", async ({ app }) => {
      const state = app.store.read();
      const people = peopleOf(state);
      const { revisions } = await revisionsOf(app).catch(() => ({ revisions: [] }));
      const rows = (app.engine?.history?.() ?? []).map((record) => ({
        ...changeOf(record, { people, undoStack: [] }),
        items: (record.items ?? []).map((item) => ({
          key: item.key ?? "",
          label: text(item.label),
          secret: Boolean(item.secret),
          before: item.old ?? null,
          after: item.new ?? null,
        })),
      }));
      return {
        format: "material-asus-router-change-audit",
        version: 1,
        generatedAt: new Date().toISOString(),
        secretsIncluded: false,
        people,
        changes: rows,
        appRevisions: revisions.map((revision) => ({
          rev: revision.rev,
          parent: revision.parent ?? null,
          at: revision.at,
          action: revision.action,
          user: revision.user ?? null,
          label: revision.label ?? "",
          changed: revision.changed ?? [],
        })),
      };
    });
  },
};
