# Closeout prompt

Copy this into a new session to continue the work.

```
Continue Material Asus Router (public repository Ding-Ding-Projects/material-asus-router).

State on 2026-11-30:
- On main: the Signal line interface, the recorder and Full history (0703f01, b5edeca), tighter masking
  (a1b1b19) and the design boards (124 boards on 39 pages in design/canvas).
- The recorder commits every router setting, readings, events, logs and internet addresses to
  history/recorder in the data folder every five minutes. It only reads the router, secrets are kept as
  fingerprints, nothing is sent anywhere. RECORD=0 turns it off.
- Live: image sha-2cf472d7fcfb, healthy.
- The two-key confirmation and the Level 2 and Level 3 warnings are new scenes; the confirmation was
  driven to a real token at 1280, 1440 and 390 pixels in the demo. Live pages: 26 screens watched for
  40 seconds in the demo, no element removed.
- Tests without the two long sweeps: 982 passed, 5 failed; redraw and Postman were fixed and rerun
  green, live-dock and ssh-actions pass alone, merlin-pro fails on Windows and did before.

- Level 4 (d1838d2): Wi-Fi names, passwords and security, hiding a name, Smart Connect, the operating mode,
  the mesh node list and a factory reset. Server checks a fifth key and a four-second hold; no household
  limit allows it; the owner can override. Scene driven in the demo at 1440, 390 and 360 pixels.
- Tests without the two long sweeps: 992 passed, 3 failed. change-safety passes
  alone; merlin-pro and live-dock also fail on the earlier main on Windows.
- Made-up words on Level 2, 3 and 4 (e8674b7): words.js, working hours from the weekly schedule, a switch, phone layouts fixed.
- Split view with dockview 8.9.1 (7cffdc8): hashes tested, framing only for panes. 994 tests pass, 3 fail (owner-terminal passes
  alone; merlin-pro and live-dock failed before).
- Permanent brother record, warnings everywhere and the nuclear warning (455a5dc). Boards: 119. Tests without the two long sweeps: 1009 of 1017
  passed in one run; the seven red were fixed and rerun green except merlin-pro, which fails on Windows and did before.
- In-control wording, busy settings hidden (930573b) and super high expectations (4d1b44d). 1015 of 1018 tests passed; merlin-pro was red before.
- The two earliest recorder commits were deleted from the live data on the owner's word; a few of their old values remain in the third
  commit's message and 17 event rows.
- Boards merged (b51059b) and release v0.1.0-108 for eca4ec6, normal, 11 assets. The owner wants a "Did you clean the mess yet?" reminder in
  every app: at most one per 3 hours, never blocking, never a takeover, and it always says "Your brother's expectations are sky high. Even
  an atom growing wrong will start a war!" It is not built in this app yet, and the design boards do not show it yet.
- Waiting on the owner: wipe the old recorder values left in the first commit's message and the event rows (cannot be undone).
- Five-key vault with the brother status (4d42cc8) and the Level 4 lock with War prevented (4ecc7a2); 1020 of 1024 tests passed, one fixed
  after, merlin-pro was red before, entware fails about every other run. Boards: 122.
- Meeting meter (c4c783f), keys as a dialog (3d3d7c1) and the portal creator (2cf472d, served at /portal, no router writes). 1030 of 1031
  tests passed, merlin-pro was red before. Boards are merged (124); PortalDesigner and PhonePortalDesigner are drawn but mostly unchecked. Live: sha-2cf472d7fcfb.
- One purpose on every page, lock, confirmation and sign-in (036d389): purpose.js, purpose-view.js; 106 screens watched in the demo, locks unchanged.

- Narcissism meter (3a38c78, also on the website) and Before he finds out (d5d19d9).

Open:
0. Level 4 on the real router. The app has no remove-node button. The boards show what stays changed in more detail than
   the app. On a phone in both languages two bubbles of the board partly cover each other.
1. Watch the live pages signed in on the real router; check Full history there.
2. Side bar tabs on dockview, publish to a code host, choose or move the data folder in the app.
3. The app's warnings are simpler than the boards: no list of what each person is doing, no hold to
   continue; the Recorder screen has no pause and no commit grid.
4. merlin-pro test on Windows; the two long sweeps have no verdict.
5. About twenty older boards have short panel feet; three phone boards scroll inside their frame.
6. Every screen in Cantonese and both languages and at larger scales is not captured.
```
