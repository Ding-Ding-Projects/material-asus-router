# Material Asus Router: design handoff

This folder holds the design canvas for Material Asus Router, a self-hosted web app and Windows desktop app that manages an Asus router (stock ASUS or Asuswrt-Merlin) over SSH.

- `design/canvas/project` is the canvas project: 130 boards (128 screens plus the two shared shell components), `theme.css` and `canvas.json`.
- `design/canvas/generator` writes all of it. Run `node gen.mjs` in that folder. Nothing in `project` is edited by hand.
- `HANDOFF.md` (this file) is also written by the generator, from `handoff-head.md`, the board specifications and `handoff-tail.md`.

Demo data throughout: an RT-AX86U at 198.51.100.1 on the documentation network 198.51.100.0/24, outside addresses in 203.0.113.0/24 and 192.0.2.0/24, people named Pat and Alex.

## Fresh Material 3 (2026-12-01)

- Every board now wears the fresh Material 3 Expressive look from `generator/themefresh.mjs`, laid over the older theme: a tonal side bar with pill indicators, a full-round search bar, 28 px tonal panels, pill buttons that squish when pressed, filled fields and emphasised headings. The dramatic scenes keep their own colours and motion.
- New page **Fresh Material 3** (`fresh`, the launch page) with four boards made by `generator/fresh.mjs`: `FreshKit`, `FreshOverview`, `FreshWifi` (with the Explain side sheet) and `PhoneFresh`. Run `fresh.mjs` after `gen.mjs`, which rewrites `canvas.json`.
- This direction replaces the line map, which stays on its own branch.

## What changed in this pass: the one purpose

Design is not implementation. The words are a copy of the app's own (`purposewords.mjs`, taken from `public/js/features/change-safety/purpose.js` while that file was on its way to main; replace it with an import then, as `words.mjs` does).

- **The line with his face** is in the shared top bar, under the page heading, so every desktop board has it, with the line of its own screen or of its group (`purpose.mjs` holds the map). The face reddens, drops its brows and lets off steam over 7 s; standard has no steam; calm, off and reduced motion show it angry and still. On a phone it is the first thing of the page; with both languages the phone line keeps the mad line only, and a page that has the line scrolls.
- **Bandwidth note**, with Unlock for 10 minutes for the owner: Traffic priority, Priority board, Channel spectrum, Speed lab, Who's using the most, and Kick and ban (there it is behind the open sheet).
- **Locked setting tag**: Locked so brother stays calm, Super confirmation required, on its own line in the Level 4 rows of Wi-Fi; on the phone the lock mark keeps its size and the words are its accessible name.
- **Short line**: the rail brand, Set up, and Start-up. The setup boards have the line with the purpose only. **Two-key confirmation** (desktop and phone) says why it is locked.
- **One purpose** (new, page `record`, file `Purpose`) and **Phone: one purpose** (new, page `phone`, file `PhonePurpose`): the poster with the face through five levels.
- **Left off**, because the line would push facts out of a full frame: Phone overview, Phone menu, Phone split view, Lock IP, Saved routers. The full-screen warnings and the pages outside the signed-in app have no page heading and no line. Boards with a full-screen scene have the line behind it.
- Taller frames: Wi-Fi, Traffic priority, Priority board, Channel spectrum, Speed lab, Who's using the most.
- **Looked at**: the poster at all five levels, in Cantonese dark still, both languages, dark standard, 1024 px, and on the phone in English, both languages and Cantonese dark; Wi-Fi in English, both, Cantonese dark; phone Wi-Fi, phone Devices; Traffic priority, Priority board, Channel spectrum, Speed lab, Who's using the most, Set up, Start-up, the two-key boards, Level 1. Every other board was rendered and measured (no sideways overflow in both languages), not looked at.
- **Not checked**: the live canvas runtime, the climbing of the level by itself, the unlock button being pressed in a browser, Kick and ban with its sheet closed, the phone poster at 360 px, staged variants of the other boards. Filmed as stills only: the two posters, Traffic priority, Priority board and Wi-Fi.

Generator files added: `purposewords.mjs`, `purpose.mjs`, `theme17.mjs`, `boards25.mjs`.

### The permanent narcissism meter

