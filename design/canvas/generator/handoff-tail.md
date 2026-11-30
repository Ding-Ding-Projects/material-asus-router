## What the real app has today

The app in `public/` and `server/` has: first-run owner account, connect and host key approval; overview; devices; a settings catalogue rendered as switches, selects, sliders, number, IPv4, host name and password fields across Wi-Fi, internet, local network, firewall, port forwarding, parental controls, traffic priority, VPN and USB; logs; ping, traceroute and name lookup run on the router; the read-only scheduled jobs table; the advanced table; change history with undo; and the write path (preview, connection-loss guard for network changes, two-key confirmation for destructive actions).

Everything else on the canvas is design only, as stated per board above. The largest unbuilt pieces, in the order they would unlock the most:

1. The Signal line shell, the ruled settings and the tables in `theme.css` and `theme4.mjs`; another lane is building them in the app.
2. The richer controls: IPv4 picker with stepper, prefix bar, port picker with presets, device picker, paintable grid, segmented indicator.
3. One-click modes and the mode builder (they reuse the existing write path for several settings at once).
4. The eight visual editors.
5. Live data visuals: traffic chart, network map, heat maps, gauges.
6. The owner tools and safety sequence from the second pass: the SSH action catalogue, the owner terminal, the four keys, the brother level with its Level 3 warning, the launch sequence and the live reboot timeline, Live mode and the History manager.
7. Household, the leaderboard, and the diagnostics and services pages (Wi-Fi diagnostics, ports and hardware, services, cloud, firewall internals, Guest Pro, DSL).
8. The five-minute recorder and everything that reads it: full history, outside addresses, devices seen, the logs; and the rule that live pages change only the cell that changed.
9. The two-key scene and the four warnings, Level 4 among them.
10. App-side areas: notifications centre, tabs, appearance and motion editor, language tone, app modes, locks and roles, regex builder, updates, toolbox, server manager, deploy assistant.

## How the canvas was checked

- `node gen.mjs` writes every file, then runs a small stand-in for the canvas runtime over every board: every value hole must resolve in the default Tweaks, in Cantonese + dark + stock firmware + viewer + calm, and in each of the other four stages; tags must balance; every handler is called once from a fresh state and the board re-rendered; and every file is scanned for the repository rules (no private-range IPv4, no forbidden word, no account prefix before an address, no long dash, no machine path, no bare input).
- Each board was pre-rendered to static HTML with `theme.css`, opened in headless Microsoft Edge at its board size, and captured in the default Tweaks and in calm + dark + Cantonese + stock + viewer. Hero boards were captured twice 600 ms apart to confirm that things move. The captures were looked at and the boards corrected.

- The new boards were also run in a second stand-in that keeps page nodes between renders, so the key turns, the hold, the cancel in the middle of a hold, the dragged bolt, the two-point comparison, putting a value back and the eight readings were operated with their timers. In that stand-in the six rows of the right-hand way kept their nodes through eight readings and the wrong way kept none.

## Known gaps in the canvas itself

- The boards were verified with a stand-in for the runtime, not inside the live canvas. `support.js` is not in the repository, so behaviour that depends on the real runtime (keeping DOM nodes between renders so that position transitions play, `onInput` on range sliders) was not observed there.
- Board heights in `canvas.json` were measured from the static pre-render in a desktop browser. Desktop boards use `expand: fill`, so a difference only changes the empty space under a board.
- The leaderboard's second tab, and every other state that is reached by a click, was checked by rendering the board with that state set; the default captures show the first tab.
- The DSL board uses a DSL-AX82U as its example because the RT-AX86U has no DSL port; its empty stage says so.
- The Level 3 warning and the three-word screen cover the whole board, including the rail. In the canvas they cover the board frame, not the canvas.
- The navigation opens only the group of the current screen; the Router group is the longest at fifteen rows.
- A drag is pick-then-place (two clicks) on every editor.
- Paint-grid cells are 30 px tall and the address-map cells are smaller still, below the 44 px target size. Both have full-size routes beside them: presets and steppers.
- Count-up numbers are drawn with a CSS counter. Each carries an `aria-label` with the value, but the figure is not selectable text.
- The regex builder is far from parity with a dedicated regex tool; the board lists what is missing.
- Captures on the documentation website board are placeholders until real captures of a built release exist.
- Colour roles on relative `oklch()` colours, counters on `@property`, packets on `offset-path` and tables on `subgrid` need a current Chromium, which both delivery forms of the app use.

- Boards that were not rebuilt keep their earlier content and structure under the new look. Fourteen panels still end 45 to 67 px above their frame.
- Demo times differ between older boards (14:02) and the new ones (19:49).
- The full-height overlays (two keys, Level 3 filling the board) cover the first 1 000 px of their board.
- With both languages on, the seven tabs of Full history and the dates in the address table are shortened with an ellipsis, and a title that wraps can start its second line with the separator dot.
- The hold on key 2 and on the Level 3 button is one click on the canvas because the runtime exposes click and input handlers only.
- Saved routers, Lock IP and the router add-on page are taller than the phone frame and scroll inside it.
- Level 4 covers its whole board like the two keys do. On a phone with both languages the undo texts are one tap away, and while he is at work so are the kinds of device.
- The Level 4 hold is one click on the canvas. Escape, the Space key and vibration are described, not drawn.
- Split view draws a drag, the sashes and the menu; nothing is dragged on the canvas. The Alt+Shift letters are proposals.
- Focus is an attribute and a drawn ring; focus moving into the dialog was not observed in the canvas runtime.
- The Level 4 demo counts (31 devices in five kinds, three permanent changes in eleven months) are made up; boards with other demo days show other permanent changes.
- With both languages on, long labels in the top bar are shortened with an ellipsis.
- The line under a row of Level 1 and above is on Wi-Fi and on the record boards only; the phone Wi-Fi list and the other settings boards have the strip but not the line. Review, the four keys, Apply later, the reboot launch, Undo and Redo carry their warning on Warnings everywhere, not yet on their own boards.
- The set-up boards are outside the record; the desktop one has the strip because it uses the shared top bar.
- With both languages on, the strip makes the phone overview 25 px taller than its frame; it scrolls.
- On a phone the middle of the Level 3 and Level 4 warnings scrolls, and the first view ends inside a list.
- The record uses three sets of demo data; Make peace and Put it on the record move between them.
