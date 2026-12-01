// The permanent brother record, as the warnings use it: whether there is peace,
// what may be brought up, and the line that goes on every screen. The record
// screen itself is features/brother-record.
import { api, bus, h, icon, t, tt } from "../../core.js";
import { METER_PERMANENT, rankOf } from "./narcissism-model.js";
import { PURPOSE } from "./purpose.js";

const w = (en, yue) => ({ en, yue });

export const record = { loaded: false, standing: { state: "peace", cap: null, open: 0, total: 0, days: null }, settings: { warnings: "lots", strict: true, strictDays: 14 }, keys: {}, intact: true, narcissism: { total: 0, count: 0, intact: true } };

export async function loadRecord() {
  try {
    Object.assign(record, { keys: {} }, await api.get("/api/safety/record/summary"), { loaded: true });
  } catch {
    record.loaded = false;
  }
  bus.emit("record");
  return record;
}
export const lots = () => record.settings.warnings !== "some";

// ---- words (pure, so a Node test can read them) -----------------------------------------

// One line per level, louder while there is a war.
export function enoughLine(level, state = "peace") {
  if (level < 1) return null;
  if (state === "war")
    return level === 1
      ? w("There is a war on. 0.1 seconds makes it World War 3.", "而家開緊戰。0.1 秒就變第三次世界大戰。")
      : w("There is a war on. This is the nuclear button, and it goes on the record.", "而家開緊戰。呢個就係核彈掣，仲會入永久記錄。");
  if (state === "settling") return w("Peace is new. One blip brings everything back up.", "啱啱先和解。閃一閃就乜都翻晒出嚟。");
  return [
    null,
    w("0.1 seconds is enough for World War 3, and it stays on the record.", "0.1 秒就夠打第三次世界大戰，永久留喺記錄。"),
    w("0.1 seconds is enough, and this is far longer. World War 3 stays on the permanent brother record.", "0.1 秒都夠，呢個長得多。第三次世界大戰會永久留喺兄弟記錄。"),
    w("Nuclear. World War 3, for good, and even the past will be mentioned.", "核彈級。第三次世界大戰，永久，連以前啲嘢都會翻出嚟講。"),
    w("Nuclear, and it never ends. It stays on the record, with everything from the past.", "核彈級，仲冇得完。會留喺記錄，連埋以前所有嘢。"),
  ][Math.min(level, 4)];
}