A household joke, not a diagnosis, and it says so. The words and points are a copy of `public/js/features/change-safety/narcissism-model.js` (`narcissismwords.mjs`; replace with an import once that file is on main).

- **Narcissism meter** (new, page `record`, file `Narcissism`) and **Phone: narcissism meter** (new, page `phone`, file `PhoneNarcissism`): the mirror with its crown, the dial, the number, the bar, the points per level, Reset is not possible, and What he will bring up by year back to 2021, whose points add up to the number. The seven ranks are a canvas-only control; the seventh adds five changes dated 2027. On the phone the dial is left out.
- **The gain line** (+1, +5, +20, +100) is part of the meeting meter: the warnings and their stills, Level 4, the World War 3 warning, the keys, War prevented, Warnings everywhere, Level 1 (desktop and phone) and the phone keys.
- **Left off**: the phone Level 3 and Level 4 warnings (it pushed lines out), the phone World War 3 warning and phone War prevented (no meeting meter there), and every phone board with both languages.
- **The card** is on the Permanent brother record; its number is the demo of the meter board, also in the settling and war states.
- Taller frames: the warnings and their stills, Level 4, the World War 3 warning, War prevented, the record.
- **Looked at**: the meter at ranks 1, 3, 5, 6 and 7, both languages, Cantonese dark still, 1440 px; the phone in English, both and Cantonese dark; the record in English, both, dark standard; the warnings in English and both with reduced motion; Level 4, the World War 3 warning and War prevented in English and both; the phone Level 1 sheet. **Not looked at**: ranks 2 and 4, 1024 and 360 px, the gain line inside the scrolling part of the keys (desktop and phone), the orbit and the rays as motion, the altered-outside note of the app (not drawn).

Generator files added: `narcissismwords.mjs`, `narcissism.mjs`, `theme18.mjs`, `boards26.mjs`.

### Before he finds out

- **Before he finds out** (new, page `record`, file `FoundOut`) and **Phone: before he finds out** (new, page `phone`, file `PhoneFoundOut`): the list of router problems nobody looked at and settings that were played with, the line every page gets while something is open, the sleeping eye when there is nothing, and the HE FOUND OUT scene for a problem and for a setting. The words are those of the app; the items are demo data.
- **Looked at**: the list in English and both, nothing to find, the scene for both kinds, on the phone the list in English and both, the scene and nothing to find. **Not looked at**: list not read, router not read, not the owner, dark, the phone scene in both languages, 360 and 1024 px.

Generator files added: `boards27.mjs`, `theme19.mjs`.

## The pass before: how mad he gets in a meeting

Design is not implementation. The app was being built to the same sentences in another lane; nothing here is evidence about it.

- **One shared part** (`boards23.mjs`, styles in `theme14.mjs`): ten flames and a small video call window, the sentence of the level and the stamp a guess, not a measurement. 0, 7, 8, 9 and 10 flames; at Level 4 they grow out of their row and the window burns past its frame. The window says the same: he talks, he freezes, he is dropped and three people wait, the call is over and the boss looks, everything burns.
- **All five side by side** on The five levels and on Household.
- **The one level** in Level 1 to 4, in the warnings board and its stills, in the World War 3 warning and the keys (both follow the chosen level), in War prevented, and on the phone in Level 1, 3 and 4 and the keys.
- **Left out on two phone boards**, the World War 3 warning and War prevented: there it would push other facts out of view. On the phone Level 1 sheet with both languages the call window is left out and the flames stay.
- **Motion**: the flames light one after another, 140 ms apart, then breathe; the call runs over 8 s: talk, freeze, burn. Nothing strobes. Standard, calm, off and reduced motion show the end.
- The frames of the warnings, Level 4 and the World War 3 warning are taller to make room.

### The key confirmation is a dialog

- **Key confirmation** (`FourKey`) is no longer a page: a dialog 880 px wide and at most 84% of the height (756 px at 1440 by 900) over the dimmed Wi-Fi screen it was asked from. The head (level, change, setting, x) and the foot (the two minutes, Cancel, the turn button) stay; one part scrolls. Left the vault, smaller, and the brother status, both sticky; right the cards, how mad he gets in a meeting, and About the keys.
- **Phone** (`PhoneKeys`): a centred sheet with a margin of 14 px over phone Wi-Fi, with the same head and foot; the vault stays at the top of the scrolling part as before.
- **About the keys**, folded, keeps what stood on the page: what each key proves, what needs the keys, and the three rules.
- The vault, the brother status, the keys and their input are the same. The screen behind is the real Wi-Fi board, inert. Escape, the x and Cancel turn every key back.

