// The app's one navigation: nine task groups, and which group every screen
// belongs to. Plain data and pure functions, so the side bar, the phone menu,
// the command palette and the tests all read the same map.
export const NAV_GROUPS = [
  { id: "home", line: "H", icon: "home", label: { en: "Home", yue: "主頁" }, ids: ["overview", "split-view", "modes", "mode-builder", "household", "brother-record", "found-out", "bandwidth-control", "history", "full-history", "notifications", "map"] },
  { id: "devices", line: "D", icon: "devices", label: { en: "Devices", yue: "裝置" }, ids: ["devices", "device-traffic", "top-talkers", "dhcp-map", "wol-schedules"] },
  { id: "wifi", line: "W", icon: "wifi", label: { en: "Wi-Fi", yue: "Wi-Fi" }, ids: ["wifi", "wifi-diagnostics", "slow-wifi", "wifi-qr", "channel-analyser", "spectrum-editor", "wifi-pro", "wifi-advanced-gaps", "wifi-band-extras", "wifi-multilink", "wifi-guest-plus", "portal-designer", "guest-pro", "guest-network-pro", "captive-portal", "wifi-wps-macfilter", "aimesh", "aimesh-pro", "map-editor"] },
  { id: "internet", line: "N", icon: "public", label: { en: "Internet", yue: "互聯網" }, ids: ["internet", "internet-pro", "wan-ipv6-extras", "ipv6", "dual-wan", "dsl", "dns-pro", "dns-benchmark", "cloud"] },
  { id: "lan", line: "L", icon: "lan", label: { en: "Local network", yue: "本地網絡" }, ids: ["lan", "lan-pro", "ports", "port-canvas", "routing", "network-services", "subnet-calculator", "usb", "usb-apps"] },
  { id: "security", line: "S", icon: "shield", label: { en: "Security", yue: "安全" }, ids: ["firewall", "firewall-pro", "firewall-internals", "rule-canvas", "forwarding", "port-checker", "aiprotection", "parental", "parental-pro", "schedule-paint", "vpn", "vpn-pro", "vpn-clients-pro", "vpn-director-canvas", "web-access", "change-safety", "unlock-ladder"] },
  { id: "performance", line: "P", icon: "speed", label: { en: "Performance", yue: "效能" }, ids: ["speed-test", "latency-monitor", "live-charts", "qos", "qos-pro", "priority-board", "example-uptime"] },
  { id: "router", line: "R", icon: "router", label: { en: "Router", yue: "路由器" }, ids: ["system", "system-pro", "hardware", "firmware", "firmware-pro", "logs", "tools", "jobs", "backup", "flash-backup", "settings-snapshots", "maintenance", "merlin", "merlin-pro", "addons", "entware", "owner-terminal", "ssh-actions", "routers", "all-settings", "advanced"] },
  { id: "app", line: "A", icon: "tune", label: { en: "App", yue: "程式" }, ids: ["feature-settings", "voice", "material-design", "appearance-editor", "motion", "app-update", "data-folders", "every-feature"] },
];

const DIRECT = new Map(NAV_GROUPS.flatMap((g) => g.ids.map((id) => [id, g.id])));
const WORD_GROUPS = [
  [/wi-?fi|mesh|guest/, "wifi"],
  [/\bwan|dns|internet/, "internet"],
  [/\blan\b|\bports?\b|network/, "lan"],
  [/firewall|vpn|safety|protect/, "security"],
  [/firmware|merlin|\bssh\b/, "router"],
];

// A screen nobody listed (a new feature) still lands in exactly one group: by the
// group its own feature names, else by its id, else in App.
export function groupOf(id, declared) {
  if (DIRECT.has(id)) return DIRECT.get(id);
  const name = (typeof declared === "string" ? declared : declared?.en ?? "").toLowerCase();
  for (const text of [name, id]) for (const [rx, group] of WORD_GROUPS) if (text && rx.test(text)) return group;
  return "app";
}

// [{ group, items }] in order, every destination exactly once, listed ids first.
export function sections(destinations) {
  const seen = new Set();
  const unique = destinations.filter((d) => d?.id && !seen.has(d.id) && seen.add(d.id));
  return NAV_GROUPS.map((group) => {
    const rank = (d) => {
      const i = group.ids.indexOf(d.id);
      return i < 0 ? group.ids.length : i;
    };
    const mine = unique.filter((d) => groupOf(d.id, d.group) === group.id);
    return { group, items: mine.map((d, i) => [d, i]).sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1]).map(([d]) => d) };
  }).filter((s) => s.items.length);
}

// The part of the line from the internet to the devices that a screen is about.
export const SEGMENTS = ["internet", "router", "wifi", "lan", "devices"];
const SEGMENT_OF = {
  home: SEGMENTS,
  devices: ["devices"],
  wifi: ["wifi"],
  internet: ["internet"],
  lan: ["lan"],
  security: ["internet", "router"],
  performance: ["internet", "router"],
  router: ["router"],
  app: [],
};
export const segmentsFor = (id, declared) => SEGMENT_OF[groupOf(id, declared)] ?? [];

// Where to change: the screens on other lines that go with each line's work.
export const INTERCHANGES = {
  home: ["internet", "system", "wifi", "lan", "devices"],
  devices: ["wifi", "lan", "qos-pro", "household"],
  wifi: ["devices", "channel-analyser", "latency-monitor", "household"],
  internet: ["speed-test", "firewall", "system", "dns-pro"],
  lan: ["devices", "internet", "firewall", "wifi"],
  security: ["internet", "system", "devices", "household"],
  performance: ["internet", "wifi", "devices", "bandwidth-control"],
  router: ["overview", "internet", "change-safety", "app-update"],
  app: ["overview", "system", "notifications"],
};
