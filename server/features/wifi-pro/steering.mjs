// Smart Connect steering rules: when the router moves a device off a band. The
// firmware keeps each rule as one row of numbers; only the positions its own
// page offers can be edited here, and every other number is kept as it is.
//   bsd_bounce_detect           window (s), moves, stay (s)
//   wlX_bsd_steering_policy     busy (%), period, count, signal (dBm), slow and fast link (Mbps), flags
//   wlX_bsd_if_qualify_policy   busy (%), flags, ...
import { L } from "../kit.mjs";

const BAND = { 2: "2.4 GHz", 1: "5 GHz", 4: "6 GHz" };
const field = (at, en, yue, min, max, unit) => ({ at, label: L(en, yue), min, max, unit });
const TOKEN = /^(-?\d{1,6}|0x[0-9A-Fa-f]{1,8})$/;

export const numberRow = {
  validate(entry, text, fail) {
    const parts = String(text).trim().split(/\s+/).filter(Boolean);
    if (parts.length < entry.meta.least || parts.length > 16 || !parts.every((p) => TOKEN.test(p))) fail(`give at least ${entry.meta.least} numbers separated by spaces.`);
    for (const f of entry.meta.fields) {
      if (!/^-?\d+$/.test(parts[f.at])) fail(`${f.label.en} must be a whole number.`);
      const n = Number(parts[f.at]);
      if (n < f.min || n > f.max) fail(`${f.label.en} must be between ${f.min} and ${f.max}.`);
    }
    return parts.join(" ");
  },
  sample(entry, current) {
    const parts = String(current).trim().split(/\s+/).filter(Boolean);
    const f = entry.meta.fields[0];
    while (parts.length < entry.meta.least) parts.push("0");
    for (const g of entry.meta.fields) if (Number(parts[g.at]) < g.min || Number(parts[g.at]) > g.max) parts[g.at] = String(g.min);
    parts[f.at] = String(Number(parts[f.at]) + 1 <= f.max ? Number(parts[f.at]) + 1 : f.max - 1);
    return parts.join(" ");
  },
  invalid: () => "<abc>",
};

export function steeringEntries(bands) {
  const base = { control: "number-row", restart: "restart_wireless", risk: "network", requires: "smart_connect", domain: "wifi-pro", group: "smart-rules", groupLabel: L("Smart Connect steering rules", "Smart Connect 引導規則") };
  const note = L("Follows the fields of the firmware's own Smart Connect page. Proved against the pretend router only.", "跟韌體自己嘅 Smart Connect 頁面欄位，只喺模擬路由器證實過。");
  return [
    { ...base, id: "wifi-pro.smart-bounce", key: "bsd_bounce_detect", label: L("Stop moving a device back and forth", "唔好將裝置搬嚟搬去"), help: L("When a device is moved this many times inside the window, it is left where it is for the stay time.", "裝置喺時間窗內俾搬咗咁多次，就會留喺原位一段時間。"),
      meta: { note, least: 3, fields: [field(0, "Window", "時間窗", 1, 86400, "s"), field(1, "Moves", "搬動次數", 1, 100, ""), field(2, "Stay", "停留", 1, 86400, "s")] } },
    ...bands.flatMap((band) => {
      const name = BAND[band.nband] ?? `Band ${band.index + 1}`;
      return [
        { ...base, id: `wifi-pro.wl${band.index}.steer`, key: `wl${band.index}_bsd_steering_policy`, label: L(`${name}: move a device away when`, `${name}：幾時將裝置搬走`), help: L("The band is busier than the first number, and the device's signal and link speed pass the limits. 0 for a speed means it is not looked at.", "頻段忙過第一個數，而裝置嘅訊號同連線速度越過限制。速度設 0 即係唔理。"),
          meta: { note, least: 7, fields: [field(0, "Busier than", "忙過", 0, 100, "%"), field(3, "Signal limit", "訊號限制", -100, 0, "dBm"), field(4, "Slower than", "慢過", 0, 10000, "Mbps"), field(5, "Faster than", "快過", 0, 10000, "Mbps")] } },
        { ...base, id: `wifi-pro.wl${band.index}.qualify`, key: `wl${band.index}_bsd_if_qualify_policy`, label: L(`${name}: take devices only while`, `${name}：幾時先收裝置`), help: L("Other bands send devices here only while this band is less busy than this. 0 means always.", "呢個頻段未忙到呢個數，其他頻段先會送裝置過嚟。0 即係任何時候。"),
          meta: { note, least: 2, fields: [field(0, "Less busy than", "未忙到", 0, 100, "%")] } },
      ];
    }),
  ];
}

export const steeringDefaults = (bands) => Object.fromEntries([["bsd_bounce_detect", "180 2 3600"], ...bands.flatMap((i) => [[`wl${i}_bsd_steering_policy`, i === 0 ? "0 5 3 -52 0 110 0x22" : "0 5 3 -82 0 0 0x20"], [`wl${i}_bsd_if_qualify_policy`, "0 0x0 -100"]])]);