### The welcome page designer (unfinished)

- **Welcome page designer** (new, page `guest`, file `PortalDesigner`) and **Phone: welcome page designer** (new, page `phone`, file `PhonePortalDesigner`): a page builder with Add, Layers, Pages and Templates, a device frame, an inspector, undo, preview, publish and versions, in nine states. Both pass the generator checks.
- **Unfinished**: only the text-selected and the dragging state on the desktop and the text-selected state on the phone were looked at, in English. Not yet looked at: the other states, both languages, Cantonese, dark, reduced motion, 1024 px, 360 px. Dragging, resizing and undo were not operated with a pointer. No frames were filmed.

Generator files added: `boards23.mjs`, `theme14.mjs`, `theme15.mjs`, `boards24.mjs`, `theme16.mjs`.

## Two passes before: the key confirmation as a vault

Design is not implementation. The app was being built to the same description in another lane; nothing here is evidence about it.

- **Key confirmation, four and five keys** (redrawn, page `danger`, file `FourKey`): the status of the brother and the vault on the left, one card per key on the right, then Cancel and the turn button. The old board (a switch, a choice of three routers, a dial) is gone; the keys are those of the app: tick each person, type the exact name, press and hold (1.5 s, 4 s at Level 4), Ctrl+Shift+Enter or tap 1, 2, 3 in order, and at Level 4 tick that it stays changed.
- **Phone: key confirmation** (new, page `phone`, file `PhoneKeys`): the same in one part that scrolls, with the vault staying at the top and a foot that always shows Cancel and the turn button.
- **Vault**: a core of five segments (four at Levels 1 to 3) and a cylinder for each. A finished key turns its cylinder by 90 degrees with a spring, sends a beam to the core and lights its segment; undoing the key reverses it. Holding key 3 fills a ring round the core from the same number as the button. When every key is turned the segments slide apart, twelve bolts draw back, one soft ring spreads over 1.4 s and the button is enabled. Nothing strobes.
- **Cards**: the next one is raised and open, done cards are one line with a tick and open again, later cards are dimmed and can be used in any order.
- **Brother status**: a small house in five states (home, working, asleep, away, cannot tell) and a small shake in a war; where he is, the schedule, his devices on the Wi-Fi, what is allowed now (Level 1 at home, 0 asleep, 3 away, 1 when the app cannot tell, 0 in a war) against the level of the change, the record, and two sentences.
- **Real input**: press and hold, the key combination, Escape and typing work on the board. They are read by one listener of the page, so two boards in one document do not answer together.
- **Motion**: expressive has everything, standard keeps the turns and folds, calm, off and reduced motion are still and complete. The fill of the hold is progress, so it stays.
- **Record**: the sentence says 105 days of peace, as the strip of the same board does.

- **War prevented** (new, page `danger`, file `WarPrevented`) and **Phone: war prevented** (new, page `phone`, file `PhoneWarPrevented`): what appears on a Level 4 change while his devices are on. Beams from every side fizzle out on a shield dome, missiles stop against its inside, an angry brother stands on a cracking globe, mushroom clouds and radiation signs round it. His line is in a bubble with the stamp Made up; below it the three facts and the reason. Good, keep the peace is first and focused; waiting is next; the owner also has Unlock for 10 minutes with five keys, which goes to the keys. States: war prevented, for an operator, unlocked (10:00, really counting), calm still, five keys first, peace kept, waiting. The words are those of the app.
- **Nothing flashes the screen**: one missile ends every half second in a soft ring of its own, which is two a second; cracks, clouds, signs and waves move slowly. Standard, calm, off and reduced motion show a whole still picture.
- **Level 4 lock on other boards**: the switch Lock Level 4 while his devices are on, with its note and the unlock button, on Household; a lock mark on each Level 4 row of Wi-Fi (desktop and phone); and Level 4 unlocked, 9:58 left, Lock now as a line under the top strip. These three boards have a new Tweak, `level4` (locked, unlocked, off). The other boards do not show the line yet.

