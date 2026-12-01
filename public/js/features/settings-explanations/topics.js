// The knowledge behind every "Explain" panel: which topic a setting belongs to, what each topic says, and which
// example picture it uses. Pure data and matching, no page access.
//
// A topic is written as lines "key: English || 廣東話":
//   w what it does   n what you notice   x worked example   u when to use it   l when to leave it
//   m a common mistake   s a sensible value   b what your brother notices (a guess)
//   on / off what a switch does either way   o[value] what one option does
//   e a raw example value for the picture (one language, no "||")
// `own` gives single settings of a family their own lines; a later match wins.
import wifi from "./topics/wifi.js";
import internet from "./topics/internet.js";
import home from "./topics/home.js";
import system from "./topics/system.js";

const pair = (en, yue) => ({ en, yue });

function parse(text) {
  const out = { opts: {} };
  for (const line of text.trim().split("\n")) {
    const m = /^(on|off|[wnxulmsb]|e|o\[(.*?)\]): (.*)$/.exec(line.trim());
    if (!m) throw new Error(`Not a topic line: ${line}`);
    if (m[1] === "e") { out.e = m[3]; continue; }
    const cut = m[3].indexOf(" || ");
    if (cut < 0) throw new Error(`One language only: ${line}`);
    const value = pair(m[3].slice(0, cut), m[3].slice(cut + 4));
    if (m[2] !== undefined) out.opts[m[2]] = value;
    else out[m[1]] = value;
  }
  return out;
}

export const TOPICS = [];
for (const part of [wifi, internet, home, system]) {
  part((id, match, scene, params, text, own = [], option = null) => {
    TOPICS.push({ id, match, scene, params, ...parse(text), own: own.map(([re, lines]) => [re, parse(lines)]), option });
  });
}

// Every topic that claims an entry. The tests require exactly one, so a setting is never explained by accident.
export const topicsFor = (entry) => TOPICS.filter((x) => x.match.test(entry.id));
export const topicFor = (entry) => topicsFor(entry)[0] ?? null;

// Which one of a family this setting is: the band, guest network, VPN client, or second line.
export function instanceOf(entry) {
  const id = entry.id;
  const band = /wl(\d)(?:\.(\d))?/.exec(id);
  if (band) {
    const name = bandOf(entry);
    const b = name === "6" ? "6 GHz" : name === "5" ? "5 GHz" : name === "2.4" ? "2.4 GHz" : null;
    const en = b ?? `Radio ${Number(band[1]) + 1}`;
    const yue = b ?? `無線電 ${Number(band[1]) + 1}`;
    return band[2] ? pair(`${en}, guest network ${band[2]}`, `${en}，訪客網絡 ${band[2]}`) : pair(`${en} band`, `${yue} 頻段`);
  }
  const client = /(ovpnc|wgc)(\d)/.exec(id);
  if (client) return client[1] === "wgc" ? pair(`WireGuard client ${client[2]}`, `WireGuard 客戶端 ${client[2]}`) : pair(`OpenVPN client ${client[2]}`, `OpenVPN 客戶端 ${client[2]}`);
  if (/wan1-/.test(id)) return pair("Second internet connection", "第二條上網線");
  const nth = /(?:dns|custom)(\d)$/.exec(id);
  return nth ? pair(`Number ${nth[1]}`, `第 ${nth[1]} 個`) : null;
}

export function bandOf(entry) {
  const text = `${entry.groupLabel?.en ?? ""} ${entry.label?.en ?? ""}`;
  return /6 GHz/.test(text) ? "6" : /5 GHz/.test(text) ? "5" : /2\.4 GHz/.test(text) ? "2.4" : /wl1/.test(entry.id) ? "5" : /wl0/.test(entry.id) ? "2.4" : null;
}

const ON = pair("On", "開");
const OFF = pair("Off", "關");
const MULTI = new Set(["chips", "priority-order"]);
const LISTS = new Set(["rule-table", "routetable", "triggertable", "lanreservations", "dnsclients", "dotservers", "clientlist", "wifi-maclist", "column-list", "file"]);
const unitOf = (entry) => (entry.unit ? (String(entry.unit).startsWith(" ") || entry.unit === "%" ? String(entry.unit) : ` ${entry.unit}`) : "");

