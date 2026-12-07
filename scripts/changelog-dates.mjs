// Writes server/features/changelog/commit-dates.json: the commit date of every
// commit CHANGELOG.md names, so the changelog calendar can place each change
// on the day it was made. The running app has no Git history (the container
// does not carry .git), so the dates travel with the server code.
//
//   node scripts/changelog-dates.mjs          write the file
//   node scripts/changelog-dates.mjs --check  fail when the file is out of date
import { execFileSync } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";

const OUT = "server/features/changelog/commit-dates.json";
const SHA = /\b[0-9a-f]{40}\b/g;

export async function computeDates() {
  const shas = [...new Set((await readFile("CHANGELOG.md", "utf8")).match(SHA) ?? [])].sort();
  const dates = {};
  if (!shas.length) return dates;
  const out = execFileSync("git", ["log", "--no-walk=unsorted", "--format=%H %cI", ...shas], { encoding: "utf8" });
  for (const line of out.trim().split(/\r?\n/)) {
    const [sha, at] = line.split(" ");
    dates[sha] = at;
  }
  return Object.fromEntries(Object.keys(dates).sort().map((k) => [k, dates[k]]));
}

const text = `${JSON.stringify(await computeDates(), null, 2)}\n`;
if (process.argv.includes("--check")) {
  const current = await readFile(OUT, "utf8").catch(() => "");
  if (current.replace(/\r\n/g, "\n") !== text) {
    console.error(`${OUT} is out of date. Run: node scripts/changelog-dates.mjs`);
    process.exit(1);
  }
  console.log(`${OUT} is current.`);
} else {
  await writeFile(OUT, text);
  console.log(`Wrote ${OUT}.`);
}