Generator files added: `boards21.mjs`, `theme12.mjs`, `boards22.mjs`, `lock22.mjs`, `theme13.mjs`. The key part of `boards7.mjs` was removed.

## Three passes before: you are in control

Design is not implementation. Nothing here is evidence about the app.

- **The tone of every limit.** The owner is in control; a limit is only there so that his brother does not get mad. The full sentence (owner, or everybody else) and a short form for tight places are in `kit.mjs` and follow the `role` Tweak. They stand on the record, Warnings everywhere, the Level 1 sheet, Not right now, the World War 3 warning, Household, the four keys, the reboot launch and the phone boards of these. The policy bar reads Locked so he doesn't get mad and keeps its Unlock button.
- **The way forward first.** Not right now starts with wait, make peace or use your four keys. Override became Go past it; Only the owner became The owner can. The keys, the levels and who may go past them are unchanged.
- **Super high expectations** (record, desktop and phone): a bowl of rice in which one grain turns around, and a router whose light is out for 0.1 s, with the same alarm rings. One event in six seconds, no strobe; motion off, calm, standard and reduced motion show a still with the grain turned and the rings drawn. A small turning grain with the sentence is in the scenes of Levels 1 to 4 and in the World War 3 warning.
- **Area of an incident**: Router or Cleanliness, in the form, as a mark on each row and as three chips. There is one demo incident about cleanliness (2026-07-09), so the counts are 3, 5 and 4 on record.
- **Cleanliness check** (record): six things before he sees it, empty again every day at 00:00, with a shine when all six are ticked.
- **Full history**, desktop and phone: Hide busy settings, on by default (sys_uptime_now, app_login_timestamp, cfg_device_list, asus_device_list), with 4 hidden, still recorded and a way to show them. The counts above the strip leave them out either way.

Kept as they were: the three-word screen, what the app never writes over SSH, the guard that refuses to cut this computer off, and the plain Owner only tags. These are not about the brother.

Generator files added: `boards20.mjs`, `theme11.mjs`.

## Three passes before: the permanent brother record

Design is not implementation. The app work was going on in another lane at the same time; nothing here is evidence about it.

One incident is enough to start something at home, and it stays on record. Two kinds of words are kept apart everywhere. What really happened has a date and the solid stamp Really happened. What nobody said keeps the outline stamp Made up, stays in the warnings and is never on the record.

- **Permanent brother record** (new, page `record`, navigation id `brother-record`, under Home): a hero in three states (Peace, War, Settling), the rules that follow from the state, a timeline of incidents and of past changes of Level 2 and above, Make peace, Add a note and Mark as a mistake (nothing is deleted), search with a regular-expression button, JSON and CSV, the chain check, and the settings (Lots or Only when it matters, strict after an incident, strict days, 14 by default). Seven states.
- **Warnings everywhere** (new, page `record`): strip, row lines, waiting bar and Undo toast in the three states, and six places that ask.
- **Level 1: a small blip is enough** (new, page `record`): the small sheet of the Lots mode, and the nudge of the other mode.
- **Not right now** (new, page `record`): the refusal names the entry on the record.
- **Phone: permanent brother record** and **Phone: the Level 1 sheet** (new, page `phone`).
- **Level 2, 3 and 4 scenes** (Prepare for brother mad, Level 4, both phone boards): the block He will bring up with three, four and five dated items, the same setting first, and a third button, Wait until nobody is on the Wi-Fi. On a phone the middle scrolls and the three buttons stay; a phone shows the first three of the four items at Level 3. Back out is first and holds the focus. Level 4 has a new state, waiting.
- **World War 3 warning** (new, page `danger`) and **Phone: World War 3 warning** (new, page `phone`): the scene after Levels 2, 3 and 4, and after Level 1 in a war. A turning radiation sign, hazard rings, a meter to scale (0.1 s beside the estimate of the change), and Launch anyway after three seconds, which goes on to the keys. One soft fade and no strobe; motion off, calm, standard and reduced motion show it still. The title, the line, the buttons and the seconds (5, 15 and 90, for good at Level 4) are those of the app; the seconds are estimates and say so.
- **0.1 seconds** is in the strip, the Level 1 sheet, the Level 1 row line and the waiting bar.
- **Order**: what really happened comes before the made-up words in every scene.
- **Shared parts**: the strip is in the top bar component and under the app bar of every signed-in phone board except the set-up one; the waiting bar says what the record means; the line under a row of Level 1 and above is in the shared settings row, which Wi-Fi uses. Every board has a new Tweak, `record` (peace, settling, war). The navigation has one more row.
- **The five levels, Made-up words, Feature inventory**: follow. All frame heights were measured again; the strip adds 38 px.

