# Rehearsal: the two keys, the warnings, the history and the live pages

Design review of the canvas only. It is not evidence about the running app.

How: `node generator/gen.mjs` with `PREVIEW_DIR` renders every board and every listed state; headless Microsoft Edge captures them. The new boards were also run live in a stand-in that keeps nodes between renders, so transitions and timers really played, and two frames were taken by pausing every animation at a chosen time. An automatic pass looked for content past the frame and clipped text; a second one measured the empty room at the foot of every panel. Frames in `frames/` are quantised copies.

Looked at: every new desktop board in the default Tweaks; all but Motion language in dark Cantonese stock viewer; the two-key, warning and full-history boards at 1024 px, Logs at 1024 px; two keys, warning, history and addresses with both languages; all five new phone boards at 390, two keys, history and logs at 360, addresses and the warning at 360 with both languages; logs and two keys in dark or Cantonese on the phone. Mid-motion: key 1 turning, key 2 held, the bolt, the connection, the drain, the title slam, the line snapping, the hold filling. Contact sheets: all desktop boards before, 32 of them after. Not looked at one by one: the remaining old boards in dark Cantonese after this pass, loading and success stages of the new boards, accents other than the default.

| Found | Fixed |
| --- | --- |
| The scene left its lower third empty and the keys looked small | Larger keys, title and line; frame 1440 by 1000 |
| A cancelled or expired confirmation still showed Emergency exit | It becomes Close |
| Device icons on the snapping line were drawn as blobs | Line styles apply to the line only |
| Rings of the Level 2 card ran through its words | They leave from the edge of the card |
| The page showed through Level 3 while it faded in | The red arrives at once; the title does the moving |
| The bolt ran off the scene at 1024 px | Narrower keys and channel below 1280 px |
| The word changed for a secret landed in the arrow column | Fixed columns |
| Comparison shaded separate stripes | One band from A to B |
| New class names changed the Markdown and legend styles of old boards | Renamed; a check lists shared names |
| Hourly bars rose out of their panel | Scale cut |
| Counts did not agree (17 and 18 changes, 229 and 235 commits, two and nine gaps) | One set of figures |
| The note of the live board named a field that is not there | Removed |
| About fifty panels ended 85 to 240 px above their frame | Filled with content of their own, or the chart grows |

Still open: about twenty panels end 45 to 65 px short; a wrapped two-language title can start with the separator; the live canvas runtime itself was not used; nobody but the author reviewed the frames.
