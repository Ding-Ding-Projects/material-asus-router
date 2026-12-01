// Strict write policy for Material Asus Router.
//
// This app exists to watch the router: device traffic, logs, and an occasional
// speed test. It must not change the router, and it must never change a setting
// that can make the internet or the Wi-Fi slower. Three layers enforce that:
//
//   1. Write mode. "read-only" refuses every router write. "scoped" allows a
//      write only when a grant names the exact key.
//   2. Speed guard. Settings that can change throughput, airtime, the data path
//      or the wireless link stay blocked even when a grant names them.
//   3. Command classifier. A feature that talks to the router directly cannot
//      run a writing shell command without declaring the keys it writes.
//
// A false positive costs one disabled control. A false negative costs the speed
// the app exists to measure, so every rule here leans towards blocking.

import { BANDWIDTH_WHY, LOCK_WHY, withLockWhy } from "../../public/js/features/change-safety/purpose.js";

export const WRITE_MODES = Object.freeze(["read-only", "scoped"]);
export const DEFAULT_WRITE_MODE = "read-only";
export const DEFAULT_WRITE_GRANTS = Object.freeze([]);

// A temporary, deliberate opening of every gate. The owner grants it through the
// two-key super confirmation and a whack-a-mole challenge, it never lasts longer
// than this, and it lives in memory only: a restart always comes back locked.
export const UNLOCK_MS = 10 * 60 * 1000;

// Domains kept in the main navigation. Everything else is still reachable, and
// still read-only, but it is not part of the monitoring workflow.
export const MONITOR_DOMAINS = Object.freeze(["overview", "devices", "logs", "history", "system"]);

// Every lock says the one thing it is for.
const reason = (en, yue, why = LOCK_WHY) => withLockWhy({ en, yue }, why);

const READ_ONLY_REASON = reason(
  "This app is read-only. Router settings cannot be changed.",
  "呢個程式係唯讀，唔可以改路由器設定。",
);
const NOT_GRANTED_REASON = reason(
  "No permission is granted for this setting.",
  "冇獲授權改呢個設定。",
);
const UNDECLARED_REASON = reason(
  "This write was not declared, so it is blocked.",
  "呢個寫入冇預先聲明，所以被封鎖。",
);
const UNKNOWN_ACTION_REASON = reason(
  "This action has not declared which router settings it writes, so it is blocked.",
  "呢個動作冇講明會改邊啲路由器設定，所以被封鎖。",
);
const SERVICE_REASON = reason(
  "Restarting a router service or rebooting the router is blocked.",
  "重新啟動路由器服務或者重開路由器已經被封鎖。",
);

