# Evidence

Captures from real runs of the built app, with what produced them.

| File | What it shows | How it was made |
| --- | --- | --- |
| `desktop-0.1.45-first-run.png` | The desktop app's first-run screen (create the owner) right after installing | Release v0.1.0-45 `Material-Asus-Router-Setup.exe` (SHA-256 checked against the release's SHA256SUMS.txt), installed on Windows 11 on 2026-11-25 and captured from its window on an off-screen desktop. SHA-256 of the capture: `cdc5d8e1a348c58c0051d876818c83b056b613b5da1b809ff0e139194cf853dc` |
| `../captures/*.png` | The README captures: overview, devices, Kick and ban, Routers at 1440 x 900, and overview, devices, Kick and ban and the Unkick page at 390 x 844 | The demo (pretend router, no real addresses) of main at 7625332 plus the Unkick card fix, captured with the WebKit engine on 2026-11-25 |
| `../captures/brother-watch.png` | The "My brother is mad" page at 1440 x 1000: the source badge, the counts, the account and its sessions, the person and kind filters, the search box with its regex builder, and the recorded rows | The demo (pretend router) of commit `0efbe558` on 2026-11-30, driven over loopback Chrome DevTools Protocol in a task-only headless Edge with a fresh profile. SHA-256 of the capture: `3b550906c634c4572d4167cf1ea1c523096471081e81df49466b03cb32bca5fb` |
| `../captures/brother-watch-phone.png` | The same page at 390 x 844, with no horizontal overflow | The same run. SHA-256 of the capture: `b46d566998705184d9ae5585714b4e62bc9d4800474ffb2ee8c6626ee8e2110a` |
| `../captures/brother-watch-details.png` | The details dialog for a recorded app settings revision: the account line, the source badge and the path-by-path difference | The same run. SHA-256 of the capture: `aebfc93a07681be94c143196c8a5c78ab4bf0111f18c467539da4408c1be27c9` |
