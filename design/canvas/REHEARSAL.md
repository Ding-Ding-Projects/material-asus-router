# Rehearsal: the Signal line boards

Design review of the canvas only. It is not evidence about the running app.

How: `node generator/gen.mjs` with `PREVIEW_DIR`, then headless Microsoft Edge at 1440, 1024, 390 and 360 px. All 93 boards were captured in the default Tweaks and all 93 again in dark, Cantonese, stock firmware, viewer and calm. An automatic pass looked for content past the frame, clipped text and content outside its panel. Frames in `frames/` are quantised copies of those captures.

Looked at closely: Overview (light, dark, 1024, empty, failure), Devices (light, 1024), Wi-Fi (light, dark), Internet, App updates, Household, Update takeover (success and failure), the four phone boards (light, dark Cantonese, 360). Contact sheets: every rebuilt and new board, most of the others. Not looked at one by one: the remaining boards in dark Cantonese, the loading and success stages of every board, and the language setting both.

| Found | Fixed |
| --- | --- |
| Selection boxes sat on the device names | First table column includes the row inset |
| Sparklines and wide charts were drawn half way | Draw-in is a wipe, no dash length |
| The stage switch took the top of every board | Moved to the foot and marked canvas only |
| The password control took three lines in a settings row | Reveal and Generate share its line |
| A name field in a narrow panel became 300 px tall | Fields do not grow in columns |
| Overview figures met the router at 1024 px | Units and channel lines fold away under 900 px of panel |
| Two read-only bars on the phone for a viewer | The unlock bar shows only to people who can unlock |
| Output lines in the failed update lost their text | No bar characters in output lines |
| Signal marks faded for viewers | Their class no longer collides with the write lock |
| The household day contradicted its own text | Text, bars and limits agree at 19:49 |
| Firewall chain, guest page preview and reboot stops were unreadable or collapsed after the re-theme | Colours and widths set for the light lead panel |
| Ground and panels read as cyan | Chroma cut to near neutral |

Still open: boards that were not rebuilt keep some tall dark panels with spare room; the live canvas runtime itself was not used, only its stand-in.
