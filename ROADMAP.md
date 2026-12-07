# Roadmap

A box is ticked only when the work is built, tested and, where it shows something, checked in a
real browser. Unticked items say what is still missing.

## Interface (Signal line)

- [x] One left column: the tabs are the side bar rows; docked to another edge the side bar shows plain links
- [x] One-row top bar at 1024 pixels and wider; phone bar, five places and a menu sheet
- [x] Overview as a live line; tables become lists on a phone; blank screens say why they are empty
- [x] 129 screens opened at 1440 and 390 pixels in English with a layout probe and looked at; dark, both languages, 1024 and 360 pixels sampled
- [x] Data folders, Every feature, the update result screen, Markdown notes, documentation inside the published image
- [x] Recorder: every setting and detailed logs in a local repository, one commit every five minutes, with the internet address history
- [x] Full history manager
- [x] Made-up words and questions on Level 2, 3 and 4, working hours first, a switch to hide the words
- [x] Level 4 (stays changed): warning scene, fifth key and four-second hold checked by the server, badges, history
- [ ] Level 4 on the real router (needs a person signed in; only driven in the demo)
- [x] Two-key confirmation scene, Level 2 and Level 3 warnings, arrival motion, reduced motion respected
- [x] Live pages change in place: 26 live screens watched for 40 seconds in the demo, no element removed
- [ ] The same watch on the real router, signed in
- [x] Permanent brother record: incidents that only grow, war and settling rules, warnings on every screen, setting and change
- [ ] Permanent brother record on the real router, and the warning first on features with their own apply route
- [x] Five-key vault with the brother status; Level 4 locked while his devices are on, unlocked for ten minutes with five keys
- [ ] The vault, the lock and War prevented on the real router (only driven in the demo)
- [x] How mad he gets in a meeting, a meter on every level (a guess)
- [x] The keys are a dialog over the screen
- [x] One purpose said on every page, lock, confirmation and sign-in; bandwidth locks give one reason only
- [ ] One purpose in the server messages of every single feature, and checked on the real router
- [x] Narcissism meter: permanent, per level, undo never lowers it, the past counts; interactive on the website
- [ ] Narcissism meter on the real router (only driven in the demo)
- [x] Before he finds out: unseen router problems and played-with settings, counted twice when he finds them first
- [ ] Before he finds out: changes made outside the app, more than the Wi-Fi checks, real router
- [x] Portal creator: drag, resize, layers, templates, undo, versions, preview, publish at `/portal`
- [ ] Portal creator: the router sends guests to the page, real guests, more than one design, the text of the editor's own blocks in both languages
- [x] Split view with the required docking library (the owner allowed its bundle here)
- [ ] Split view: side bar tabs on the same library, background panes that rest, touch and real router checks
- [ ] Publish to a code host from the app
- [ ] Choose and move the data folder from inside the app
- [ ] Local models screen: one card is 14 pixels too wide at 390 pixels
- [ ] Every screen in Cantonese and both languages, and at 125, 150 and 200 percent scale
- [ ] The merlin-pro script test fails on Windows (it failed before this work too)

## Core

- [x] Sign-in with the app's own accounts; the first account becomes the owner; any number of people signed in at once
- [x] Encrypted vault for router passwords and keys; nothing secret in `state.json`, logs or answers
- [x] SSH connection with host key approval and pinning
- [x] The app's own SSH key, kept fixed; it is never replaced without asking
- [x] Upload a private key you already have for the router (refuses public keys, junk and passphrase-protected keys)
- [x] The connect screen starts from the suggested router address and user name, and the approve step can change the user name and sign-in method
- [x] Save routers by name as Main or Testing and switch between them; a badge shows while a Testing router is in use
- [x] Change engine: preview, router-side safety timer, apply, read back, undo
- [x] Strict read-only monitor policy: every router write is refused by default, and a speed guard blocks every setting that can change throughput, airtime, the data path or the wireless link, even when a grant names it
- [x] A ten-minute unlock for the owner: a whack-a-mole round, then the two-key confirmation, opens every restriction for ten minutes, shows a countdown with a Lock now button, ends by itself, and a restart comes back locked
- [x] A blocked control stays visible, says Super confirmation required, and its tooltip lists the exact router setting names it writes
- [x] Two-key super confirmation as the exception: a finished dialog returns a single-use token bound to this person and this exact set of settings, and the token is refused after one use
- [ ] Browser check of the lock line, the writes tooltip and the super-confirmation retry on the real router (the built screens are covered by the policy tests, not yet by a live capture)
- [x] One side bar with nine task groups in place of the section list and the tab column; only the current group is open
- [x] Live mode (on by default), local change history, undo and redo, impact levels 1 to 3, four-key confirmation
- [x] Stay signed in: a sign-in lasts 90 days from the last use and survives a restart or an update of the app; signing out, a role or password change and removing a person still end it (checked in a browser on 2026-11-25 by restarting the app under a signed-in page)
- [x] Live mode applies every change by itself after a short pause, with nothing to review; it asks for the keys only when the change needs them (checked in a browser on 2026-11-25)
- [x] The four keys are asked only above the level the household chose or above what it allows right now; a reboot always takes them
- [x] Reboot only through the launch sequence
- [x] Start-up failures show the error and a way out instead of a blank page; a loading card shows progress after sign-in
- [x] Screens that refresh by themselves change only what differs: no flicker, no replayed entrance animations and no loading flash after a live change (all 127 screens of the demo measured while idle, and clicks checked after refreshes, on 2026-11-29)
- [ ] The same flicker check on the real router's own readings, signed in on the live host
- [x] Wi-Fi diagnostics device table: at 1440 pixels with the screen tab column open, narrow columns break words apart
- [ ] Device traffic total chart: the top axis label is cut off
- [ ] Reboot launch: the retry while both keys are held calls a message helper that does not exist, so an unexpected refusal there shows no message

