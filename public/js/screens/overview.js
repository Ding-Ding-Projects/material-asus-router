// Live overview: the signal line. The home network is drawn as one path, from
// the internet through the router to the devices, with the router's real
// readings on it, refreshed every two seconds while the screen is open. The
// lines move at a speed that follows the traffic, and stay still when the
// person asked for less motion.
import { api, formatRate, formatUptime, h, icon, patch, t } from "../core.js";
import { app } from "../dock.js";
import { header } from "./common.js";

const SVG = "http://www.w3.org/2000/svg";
const svg = (tag, attrs = {}) => {
  const el = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
};

// Seconds one dash takes to cross a line: an idle line is slow, a busy one fast.
export function flowSeconds(bitsPerSecond) {
  if (!(bitsPerSecond > 0)) return 0;
  return Math.max(0.5, Math.min(6, 6 - Math.log10(1 + bitsPerSecond / 1e4) * 1.25));
}

// How many online devices sit on each Wi-Fi band and on a cable.
export function countByLink(devices) {
  const out = { wired: 0, bands: new Map() };
  for (const d of devices) {
    if (!d.online) continue;
    if (d.iface === "wireless") out.bands.set(d.band, (out.bands.get(d.band) ?? 0) + 1);
    else out.wired += 1;
  }
  return out;
}

function chart() {
  const el = svg("svg", { class: "chart", viewBox: "0 0 600 180", preserveAspectRatio: "none", role: "img", "aria-label": t("Internet traffic over the last two minutes", "最近兩分鐘嘅上網流量") });
  for (const y of [40, 87, 133]) el.append(svg("line", { class: "grid-line", x1: 0, x2: 600, y1: y, y2: y }));
  const rx = svg("path", { class: "rx" });
  const tx = svg("path", { class: "tx" });
  el.append(rx, tx);
  return {
    el,
    draw(rxSeries, txSeries) {
      const max = Math.max(1e6, ...rxSeries, ...txSeries) * 1.15;
      const step = 600 / 59;
      const x = (series, i) => ((59 - (series.length - 1 - i)) * step).toFixed(1);
      const area = (series) => (series.length < 2 ? "" : `M${series.map((v, i) => `${x(series, i)},${(178 - (v / max) * 168).toFixed(1)}`).join("L")}L600,180L${x(series, 0)},180Z`);
      rx.setAttribute("d", area(rxSeries));
      tx.setAttribute("d", area(txSeries));
      return max;
    },
  };
}

const SHORTCUTS = [
  ["speed-test", "speed", ["Speed test", "測速"]],
  ["slow-wifi", "wifi_find", ["My Wi-Fi is slow", "Wi-Fi 好慢"]],
  ["bandwidth-control", "pan_tool", ["Kick and ban", "踢走同封鎖"]],
  ["modes", "bolt", ["Modes", "模式"]],
];

