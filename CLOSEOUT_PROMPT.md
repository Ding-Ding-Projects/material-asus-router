# Closeout prompt

Copy this into a new session to continue the work.

```
Continue Material Asus Router (public repository Ding-Ding-Projects/material-asus-router).

State on 2026-11-29:
- Fixed: screens flickered while they refreshed. Redraws now go through public/js/patch.js (see
  public/js/features/README.md, "Redrawing without flicker"). Code commit
  1f6ffeeacf137c798c0e2bfaff9f6fab7ab8944b, merged with the router diagnostics API commit
  daa122e32eb0 on branch ai/fix/20261129-live-refresh-flicker and then main.
- Verified before the merge, against the demo router in a headless browser: all 127 screens idle
  with no replayed entrance animation and no element churn beyond new chart bars; 15 click-through
  checks pass across refreshes (the old code passes 3 of them).
- Tests on the fixed code: 953 tests; every one passed in the full run or on its own, except the
  live-dock "typing waits" test, which fails on this Windows host while deleting its temporary
  folder, the same way on the unchanged code. One test needs a Unix shell and is skipped.
- Deployed on 2026-11-29: image sha-7a8db1c7725c was published by the Image workflow and applied to
  the running Docker app through its own updater at 07:28:40 UTC. The container is healthy with no
  restarts, /health answers on ports 80 and 8790, the served redraw scripts match the source, and
  /api/diagnostics refuses a signed-out request. The previous tag was sha-daa122e32eb0.
- The diagnostics API's signed-in path on the running app has not been checked; it needs the owner's
  sign-in. Keep live router logs private.

Open:
1. Look at the live screens on the real router, signed in, and confirm nothing flickers there.
2. Wi-Fi diagnostics device table breaks words apart in narrow columns at 1440 pixels with the tab
   column open.
3. Device traffic total chart cuts off its top axis label.
4. public/js/features/change-safety/safety.js: the reboot launch's keys-held retry calls errText,
   which does not exist there (errorText is meant).

Rules: every router write goes through server/changes/engine.mjs; secrets stay in the vault; tests
use the pretend router; only reserved example addresses in code and docs; commit messages in English
with a short Cantonese line.
```