- [ ] On-demand diagnostics API for router logs, packet loss and latency. Live deployment readback pending.

## Devices and sharing

- [x] Device list with rename, block, wake and bulk actions
- [x] Lock IP and Unlock IP in one tap, Lock IPs for a selection
- [x] Kick and ban (pause internet, block name lookups, disconnect from Wi-Fi once), with a log
- [x] Unkick page: the paused device lifts its own pause or ban, without an account
- [x] Slow a device down instead: the Kick sheet points to per-device speed limits, with the QoS impact stated
- [x] Top talkers and device traffic
- [x] AiMesh nodes: list, devices per node, names, backhaul priority, light and restart
- [x] Reserve the owner's second 3D printer's address on the real router (done over SSH once it was online, read back from the router)

## Settings coverage

- [x] Every catalogue entry is a real, typed control proven to read, write and undo on three pretend routers (merlin, stock, and a model of an RT-BE88U on Merlin 3006)
- [x] A setting the router does not have is shown switched off with the reason and never written
- [x] SSH action catalogue, file browser, owner terminal, Entware packages, add-on cards, read-only flash backup, firmware file checker (custom firmware is never flashed)
- [x] One-click modes and the mode builder; canvas editors for the network map, DHCP, rules and schedules
- [x] Wireless diagnostics, ports and hardware, services and cloud, firewall internals, guest network, DSL and captive portal

## Phone

- [x] The page never grows wider than the screen; the tab strip scrolls inside itself
- [x] The bottom bar is one short row
- [x] The fourth confirmation key can be turned by tapping 1, 2 and 3 in order
- [x] Every one of the 125 screens fits at 360 pixels: no screen widens the page and nothing sticks out outside a scrolling area (checked in a browser on 2026-11-25)
- [x] Every control shown at 1440 pixels is also shown at 360 pixels: 5,568 controls on 125 screens, none missing (each screen's opening state, checked in a browser on 2026-11-25)
- [ ] The same check for dialogs and deeper states (Kick and ban, Lock IP with the four-key confirmation, and the Unkick page were driven by hand at phone width)

## Delivery

- [x] Docker-hosted web app: published image, `compose.yaml`, `host.bat` (detached and log modes), setup prompt, LAN address through `compose.lan.yaml`
- [x] Running on the home network at its own address, on port 80 and port 8790, updated to each verified image
- [x] Router add-on package: install, on/off switch on the router's page, Material or Advanced version per browser, A/B updates with automatic rollback, uninstall; tested end to end on Linux
- [ ] Install the add-on on the real router: needs a USB drive, JFFS custom scripts turned on, and the owner's go-ahead
- [x] Update the app from its own screen with automatic rollback, and optionally every night (owner only; updater service in `compose.update.yaml`; tested with a stand-in for docker)
- [x] The updater runs on the live host next to the app; a real check through the shared folder answered "up to date" and changed nothing
- [x] Personal wording loads the shared file format, keeps capital-only differences apart, and a dropped file is handled once
- [x] Desktop app build (installer and portable) in the release workflow
- [x] Install and launch the desktop app on Windows: release v0.1.0-45 installs and opens on its first-run screen (`docs/evidence/`)
- [x] Documentation site with articles in English and Cantonese, and a phone PDF

## Design and records

- [x] Design canvas rounds 1 to 3
- [x] Design canvas round 4: boards for Kick and ban, the Unkick page, Lock IP, Routers, the loading card, the start-up error and the router add-on page
- [x] Match those screens to their round 4 boards: method wording, the Kick and ban log, empty, success and failure states, the Routers results and key choices, the start-up cleared message and the add-on page's saved message (the board text was compared with the app source; a Routers board line about saving on connect was left out because the app saves only when asked)
- [x] README with current captures of the demo at desktop and phone size (`docs/captures/`, provenance in `docs/evidence/`)
- [x] Postman collection for the HTTP API, generated from the source and checked against every live route (`docs/api/`)
- [x] "Who changed what" page, titled "My brother is mad": a read-only join of the router change ledger, the app settings revisions, the accounts and the live sessions, with a person and kind filter, plain or regex search, a details dialog with the exact before and after values, and a JSON export that keeps secrets hidden
- [x] Changelog calendar: each change dated by its commit, range, several days, week, month, weekday and exclude selections, ready-made ranges, kinds of change and keyboard control (checked against the demo at desktop and phone width)
- [ ] A design board for the changelog calendar