export function standingText(s) {
  if (s.state === "unreadable") return w("The record can not be read", "讀唔到記錄");
  if (s.state === "war") return w(`War: ${s.open} without peace`, `開戰中：${s.open} 單未和解`);
  if (s.state === "settling") return w(`Peace is new, strict until ${dayOf(s.until)}`, `啱啱和解，嚴格到 ${dayOf(s.until)}`);
  if (!s.total) return w("Nothing on the record. 0.1 seconds offline is enough.", "記錄係空白。斷 0.1 秒就夠。");
  return w(`Peace for ${s.days} ${s.days === 1 ? "day" : "days"}. 0.1 seconds offline is enough.`, `太平咗 ${s.days} 日。斷 0.1 秒就夠。`);
}
export const dayOf = (at) => {
  const d = new Date(at);
  return Number.isNaN(d.getTime()) ? "" : `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
export const STATE_ICON = { peace: "handshake", settling: "hourglass_top", war: "swords", unreadable: "error" };

// He puts up with 0.1 seconds. How long this change is expected to take, and how many times too long.
export const PATIENCE_SECONDS = 0.1;
export function tooLong(seconds) {
  return Math.max(1, Math.round(seconds / PATIENCE_SECONDS));
}
// The nuclear warning comes after the level's own: for anything that drops the Wi-Fi or worse, and
// for anything at all while there is a war.
export const isNuclear = (level, state, manyWarnings = true) => (level >= 2 && manyWarnings) || level >= 3 || (level >= 1 && (state === "war" || state === "unreadable"));

// Why there are limits at all: nobody's control is taken away, they keep the peace.
export const WHY_LIMITS = {
  owner: w("You are in control. This limit is only here so your brother doesn't get mad, nothing else.", "話事嘅係你。呢個限制淨係為咗你兄弟唔好嬲，冇第二樣。"),
  other: w("This limit is here so nobody at home gets mad. The owner can go past it.", "呢個限制係為咗屋企人唔好嬲。擁有人可以越過。"),
};
export const whyLimits = (owner) => (owner ? WHY_LIMITS.owner : WHY_LIMITS.other);

// ---- pieces ----------------------------------------------------------------------------------

// What he will bring up. These really happened, so they carry that stamp and their date.
export function pastBlock(past) {
  if (!past?.length) return null;
  return h("section", { class: "rec-past", "aria-label": t("He will bring up", "佢會翻出嚟講") },
    h("b", {}, icon("history", "sm"), t("He will bring up the past", "佢會翻舊賬")),
    h("ul", {}, past.map((p, i) => {
      const li = h("li", { class: `${p.same ? "same" : ""} ${p.open ? "open" : ""}` },
        h("time", {}, dayOf(p.at)), h("span", { class: "grow" }, p.same ? h("b", {}, t("The same thing: ", "同一樣嘢：")) : null, p.text, p.said ? h("i", {}, ` "${p.said}"`) : null),
        h("em", {}, p.open ? t("no peace yet", "未和解") : t("really happened", "真係發生過")));
      li.style.setProperty("--i", String(i));
      return li;
    })));
}

export function enoughNote(level, { keys = [] } = {}) {
  const line = enoughLine(level, record.standing.state);
  if (!line) return null;
  const before = keys.map((k) => record.keys?.[k]).filter(Boolean).sort().pop();
  return h("div", { class: `rec-note lv${Math.min(level, 4)} ${record.standing.state}` }, icon(record.standing.state === "peace" ? "gavel" : STATE_ICON[record.standing.state], "sm"),
    h("span", {}, tt(line), before ? h("b", {}, " ", t(`You changed this before: ${dayOf(before)}.`, `你以前改過呢項：${dayOf(before)}。`)) : null));
}

export const whyLine = (owner) => h("p", { class: "why-limits" }, icon("volunteer_activism", "sm"), h("span", {}, tt(whyLimits(owner))));

// The record's row on the departures board, on every screen.
const FLAP = { peace: w("PEACE", "太平"), settling: w("NEW PEACE", "啱和解"), war: w("WAR", "開戰"), unreadable: w("UNREADABLE", "讀唔到") };
const RANK = { war: 100, unreadable: 95, settling: 55, peace: 10 };
export function recordRow(open) {
  if (!record.loaded) return null;
  const s = record.standing;
  const el = h("button", { type: "button", class: "rec-strip", "data-state": s.state, onClick: open },
    icon(STATE_ICON[s.state] ?? "gavel", "sm"), h("span", { class: "grow" }, tt(standingText(s)), record.intact === false ? h("b", {}, " ", t("The record was altered outside this app.", "有人喺程式以外改過記錄。")) : null), h("span", { class: "rec-purpose" }, tt(PURPOSE)), h("span", { class: "nm-chip", title: tt(METER_PERMANENT) }, icon(rankOf(record.narcissism?.total).icon, "sm"), t(`Narcissism ${record.narcissism?.total ?? 0}`, `自戀 ${record.narcissism?.total ?? 0}`)), h("span", { class: "rec-count" }, t(`${s.total ?? 0} on record`, `記錄 ${s.total ?? 0} 單`), icon("chevron_right", "sm")));
  return { id: "record", rank: record.intact === false ? 98 : RANK[s.state] ?? 10, tone: s.state === "peace" ? "good" : s.state === "settling" ? "warn" : "hot", flap: FLAP[s.state] ?? FLAP.unreadable, el };
}