Rules shown on the boards: in war Level 0 is allowed, while settling Level 1, for everybody; anything above asks for keys; only the owner overrides; waiting until nobody is on the Wi-Fi is always allowed. Marking the only open incident as a mistake ends the war. The three states use three sets of demo data, with the same past.

Generator files added: `record.mjs` (entries, strip, row lines, the block, the Level 1 sheet), `boards18.mjs`, `theme9.mjs`, `boards19.mjs` (the World War 3 warning), `theme10.mjs`.

## Four passes before: split view

Design is not implementation. The app screen was being built on dockview in another lane at the same time; nothing here is evidence about it.

- **Split view** (new, page `navigation`): several screens side by side, each a panel with a tab. Eleven states: saved layout, rearranged with a floating group and a named coloured group, a tab over a drop target, maximised, the tab menu, Add a screen, Reset layout, reset with Undo, a saved layout that could not be loaded, loading, empty. Tab search with a regular-expression button, the name of the layout and for whom it was saved, Close in words on every tab.
- **Phone: split view** (new, page `phone`): one group, every panel in the row of tabs and in the list of panels.
- **Theme**: the chrome uses only existing tokens. Group strip `--surf-low`, active tab and panel `--surf`, hairline `--line`, active line and drop target `--primary`, sash `--primary` on hover, floating shadow `--e3`.
- **Navigation**: Split view under Home; a link from Tabs; a row in the feature inventory.
- **Made-up words**: the words and the questions are now read from `public/js/features/change-safety/words.js`, so the boards cannot differ from the app. With them came the counts of the app: Level 2 three words and two questions, Level 3 five and three, Level 4 eight and three (five drawn, three counted). The list and the panels beside it end together.
- **Phone warnings**: the canvas-only switches are at the foot, off the status bar. Phone Wi-Fi carries the Level 4 mark on name, password and security.

No older board said that split panes were missing; the card that says so is in the app, not on the canvas.

Generator files added: `boards17.mjs`, `theme8.mjs`.

## Five passes before: made-up words at Levels 2, 3 and 4

Design is not implementation. The app already shows invented lines at Level 4; the rest here is design only.

A change can drop a meeting while he is at work through this network, so the invented lines reach Levels 2 and 3 too. Nobody said any of them, and every line on every board carries a Made up stamp.

- **Prepare for brother mad**, desktop and phone: Level 2 has three lines, Level 3 five. A switch puts him at work; then the chip says so, the rows name the meeting, and the meeting lines take the place of the others. Another switch hides the words while the warnings and the questions stay. The calm stills show the lines of when he is home.
- **Think first**: questions before the buttons (two at Level 2 and three above since the pass after).
- **Back out** is there from the first frame of every warning, carries `autofocus` and is drawn with its focus ring. Level 2 now has it too, first in the row.
- **Made-up words** (new, page `danger`): the pool by level and by where he is, search with a regular-expression button, the switch that hides the words, and the Level 2 warning as it would be now.
- **Level 4**: the three questions stand large in the middle for the first three seconds, then stay as a strip; every bubble is stamped; at work and hidden words have states.
- **Phone: Level 4**: the house is one row. With both languages the lines are a list that does not overlap, the undo texts are behind See the details, and nothing lies under the buttons.
- **Hide the name** is Level 4 on The five levels and on Wi-Fi; it was listed at Level 2.

Generator files added: `words.mjs` (the pool, the stamp, the questions), `boards16.mjs`, `theme7.mjs`.

## Six passes before: Level 4

Design is not implementation. Every board below is design only and says so in its note. The app work for Level 4 was going on in another lane; nothing here is evidence about it.

