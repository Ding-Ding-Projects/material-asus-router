# Handoff

State of the project for whoever picks it up next. See `ROADMAP.md` for the full checklist.

## Portal creator (2026-11-30)

- `public/js/features/portal-designer/model.js` is the only place that says what a design may hold; the editor and the server share it. `cleanDesign` runs on every way in.
- `servePortal` in `server/features/portal-designer/index.mjs` serves `/portal` without a sign-in, with its own content policy and no script. Files are in `portal/` in the data folder. It never writes to the router.

## Level 4 lock and the vault (2026-11-30)

- `server/changes/l4-lock.mjs`; `SafetyService.#l4Check` runs in commit, actions and waiting changes. A new way of writing must reach one of them.
- `confirmDialog` in `safety.js` is built once and only changes state; drawing is in `five-keys.js`, the refusal scene in `war-prevented.js`.

## Permanent brother record (2026-11-30)

- `server/changes/brother-record.mjs` keeps `brother-record.jsonl` (append only, hash chained). `SafetyService.allowance`
  lowers the household's allowance from it; every check must use that, not `household.allowance`.
- `gate()` in `public/js/features/change-safety/safety.js` is the one look before anything is sent. A new way of
  applying a change must call it (or go through `api.post`, which does); the last test in
  `tests/features/brother-record.test.mjs` lists the ones that exist.
- The notification centre used to flatten a toast's buttons into text, so Undo could not be pressed; they stay buttons now.

## Split view (2026-11-30)

