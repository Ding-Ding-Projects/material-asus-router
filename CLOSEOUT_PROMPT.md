# Closeout prompt

Copy this into a new session to continue the work.

```
Continue Material Asus Router (public repository Ding-Ding-Projects/material-asus-router).

State on 2026-11-30:
- On main: the Signal line interface, the recorder and Full history (0703f01, b5edeca), tighter masking
  (a1b1b19) and the design boards (merge 7b8e69b; 105 boards on 38 pages in design/canvas).
- The recorder commits every router setting, readings, events, logs and internet addresses to
  history/recorder in the data folder every five minutes. It only reads the router, secrets are kept as
  fingerprints, nothing is sent anywhere. RECORD=0 turns it off.
- Live: image sha-a1b1b1988ded, healthy. The first live commits were at 07:44:32 and 07:49:32 UTC with
  5,461 settings. The two earliest live commits were made before the last masking rule, so they hold a
  few private-looking values (portal password setting, device ids, DPP codes) in that local folder.
- The two-key confirmation and the Level 2 and Level 3 warnings are new scenes; the confirmation was
  driven to a real token at 1280, 1440 and 390 pixels in the demo. Live pages: 26 screens watched for
  40 seconds in the demo, no element removed.
- Tests without the two long sweeps: 982 passed, 5 failed; redraw and Postman were fixed and rerun
  green, live-dock and ssh-actions pass alone, merlin-pro fails on Windows and did before.

Open:
1. Watch the live pages signed in on the real router; check Full history there.
2. Split panes (private docking library), publish to a code host, choose or move the data folder in the app.
3. The app's warnings are simpler than the boards: no list of what each person is doing, no hold to
   continue; the Recorder screen has no pause and no commit grid.
4. merlin-pro test on Windows; the two long sweeps have no verdict.
5. About twenty older boards have short panel feet; three phone boards scroll inside their frame.
6. Every screen in Cantonese and both languages and at larger scales is not captured.
```
