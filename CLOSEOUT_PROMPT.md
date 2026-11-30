# Closeout prompt

Copy this into a new session to continue the work.

```
Continue Material Asus Router (public repository Ding-Ding-Projects/material-asus-router).

State on 2026-11-30:
- The interface was redesigned ("Signal line") and is on main at merge 9be517f45ef1f23f83a77d215e4b4f2c6558cadd
  (interface e63240a, records b005862, design boards merged from ai/feature/20261130-signal-line-boards).
- One left side bar with nine task groups replaces the section list plus the tab column; the tabs are
  its rows. One-row top bar, More panel, phone bar with five places, menu sheet, live line on Overview,
  ruled settings, tables as lists on a phone, light and dark themes from one accent.
- Added: Data folders with a local history, Every feature (73 rows: 51 built, 18 partly, 2 missing,
  2 do not apply), full-screen update result, Markdown notes, and the image now carries the docs and
  the changelog.
- Verified: 129 screens opened in the demo at 1440 and 390 pixels in English with a layout probe and
  looked at on contact sheets; dark, both languages, 1024 and 360 sampled. New and focused tests pass.
  Live: image sha-9be517f45ef1 applied by the updater at 07:10:47 UTC, healthy, new modules answer 200,
  a signed-out data folder request answers 401.
- Test suite on Windows: the two long sweeps (tests/real-controls.test.mjs and
  tests/features/visual-editors-render.test.mjs) were stopped without a verdict. The merlin-pro script
  test fails and failed before this work. One live-dock test failed under load and passes alone.

Open:
1. Sign in to the live app as the owner and look at the real router's readings.
2. Split panes: the required docking library is in a private repository whose contents may not be
   published, so the owner has to decide how it may be shipped in this public project.
3. Publish to a code host, and choosing or moving the data folder from inside the app, are not built.
4. Boards that were not rebuilt keep their older structure under the new look; several have empty
   space at the foot.
5. Every screen in Cantonese and both languages, and at 125, 150 and 200 percent scale, is not captured.
6. The local publication check reports "scanner-result-unavailable" when a push holds no new commits.
```
