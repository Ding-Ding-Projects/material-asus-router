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
  0efbe55801fdf05567080435d0f01a8d4d14dbc3; changelog and evidence commit
  a0e32807bdff6196072783113721b85dd80748d6, both on main.
- The source badge reads "others" with no personal wording file loaded, and uses that file's own
  name for a self-hosted web app once one is loaded, because the page layer already rewords visible
  labels. Nothing private is written into the source; the mapping was checked against the shipped
  personal wording file, and the "others" state was captured.
- Reading the recorded revisions moved to server/features/history-kit.mjs, re-exported through
  server/features/kit.mjs, so Version history and the new page share one parser and one secret mask
  without a feature importing another feature. Version history still installs the recorder; the new
  page only reads.
- Verified: tests/features/brother-watch.test.mjs (5 tests) and tests/features/local-history.test.mjs
  (6 tests) pass. A task-only headless browser at 1440 x 1000 and 390 x 844 showed the page with no
  console error, no remote request and no horizontal overflow. The captures are in docs/captures
  with their hashes in docs/evidence/README.md.
- Deployed on 2026-11-30: image sha-a0e32807bdff was published by the Image workflow and applied to
  the running Docker app through its own updater at 04:49:52 UTC. The container is healthy, the new
  module and stylesheet answer 200 at http://192.168.50.2/, /health answers 200, and the audit route
  refuses a signed-out request with 401.
- Not run: the full test suite to a verdict on this Windows host. It was started; the long control
  sweep (tests/real-controls.test.mjs) and tests/features/visual-editors-render.test.mjs were still
  running after about 30 minutes. Separately, the "server code imports only the kit" check already
  fails on the parent commit for server/features/qos-pro/conditions.mjs, which this change does not
  touch.
- Not published: a Status Hub session record for this task.

Open:
1. On the live app, signed in as the owner, open Records > "My brother is mad" and confirm the real
   router changes and their accounts read correctly.
2. Look at the live screens on the real router, signed in, and confirm nothing flickers there.
3. Wi-Fi diagnostics device table breaks words apart in narrow columns at 1440 pixels with the tab
   column open.
4. Device traffic total chart cuts off its top axis label.
```
