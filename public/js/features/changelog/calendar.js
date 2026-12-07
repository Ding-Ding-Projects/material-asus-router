// Date helpers and the selection model behind the changelog calendar. Dates
// are plain "YYYY-MM-DD" strings worked out in UTC, so a day never shifts with
// the computer's time zone. Weeks start on Monday; weekday 0 is Monday.

const DAY = 86400000;

export const parseIso = (s) => {
  const [y, m, d] = String(s).split("-").map(Number);
  return Date.UTC(y, m - 1, d);
};
export const iso = (ms) => new Date(ms).toISOString().slice(0, 10);
export const addDays = (s, n) => iso(parseIso(s) + n * DAY);
export const weekday = (s) => (new Date(parseIso(s)).getUTCDay() + 6) % 7;
export const startOfWeek = (s) => addDays(s, -weekday(s));
export const endOfWeek = (s) => addDays(startOfWeek(s), 6);
export const monthOf = (s) => s.slice(0, 7);
export const startOfMonth = (s) => `${monthOf(s)}-01`;
export const endOfMonth = (s) => {
  const [y, m] = s.split("-").map(Number);
  return iso(Date.UTC(y, m, 0));
};
export const addMonths = (s, n) => {
  const [y, m, d] = s.split("-").map(Number);
  const last = new Date(Date.UTC(y, m - 1 + n + 1, 0)).getUTCDate();
  return iso(Date.UTC(y, m - 1 + n, Math.min(d, last)));
};
export const todayIso = (now = new Date()) => `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

// ISO 8601 week number.
export function isoWeek(s) {
  const thursday = parseIso(addDays(s, 3 - weekday(s)));
  const jan1 = Date.UTC(new Date(thursday).getUTCFullYear(), 0, 1);
  return 1 + Math.floor((thursday - jan1) / (7 * DAY));
}

// Six rows of seven days covering the month that holds `s`.
export function monthGrid(s) {
  const first = startOfWeek(startOfMonth(s));
  return Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_, d) => addDays(first, w * 7 + d)));
}

export const orderRange = (a, b) => (a <= b ? [a, b] : [b, a]);

// Ready-made ranges relative to today.
export function presets(today) {
  const lastMonth = addMonths(startOfMonth(today), -1);
  return [
    { id: "today", en: "Today", yue: "今日", from: today, to: today },
    { id: "yesterday", en: "Yesterday", yue: "尋日", from: addDays(today, -1), to: addDays(today, -1) },
    { id: "7d", en: "Last 7 days", yue: "過去 7 日", from: addDays(today, -6), to: today },
    { id: "30d", en: "Last 30 days", yue: "過去 30 日", from: addDays(today, -29), to: today },
    { id: "week", en: "This week", yue: "今個星期", from: startOfWeek(today), to: endOfWeek(today) },
    { id: "lastweek", en: "Last week", yue: "上個星期", from: addDays(startOfWeek(today), -7), to: addDays(startOfWeek(today), -1) },
    { id: "month", en: "This month", yue: "今個月", from: startOfMonth(today), to: endOfMonth(today) },
    { id: "lastmonth", en: "Last month", yue: "上個月", from: lastMonth, to: endOfMonth(lastMonth) },
    { id: "year", en: "This year", yue: "今年", from: `${today.slice(0, 4)}-01-01`, to: `${today.slice(0, 4)}-12-31` },
  ];
}

// A selection: a range (from/to), picked days, weekdays and an exclude switch
// that turns the picked days into "every day except these". Every part that
// is set must agree for a day to count.
export function emptySelection() {
  return { from: "", to: "", days: new Set(), weekdays: new Set(), exclude: false };
}

export function dayMatches(sel, day) {
  if (sel.from && day < sel.from) return false;
  if (sel.to && day > sel.to) return false;
  if (sel.weekdays.size && !sel.weekdays.has(weekday(day))) return false;
  if (sel.days.size) return sel.exclude ? !sel.days.has(day) : sel.days.has(day);
  return true;
}

export const isFiltering = (sel) => Boolean(sel.from || sel.to || sel.days.size || sel.weekdays.size);

const WEEKDAYS = { en: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], yue: ["一", "二", "三", "四", "五", "六", "日"] };
export const weekdayNames = (lang) => WEEKDAYS[lang] ?? WEEKDAYS.en;

// The selection in words, in English, for the export and the summary line.
export function describe(sel) {
  const parts = [];
  if (sel.from || sel.to) parts.push(sel.from && sel.from === sel.to ? `on ${sel.from}` : `${sel.from || "start"} to ${sel.to || "now"}`);
  if (sel.days.size) parts.push(`${sel.exclude ? "except" : "only"} ${[...sel.days].sort().join(", ")}`);
  if (sel.weekdays.size) parts.push(`on ${[...sel.weekdays].sort().map((d) => WEEKDAYS.en[d]).join(", ")}`);
  return parts.join("; ") || "every day";
}
