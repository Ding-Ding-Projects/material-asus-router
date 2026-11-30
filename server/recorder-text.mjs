// What the recorder may write down. Every setting is recorded, but a value that
// is or may hold a secret is replaced by a salted fingerprint: a change still
// shows, the value never does. Text from logs and commands is cleaned the same way.
import { createHmac } from "node:crypto";
import { isSecretKey } from "./router/secrets.mjs";

// Beyond the app's own rule: user lists that carry passwords, private keys,
// certificates, sign-in names and one-time pins.
const ALSO_SECRET = /priv|_pass$|dpp_|qrcode|deviceid|cfg_group|dcode$|smbd_user|acc_list|crt|cert|pem|oauth|webdav|_pin$|wps_|login|email|radius|credential|cookie|username|userlist|user_list|clientlist|client_list|sharelink|ddns_hostname|account|serial|uuid|license/i;
const NOT_SECRET = new Set(["custom_clientlist"]);
const LOOKS_SECRET = /-----BEGIN|^[A-Za-z0-9+/]{40,}={0,2}$/;

export const hides = (key, value = "") => !NOT_SECRET.has(key) && (isSecretKey(key) || ALSO_SECRET.test(key) || LOOKS_SECRET.test(value));

export function recorderMark(salt) {
  return (key, value) => {
    const text = String(value ?? "");
    if (text === "") return "";
    return hides(key, text) ? `(hidden #${createHmac("sha256", salt).update(`${key}\0${text}`).digest("hex").slice(0, 12)})` : text;
  };
}
export const isHidden = (text) => /^\(hidden #[0-9a-f]{12}\)$/.test(String(text));

// A command as it may be logged: its shape, never its data.
export function commandShape(command) {
  return String(command).split("\n")[0]
    .replace(/nvram set ([A-Za-z0-9_.:-]+)=('[^']*'|"[^"]*"|[^\s;&|]*)/g, "nvram set $1=(value)")
    .replace(/'[^']*'/g, "'…'").replace(/"[^"]*"/g, '"…"').slice(0, 160);
}
// Commands that differ only in an address are counted together.
export const commandGroup = (command) => commandShape(command).replace(/\b([0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}\b/g, "MAC").replace(/\b\d{1,3}(\.\d{1,3}){3}\b/g, "IP").replace(/\b\d{3,}\b/g, "N").slice(0, 100);

export const cleanText = (text) => String(text ?? "").replace(/[\u0000-\u0008\u000b-\u001f]/g, " ")
  .replace(/\b(pass(?:word|wd|phrase)?|psk|secret|token|authkey|api[_-]?key)(\s*[=:]\s*)("[^"]*"|'[^']*'|\S+)/gi, "$1$2(hidden)")
  .replace(/-----BEGIN[\s\S]*/g, "(hidden key)").slice(0, 600);

// One file per family of settings, one "key = value" line each, in order, so a
// plain version-control diff reads well.
export function settingFiles(nvram, mark) {
  const groups = new Map();
  for (const key of [...nvram.keys()].sort()) {
    const family = (key.match(/^[A-Za-z]+/)?.[0] ?? "other").toLowerCase().slice(0, 24);
    if (!groups.has(family)) groups.set(family, []);
    groups.get(family).push(`${key} = ${JSON.stringify(mark(key, nvram.get(key)))}`);
  }
  const files = new Map();
  for (const [family, lines] of groups) {
    const file = `settings/${lines.length < 3 ? "_other" : family}.txt`;
    files.set(file, [...(files.get(file) ?? []), ...lines]);
  }
  return new Map([...files].map(([file, lines]) => [file, `${lines.join("\n")}\n`]));
}

export function parseSettings(texts) {
  const out = new Map();
  for (const text of texts)
    for (const line of text.split("\n")) {
      const at = line.indexOf(" = ");
      if (at > 0) try { out.set(line.slice(0, at), JSON.parse(line.slice(at + 3))); } catch {}
    }
  return out;
}

export function diffSettings(before, after) {
  const out = [];
  for (const key of new Set([...before.keys(), ...after.keys()])) {
    const a = before.has(key) ? before.get(key) : null;
    const b = after.has(key) ? after.get(key) : null;
    if (a !== b) out.push({ key, old: a, new: b });
  }
  return out.sort((x, y) => x.key.localeCompare(y.key));
}

// Addresses that only exist inside a provider's or a home's own network.
export function isInside(ip) {
  const p = String(ip).split(".").map(Number);
  if (p.length !== 4 || p.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return true;
  const [a, b] = p;
  return a === 0 || a === 10 || a === 127 || (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || a >= 224;
}
