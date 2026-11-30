// The app's recorded settings revisions: one isolated append-only file beside
// the app data. Version history writes it; the audit page reads it. Both go
// through this module, so the file shape and the secret masking have one home
// and a feature never imports another feature.
import { readFile } from "node:fs/promises";
import path from "node:path";

const SECRETISH = /secret|password|passwd|hash|salt|token|private|psk|\bkey\b/i;

export const historyDirOf = (dataDir) => path.join(dataDir, "history");
export const historyFileOf = (dataDir) => path.join(historyDirOf(dataDir), "revisions.jsonl");

// A nested snapshot as a flat map of dotted paths, so two revisions compare
// path by path. An empty container still gets one entry of its own.
export function flattenSettings(value, prefix = "", out = {}) {
  if (value !== null && typeof value === "object") {
    const entries = Object.entries(value);
    if (!entries.length && prefix) out[prefix] = Array.isArray(value) ? "[]" : "{}";
    for (const [key, child] of entries) flattenSettings(child, prefix ? `${prefix}.${key}` : key, out);
  } else out[prefix] = value;
  return out;
}

// A value whose own name looks secret is never shown, even in a diff.
export const maskSetting = (key, value) => (SECRETISH.test(key.split(".").at(-1)) && value !== "" && value !== null ? "(hidden)" : value);

export function diffSnapshots(a, b) {
  const before = flattenSettings(a);
  const after = flattenSettings(b);
  const out = [];
  for (const key of new Set([...Object.keys(before), ...Object.keys(after)]).values()) {
    if (JSON.stringify(before[key]) !== JSON.stringify(after[key])) {
      out.push({ path: key, before: key in before ? maskSetting(key, before[key]) : undefined, after: key in after ? maskSetting(key, after[key]) : undefined });
    }
  }
  // An empty container that gained or lost entries is already described by those entries.
  return out.filter((change) => !out.some((other) => other.path.startsWith(`${change.path}.`))).sort((p, q) => p.path.localeCompare(q.path));
}

// Reads every complete revision. A half-written last line from an interrupted
// write is counted and skipped, never guessed at.
export async function readHistoryFile(dataDir) {
  let text = "";
  try {
    text = await readFile(historyFileOf(dataDir), "utf8");
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  const revisions = [];
  let damaged = 0;
  for (const line of text.split("\n")) {
    if (!line.trim()) continue;
    try {
      revisions.push(JSON.parse(line));
    } catch {
      damaged++;
    }
  }
  return { revisions, damaged, endsClean: text === "" || text.endsWith("\n") };
}