Level 4 is for a change that does not heal by itself: the main Wi-Fi name, password or security mode, Smart Connect, the operation mode, removing an AiMesh node, erasing or resetting. Every device is rejoined by hand and the house stays changed. The brother is drawn as inventing accusations; they are always under the heading Things he may make up, each is stamped Made up, and the wording is about the situation, not about a real person. Rules shown on the boards: the household scale ends at 3, so with a household set up only the owner can go on; the four keys are always asked; the hold is 4 seconds instead of 1.5; a fifth tick says that it stays changed until somebody changes it back; guest network names stay Level 1.

- **Level 4: permanent** (page `danger`): full screen, three acts, six states.
- **The five levels** (page `danger`): all levels side by side with a search.
- **Prepare for brother mad**: Level 4 beside the other three, playing and as a calm still.
- **Four-key confirmation**: a Level 3 and Level 4 switch; five ticks and the 4-second hold.
- **Household**: renamed to Most brother madness allowed; Level 4 is a row that cannot be chosen.
- **Wi-Fi, AiMesh, Change history, History manager, Full history, SSH action catalogue, Two-key confirmation**: the Level 4 mark, filters and counts.
- **Phone: Level 4** (page `phone`), and a Level 4 state on Phone: prepare for brother mad.
- **Short panels**: fourteen more panels got content at their foot.

Generator files added: `level4.mjs` (the levels and the scene), `boards15.mjs`, `theme6.mjs`. Level 4 has its own colours, deep plum and black with one hot accent; they do not follow the accent Tweak, as the red of Level 3 does not.

## Seven passes before: drama, history and live pages

Design is not implementation. Every board below is design only and says so in its note.

- **Two-key confirmation** (page `danger`): two key cylinders on the signal line, a line that charges cell by cell, a bolt that is pushed to the router, what will be written always on screen, and an emergency exit that drains the line. Eight states.
- **Prepare for brother mad**: rebuilt in three strengths (four since Level 4), with the calm still of each on the same board. Level 3 snaps the line between the router and the devices.
- **Full history, Outside address history, Logs, Recorder** (new page `history5`): one mark per five-minute commit of every router setting, one setting over time, comparison with secret values shown only as changed, the outside addresses, grouped logs with a masked copy, and the recorder itself.
- **Motion language and Live without redrawing** (new page `motion5`): every motion with its duration and easing, and the rule that a live page moves only the cell that changed.
- **Phone boards** for the two keys, the warning, the full history, the outside address and the logs.
- **Panels that stopped short**: about fifty panels with an empty foot were filled with content that belongs to them (`feet.mjs`), and charts now grow to their panel. Frame heights were measured again.
- **State motion on every board**: tags, new values in a diff, switch ticks and chip ticks now answer a change.
- **Navigation**: Full history and Recorder under Home, Outside addresses under Internet, Logs under App.

Generator files added: `boards13.mjs`, `boards14.mjs`, `theme5.mjs`, `feet.mjs`. A board may list `states`; the generator renders each one and fails on an unresolved value.

## Eight passes before: the Signal line

Design is not implementation. Nothing on this canvas says that the app does it; each board names what is unbuilt.

The owner's complaints were generic elements, layout defects, two navigation bars on the left and missing features. The answers:

- **The idea.** The home network is one line: Internet, router, the three radios and the wired ports, devices. The overview hero is that live line with real figures on every part and dashes whose speed follows the traffic. Every other screen carries the small line in its header with the part it affects lit. Nothing else is decorative.
- **One navigation.** 264 px, dark in both themes, router name, filter with a regex button, pinned screens, nine task groups. Each row is the workspace tab for that screen. Collapsed it is 72 px of icons. Docked on top, right or bottom, the tabs move and the bar keeps the same groups. See Navigation states.
- **One top bar row.** 64 px, never two rows at 1024 px or wider: search with a regex button, allowance, Live or Review, undo, redo, notifications, More, account. Phone: 56 px bar and five items at the bottom.
- **Colour.** Accent `#0b7285`; download is the accent, upload is coral from hue plus 150. Cool neutral ground, panels one step lighter with a 1 px hairline, no panel shadows, no tinted washes. The dark theme comes from the same roles.
- **Type.** Roboto Flex. Titles 30 px at weight 650 (24 on a phone), numbers at width 78 and weight 600, labels 13 px or larger in sentence case.
- **Layout.** Panels of different sizes; rows of number tiles become one ruled strip; settings are ruled lists with the control in one right-aligned column, the risk as one dot with its word, and the details behind the info button; tables keep one line per cell and become list items on a phone; the toy lock sits in the panel header.
- **Read-only** is one slim bar under the title with the reason and Unlock at the right.