// Every pattern below names a setting whose value can change the internet or
// Wi-Fi speed, the wireless link, the data path, or the router's capacity to
// forward traffic. The list is deliberately broad.
export const SPEED_RULES = Object.freeze([
  {
    id: "wireless",
    match: /^wl/i,
    reason: reason(
      "Changes the Wi-Fi radio, channel, width, power, security, airtime, roaming or a guest network. Any of these can slow the wireless link.",
      "會改動 Wi-Fi 無線電、頻道、頻寬、功率、安全、airtime、漫遊或者訪客網絡。任何一項都會拖慢無線連線。",
      BANDWIDTH_WHY,
    ),
  },
  {
    id: "mesh",
    match: /^(aimesh|amas|cfg_|wlc|smart_connect|bandsteer|roam|mld|sdn)/i,
    reason: reason(
      "Changes the mesh link, backhaul priority or band steering. It can move a device onto a slower path.",
      "會改動 mesh 連線、backhaul 優先次序或者頻段引導，可能令裝置走較慢嘅路徑。",
      BANDWIDTH_WHY,
    ),
  },
  {
    id: "traffic-control",
    match: /^(qos|bw|tc|runner|ctf|fc_|offload|sfe|nat|nf_|flow|limit)/i,
    reason: reason(
      "Changes traffic shaping, bandwidth limits or hardware acceleration. A limit or a disabled offload reduces throughput.",
      "會改動流量整形、頻寬限制或者硬件加速。限速或者關閉 offload 會降低吞吐量。",
      BANDWIDTH_WHY,
    ),
  },
  {
    id: "internet-path",
    match: /^(wan|wan0|wan1|wans|dualwan|mtu|ppp|pppoe|ppp_|l2tp|pptp)/i,
    reason: reason(
      "Changes the internet connection, its MTU or its fallback path. It can slow or drop the WAN link.",
      "會改動上網連線、MTU 或者備用路徑，可能拖慢或者斷開 WAN 連線。",
      BANDWIDTH_WHY,
    ),
  },
  {
    id: "local-network",
    match: /^(lan|dhcp|dns|dnsmasq|hostname|domain|subnet|vlan|br0|igmp|mcast|relay)/i,
    reason: reason(
      "Changes the local network, its addresses, DNS or multicast handling. It can interrupt every device.",
      "會改動本地網絡、地址、DNS 或者多播處理，可能中斷所有裝置。",
    ),
  },
  {
    id: "vpn",
    match: /^(vpn|vpnc|vts|openvpn|wireguard|wg|wgc|tunnel)/i,
    reason: reason(
      "Changes a VPN or tunnel. Encryption and routing through a tunnel reduce throughput and can change the path.",
      "會改動 VPN 或者隧道。加密同隧道路由會降低吞吐量，亦可能改變路徑。",
    ),
  },
  {
    id: "filtering",
    match: /^(fw|firewall|ipv6_fw|misc_|filter|url_|keyword|parental|time_|schedule|acl|macfilter)/i,
    reason: reason(
      "Changes firewall, filtering or parental rules. Packet inspection and blocking add latency and reduce throughput.",
      "會改動防火牆、過濾或者家長控制規則。封包檢查同封鎖會增加延遲、降低吞吐量。",
    ),
  },
  {
    id: "inspection",
    match: /^(aiprotection|tm_|bwdpi|sig_|asd|aae|security|trend)/i,
    reason: reason(
      "Changes the security inspection engine. Deep packet inspection reduces throughput.",
      "會改動安全檢查引擎。深度封包檢查會降低吞吐量。",
    ),
  },
  {
    id: "usb-and-services",
    match: /^(usb|samba|ftp|media|dlna|aicloud|asuscloud|cloud|jffs|scripts|rc_|entware|opt)/i,
    reason: reason(
      "Changes a USB app, a share or a router service. USB 3 and background services can interfere with the radios and the CPU.",
      "會改動 USB 應用、共享或者路由器服務。USB 3 同背景服務可能干擾無線電同 CPU。",
    ),
  },
  {
    id: "routing-and-ports",
    match: /^(vts_|port|forward|routing|route|static_route|sw_|eth|ethernet|link_agg|bond)/i,
    reason: reason(
      "Changes routing, port forwarding or a link. It can move traffic onto a slower path or break a connection.",
      "會改動路由、端口轉發或者連線，可能令流量走較慢嘅路徑或者斷線。",
    ),
  },
  {
    id: "system",
    match: /^(sshd|alled|led|reboot|restart|nvram|firmware|mtd|upgrade|log_|syslog|console|telnet|http_|web_|auth_|admin_|stubby|ntp|time)/i,
    reason: reason(
      "Changes a system service, access path or the router's clock. It can interrupt the router or the app's own connection.",
      "會改動系統服務、存取路徑或者路由器時鐘，可能中斷路由器或者程式自己嘅連線。",
    ),
  },
]);

export function speedRule(key) {
  const text = String(key ?? "");
  for (const rule of SPEED_RULES) if (rule.match.test(text)) return rule;
  return null;
}

// Turns a grant such as "qos_*" into a full-key regular expression.
export function grantMatches(pattern, key) {
  const text = String(pattern ?? "").trim();
  if (!text) return false;
  if (text === "*") return true;
  const escaped = text.replace(/[.+^${}()|[\]\\]/g, "\\$&").replaceAll("*", ".*");
  return new RegExp(`^${escaped}$`, "i").test(String(key ?? ""));
}

