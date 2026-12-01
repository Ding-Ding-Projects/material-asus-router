# Material Asus Router

**This app has one purpose: to stop your brother getting mad. Nothing else.** Bandwidth controls are locked for that one reason only. You are in control and can unlock them.

Manage an Asus router (stock ASUS firmware or Asuswrt-Merlin) over SSH from a self-hosted web app.
Every setting is a real control with a preview, a router-side safety timer, a read-back and one-tap
undo.

**This build is a monitor first.** The write mode is `read-only` by default, and a speed guard blocks
every setting that can change throughput, airtime or the wireless link. A blocked control stays
visible, says **Super confirmation required**, and lists the exact router settings it would write. A
two-key super confirmation can release one change once. See
[Read-only monitor policy](docs/articles/security/read-only-policy.md).

**Documentation:** <https://ding-ding-projects.github.io/material-asus-router/>

![Overview](docs/captures/overview.png)

## What it does

- One side bar holds every screen in nine task groups, and is also the workspace tabs. Overview draws
  the network as one live line, and each page shows which part of that line it is about.
- Reads the router's real settings and shows them as typed controls; a setting the router does not
  have is switched off with the reason.
- Live mode applies each change at once; review mode shows a preview first. Every change has an
  impact level, a four-key confirmation when it would disturb people at home more than the
  household chose, a local history, undo and redo.
- You stay signed in, across restarts and updates of the app, until you sign out.
- Kick and ban: pause one device to share the connection fairly. The person on that device can
  always lift it from the Unkick page, without an account.
- Lock IP in the device list, saved routers (Main and Testing), AiMesh nodes, modes, canvas
  editors, diagnostics, an SSH action catalogue and an owner-only terminal.
- A read-only "Who changed what" page, whose screen is titled "My brother is mad": every recorded
  router change with the account that applied it and the exact value before and after, search with
  a regex builder, filters, a details dialog and a JSON export.
- A recorder commits every router setting, the line, devices, internet addresses and detailed logs to a
  local repository every five minutes, with secrets only as fingerprints; Full history reads it back.
- Read-only by policy, with one deliberate exception: the owner can open every restriction for ten
  minutes by winning a short whack-a-mole round and then passing the two-key confirmation. The banner
  shows the countdown and a Lock now button, the window ends by itself, and a restart comes back
  locked.

| Full history | Two-key confirmation |
| --- | --- |
| ![Full history](docs/captures/full-history.png) | ![Two-key confirmation](docs/captures/super-confirmation.png) |

| Permanent brother record | Level 4, with the past |
| --- | --- |
| ![Permanent brother record](docs/captures/brother-record.png) | ![Level 4 warning with what really happened](docs/captures/brother-warning-level-4-past.png) |

| Nuclear warning | Nuclear warning, phone |
| --- | --- |
| ![Nuclear warning](docs/captures/brother-warning-nuclear.png) | ![Nuclear warning on a phone](docs/captures/brother-warning-nuclear-phone.png) |

| Super high expectations | You are in control |
| --- | --- |
| ![Super high expectations: a grain of rice and a router light](docs/captures/super-high-expectations.png) | ![The dialog that says you are in control](docs/captures/brother-in-control.png) |

| Split view | Split view, dark |
| --- | --- |
| ![Split view](docs/captures/split-view.png) | ![Split view in dark](docs/captures/split-view-dark.png) |

| Level 2 warning | Level 3 warning |
| --- | --- |
| ![The Level 2 warning](docs/captures/brother-warning.png) | ![The Level 3 warning](docs/captures/brother-warning-level-3.png) |

| War prevented | War prevented, phone |
| --- | --- |
| ![War prevented](docs/captures/war-prevented.png) | ![War prevented on a phone](docs/captures/war-prevented-phone.png) |

| The five keys, open | The five keys, phone |
| --- | --- |
| ![The five-key vault opening](docs/captures/five-keys-open.png) | ![The five keys on a phone](docs/captures/five-keys-phone.png) |

| One purpose, on every page | One purpose, phone |
| --- | --- |
| ![Bandwidth controls locked for one reason only](docs/captures/one-purpose.png) | ![The same on a phone](docs/captures/one-purpose-phone.png) |

| Narcissism meter, permanent | Narcissism meter, phone |
| --- | --- |
| ![The narcissism meter](docs/captures/narcissism-meter.png) | ![The narcissism meter on a phone](docs/captures/narcissism-meter-phone.png) |

| Before he finds out | He found out, phone |
| --- | --- |
| ![Before he finds out](docs/captures/found-out.png) | ![He found out](docs/captures/found-out-phone.png) |

| Portal creator | Portal creator, phone |
| --- | --- |
| ![The portal creator](docs/captures/portal-creator.png) | ![The portal creator on a phone](docs/captures/portal-creator-phone.png) |

| Dragging a block | What a guest sees |
| --- | --- |
| ![Dragging a block onto the page](docs/captures/portal-creator-drag.png) | ![The published welcome page](docs/captures/portal-page-phone.png) |

| Level 4 warning | Five keys |
| --- | --- |
| ![The Level 4 warning](docs/captures/brother-warning-level-4.png) | ![The five keys](docs/captures/five-keys.png) |

| Wi-Fi | Devices |
| --- | --- |
| ![Wi-Fi](docs/captures/wifi.png) | ![Devices](docs/captures/devices.png) |

| Kick and ban | Routers | Every feature |
| --- | --- | --- |
| ![Kick and ban](docs/captures/kick-and-ban.png) | ![Routers](docs/captures/routers.png) | ![Every feature](docs/captures/every-feature.png) |

| Phone: overview | Phone: Kick and ban | Phone: Unkick page |
| --- | --- | --- |
| ![Overview on a phone](docs/captures/overview-phone.png) | ![Kick and ban on a phone](docs/captures/kick-and-ban-phone.png) | ![Unkick page on a phone](docs/captures/unkick-phone.png) |

For troubleshooting, the [HTTP API](docs/api/README.md#check-logs-and-lag) provides a signed-in,
read-only report of recent router logs, packet loss and latency.

## Run it

- **Docker:** `host.bat` (Windows) or `docker compose up -d`; `compose.lan.yaml` gives the app its
  own address on the home network. See the documentation for the setup prompt.
- **Desktop:** the installer and the portable app are attached to every release.
- **On the router:** an Asuswrt-Merlin add-on (`material-asus-router-addon.tar.gz` in each release);
  see `firmware/README.md`.

## Develop

```
npm ci
npm test
DEMO=1 node server/index.mjs
```

Demo mode starts a pretend router, so nothing touches a real one. The HTTP API is listed in
`docs/api/`. Captures in this README come from the demo of the current build (`docs/evidence/`
records how captures were made).

## Licence

MIT. See `LICENSE`.

Earlier captures are kept in [the capture archive](docs/captures/archive/README.md).