- `public/vendor/dockview` is the pinned build (dockview 8.9.1, MIT, from the project's fork at fa29ad7e4);
  `tests/features/dockview-workspace.test.mjs` holds its hashes. Update the files and the hashes together.
- `public/js/features/dockview-workspace` is the screen. A pane is `/?pane=1#/screen`; `main.js` hides the bars
  there and `server/app.mjs` lets only that address be framed, by the app itself.

## Level 4 (2026-11-30)

- `server/changes/impact.mjs` decides what is Level 4 (`PERMANENT`), `confirm.mjs` checks the fifth key
  and the four-second hold, `safety.mjs` and `household.mjs` keep the household limit at 3.
- `public/js/features/change-safety/safety.js` `warnLevel4` is the scene; the words and questions are in `words.js`.
- The app has no remove-node button. Raw node-list keys and future actions with such names are covered.
- Not driven on a real router.

## Interface

- `public/js/nav-model.js` is the one navigation map (nine groups). `public/js/shell.js` draws the side
  bar, the phone bar and the top bar panels; the tabs feature draws its rows inside the side bar when
  docked left. `public/js/signal.js` draws the page head and the small line.
- `public/js/takeover.js` is the full-screen result; `public/js/markdown-view.js` renders other people's text.
- `server/data-repo.mjs` keeps the local history of the data folder; it never pushes.
- The design is `design/canvas`; the boards are reference, not proof.

## Where things are

- Main branch: every feature lane from the third wave is merged, plus the router add-on, Kick and
  ban, Lock IP, router access (key upload and saved routers) and the phone fixes.
- Tests: `npm test` runs about 910 tests against the pretend router. One test, the add-on's end to
  end install, needs a Unix shell with real symbolic links and is skipped on Windows; it passes on
  Linux in a `node:24-bookworm-slim` container.
- The full test run takes about three minutes. If the run seems to hang, check that nothing else
  heavy runs at the same time; the control check (`tests/real-controls.test.mjs`) is the long one.

## Changelog calendar

- Each change is dated by its commit through `server/features/changelog/commit-dates.json`, written by `node scripts/changelog-dates.mjs` (the container has no Git history). Re-run it after adding a changelog line; `tests/features/changelog.test.mjs` fails when it is stale.
- The calendar (`public/js/features/changelog/calendar.js` for the date logic) supports ranges, several days, weeks, months, weekdays, leaving days out, ready-made ranges, kinds of change and keyboard control. Checked in the demo at desktop and 375 pixel width.
- Live since 2026-12-07 18:54 UTC as image sha-b20d19c7a676 through the updater, healthy, serving the calendar files. The signed-in calendar on the live app has not been looked at. No design board exists for it yet.

## Router diagnostics

- `GET /api/diagnostics` uses the existing session and viewer permissions to return recent router logs and a bounded, read-only ping round. It does not update the latency monitor history.
- See `docs/api/README.md` for use and interpretation. Live deployment readback is tracked separately.

## Read-only monitor policy

- The app is a monitor: device traffic, logs and a speed test. `server/security/policy.mjs` holds the
  three layers: the write mode (`read-only` by default), the speed guard (every `wl*` key, traffic
  control, hardware acceleration, WAN, LAN, VPN, filtering, inspection, USB, routing and system
  service) and the command classifier for direct SSH writes.
- The engine refuses a blocked key before a preview is stored. `RouterSession.exec` refuses a writing
  command that a caller did not declare. The catalogue sends `writes` and `blocked` for every entry,
  so the browser disables the control and shows the exact setting names.
- A blocked change is not a dead end: the server answers `428 SUPER_CONFIRMATION` with a challenge,
  the browser runs the two-key dialog, and the single-use token is bound to this person and this exact
  set of keys. The token is spent at preview and refused a second time.
- `tests/policy.test.mjs` covers the guard, the read-only default, the catalogue metadata, the
  blocked actions, the one successful override and the spent token. The test helper starts the other
  suites with an explicit permissive test policy so the change-engine tests still exercise their own
  paths.
- The live host on `192.168.50.232` runs `sha-aefa07a2e339` (updated 2026-11-30 04:31 UTC,
  healthy), which includes the policy and the connection-accounting quick action.

## Redrawing without flicker

- Anything already on screen is redrawn with `ctx.patch` (`public/js/patch.js`), never emptied and
  refilled. The rules, with `data-keep`, `data-fresh` and `data-stable`, are in
  `public/js/features/README.md`; `tests/redraw.test.mjs` covers the helper and lists the timed
  screens.
- Checked on 2026-11-29 against the demo router in a headless browser: all 127 screens idle with no
  replayed entrance animation (before the change every screen redrew something, at least the top
  bar), and 15 click-through checks pass across refreshes. Not checked against the real router's own
  readings.
- Running since 2026-11-29 07:28 UTC as image sha-7a8db1c7725c, applied through the updater and
  healthy; the signed-in screens on the running app have not been looked at.
- Open layout defects seen during that check, present before it: the Wi-Fi diagnostics device table
  breaks words apart in narrow columns, and the Device traffic total chart cuts off its top label.

## Decisions to keep

- The router-hosted form is an Asuswrt-Merlin add-on, not a custom firmware (`firmware/README.md`).
- Kick and ban rules live in the app's own firewall chains, `MAR_PAUSE` and `MAR_NAMES`, matched
  by MAC address. The Unkick page is public on purpose: it may only lift a pause on the device the
  request comes from, and lifting needs the page's own header.
- The app's own preferences are never written to the router; they are app preferences.
- Sign-ins are saved in `sessions.json` on the data volume as a hash of each session cookie; the
  cookie value and the per-session token (derived from the cookie) are never stored. A sign-in lasts
  90 days from the last use and is pushed forward at most once a day.
- The four keys are asked only when a change is above the household's chosen level ("most brother
  madness allowed", default 1) or above what the household allows right now. A reboot always takes
  them. Live mode applies every change by itself, once per edit; a cancelled confirmation leaves the
  change in the bar.
- The changelog merges by union (`.gitattributes`), because every branch adds lines at one place.

## Waiting on the owner

- The add-on on the real router needs a USB drive with Entware and Node.js, JFFS custom scripts
  turned on (a router reboot), and the owner's go-ahead.
- The second 3D printer's address reservation waits until that printer is online.

## Next steps

1. Match the new screens (Kick and ban, Unkick, Lock IP, Routers, loading, start-up error and the
   router add-on page) to their design canvas boards, which were added in canvas round 4.
2. Extend the phone check to dialogs and deeper states (the opening state of all 125 screens passes).
3. Install the add-on on the real router once the owner has a USB drive with Entware and Node.js.
