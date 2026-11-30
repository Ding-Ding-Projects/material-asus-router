# Closeout prompt

Copy this into a new session to continue the work.

```
Continue Material Asus Router (public repository Ding-Ding-Projects/material-asus-router).

State on 2026-11-30:
- Added: a read-only "Who changed what" page, titled "My brother is mad", in the Records section.
  It joins the router change ledger (the account that applied each change, with the exact value
  before and after), the app settings revisions, the accounts and the live sessions, with a person
  and kind filter, plain or regex search through the shared builder, a details dialog with every
  value, and a JSON export that keeps secret values hidden. Code and docs commit
  0efbe55801fdf05567080435d0f01a8d4d14dbc3.
- Added: the ten-minute unlock. Every router screen's read-only banner carries "Unlock for 10
  minutes". The owner plays a whack-a-mole round (six hits in thirty seconds on nine holes), then
  passes the two-key super confirmation; the server checks the round it issued, the hit count, the
  elapsed time, the single-use token and the account, then lifts the read-only mode, the grants and
  the speed guard for ten minutes. Every change still gets a preview, a read-back, undo and the
  person's name. The banner becomes a countdown with Lock now. The window lives in memory, ends by
  itself, and a restart comes back locked. Code and docs commit
  710cb204dd23939b658abc9f6b89c4c8ec27b1f0.
- Changelog and evidence for both: commit e69848443f6566cb4258cf8f48dad10906379ace on main.
- Verified: tests/features/brother-watch.test.mjs (5 tests), tests/features/policy-unlock.test.mjs
  (6 tests), tests/policy.test.mjs, tests/features/change-safety.test.mjs and tests/access.test.mjs
  pass. Task-only headless browser runs covered both pages at 1440 x 1000 and 390 x 844, with no
  console error, no remote request and no horizontal overflow. The unlock run played the round,
  passed the confirmation, saw read-only turn off with a 599-second window, got a 200 for a guarded
  traffic preview inside the window, and saw read-only return after Lock now.
- Deployed on 2026-11-30: image sha-e69848443f65 was published by the Image workflow and applied by
  the app's updater at 05:28:38 UTC. The container is healthy, the new modules answer 200 at
  http://192.168.50.2/, and /api/policy and /api/policy/challenge refuse a signed-out request with 401.
- Not run: the full test suite to a verdict on this Windows host; the long catalogue sweeps in
  tests/real-controls.test.mjs and tests/features/visual-editors-render.test.mjs need very long runs.
  Separately, the "server code imports only the kit" check fails on server/features/qos-pro/
  conditions.mjs, which neither change touches.
- Not published: a Status Hub session record for these tasks.

Open:
1. On the live app, signed in as the owner, try the ten-minute unlock end to end and confirm the
   countdown and the automatic re-lock.
2. On the live app, signed in as the owner, open Records > "My brother is mad" and confirm the real
   router changes and their accounts read correctly.
3. Look at the live screens on the real router, signed in, and confirm nothing flickers there.
4. Wi-Fi diagnostics device table breaks words apart in narrow columns at 1440 pixels with the tab
   column open.
5. Device traffic total chart cuts off its top axis label.
```