// A value in plain words. A secret is never described beyond whether one is set.
export function valueWords(entry, raw) {
  if (entry.secret) return entry.hasValue ? pair("Set, and kept hidden", "有設定，收埋咗") : pair("Not set", "未設定");
  const v = String(raw ?? "");
  const option = entry.options?.find((o) => o[0] === v);
  if (option && !MULTI.has(entry.control)) return option[1];
  if (entry.values) return v === entry.values.on ? ON : v === entry.values.off ? OFF : pair("The firmware's own default", "韌體自己嘅預設");
  if (v === "") return pair("Nothing entered", "冇填");
  if (entry.control === "chips") {
    const ids = v.split(/[>,\s]+/).filter(Boolean);
    const names = (entry.options ?? []).filter((o) => ids.includes(o[0]));
    return names.length ? pair(names.map((o) => o[1].en).join(", "), names.map((o) => o[1].yue).join("、")) : pair("Nothing chosen", "冇揀");
  }
  if (entry.control === "priority-order") {
    const first = entry.options?.find((o) => v.startsWith(o[0]))?.[1];
    return first ? pair(`${first.en} first`, `${first.yue}行先`) : pair("Your own order", "你自己嘅次序");
  }
  if (entry.control === "weekdays" && /^[01]{7}$/.test(v)) {
    const en = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].filter((_, i) => v[i] === "1");
    const yue = [..."日一二三四五六"].filter((_, i) => v[i] === "1");
    return en.length === 7 ? pair("Every day", "每日") : en.length ? pair(en.join(", "), `星期${yue.join("、")}`) : pair("No day", "冇揀日子");
  }
  if (entry.control === "timerange" && /^\d{8}$/.test(v)) {
    const s = `${v.slice(0, 2)}:${v.slice(2, 4)}`, e = `${v.slice(4, 6)}:${v.slice(6)}`;
    return pair(`${s} to ${e}`, `${s} 至 ${e}`);
  }
  if (entry.control === "schedule") {
    const n = v.split(/[<;]/).filter((p) => p.includes("@")).length;
    const m = /@(\d\d:\d\d)-(\d\d:\d\d)/.exec(v);
    return m ? pair(n > 1 ? `${n} painted blocks` : `${m[1]} to ${m[2]} on the painted days`, n > 1 ? `${n}個塗好時段` : `塗好嘅日子 ${m[1]} 至 ${m[2]}`) : pair("Nothing painted", "未塗");
  }
  if (LISTS.has(entry.control)) {
    const n = v.startsWith("<") ? v.split("<").filter(Boolean).length : v.split(/[<>\n]/).filter(Boolean).length;
    if (/</.test(v) || />/.test(v) || v.includes("\n")) return pair(`${n} ${n === 1 ? "entry" : "entries"}`, `${n} 項`);
  }
  const short = v.length > 40 ? `${v.slice(0, 38)}…` : v;
  return pair(`${short}${unitOf(entry)}`, `${short}${unitOf(entry)}`);
}

// The state a picture is drawn from: which value, whether it counts as on, and where it lies in its range.
function state(entry, key, raw, words, isNow) {
  const v = entry.secret ? "" : String(raw ?? "");
  const n = /^-?\d+(\.\d+)?$/.test(v) ? Number(v) : null;
  let r = 0.5;
  if (n !== null && entry.min != null && entry.max > entry.min) {
    r = entry.max - entry.min > 2000 ? Math.log1p(Math.max(0, n - entry.min)) / Math.log1p(entry.max - entry.min) : (n - entry.min) / (entry.max - entry.min);
    r = Math.min(1, Math.max(0, r));
  }
  const on = entry.values ? v === entry.values.on : entry.secret ? Boolean(entry.hasValue) || key === "example" : !["", "0", "off", "none", "disabled", "br0", "open", "-1"].includes(v);
  return { key, v, n, r, on, words, isNow, band: bandOf(entry), secret: Boolean(entry.secret), hasRange: n !== null && entry.min != null, min: entry.min ?? null, max: entry.max ?? null, unit: unitOf(entry) };
}

const OPTION_FALLBACK = null;

// Everything the panel shows for one setting. `sample` is the guidance engine's example, used only when a topic has none.
export function learn(entry, sample = "") {
  const topic = topicFor(entry);
  if (!topic) return null;
  const own = topic.own.filter(([re]) => re.test(entry.id)).map(([, x]) => x);
  const pick = (k) => own.reduce((a, x) => x[k] ?? a, topic[k]) ?? null;
  const opts = Object.assign({}, topic.opts, ...own.map((x) => x.opts));
  const now = String(entry.value ?? "");
  const nowWords = valueWords(entry, now);
  const options = [];
  const states = [];
  if (entry.values) {
    for (const [key, words] of [["on", ON], ["off", OFF]]) {
      const raw = entry.values[key];
      options.push({ value: raw, label: words, says: pick(key), current: now === raw });
      states.push(state(entry, key, raw, words, now === raw));
    }
  } else if (entry.options) {
    const chosen = MULTI.has(entry.control) ? now.split(/[<>]/) : [now];
    for (const [value, label] of entry.options) {
      const says = opts[value] ?? topic.option?.(value, label, entry) ?? OPTION_FALLBACK;
      options.push({ value, label, says: Array.isArray(says) ? pair(says[0], says[1]) : says, current: chosen.includes(value) && now !== "" || chosen[0] === value });
      states.push(state(entry, value, value, label, !MULTI.has(entry.control) && now === value));
    }
    if (MULTI.has(entry.control)) states.unshift(state(entry, "now", now, nowWords, true));
  } else {
    const raw = pick("e") ?? sample;
    const words = entry.secret ? pair("A long one that only you know", "夠長、淨係你知") : valueWords({ ...entry, secret: false }, raw);
    states.push(state(entry, "now", now, nowWords, true), state(entry, "example", raw, words, false));
  }
  return {
    topic: topic.id, scene: topic.scene, params: topic.params, instance: instanceOf(entry),
    what: pick("w"), notice: pick("n"), example: pick("x"), use: pick("u"), leave: pick("l"), mistake: pick("m"), sensible: pick("s"), brother: pick("b"),
    now: nowWords, options, states, example_value: entry.secret ? null : pick("e"),
  };
}