Rebuilt from nothing: Overview, Devices, Wi-Fi, One-click modes, Household, Wi-Fi diagnostics, Change history, Settings, Tabs, App updates, First run, and the phone overview, menu, devices and Wi-Fi boards. New: Navigation states, More menu, Table states, Update takeover (success and failure), Feature inventory (sample states), Data folders, Release notes. Every other board takes the new look through the shared theme, kit and shell.

Generator files: `line.mjs` (the line and the small line), `shell.mjs`, `theme4.mjs`, `boards11.mjs`, `boards12.mjs`.

## Stageshow pass

Skill commit `299140f`. Read in full for this pass: SKILL.md, references/craft.md, references/framing.md, references/rehearse.md and references/review.md. Not read: the other references (motion, kit, verify, teaching, annotations, bento, looks). Applied: one thing leads each frame; real words where the eye lands; no empty foot under a list; no near-tangents; the still frame reads alone; motion filmed mid-flight and not only at rest; both widths and both themes looked at; the largest visible fault fixed first. Not applicable: crops, bleeds, satellites, filler bars, a scripted cursor, loops, the React kit and its film gate, because these are whole app screens. No fresh-eye reviewer was used: the author looked at the frames, which the skill says is weaker. Findings and fixes are in `REHEARSAL.md`; frames are in `frames/`.

## Tweaks carried by every board

Every board, including the two shell components, declares the same Tweaks with the same names and defaults:

| Tweak | Editor | Default | Options |
| --- | --- | --- | --- |
| `accent` | colour | `#0b7285` | `#0b7285`, `#1864ab`, `#2b7a3e`, `#a61e4d`, `#b35309` |
| `dark` | boolean | `false` | |
| `motion` | enum | `expressive` | `off`, `calm`, `standard`, `expressive` |
| `firmware` | enum | `merlin` | `merlin`, `stock` |
| `role` | enum | `owner` | `owner`, `operator`, `viewer` |
| `record` | enum | `peace` | `peace`, `settling`, `war` (not on the navigation component) |
| `lang` | enum | `en` | `en`, `yue`, `both` |
| `stage` | enum | `ready` | `loading`, `empty`, `ready`, `success`, `failure` |

`stage` is on 85 of the 117 screen boards. It is not on the two shell components, nor on boards that preview their own states: the Unkick page, Start-up, the router add-on page, the phone menu, Navigation states, More menu, Table states, Feature inventory, Release notes, the two-key confirmation, the brother warnings, Level 4, The five levels, Made-up words, Split view, the four record boards, the World War 3 warning, Motion language, Live without redrawing and the ten newer phone boards. The shell components add their own content props: `page`, `pending` and `mode` on the navigation; `title`, `tabs`, `active`, `seg` and `policy` on the top bar.

What each Tweak does on every board:

- **accent** re-tones every colour role; all roles are derived from the one accent in `theme.css`.
- **dark** flips every surface and text role.
- **motion** `off` and `calm` still every animation and transition; `standard` keeps normal motion and removes the dramatic set; `expressive` plays everything. The operating system reduced-motion setting also stills everything. The resting frame is the designed frame: numbers show their final value, charts are fully drawn, tiles are in place.
- **firmware** changes the firmware name in the rail, top bar and heroes; Merlin-only tiles show locked with the reason on stock instead of disappearing.
- **role** `viewer` dims and disables every control that would change the router and shows a read-only strip. View-only controls (filters, the stage preview, tool pickers) stay usable.
- **record** puts the household in peace, settling or war: the strip, the allowance in the top bar and the waiting bar follow on every board; the record boards also have their own switch, which wins.
- **lang** switches every string between English, Hong Kong Cantonese and both side by side.
- **stage** `loading` shows a shimmering skeleton; `empty` shows a broken piece of the line with one action; `success` adds a banner with a burst of shapes and a drawn tick; `failure` adds a banner that shakes, pulses red and slides the reason in. Each board has its own empty, success and failure wording. A small stage switch at the foot of every desktop board, marked canvas only, does the same from inside the board.

## Motion system