export async function overview(root) {
  const rxSeries = [];
  const txSeries = [];
  const go = async (id) => (await import("../main.js")).navigate(id);
  const node = (id, iconName, label, dest) => {
    const value = h("div", { class: "sig-v" }, "—");
    const meta = h("div", { class: "sig-m" });
    const el = h("button", { type: "button", class: `sig-node ${id}`, onClick: () => go(dest) }, h("span", { class: "sig-dot" }, icon(iconName)), h("span", { class: "sig-k" }, label), value, meta);
    return { el, value, meta };
  };
  const ui = {
    net: node("net", "public", t("Internet", "互聯網"), "internet"),
    router: node("router", "router", t("Router", "路由器"), "system"),
    wifi: node("wifi", "wifi", t("Wi-Fi", "Wi-Fi"), "wifi"),
    wired: node("wired", "lan", t("Wired", "有線"), "ports"),
    dev: node("dev", "devices", t("Devices online", "在線裝置"), "devices"),
    rx: h("b", {}, "—"),
    tx: h("b", {}, "—"),
    lineNet: h("span", { class: "sig-line", "aria-hidden": "true" }),
    lineHome: h("span", { class: "sig-line", "aria-hidden": "true" }),
    lineDev: h("span", { class: "sig-line", "aria-hidden": "true" }),
    stale: h("div", { class: "note warn", hidden: true }, icon("wifi_off"), t("Live data paused. Trying again…", "即時資料暫停，重試緊…")),
    rxBig: h("div", { class: "big" }, "—"),
    txBig: h("div", { class: "big" }, "—"),
    scale: h("div", { class: "t2" }),
    health: h("div", { class: "facts" }),
    people: h("div", { class: "ov-devs" }, h("div", { class: "empty" }, h("div", { class: "spin" }))),
  };
  const traffic = chart();
  root.append(
    h("div", { class: "page" },
      header("overview"),
      ui.stale,
      h("section", { class: "card sig rise", "aria-label": t("Your network, live", "你嘅網絡，即時") },
        ui.net.el,
        h("div", { class: "sig-link" }, ui.lineNet, h("div", { class: "sig-rates" }, h("span", { class: "dl" }, icon("arrow_downward", "sm"), ui.rx), h("span", { class: "ul" }, icon("arrow_upward", "sm"), ui.tx))),
        ui.router.el,
        h("div", { class: "sig-link l2" }, ui.lineHome),
        h("div", { class: "sig-pair" }, ui.wifi.el, ui.wired.el),
        h("div", { class: "sig-link l3" }, ui.lineDev),
        ui.dev.el),
      h("div", { class: "ov" },
        h("section", { class: "card rise ov-traffic" },
          h("div", { class: "ov-head" }, h("h2", { class: "h2 grow" }, t("Internet traffic", "上網流量")), ui.scale),
          h("div", { class: "ov-rates" },
            h("div", {}, h("div", { class: "k" }, h("i", { class: "lg rx" }), t("Download", "下載")), ui.rxBig),
            h("div", {}, h("div", { class: "k" }, h("i", { class: "lg tx" }), t("Upload", "上載")), ui.txBig)),
          traffic.el),
        h("section", { class: "card rise ov-health" }, h("h2", { class: "h2" }, t("Router health", "路由器狀態")), ui.health),
        h("section", { class: "card rise ov-people" },
          h("div", { class: "ov-head" }, h("h2", { class: "h2 grow" }, t("On the network now", "而家喺網絡上")), h("button", { class: "btn t sm", onClick: () => go("devices") }, t("All devices", "所有裝置"))),
          ui.people),
        h("section", { class: "card rise ov-quick" }, h("h2", { class: "h2" }, t("Do something", "做啲嘢")),
          h("div", { class: "ov-go" }, SHORTCUTS.filter(([id]) => app.catalog.domains.some((d) => d.id === id) || app.featureScreens?.[id]).map(([id, ic, label]) => h("button", { type: "button", onClick: () => go(id) }, icon(ic, "sm"), h("span", { class: "grow" }, t(...label)), icon("chevron_right", "sm"))))))),
  );

  let links = null;
  const fact = (name, value, extra) => h("div", { class: "fact" }, h("span", { class: "k" }, name), h("span", { class: "fact-v" }, value), extra ?? null);
  const flow = (el, bits) => {
    const s = flowSeconds(bits);
    el.classList.toggle("still", s === 0);
    if (s) el.style.setProperty("--flow", `${s.toFixed(1)}s`);
  };
  const meter = (pct) => {
    const bar = h("i");
    bar.style.setProperty("--w", `${pct}%`);
    return h("div", { class: `meter ${pct > 90 ? "bad" : pct > 75 ? "warn" : ""}`, role: "meter", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": String(pct), "aria-label": t("Memory used", "已用記憶體") }, bar);
  };

  const paint = (d) => {
    ui.stale.hidden = true;
    const up = d.wan.connected;
    ui.net.el.classList.toggle("down", !up);
    ui.net.value.textContent = up ? d.wan.ip || "—" : t("Not connected", "未連線");
    patch(ui.net.meta, h("span", { class: `sig-state ${up ? "ok" : "bad"}` }, icon(up ? "check_circle" : "error", "sm"), up ? t("Connected", "已連線") : t("No internet", "冇互聯網")), h("span", {}, `${d.wan.proto || "—"} · ${t("gateway", "閘道")} ${d.wan.gateway || "—"}`), h("span", {}, `DNS ${d.wan.dns.join(", ") || "—"}`));
    ui.router.value.textContent = d.info.model;
    patch(ui.router.meta, h("span", {}, `${d.info.firmware}${d.info.merlin ? " · Merlin" : ""}`), h("span", {}, `${d.cpuTempC === null ? "—" : `${d.cpuTempC} °C`} · ${t("load", "負載")} ${d.load[0].toFixed(2)}`));
    const on = d.radios.filter((r) => r.on);
    ui.wifi.value.textContent = t(`${on.length} of ${d.radios.length} on`, `${d.radios.length} 個開咗 ${on.length} 個`);
    patch(ui.wifi.meta, ...d.radios.map((r) => h("span", { class: r.on ? "" : "dim" }, `${r.band}${links ? ` · ${links.bands.get(r.band) ?? 0}` : ""}${r.tempC === null ? "" : ` · ${r.tempC} °C`}`)));
    const bits = d.traffic.rxBitsPerSecond + d.traffic.txBitsPerSecond;
    for (const el of [ui.lineNet, ui.lineHome, ui.lineDev]) flow(el, up ? bits : 0);
    ui.lineNet.classList.toggle("cut", !up);
    const [rxv, rxu] = formatRate(d.traffic.rxBitsPerSecond);
    const [txv, txu] = formatRate(d.traffic.txBitsPerSecond);
    ui.rx.textContent = `${rxv} ${rxu}`;
    ui.tx.textContent = `${txv} ${txu}`;
    patch(ui.rxBig, rxv, h("small", {}, rxu));
    patch(ui.txBig, txv, h("small", {}, txu));
    rxSeries.push(d.traffic.rxBitsPerSecond);
    txSeries.push(d.traffic.txBitsPerSecond);
    if (rxSeries.length > 60) (rxSeries.shift(), txSeries.shift());
    const [mv, mu] = formatRate(traffic.draw(rxSeries, txSeries));
    ui.scale.textContent = rxSeries.length < 2 ? t("Collecting readings…", "收集緊讀數…") : t(`Last two minutes, up to ${mv} ${mu}`, `最近兩分鐘，上限 ${mv} ${mu}`);
    const usedMb = Math.round(d.memory.usedKb / 1024);
    patch(ui.health,
      fact(t("Running for", "已運行"), formatUptime(d.uptimeSeconds)),
      fact(t("Load, 1, 5 and 15 minutes", "負載（1、5、15 分鐘）"), d.load.map((n) => n.toFixed(2)).join("  ")),
      fact(t("Processor", "處理器"), d.cpuTempC === null ? "—" : `${d.cpuTempC} °C`),
      fact(t("Memory", "記憶體"), `${d.memory.usedPct}%`, h("div", { class: "fact-x" }, meter(d.memory.usedPct), h("span", { class: "t2" }, t(`${usedMb} of ${Math.round(d.memory.totalKb / 1024)} MB`, `${usedMb} / ${Math.round(d.memory.totalKb / 1024)} MB`)))));
  };

  let alive = true;
  let busy = false;
  const poll = async () => {
    if (!alive || busy || document.hidden) return;
    busy = true;
    try {
      paint(await api.get("/api/domain/overview"));
    } catch {
      ui.stale.hidden = false;
    } finally {
      busy = false;
    }
  };
  const loadDevices = () => api.get("/api/domain/devices").then((d) => {
    links = countByLink(d.devices);
    ui.dev.value.textContent = String(d.summary.online);
    patch(ui.dev.meta, h("span", {}, t(`${d.summary.wireless} on Wi-Fi`, `${d.summary.wireless} 部用 Wi-Fi`)), h("span", {}, t(`${d.summary.total} known`, `已知 ${d.summary.total} 部`)));
    ui.wired.value.textContent = String(links.wired);
    patch(ui.wired.meta, h("span", {}, t(`device${links.wired === 1 ? "" : "s"} on a cable`, "部用網線")));
    const online = d.devices.filter((x) => x.online).slice(0, 6);
    patch(ui.people, ...(online.length
      ? online.map((x) => h("div", { class: "ov-dev" }, icon(x.iface === "wireless" ? "wifi" : "lan", "sm"), h("div", { class: "grow" }, h("div", { class: "t1" }, x.name), h("div", { class: "t2 mono" }, x.ip || "—")), h("span", { class: "muted" }, x.iface === "wireless" ? `${x.band} · ${x.rssi ?? "?"} dBm` : t("Wired", "有線"))))
      : [h("div", { class: "empty" }, t("Nothing is online right now.", "而家冇裝置在線。"))]));
  }).catch(() => patch(ui.people, h("div", { class: "empty" }, t("The device list could not be read.", "讀唔到裝置清單。"))));
  loadDevices();
  await poll();
  const timer = setInterval(poll, 2000);
  const slow = setInterval(() => !document.hidden && loadDevices(), 20000);
  return () => {
    alive = false;
    clearInterval(timer);
    clearInterval(slow);
  };
}
