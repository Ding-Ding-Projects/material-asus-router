---
title: Read-only monitor policy
category: security
order: 8
summary: Why the app cannot change the router, which settings are always blocked, and how a deliberate super confirmation lets one change through.
status: ready
related: security/threat-model, safety/connection-guard, safety/undo-changes
---

Material Asus Router is a monitor. It watches the router, shows which device is using the
connection, keeps the logs, and runs an occasional speed test. It is not a general router control
panel, and it is built so that a slip cannot quietly change the connection everyone depends on.

## Three layers between a click and a router write

1. **The write mode.** `read-only` is the default and refuses every router write. `scoped` allows a
   write only when a grant names the exact setting.
2. **The speed guard.** A setting that can change throughput, airtime, the data path or the wireless
   link stays blocked even when a grant names it. The guard covers every Wi-Fi key, traffic priority
   and bandwidth limits, hardware acceleration, the internet path, the local network, VPNs, filtering,
   security inspection, USB apps, routing and system services.
3. **The command classifier.** A feature that talks to the router directly still cannot run a writing
   shell command without declaring the settings it writes. `nvram set`, `service restart_*`, `reboot`,
   firewall and traffic-control commands are all recognised.

A false positive costs one disabled control. A false negative costs the speed this app exists to
measure, so every rule leans towards blocking.

## What the guard covers

| Group | Examples | Why it is blocked |
| --- | --- | --- |
| Wireless | `wl1_chanspec`, `wl1_bw`, `wl1_txpower`, `wl1_11ax`, `wl1_mumimo`, guest networks | Channel, width, power and features change the link rate directly |
| Mesh | `amas_ethernet`, `smart_connect`, `cfg_device_list` | Moves a client or a node onto a slower path |
| Traffic control | `qos_enable`, `qos_bw_rulelist`, `runner_disable`, `ctf_disable` | Limits bandwidth or turns off hardware acceleration |
| Internet path | `wan_proto`, `wan0_mtu`, dual WAN | Changes the uplink or its MTU |
| Local network | `lan_ipaddr`, `dhcp_start`, DNS | Can interrupt every device |
| VPN | `vpn_*`, `wireguard_*`, `vts_*` | Encryption and tunnel routing reduce throughput |
| Filtering | `fw_*`, `parental_*`, URL and keyword filters | Packet inspection adds latency |
| Inspection | `TM_EULA`, `bwdpi_*`, `aiprotection_*` | Deep packet inspection reduces throughput |
| USB and services | `usb_*`, `samba_*`, `media_*` | USB 3 and background services interfere with the radios |
| Routing | `vts_rulelist`, port forwarding, static routes | Can move traffic onto a slower path |
| System | `sshd_authkeys`, `reboot`, `service restart_*`, `AllLED` | Interrupts the router or the app's own connection |

The exact list lives in `server/security/policy.mjs`. The app reads it on every change, so the
catalogue, the API and the browser all agree.

## What you see

Every control still appears. Nothing is hidden. A blocked control carries:

- a lock line that says **Super confirmation required** and why the setting is blocked;
- the exact router setting names it writes, such as `wl1_chanspec`;
- a hover tooltip with the same list, on the control itself.

The control is not dead. It is gated. Editing it stages the change, and pressing Apply opens the
two-key super confirmation.

A warning that names the setting it needs, such as connection accounting on the traffic screen, also
carries a quick **Enable** button. The button uses the same two-key confirmation and the same
single-use token; it is a shortcut to the gate, not a way around it.

## The super confirmation exception

A block is not a dead end. When a blocked change is previewed, the server answers
`428 SUPER_CONFIRMATION` with a single-use challenge that names the exact settings. The browser
opens the two-key dialog: turn key 1, hold key 2, drag the slider the whole way. Only a finished set
returns a token. The token is bound to this person and this exact set of settings, expires in 60
seconds, and is spent when the preview is accepted. A second use of the same token is refused.

This is deliberate friction, not security theatre. It makes a speed-affecting change possible for
someone who really means it, while making an accidental click harmless.

## Changing the mode

An owner can switch between `read-only` and `scoped` in Settings. `scoped` does not grant anything
by itself: it only lets a grant name a setting. With no grants, every write still asks for the super
confirmation. Grants are held in the app's own settings, never in the browser and never in a URL.

## What the app still does

- Reads every setting and every device, and shows the current values.
- Shows per-device traffic, top talkers and the logs.
- Runs a speed test with `curl` against the test server you choose. The test writes nothing to the
  router.
- Runs ping, traceroute and name lookup from the router. These are read-only commands.
- Records every change, who asked for it, and the exact keys, in the change history.

## Limits worth knowing

- The speed guard is a list. A firmware setting it has never seen is blocked by the read-only mode,
  not by name. Adding a new setting to the catalogue does not make it writable.
- The super confirmation proves a person completed the dialog. It cannot prove the person understood
  the consequence, and it does not make a change reversible beyond the router-side safety timer.
- The app cannot stop a change made in the router's own web page or over SSH from another machine.
  It only controls what it sends.
- A speed test consumes the connection while it runs. That is the one intentional load the app adds.

## Checking it

`tests/policy.test.mjs` proves the speed guard, the read-only default, the catalogue metadata, the
blocked actions, the single-use token and the one successful override. The same file refuses a
setting after the token is spent, so the exception cannot be replayed.
