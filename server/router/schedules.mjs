// Weekly schedules the way the firmware stores them.
//
// The app edits a schedule as plain text, "12345@08:00-17:00,06@10:00-12:00"
// (days 0 Sunday to 6, then a time range; an end of 23:59 means midnight). The
// firmware uses three other forms, taken from the published Asuswrt-Merlin
// source (shared/sched_v2.c, rc/watchdog.c):
//
//   wifi-v2  wlX_sched_v2. The hours the radio is OFF, joined with "<":
//            "W" + 1 (the rule counts) or 0 (it is ignored) + the days as two
//            hex digits (bit 0 is Sunday) + HHMM start + HHMM end, where 2400
//            is midnight. An end before the start runs into the next day.
//   wifi-v1  wlX_sched. The hours the radio is ON, joined with "<": start day,
//            end day, two digits of start hour, two of end hour. "000000" is
//            every hour of the week. Whole hours only.
//   reboot   reboot_schedule. Seven 0 or 1 digits (Sunday first), then HHMM.
const DAY = 1440;
const SLOT = /^([0-6]+)@([01]\d|2[0-3]):([0-5]\d)-([01]\d|2[0-3]):([0-5]\d)$/;
const V2 = /^W([01])([0-9A-Fa-f]{2})([01]\d|2[0-4])([0-5]\d)([01]\d|2[0-4])([0-5]\d)$/;
const V1 = /^([0-6])([0-6])([01]\d|2[0-3])([01]\d|2[0-3])$/;
const REBOOT = /^([01]{7})([01]\d|2[0-3])([0-5]\d)$/;
const two = (n) => String(n).padStart(2, "0");
const hhmm = (m) => `${two(Math.floor(m / 60))}${two(m % 60)}`;
const clock = (m) => (m >= DAY ? "23:59" : `${two(Math.floor(m / 60))}:${two(m % 60)}`);

export const STORAGE = ["wifi-v1", "wifi-v2", "reboot"];
export const isCanonical = (text) => text !== "" && String(text).split(",").every((s) => SLOT.test(s));

// ---- one week, a minute at a time (Sunday first) ----------------------------

const week = (on = false) => Array.from({ length: 7 }, () => new Uint8Array(DAY).fill(on ? 1 : 0));
const fill = (grid, day, from, to, value) => grid[day].fill(value, from, Math.min(to, DAY));

function readCanonical(text) {
  const grid = week();
  for (const slot of String(text).split(",")) {
    const m = slot.match(SLOT);
    if (!m) return null;
    const from = Number(m[2]) * 60 + Number(m[3]);
    const end = Number(m[4]) * 60 + Number(m[5]);
    for (const day of m[1]) fill(grid, Number(day), from, end === DAY - 1 ? DAY : end, 1);
  }
  return grid;
}

// The runs of one value in each day, with days that share a run joined.
function runs(grid, value) {
  const byRange = new Map();
  grid.forEach((row, day) => {
    for (let m = 0; m < DAY; m += 1) {
      if (row[m] !== value) continue;
      let end = m;
      while (end < DAY && row[end] === value) end += 1;
      byRange.set(`${m}-${end}`, [...(byRange.get(`${m}-${end}`) ?? []), day]);
      m = end;
    }
  });
  return [...byRange].map(([range, days]) => ({ days, from: Number(range.split("-")[0]), to: Number(range.split("-")[1]) }));
}

const writeCanonical = (grid) => runs(grid, 1).map((r) => `${r.days.join("")}@${clock(r.from)}-${clock(r.to)}`).join(",");

// ---- the firmware's forms ---------------------------------------------------