// The decision for one nvram key. Returns null when the key may be written.
export function classifyKey(key, { mode = DEFAULT_WRITE_MODE, grants = DEFAULT_WRITE_GRANTS, speedGuard = true } = {}) {
  const rule = speedGuard === false ? null : speedRule(key);
  if (rule) return { ok: false, code: "SPEED_GUARD", rule: rule.id, reason: rule.reason };
  if (mode !== "scoped") return { ok: false, code: "READ_ONLY", reason: READ_ONLY_REASON };
  if (!(grants ?? []).some((pattern) => grantMatches(pattern, key))) return { ok: false, code: "NOT_GRANTED", reason: NOT_GRANTED_REASON };
  return { ok: true, code: null, reason: null, rule: null };
}

// Reads a shell command and reports whether it changes anything. Read commands
// (nvram get, wl status, ping, curl and other read-only inspection) report no change.
const WL_READ_SUB = new Set([
  "status", "assoclist", "sta_info", "chanim_stats", "noise", "phy_tempsense", "txpwr_target_max",
  "scan", "scan_results", "cap", "counters", "rssi", "dfs_status", "interference", "phyrates",
  "mimo_bw_cap", "obss", "pktcnt", "perf", "phytype", "tempsense", "keys",
]);
const WL_READ_BARE = new Set([
  "chanspec", "channel", "rate", "bss", "ssid", "auth", "nmode", "spectrum", "radio", "txpwr",
  "txpwr1", "bw", "ap",
]);

export function classifyCommand(command) {
  const text = String(command ?? "");
  const segments = text.split(/\n|;|&&|\|\|/).map((part) => part.trim()).filter(Boolean);
  const keys = new Set();
  const services = new Set();
  let mutating = false;
  for (const segment of segments) {
    let hit;
    if ((hit = segment.match(/^nvram\s+set\s+([A-Za-z0-9_.:-]+)=/))) {
      keys.add(hit[1]);
      mutating = true;
      continue;
    }
    if ((hit = segment.match(/^nvram\s+unset\s+([A-Za-z0-9_.:-]+)/))) {
      keys.add(hit[1]);
      mutating = true;
      continue;
    }
    if (/^nvram\s+commit\b/.test(segment)) {
      mutating = true;
      continue;
    }
    if ((hit = segment.match(/^service\s+((?:restart|start|stop|reload)[_ ][a-z0-9_]+)/))) {
      services.add(hit[1]);
      mutating = true;
      continue;
    }
    if (/^(reboot|poweroff|halt|shutdown)\b/.test(segment)) {
      services.add("reboot");
      mutating = true;
      continue;
    }
    if ((hit = segment.match(/^wl\s+-i\s+\S+\s+([a-z_]+)(?:\s+(.*))?$/))) {
      const sub = hit[1];
      const rest = String(hit[2] ?? "").trim();
      if (!WL_READ_SUB.has(sub) && !(WL_READ_BARE.has(sub) && rest === "")) mutating = true;
      continue;
    }
    if (/^(wl|wlconf|hostapd_cli)\b/.test(segment)) {
      mutating = true;
      continue;
    }
    if (/^(killall|kill|pkill|rm|mv|cp|mkdir|chmod|chown|touch|dd|mtd|mtd-write|sysupgrade|iptables|ebtables|nft|tc|ifconfig|brctl|ethtool|sh|bash|source|wget)\b/.test(segment)) {
      mutating = true;
      continue;
    }
    if (/^ip\s+(link|addr|route|rule)\s+(set|add|del|flush|change|replace)\b/.test(segment)) {
      mutating = true;
      continue;
    }
    if (/^service\s+(restart|start|stop|reload)\b/.test(segment)) {
      services.add("service");
      mutating = true;
      continue;
    }
    if (/^sed\s+-i\b/.test(segment) || /^tee\b/.test(segment) || />\s*\/(jffs|tmp|etc)\//.test(segment)) {
      mutating = true;
    }
  }
  return { mutating, keys: [...keys], services: [...services] };
}