Motion lives in `theme.css` as keyframes and transitions. State computed in `renderVals` sets classes and inline custom properties (`--idx`, `--p`, `left`, `top`, path data), so interacting on the canvas replays the motion.

**Dramatic motion, only where it carries meaning** (removed by `standard`, stilled by `calm` and `off`): traffic on the line; the full-screen update result, success drawn through and failure stopped; the guard and job countdowns; scanning; the two keys and the bolt; the four brother warnings and the World War 3 warning; the reboot launch; the dim sum moment; start-up.

**Normal motion, everywhere:** short staggered entrances, switch and segment springs, groups that unfold, details that rise under their row, charts that wipe in, menus that grow from their button, press feedback, focus rings. The resting frame is the designed frame.

## Interactive boards

Every board is interactive: all 3 311 handlers are wired to board state, and the generator operates each one and re-renders the board as a check. The boards with their own logic beyond the shared controls:

- **One-click modes**: opening a mode, the preview sheet with old and new values, apply, undo.
- **Mode builder**: pick a palette card, drop it on the canvas, flip its value, remove it.
- **Network map editor**: pick a device, drop it on a node; block and reserve.
- **Rule canvas**: conflict detection, enable or disable, move a rule to another lane, add, remove.
- **Paint schedules** (and every other paintable grid): paint or erase a block with two clicks, presets, live counts.
- **Priority board**: reorder kinds of traffic; move devices between levels.
- **Channel spectrum**: band, channel and width; live score and best-channel jump.
- **Ports and VLAN**: carry a network to a port; tagging per port.
- **VPN Director**: route a device to a way out.
- **Address map**: move the pool ends by clicking cells, steppers and presets.
- **Regex builder**: ready patterns and the ignore-case flag run against the sample log lines.

- **SSH action catalogue**: filter by kind, open an action, run it or be sent to the four keys.
- **Owner terminal**: one-tap commands append real-looking output; a restart is stopped; owner role only.
- **Read-only flash backup**: copy part by part; the flash strip and checksums follow.
- **Firmware upload**: five steps driven by the hero action, ending in the dim sum moment.
- **Hong Kong Dim Sum only screen**: click the screen to lift it; show it again.
- **Live mode**: flip a switch for an undo toast, or turn Live mode off and watch the change queue instead.
- **History manager**: select, compare two points, restore, per-setting trail, simulation side.
- **Four-key confirmation**: a switch, a pick, a dial and a final turn, with wrong answers handled.
- **Two-key confirmation**: key 1, hold key 2, the bolt, the exit, and a switch for the eight states.
- **Split view**: eleven states, tab search, add a screen, pin, lock, colours, reset and Undo.
- **Made-up words**: search, where he is, hide the words.
- **Level 4**: at work, hide the words, play again, back out, the four-second hold, six states.
- **The five levels**: search, with or without a regular expression.
- **Prepare for brother mad**: play each strength again, hold to continue, back out, fill the board.
- **Permanent brother record**: the area of an incident, area chips, the six ticks of the cleanliness check.
- **Full history**: seven tabs, Hide busy settings, marks that can be picked, two-point comparison, put a value back.
- **Outside address history**, **Logs**, **Recorder**: linked bars and rows, filters, masked copy, pause behind the keys.
- **Motion language** and **Live without redrawing**: play every motion; step or run the readings.
- **Reboot launch sequence**: start, launch, abort, reset.
- **Live reboot timeline**: step through the seven stages.
- **Household**: presence states and the allowed level.
- **Who's using the most**: two tabs, direction, period, slow down a device.
- **Ports and hardware**, **Firewall internals**, **Guest Pro**: pick a socket, pick a chain, design the portal with a live phone preview.
- **Kick and ban**: open the sheet from a device, choose how and for how long, kick, ban or disconnect; lift a pause; the log follows.
- **The Unkick page**: every state, and the lift.
- **Lock IP**: lock, unlock, lock to another address, select several, and turn the four keys including the tap-in-order form of key 4.
- **Saved routers**: switch router, rename, Main or Testing, remove, and the three key choices.
- **Start-up** and **Router add-on page**: loading and error; on and off, port, version.

A drag is two clicks on the canvas (pick, then place) because the canvas runtime exposes click handlers. The app should offer pointer drag and keep the two-click route as the keyboard and switch-access path.
