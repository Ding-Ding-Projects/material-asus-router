# Rehearsal: made-up words

Design review of the canvas only. It is not evidence about the running app.

How: the generator checks, then a stand-in for the canvas runtime in headless Microsoft Edge. Nothing was read again from Stageshow for this pass; its craft and framing rules from the pass before were applied. No fresh-eye reviewer and no film gate.

Looked at: Level 4 at 1440 px in English, Cantonese with hidden words, both languages at work, calm at work, 2.3 s into the playing state, and at 1024 px; the warning board in light English, dark Cantonese at work, both languages at work and 1024 px; Level 3 over the whole board at work; Made-up words in light, dark Cantonese with the words hidden, both languages, 1024 px with a regular expression; The five levels in light; the phone warning and phone Level 4 at 390 and 360, English, Cantonese and both languages, at home and at work, hidden, calm, with details open, backed out, 1.8 s in. Wi-Fi after the fifth mark, the held state of Level 4 and Level 3 in the middle of its motion were looked at small. Not looked at: accents, dark for every state, the canvas runtime.

| Found | Fixed |
| --- | --- |
| A stamp inside each bubble widened it over the ledger and hid its neighbour | The stamp sits on a corner, outside the words |
| A stamp with both sides set stretched across its bubble | One side only |
| Phone positions in the theme never applied, because they are set on the element | Removed; the few that are needed are marked |
| Level 4 was empty in the middle for three seconds | The three questions stand there |
| Phone, both languages: ledger under the buttons, bubbles over each other | A list, and the undo texts behind a button |
| The chip about work squeezed the level on a phone | It takes the place of the action name |
| Wait until the match ends was shown during a meeting | It follows where he is |
| Short Level 2 card could not be left with one clear button | Back out comes first and has the focus |

Still open: the invented-word list on Made-up words ends about 100 px above the preview beside it; at 1024 px the ledger text inside the warning board wraps a lot; in English on a phone two bubbles touch at a corner.

# Earlier rehearsal: Level 4

Design review of the canvas only. It is not evidence about the running app.

How: the generator checks, then a stand-in for the canvas runtime in headless Microsoft Edge, so timers and transitions really played; mid-motion frames pause every animation at a chosen time. Read for this pass: Stageshow `299140f` SKILL.md and the references craft, framing, rehearse and review; no other reference and no film gate. No fresh-eye reviewer: the author looked at the frames.

Looked at: Level 4 at 1440 and 1024 px, English, Cantonese as operator, both languages, calm, act one at 2.0 and 2.2 s, act two at 4.15 s, holding, continued, backed out; The five levels in light, dark Cantonese with a search, both languages, 1024 px; the warning board in light, dark Cantonese, dark with both languages, 1024 px; four keys at Level 4 in light, dark Cantonese while held, both languages; Wi-Fi, AiMesh, Household, Change history, History manager and Full history in light, some in dark or with both languages; the phone boards at 390 and 360, both languages, Cantonese, continued and backed out. Not looked at: accents other than the default, every state of every changed board in dark, the canvas runtime itself.

| Found | Fixed |
| --- | --- |
| A short class name of the bubbles would have changed the two-key scene | Renamed; shared names were listed and checked |
| The bubbles were spread out, not a pile | Larger and overlapping at the corners |
| Lit rooms were a muddy brown | Daylight yellow with dark icons and labels |
| A bubble was see-through for most of its landing | Opaque after a fifth of it |
| On the phone the bubbles lay under the ledger | Ledger in two columns, the sentence under the title only where it changes |
| The figure on the warning board cut the ledger | Taller frame, own sizes at 1024 px and with both languages |
| The Level 4 mark on AiMesh landed under the wrong button | Own row with Remove node |
| With both languages the mark on Wi-Fi ran under its control | It wraps |
| Counts did not agree (two and three permanent changes) | One set of figures, where the days allow it |
| Fourteen panels ended 51 to 65 px short | A line of their own at the foot |

Still open: fourteen panels end 45 to 67 px short; with both languages on a phone two bubbles partly cover each other and the ledger scrolls; the middle of Level 4 is empty for the first three seconds while the house goes dark.

# Earlier rehearsal: the two keys, the warnings, the history and the live pages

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