const blocked = (verdict, key = null) => {
  const error = new Error(verdict.reason?.en ?? "That write is blocked.");
  error.status = 403;
  error.code = verdict.code ?? "WRITE_BLOCKED";
  error.detail = { key, rule: verdict.rule ?? null, reason: verdict.reason ?? READ_ONLY_REASON, writes: key ? [key] : [] };
  return error;
};

const superError = (keys, action, reason) => {
  const error = new Error(reason?.en ?? "Super confirmation is required for this change.");
  error.status = 428;
  error.code = "SUPER_CONFIRMATION";
  error.detail = { super: { action, keys, reason } };
  return error;
};

const policyActionFor = (keys) => `policy:${[...new Set(keys)].sort().join(",")}`;

// The policy object the server holds. It reads the live settings on every call,
// so changing the mode in one request applies to the next write immediately.
export function createPolicy(store, overrides = {}) {
  const read = () => store.read().settings ?? {};
  const mode = () => {
    const value = read().writeMode;
    return WRITE_MODES.includes(value) ? value : DEFAULT_WRITE_MODE;
  };
  const grants = () => {
    const value = read().writeGrants;
    return Array.isArray(value) ? value : DEFAULT_WRITE_GRANTS;
  };
  const speedGuard = () => read().speedGuard !== false;
  const allowServices = () => overrides.allowServices === true;
  const allowCommands = () => overrides.allowCommands === true;

  // The temporary opening. It is checked before every other rule, and it is
  // never read from saved settings, so nothing can restore it after a restart.
  let unlock = null;
  const unlocked = () => Boolean(unlock && unlock.until > Date.now());

  const decide = (key) => (unlocked() ? { ok: true, code: null, reason: null, rule: null } : classifyKey(key, { mode: mode(), grants: grants(), speedGuard: speedGuard() }));

  const policy = {
    get mode() {
      return mode();
    },
    get grants() {
      return grants();
    },
    get speedGuard() {
      return speedGuard();
    },
    get readOnly() {
      return !unlocked() && mode() !== "scoped";
    },

    // The opening, as the browser shows it: when it ends, who granted it and how
    // many seconds are left.
    get unlock() {
      return unlocked()
        ? { active: true, at: unlock.at, until: unlock.until, by: unlock.by, secondsLeft: Math.max(0, Math.ceil((unlock.until - Date.now()) / 1000)), maxMinutes: UNLOCK_MS / 60000 }
        : { active: false, until: null, by: null, secondsLeft: 0, maxMinutes: UNLOCK_MS / 60000 };
    },

    // Grants the opening for a bounded time. Anything longer is clamped, so a
    // bad or hostile caller cannot ask for an hour.
    unlockFor(ms, who) {
      const wanted = Number(ms);
      const bounded = Math.min(Math.max(Number.isFinite(wanted) ? wanted : UNLOCK_MS, 1000), UNLOCK_MS);
      unlock = { until: Date.now() + bounded, at: new Date().toISOString(), by: who?.name ?? "", userId: who?.userId ?? null };
      return policy.unlock;
    },

    // Ends the opening now. The owner can always lock sooner than the clock.
    lock() {
      unlock = null;
      return policy.unlock;
    },

    describe: (key) => decide(key),

    // Set by the app after the super-confirmation feature is mounted. It
    // checks a single-use token and spends it.
    verifySuperToken: null,

    // Refuses a list of keys before a preview is stored. A blocked key is not a
    // dead end: it asks for the super confirmation, and a valid single-use token
    // for exactly these keys lets the preview through.
    assertKeys(keys, override = null) {
      const list = [...new Set(keys ?? [])];
      const blockedKeys = list.filter((key) => !decide(key).ok);
      if (!blockedKeys.length) return false;
      const action = policyActionFor(blockedKeys);
      const token = override?.token;
      if (token && policy.verifySuperToken?.(token, action, override?.userId)) return true;
      throw superError(blockedKeys, action, decide(blockedKeys[0])?.reason);
    },

    // Refuses a shell command that writes without a declaration.
    assertCommand(command, options = {}) {
      if (allowCommands()) return;
      const parsed = classifyCommand(command);
      if (!parsed.mutating) return;
      if (unlocked()) return;
      const serviceAllowed = allowServices() || (options.override === true && parsed.services.length > 0 && parsed.services.every((service) => (options.services ?? []).includes(service)));
      if (parsed.services.length && !serviceAllowed) throw blocked({ code: "SERVICE_BLOCKED", reason: SERVICE_REASON });
      if (options.write === true) {
        const declared = Array.isArray(options.keys) ? options.keys : [];
        for (const key of parsed.keys) if (!declared.includes(key)) throw blocked({ code: "UNDECLARED_WRITE", reason: UNDECLARED_REASON }, key);
        const declaredServices = Array.isArray(options.services) ? options.services : [];
        for (const service of parsed.services) if (!declaredServices.includes(service)) throw blocked({ code: "UNDECLARED_SERVICE", reason: SERVICE_REASON });
        if (options.override !== true) policy.assertKeys(parsed.keys);
        return;
      }
      if (parsed.keys.length) {
        for (const key of parsed.keys) {
          const verdict = decide(key);
          throw blocked(verdict.ok ? { code: "UNDECLARED_WRITE", reason: UNDECLARED_REASON } : verdict, key);
        }
      }
      throw blocked({ code: parsed.services.length ? "SERVICE_BLOCKED" : "WRITE_BLOCKED", reason: parsed.services.length ? SERVICE_REASON : READ_ONLY_REASON });
    },

    // What the browser shows for a feature action.
    actionView(action) {
      const writes = Array.isArray(action?.writes) ? action.writes : null;
      const services = Array.isArray(action?.services) ? action.services : [];
      const actionId = `policy:action:${action?.feature ?? "app"}.${action?.name ?? "action"}`;
      const withSuper = (code, reason) => ({ code, reason, super: { action: actionId, keys: writes ?? [], services } });
      if (!writes) {
        if (overrides.allowUndeclared === true) return { writes: [], services, blocked: null };
        return { writes: [], services, blocked: withSuper("UNDECLARED", UNKNOWN_ACTION_REASON) };
      }
      if (services.length && !allowServices()) return { writes, services, blocked: withSuper("SERVICE_BLOCKED", SERVICE_REASON) };
      if (action?.readOnly === true || (writes.length === 0 && services.length === 0)) return { writes: [], services, blocked: null };
      if (!unlocked() && mode() !== "scoped") return { writes, services, blocked: withSuper("READ_ONLY", READ_ONLY_REASON) };
      for (const key of writes) {
        const verdict = decide(key);
        if (!verdict.ok) return { writes, services, blocked: withSuper(verdict.code, verdict.reason) };
      }
      return { writes, services, blocked: null };
    },

    view() {
      const opening = policy.unlock;
      return {
        mode: mode(),
        modes: WRITE_MODES,
        readOnly: !opening.active && mode() !== "scoped",
        unlock: opening,
        grants: grants(),
        speedGuard: speedGuard(),
        monitorDomains: MONITOR_DOMAINS,
        rules: SPEED_RULES.map((rule) => ({ id: rule.id, reason: rule.reason })),
      };
    },

    // Writes the missing defaults once, and applies a test or deployment
    // override when one is supplied.
    async normalize() {
      await store.update((state) => {
        state.settings ??= {};
        if (!WRITE_MODES.includes(state.settings.writeMode)) state.settings.writeMode = DEFAULT_WRITE_MODE;
        if (!Array.isArray(state.settings.writeGrants)) state.settings.writeGrants = [...DEFAULT_WRITE_GRANTS];
        if (typeof state.settings.speedGuard !== "boolean") state.settings.speedGuard = true;
        if (overrides.mode) state.settings.writeMode = overrides.mode;
        if (overrides.grants) state.settings.writeGrants = [...overrides.grants];
        if (overrides.speedGuard !== undefined) state.settings.speedGuard = overrides.speedGuard === true;
      });
      return policy;
    },
  };

  return policy;
}