function readV2(text) {
  const grid = week(true);
  for (const rule of String(text).split("<").filter(Boolean)) {
    const m = rule.match(V2);
    const mask = m ? parseInt(m[2], 16) : 0;
    if (!m || mask < 1 || mask > 127) return null;
    if (m[1] === "0") continue;
    const from = Number(m[3]) * 60 + Number(m[4]);
    const to = Number(m[5]) * 60 + Number(m[6]);
    for (let day = 0; day < 7; day += 1) {
      if (!(mask & (1 << day))) continue;
      if (from < to) fill(grid, day, from, to, 0);
      else {
        fill(grid, day, from, DAY, 0);
        fill(grid, (day + 1) % 7, 0, to, 0);
      }
    }
  }
  return grid;
}
const writeV2 = (grid) =>
  runs(grid, 0).map((r) => `W1${two(r.days.reduce((mask, d) => mask | (1 << d), 0).toString(16).toUpperCase())}${hhmm(r.from)}${hhmm(r.to)}`).join("<");

function readV1(text) {
  if (text === "" || String(text).startsWith("000000")) return week(true);
  const grid = week();
  for (const rule of String(text).split("<").filter(Boolean)) {
    const m = rule.match(V1);
    if (!m) return null;
    let [day, last] = [Number(m[1]), Number(m[2])];
    let to = Number(m[4]);
    if (to === 0) {
      to = 24;
      last = (last + 6) % 7;
    }
    let from = Number(m[3]);
    for (let guard = 0; guard < 8; guard += 1) {
      fill(grid, day, from * 60, (day === last ? to : 24) * 60, 1);
      if (day === last) break;
      day = (day + 1) % 7;
      from = 0;
    }
  }
  return grid;
}
function writeV1(grid) {
  if (grid.every((row) => row.every((v) => v === 1))) return "000000";
  return grid.flatMap((row, day) => runs([row], 1).map((r) => ({ day, ...r })))
    .map(({ day, from, to }) => (to === DAY ? `${day}${(day + 1) % 7}${two(from / 60)}00` : `${day}${day}${two(from / 60)}${two(to / 60)}`)).join("<");
}

const READ = { "wifi-v1": readV1, "wifi-v2": readV2 };

// The router's text as the app shows it. A value the app cannot read, or an
// empty one, is an empty schedule, never a guess.
export function fromRouter(storage, raw) {
  const text = String(raw ?? "");
  if (isCanonical(text)) return text;
  if (storage === "reboot") {
    const m = text.match(REBOOT);
    const days = m ? [0, 1, 2, 3, 4, 5, 6].filter((d) => m[1][d] === "1") : [];
    if (!days.length) return "";
    const at = Number(m[2]) * 60 + Number(m[3]);
    return `${days.join("")}@${clock(Math.min(at, DAY - 2))}-${clock(Math.min(at + 60, DAY))}`;
  }
  const grid = READ[storage]?.(text);
  return grid ? writeCanonical(grid) : "";
}

// Schedule text to the router's text. `fail` explains what the form cannot hold.
export function toRouter(storage, text, fail) {
  if (!isCanonical(text)) return text;
  if (storage === "reboot") {
    const slots = text.split(",").map((s) => s.match(SLOT));
    const times = new Set(slots.map((m) => `${m[2]}${m[3]}`));
    if (times.size !== 1) fail("the router restarts at one time of day. Paint the same start on every day you choose.");
    const days = new Set(slots.flatMap((m) => [...m[1]]));
    return `${[0, 1, 2, 3, 4, 5, 6].map((d) => (days.has(String(d)) ? "1" : "0")).join("")}${[...times][0]}`;
  }
  const grid = readCanonical(text);
  if (storage === "wifi-v2") return writeV2(grid);
  if (grid.some((row) => runs([row], 1).some((r) => r.from % 60 !== 0 || r.to % 60 !== 0))) fail("this router's Wi-Fi schedule holds whole hours only.");
  return writeV1(grid);
}

// True when the text already has the router's own form.
export function isRouterText(storage, text) {
  if (storage === "reboot") return REBOOT.test(text);
  return Boolean(READ[storage]) && READ[storage](text) !== null;
}
