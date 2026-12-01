# Material Asus Router: design handoff

This folder holds the design canvas for Material Asus Router, a self-hosted web app and Windows desktop app that manages an Asus router (stock ASUS or Asuswrt-Merlin) over SSH.

- `design/canvas/project` is the canvas project: 130 boards (128 screens plus the two shared shell components), `theme.css` and `canvas.json`.
- `design/canvas/generator` writes all of it. Run `node gen.mjs` in that folder. Nothing in `project` is edited by hand.
- `HANDOFF.md` (this file) is also written by the generator, from `handoff-head.md`, the board specifications and `handoff-tail.md`.

Demo data throughout: an RT-AX86U at 198.51.100.1 on the documentation network 198.51.100.0/24, outside addresses in 203.0.113.0/24 and 192.0.2.0/24, people named Pat and Alex.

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

## Pages and boards

### The line map: the layout of every screen (page id `linemap`)

**The line map** (`LineMap.dc.html`, 1440 wide, fills, interactive)

- Shows: The whole idea on one board: the network is a transit system. Nine lines, each with a letter, a colour and a pattern; the station sign at a middle, a first, a last and a two-stop station; the departures board in six situations with every sentence of the app, worst first; the platform panels; loading as a train that moves along the stations with the real progress, and the same train stopped when the app cannot start; signing in; the phone bar. The rail on the left and the top of the page are the real shared parts.
- Try: the sign and the situations of the board, Unlock for 10 minutes, the loading slider and Show the error, the rail (open a line), Show all on the board of the page, Full map; Tweaks > lang, dark, motion standard, calm and off, role, record.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: The sign drops on its chains, the train slides to its stop, the flaps turn once, a line grows its track. Nothing repeats.
- Normal motion: Stops grow on hover.
- Stands for: design/line-map.md, which the app is being changed to in another lane.
- Still unbuilt in the real app: Design only. Our own drawing: no real operator is copied.

**Full map** (`LineMapFull.dc.html`, 1440 wide, fills, interactive)

- Shows: Every line and station on one map that opens over the page with M: nine lines leave the router as a hub, each in its colour and pattern, with interchange stations larger. The train stands at the current station; a station with waiting changes has an amber mark and one with a problem a red mark, which flash once and then hold. Search with its regex button dims the rest, a line tile shows one line, and the foot says which station is chosen.
- Try: any station, then Ride there (the train slides); the arrow keys on a focused station; search, the regex button, a line tile, Clear; Tweaks > lang both, dark, motion off.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: The lines appear from the hub once (900 ms), the train slides to a chosen station over 700 ms.
- Normal motion: Stations grow on hover and focus.
- Stands for: the full map of design/line-map.md.
- Still unbuilt in the real app: Design only. The stations are the screens of the canvas; the app draws its own from nav-model.js, which has more.

### Setup, onboarding and start-up (page id `setup`)

**Set up** (`Setup.dc.html`, 1440 wide, fills, interactive)

- Shows: First run as eight steps down the left and one task at a time on the right. The small line at the top of the task lights as far as the app can reach: this computer, the router, the radios, the internet. The step shown is the connection test with its real checks, one line each.
- Try: the steps, Test again, the two sign-in choices, Back and Next, Skip this step, Tweaks > stage empty and failure, lang, dark.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: The line reaches one stop further with every check that passes.
- Normal motion: The current step marker moves; checks arrive one after another.
- Stands for: the setup guide.
- Still unbuilt in the real app: The reach line and the step rail are design only.

**Start-up: loading and the start-up error** (`Startup.dc.html`, 390 by 844, fixed root, interactive)

- Shows: The two cards a person can see between signing in and the app being ready. The loading card: "Opening your router", a spinner, a progress bar and the count "Loading features: 120 of 182", so a slow start is visibly still moving. The start-up error card: "The app could not start", the error text in a monospace box so it can be copied into a report, and two ways out, "Clear saved settings and retry" and "Try again".
- Try: the two state buttons (Loading, Could not start); the slider under the loading card (the bar and the count follow); Try again and Clear saved settings and retry (both go back to loading from zero; the second one says what was cleared); Tweaks > motion calm (the spinner stops and the count still tells you where it is), lang, dark, accent.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: The error card shakes once when it appears.
- Normal motion: The spinner turns; the progress bar grows with a spring and shimmers; the card rises in.
- Stands for: the loading card and the start-up error card the app shows after sign-in.
- Still unbuilt in the real app: Nothing on this board is missing from the app. The slider is for the canvas only.

### Saved routers and connection keys (page id `routers`)

**Saved routers and connection keys** (`Routers.dc.html`, 390 by 844, fixed root, interactive)

- Shows: Saved routers at phone width. At the top, the badge that sits on the top bar of the whole app for as long as a Testing router is in use ("Testing router: Bench"), so a change meant for the bench is never made at home by mistake. "The router in use" card with a name field, a Main or Testing choice and Save. The list of saved routers with Main and Testing chips, "In use" on the current one, "Use this router" on the others, and remove. The second section is the key choice on the connect screen: Create a key, Make a new key (asks first) and Use a key I already have, with the refusal for a key that is protected by a passphrase.
- Try: Use this router on Home (the Testing badge leaves); switch the router in use between Main and Testing and Save (the chip and the badge follow); type a new name and Save; remove a router that is not in use; the Connection keys section: each of the three choices, Make a new key then Cancel or confirm, and the two sample key files (the one with a passphrase is refused with the reason); Tweaks > role viewer, lang, dark, stage.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: The dot on the Testing badge pulses for as long as a Testing router is in use.
- Normal motion: The badge pops in and out; the Main or Testing indicator slides; rows cascade in; option cards change shape when chosen; the question and the refusal pop in.
- Stands for: the saved routers screen, the Testing badge on the top bar and the key choices on the connect screen.
- Still unbuilt in the real app: Nothing on this board is missing from the app. The two sample key files stand in for the file chooser.

### Overview and notifications (page id `overview`)

**Overview** (`Main.dc.html`, 1440 wide, fills, interactive)

- Shows: The overview as one live line: Internet, the router, then the three radios and the wired ports, each ending at the devices on it, with real figures on every part and dashes that run faster where more is moving. Under it: traffic over ten minutes, quick switches as a ruled list, who is using the most, recent changes with undo, and one strip of router health.
- Try: click any node on the line (its details replace the row under the line and the segment lights), the quick switches (the dock rises), Unlock for 10 minutes in the slim read-only bar, More in the top bar, Tweaks > motion off and calm (the line stays readable), dark, lang, role viewer.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: The line itself: traffic runs along every segment at a speed that follows the real figure, download in teal one way and upload in coral the other.
- Normal motion: Node details fade in; list rows arrive one after another; the chart draws in.
- Stands for: the overview screen.
- Still unbuilt in the real app: The line hero, the per-segment figures and the node details were design only when this was drawn; the app lane is building the same thing.

**Notifications** (`Notifications.dc.html`, 1440 wide, fills, interactive)

- Shows: Notification centre: a hero with the unread count and a week of activity as bars, a live stack of toasts sliding in, the feed as rows with kind avatars, status chips and inline actions, per-kind switches, quiet hours as a paintable day strip and a slider for how long toasts stay.
- Try: the kind filter chips, the per-kind switches, quiet hours cells (click one, then another), the toast seconds slider, Tweaks > stage empty and failure.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Toasts fly in from the right in sequence; the unread number counts up; unread dots pulse; failure shakes the banner.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the simple toasts the app shows after an action.
- Still unbuilt in the real app: The centre, snooze, per-kind switches and quiet hours are design only.

### One-click modes (page id `modes`)

**One-click modes** (`Modes.dc.html`, 1440 wide, fills, interactive)

- Shows: Modes as a list beside the chosen mode. The list says which are on; the right side says exactly which settings change, from what to what, how much the house notices, and when it turns itself off, before anything is written.
- Try: click a mode in the list, Turn on or Turn off (the before and after swap), the schedule switch and hours, Tweaks > lang, dark, role viewer, stage failure.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: None. A mode that takes hold uses the guard and the success banner.
- Normal motion: The chosen row marker moves; before and after rows arrive in turn.
- Stands for: the modes screen.
- Still unbuilt in the real app: The list and detail layout and the schedule are design only.

**Mode builder** (`ModeBuilder.dc.html`, 1440 wide, fills, interactive)

- Shows: A builder canvas for your own mode: a palette of real router settings grouped by area on the left, a dotted canvas on the right that holds the settings in the mode as cards, each with a real switch for the value the mode will set and a remove button, plus the mode name (with a counter), icon, colour and when it turns itself off.
- Try: click a palette card (it lifts and the canvas shows a dashed drop outline), then click the canvas to drop it; flip the switch on a card; remove a card; the icon and colour buttons; Tweaks > stage failure for the conflict message.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: The picked card lifts and tilts while the canvas outline breathes; dropped cards spring in; the save action is the one filled button; a conflicting pair shakes.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the settings catalogue (each palette card is one catalogue entry).
- Still unbuilt in the real app: The builder does not exist in the app. On the canvas a drag is two clicks (pick, then drop); the app would use pointer drag with the same keyboard route.

### Devices and Lock IP (page id `devices`)

**Devices** (`Devices.dc.html`, 1440 wide, fills, interactive)

- Shows: Devices as one table that never breaks a word, beside the chosen device. The table has a filter with its own regex button, filter chips, selection boxes, connection with signal bars, address with its lock, the live rate and two row actions. The panel on the right has the name, the MAC address, the address lock and every device action.
- Try: click a device name (the panel follows), the selection boxes (the bar counts them), the filter chips, the address stepper and Lock this address, Tweaks > stage empty, dark, lang both, role viewer.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: None. This screen carries normal motion.
- Normal motion: Rows arrive one after another; the chosen row tints; the panel content fades to the new device.
- Stands for: the devices screen.
- Still unbuilt in the real app: The side panel and the selection bar are design only.

**Lock IP on the device list** (`LockIp.dc.html`, 390 by 844, fixed root, interactive)

- Shows: Lock IP on the device list at phone width. Each row has a one-tap Lock IP or Unlock IP button, the words "IP locked" as a tag beside the address (not a colour alone), an icon button to lock the device to a different address, and a Kick shortcut. Ticking rows brings up the selection bar with Lock IPs and Unlock IPs. Docked at the bottom of the list is the waiting change, written out ("Lock IP 198.51.100.103 → kitchen-speaker"), with Review. Review opens the Changes waiting section: the changes panel and the four-key confirmation. Key 4 offers "No keyboard? Tap in order:" with the buttons 3, 1, 2, which is the touch form of the key combination.
- Try: Lock IP on Living-TV (the docked line counts a second change); Unlock IP on Pat-Laptop; the pencil on a row (an address stepper opens; Lock to this address queues it); tick and untick rows, then Lock IPs or Unlock IPs in the selection bar; Review, or the Changes waiting section button; in the panel turn key 1, type kitchen-speaker for key 2, tap Press and hold for key 3, then tap 1, 2, 3 in order for key 4 (the buttons are laid out 3, 1, 2, and a wrong tap starts again); Turn all four keys; Discard; Tweaks > role viewer, stage success and failure, lang, dark.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: When all four keys are on, the Turn all four keys button gets one filled button.
- Normal motion: Rows cascade in; the selection bar and the address editor pop in; each key card turns green and its mark spins once when the key is on; tapped numbers turn green.
- Stands for: the device list with Lock IP, the pending changes panel and the four-key confirmation, as the app shows them on a phone.
- Still unbuilt in the real app: Nothing on this board is missing from the app. In the app key 3 is a real press and hold; on this board one tap stands in for it.

### Kick, ban and the public Unkick page (page id `kick`)

**Kick and ban** (`KickBan.dc.html`, 390 by 844, fixed root, interactive)

- Shows: The Kick and ban screen at phone width. A card for the person who was paused, with the link to the Unkick page. A Paused now list where each row says how the device is held, until when ("until 19:49, 30 min left"), who did it and the note, with an Unkick or Unban button. The device list, each row with its owner ("belongs to Your brother") and a Kick button. The Kick sheet: the impact line, the three ways to pause with an explanation under each, a dashed box that points to the speed limiter instead, the duration choices from 15 minutes to "Until lifted (ban)", a note for the person, and one action that reads Kick, Ban or Disconnect. A Recent log.
- Try: the three section buttons (Paused now, Devices, Recent); Unkick on Living-TV and Unban on Alex-Tablet (the row leaves and the log gains a line); Kick on Game-Console (the impact line turns into the brother warning and shakes once); in the sheet pick each way to pause (Disconnect hides the duration and renames the action), pick "Until lifted (ban)" (the action becomes Ban and the ban note appears), then Kick (the device moves to Paused now); Copy the link; Tweaks > role viewer (nothing can be kicked), motion standard (the warning stops shaking), lang, dark, stage.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: The brother warning in the Kick sheet shakes once when it appears.
- Normal motion: The sheet springs up over a scrim; rows cascade in; the section indicator slides; chips and option cards change shape when chosen; the result line pops in.
- Stands for: the Kick and ban screen in the app, including the sheet opened from the device list.
- Still unbuilt in the real app: Nothing on this board is missing from the app. The brother wording follows the household setting, which this board fixes to one name.

**The Unkick page (public, no sign-in)** (`Unkick.dc.html`, 390 by 844, fixed root, interactive)

- Shows: The public Unkick page, which needs no sign-in: the page a paused person opens on their own device. A breathing circle, "Your internet is paused", why and the note that was left, "until 19:49 (30 min left), by Pat", and one big "Unkick me" button (it reads "Unban me" for a ban). Under it, the line that says the page can only lift a pause on the device you are using now and never shows anyone else's devices. The other states are here too: not paused, the router does not know this device, and lifted ("Unkicked. You are back online.").
- Try: the five state buttons (Paused, Banned, Not paused, Unknown, Lifted); Unkick me (the circle turns into a green tick and the title changes); Check again; Tweaks > lang (the page follows the language of the browser), dark, accent, motion standard and calm (the circle stops breathing).
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: The circle breathes and sends out two slow rings while the device is paused; the green tick pops in when the pause is lifted.
- Normal motion: The card rises in; the button lifts on hover and presses in.
- Stands for: the Unkick page the app serves without sign-in, opened from the link on the Kick and ban screen.
- Still unbuilt in the real app: Nothing on this board is missing from the app. The state buttons at the top are for the canvas only.

### Wi-Fi and AiMesh (page id `wifi`)

**Wi-Fi** (`WiFi.dc.html`, 1440 wide, fills, interactive)

- Shows: Wi-Fi as one band switcher over one ruled list. The switcher shows each band with its channel, devices and airtime; the list below belongs to the chosen band. Every row has the label and one line of help on the left, one risk dot with its word (the name, hiding it, the password, the security mode and Smart Connect carry the Level 4 mark), the control right aligned in a fixed column, and the details behind the info button. On the right, the join code and the guest network.
- Try: the lock mark on the Level 4 rows (opens War prevented), Tweaks > level4 unlocked (the line under the strip counts down, with Lock now), the three bands, any control (the dock counts it), the info buttons (the detail opens under the row), show and hide the password, Guest network, Tweaks > role viewer, firmware stock, dark.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: None. The small line in the header shows the radios this screen affects.
- Normal motion: The band underline moves, details rise under their row, switches spring.
- Stands for: the Wi-Fi screen.
- Still unbuilt in the real app: The band switcher and the join code panel are design only.

**AiMesh** (`Mesh.dc.html`, 1440 wide, fills, interactive)

- Shows: The mesh as a live map: router and two nodes with backhaul links, packets flowing along healthy links and a dashed amber link for the weak one; a tile per node with a backhaul quality gauge, uplink type as segmented buttons and its clients; roaming assistant threshold as a slider.
- Try: the uplink buttons and switches on a node tile, the roaming slider, Restart node, Remove node (it carries the Level 4 mark and opens the warning), Tweaks > stage empty and failure, firmware, role viewer.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Packets flow along backhaul links; link lines draw in and nodes pop in order; quality gauges draw; the weak link is a moving dashed line; failure shakes.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the AiMesh domain in the catalogue (node list is read from the router).
- Still unbuilt in the real app: Topology map, backhaul quality, per-node clients and node actions are design only.

### Internet, local network, ports, traffic priority (page id `network`)

**Internet** (`Network.dc.html`, 1440 wide, fills, interactive)

- Shows: The internet side: a hero with the public address and a live latency line, connection type as large segmented buttons, DNS as resolver cards with a privacy switch, a world path from router to provider to the internet with moving packets, dynamic DNS and the WAN details as real controls.
- Try: the connection type buttons, the DNS privacy switch and resolver picker, MTU slider, dynamic DNS switch (the dock counts the changes and Apply runs under the guard), Tweaks > stage success and failure.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: The latency line draws in with a sweep; packets travel the path from router to the internet; the public address chip pulses while live; guard success bursts and failure shakes.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the internet domain in the catalogue: connection type, DNS servers, DNS privacy, MTU, dynamic DNS.
- Still unbuilt in the real app: Latency history, the path picture and resolver speed comparison are design only.

**Local network** (`Lan.dc.html`, 1440 wide, fills, interactive)

- Shows: The local network without a single typed address: the router address as a four-part picker with a stepper, the prefix as a stepper beside a network-and-host bar, the DHCP pool as a miniature address map, reservations as device rows with address steppers, and port forwards as rows with port chips and switches.
- Try: the last-octet stepper and prefix stepper (the bar moves), lease slider, reservation switches, port presets, forward switches, Tweaks > stage success and failure (changing the router address runs under the guard).
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Hero number counts up over the lead panel; the mini address map cells pop in as a wave; the network bar slides with a spring; guard outcomes burst or shake.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the local network and port forwarding domains: router address, mask, DHCP start and end, lease time, reservations, forwards.
- Still unbuilt in the real app: The pickers and mini map are design; the app has a plain IPv4 field. The full editors are the Address map and Rule canvas boards.

**Traffic priority** (`Qos.dc.html`, 1440 wide, fills, interactive)

- Shows: Who is using the line right now as a stacked live picture: a hero with total throughput, a stream per kind of traffic, a gauge for how full the line is, the mode as segmented buttons, the line speeds as sliders, and the busiest devices with a priority control on every row.
- Try: the mode buttons, line sliders, the High/Normal/Low buttons on each device, the game boost switch, then Apply in the dock; Open the priority board for the ordered editor.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: The throughput number counts up; two traffic lines draw in with a sweep; the line gauge draws; bars grow in sequence.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: traffic priority (QoS) in the catalogue: mode, upload and download bandwidth.
- Still unbuilt in the real app: Live per-kind streams and waiting-time measurements are design only.

### Firewall, parental controls, VPN (page id `security`)

**Security overview** (`Security.dc.html`, 1440 wide, fills, interactive)

- Shows: One security picture: a score ring in the hero, the three open findings as large cards with a one-switch fix each, blocked knocks on a world-hours heat map, and summaries of firewall, parental controls and VPN that link to their own boards.
- Try: flip the fix switches on the finding cards (each joins the dock), Fix all three, Tweaks > stage success and failure, firmware, role viewer.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: The score ring draws and its number counts up; finding cards arrive staggered; the worst finding has a pulsing chip; Fix all is the one filled button; success bursts.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: firewall, WPS, remote access and VPN server switches in the catalogue, read together.
- Still unbuilt in the real app: The score, findings and blocked-knock heat map are design only.

**Firewall** (`Firewall.dc.html`, 1440 wide, fills, interactive)

- Shows: The firewall as a shield, not a settings list: a hero with knocks blocked today and a live strike chart, big switch tiles for the four protections, the open doors as port chips with switches, and a blocked-address list with a block-range picker.
- Try: the protection switches, the door switches, the block length buttons and prefix stepper, Tweaks > stage empty (firewall off) and failure.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: The blocked count counts up; a strike chart draws in; the shield shape changes behind the hero; failure shakes with the bad address as the reason.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the firewall domain: firewall on/off, DoS protection, respond to ping, logged packets.
- Still unbuilt in the real app: Live blocked chart, the address block list with ranges and the outside port test are design only. The lane editor is the Rule canvas board.

**Parental controls** (`Parental.dc.html`, 1440 wide, fills, interactive)

- Shows: Family time as people, not rules: a hero with today's remaining time as a big number and ring, one card per person with their devices, a pause switch and a daily limit slider, the week painted on a grid, and content filters as chips.
- Try: Pause on a person card, the daily limit slider, paint the week (click one cell then another), the filter chips, Add 30 minutes, Tweaks > stage failure, role viewer.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: The remaining-minutes number counts up inside a rotating progress ring; person cards arrive staggered; painted cells pop; failure shakes.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: parental controls in the catalogue: time scheduling per device (MULTIFILTER keys).
- Still unbuilt in the real app: People grouping, daily limits, bonus time and content filter chips are design only; the full paint editor is the Paint schedules board.

**VPN** (`Vpn.dc.html`, 1440 wide, fills, interactive)

- Shows: VPN both ways: a hero with connected peers and a tunnel throughput line inside a rotating ring, the WireGuard and OpenVPN servers as tiles with switches and port pickers, peers as rows with a QR card, and client tunnels with health gauges.
- Try: server switches, the port presets and stepper, peer switches, the kill switch; on stock firmware WireGuard shows the reason it is unavailable on this model instead of disappearing.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: A progress ring rotates around the peer count; the tunnel line draws in; the QR pattern assembles cell by cell; success bursts when a peer is added.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the VPN domain: OpenVPN and WireGuard server switches and ports.
- Still unbuilt in the real app: Peer management with QR, client tunnel health and throughput are design only. Per-device routing is the VPN Director board.

### Visual editors (page id `editors`)

**Editor: drag-and-drop network map** (`MapEditor.dc.html`, 1440 wide, fills, interactive)

- Shows: A drag-and-drop map of the real network: the router and two AiMesh nodes with backhaul quality on the links, every device as a round tile hanging from the node it uses, packets moving along live links, and a side panel for the picked device (rename, reserve, block, bind to a node).
- Try: click a device (it lifts), then click another node: the device glides across, its link redraws and a pending change appears; flip Block (its link goes dashed and packets stop) and Reserve; Tweaks > role viewer, stage, motion calm.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Packets flow along every live link; a moved device glides to its new node with a spring while its link redraws; drop targets breathe while a device is held; the weak backhaul is a dashed amber line.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the devices list, DHCP reservations, MAC filter and the AiMesh node list, shown as one picture.
- Still unbuilt in the real app: The map editor is design only. Drag is pick-then-place on the canvas.

**Editor: firewall and port-forward rule canvas** (`RuleCanvas.dc.html`, 1440 wide, fills, interactive)

- Shows: A rule canvas with a lane per destination (the router itself and each device). Every rule is a card with its port as a chip, a protocol tag and a real on/off switch. Two rules that claim the same outside port are outlined in red, shake once and are counted in the hero.
- Try: two rules clash on TCP 443 when the board opens: switch one off and the red outline and the count clear; click a card to pick it, then click another lane to move the rule to that device; build a new rule with the port picker, protocol and device picker, then Add rule; remove a card.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Packets stream along the internet-to-router-to-device bar; clashing cards shake with a red outline; picked cards lift while the other lanes breathe as drop targets; the conflict count is a pulsing chip.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the port forwarding list and firewall switches in the catalogue.
- Still unbuilt in the real app: The lane canvas, conflict detection and outside port test are design only.

**Editor: paint-to-schedule grids** (`SchedulePaint.dc.html`, 1440 wide, fills, interactive)

- Shows: Two week grids you paint instead of filling in: internet hours for a child's device and the hours the Wi-Fi radios stay on. Each has a paint or erase brush, presets, a live count of painted hours and a device or band picker.
- Try: click one cell, then another: the whole block between them is painted; switch the brush to Erase and do it again; the presets (School nights, Weekends, Always); pick another device; the dock shows the pending change.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Painted cells pop in with a spring; the block anchor pulses as a ring; the allowed-hours number counts up; failure shakes and explains the wrong clock.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the parental time schedule and the wireless schedule in the catalogue.
- Still unbuilt in the real app: The paint grids are design only; the app shows these as plain values. Drag-painting becomes click-then-click on the canvas.

**Editor: drag-to-order traffic priority board** (`PriorityBoard.dc.html`, 1440 wide, fills, interactive)

- Shows: A drag-to-order board: seven kinds of traffic as ranked cards, each showing the share of the line it is guaranteed, with up and down buttons; below it, four priority lanes that hold the devices; and line speed limits as sliders.
- Try: the up and down arrows on a card (cards trade places, shares re-flow); click a card grip then another card to move it there; click a device, then a lane, to change its level; the upload and download sliders.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Share bars grow from the left and re-flow when the order changes; the picked card lifts and tilts; the first-place badge is the marked step; drop targets breathe.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: traffic priority (QoS) settings in the catalogue: mode, order, bandwidth.
- Still unbuilt in the real app: The ordered board and per-device lanes are design only; the app shows these as selects.

**Editor: Wi-Fi channel spectrum** (`Spectrum.dc.html`, 1440 wide, fills, interactive)

- Shows: The air around the house as a spectrum: every neighbouring network is a grey bell curve at its channel, yours is a bright curve you move by picking a channel and a width. A live score says how crowded your position is and one button jumps to the quietest channel.
- Try: click the channel buttons: your curve slides and the score recomputes; change the width (the curve widens and swallows more neighbours); switch band; Move to the quietest channel; Tweaks > stage failure for the radar message.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: A radar sweeps while scanning; neighbour curves grow up from the floor in sequence; your curve slides between channels with a spring and breathes; the score number counts.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: channel and channel width for each band in the catalogue.
- Still unbuilt in the real app: The neighbour scan and the spectrum view are design only. Dragging the curve becomes picking a channel on the canvas.

**Editor: VLAN and IPTV port canvas** (`PortCanvas.dc.html`, 1440 wide, fills, interactive)

- Shows: The back of the router drawn as a panel of real jacks. Each port glows in the colour of the network it carries. Pick a network card, then click a port to carry it there. A row per port has a real switch for tagged or untagged, and a provider profile fills the panel in one go.
- Try: pick the IPTV card, click LAN 3 (its jack changes colour and the pending dock rises); flip Tagged on a port row; the provider profile buttons; Tweaks > stage failure (the guard refuses to cut this computer off).
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Port lamps pulse in their network colour; the picked network card lifts while free ports breathe as drop targets; jacks rise on hover; failure shakes with the lock-out reason.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the IPTV, LAN port and VLAN settings (switch_wantag, switch_stb_x and related keys).
- Still unbuilt in the real app: The back-panel canvas and profile presets are design only.

**Editor: VPN Director routing canvas** (`VpnDirector.dc.html`, 1440 wide, fills, interactive)

- Shows: Devices on the left, three ways out on the right (the plain internet and two VPN tunnels). A coloured stream with moving packets runs from every device to the way out it uses. Pick a device, then click a destination: its stream bends over to the new one.
- Try: click a device card, then a destination: the stream re-routes and recolours; the kill switch and tunnel switches; Tweaks > firmware stock (the whole canvas shows locked with the reason, because VPN Director is Merlin only), stage failure.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Packets flow along every route in the colour of its exit; a re-routed stream redraws; the held device lifts while destinations breathe; the tunnel health rings rotate.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: VPN Director policy rules on Asuswrt-Merlin (vpndirector_rulelist) and the VPN client switches.
- Still unbuilt in the real app: The routing canvas and leak test are design only.

**Editor: DHCP address-space map** (`DhcpMap.dc.html`, 1440 wide, fills, interactive)

- Shows: The whole 198.51.100.0/24 subnet as a grid of 256 cells, coloured by what each address is: the router, reserved, leased now, free inside the pool, free outside it. The pool is the tinted band; its two ends are the ringed cells.
- Try: click any cell: the nearer end of the pool jumps there, the band, the free count and the fill gauge follow; the start and end steppers; the three presets; shrink the pool until a reservation falls outside and the warning chip appears.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: All 256 cells pop in as a wave; pool edges are pulsing rings; the fill gauge redraws and the free number counts; the router cell is a round.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: DHCP start, DHCP end, lease time and the reservation list (dhcp_start, dhcp_end, dhcp_staticlist).
- Still unbuilt in the real app: The address map is design only. Dragging a pool edge becomes clicking a cell.

### USB and storage (page id `storage`)

**USB and storage** (`Storage.dc.html`, 1440 wide, fills, interactive)

- Shows: Storage as a picture of the drive: a hero ring with how full it is, the kinds of files as a stacked bar and tiles, sharing services as switch tiles, people with access as rows with read or write buttons, and drive health with a temperature line.
- Try: Eject (success) and try again with Tweaks > stage failure (busy), the sharing switches, the per-person access buttons, the sleep slider, Tweaks > stage empty.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: The used-space ring draws and its number counts up; the stacked usage bar grows; the drive lamp pulses while a transfer is live; success bursts on a clean eject; failure shakes when the drive is busy.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the USB domain: file sharing (Samba), FTP, media server switches.
- Still unbuilt in the real app: Usage breakdown by kind, per-person access, health and eject are design only.

### Logs, network tools, router tools, scheduled jobs (page id `tools`)

**Logs and tools** (`Tools.dc.html`, 1440 wide, fills, interactive)

- Shows: The router's own tools as an instrument panel: a target picker with presets, a ping panel with a live latency line and a big average, a hop-by-hop trace drawn as a path with packets, and the live log as a terminal with level chips and a regex-builder button.
- Try: the tool buttons, target device picker, count stepper, the level chips on the log, Tweaks > stage success and failure, role viewer (tools still run, they do not change the router).
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: The ping line draws in and its newest point pulses; packets run along the trace path; log lines arrive one by one with a blinking cursor; failure shakes.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the app tools screen (ping, traceroute and name lookup run on the router) and the logs screen.
- Still unbuilt in the real app: Live latency line, the drawn trace path and live log streaming are design only.

**Speed lab** (`SpeedLab.dc.html`, 1440 wide, fills, interactive)

- Shows: A speed test that feels like an instrument: a huge dial with a counting number in the hero, phases as a pipeline (latency, download, upload), the run drawn live, history as bars against the plan you pay for, and a schedule with a painted strip for when tests may run.
- Try: Start (success), the server picker, the plan slider (the "of plan" figure is against it), the schedule cells, Tweaks > stage loading, success and failure.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: The dial sweeps up as the number counts; the current phase badge is the marked step with a shimmering connector; the run line draws with a sweep; Start is the one filled button; success bursts.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: nothing yet in the app; the router has a built-in speed test command this would call.
- Still unbuilt in the real app: The whole board is design only.

**Router utilities** (`Utilities.dc.html`, 1440 wide, fills, interactive)

- Shows: Everyday router jobs as big tappable tiles rather than a menu: restart Wi-Fi, wake a sleeping device, share the Wi-Fi as a QR card, find a device by blinking the router lights, night mode for the lights on a painted strip, and a password generator with strength.
- Try: the device picker and Wake, the QR band buttons, lights switch and brightness slider, night-mode cells, password length slider and character chips, Tweaks > stage success and failure.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Tiles arrive staggered and tilt on hover; the QR assembles cell by cell; a wake ring pulses out from the picked device; success bursts.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: wake-on-LAN and the LED switch exist as router commands and catalogue entries; the rest are composed from existing settings.
- Still unbuilt in the real app: QR sharing, the generator and night mode strip are design only.

**Scheduled jobs** (`Jobs.dc.html`, 1440 wide, fills, interactive)

- Shows: Scheduled jobs on a 24-hour ring and a week grid instead of a table of timer expressions: a hero with the next job counting down, each job as a row with a real switch and a run-now button, the week as a painted grid, and the last runs as a bar strip.
- Try: job switches, Run now, paint the weekly restart window, the hour stepper, Tweaks > firmware stock (custom scripts lock with the reason), stage failure for a collision.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: A progress ring rotates round the countdown, which really counts down; run bars grow in order; a colliding pair shakes.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the read-only scheduled jobs table the app shows from the router.
- Still unbuilt in the real app: Creating and editing jobs, the ring and run history are design only.

### Firmware, system, maintenance, backup, advanced, Merlin (page id `router`)

**Firmware** (`Firmware.dc.html`, 1440 wide, fills, interactive)

- Shows: A firmware update you can watch: a hero with the installed and the offered build, the update as a six-step pipeline with a progress bar and a countdown ring, what changes as chips, the safety net (automatic backup, checksum, what happens if power fails) and build history as a timeline.
- Try: Update now (success burst) and Tweaks > stage failure (checksum refusal), the update channel buttons, the automatic backup switch, firmware stock (the offered build and channel names change).
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: The current pipeline step is the marked step with a shimmering connector; the progress bar shimmers; a progress ring marks the minutes remaining; Update now is the one filled button; success bursts and failure shakes.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the firmware domain: installed version and the check-for-update command.
- Still unbuilt in the real app: In-app flashing, checksum verification, the pipeline and release notes are design only.

**System** (`System.dc.html`, 1440 wide, fills, interactive)

- Shows: The router as a machine: a hero with uptime and three live gauges (processor, memory, temperature), a 24-hour load chart, the clock and time zone as pickers, how the router can be reached (SSH, web page, from outside) as switch tiles with port pickers, and maintenance actions that open the takeover.
- Try: the access switches (turning SSH off is refused: Tweaks > stage failure), port presets, time zone buttons, the restart action (goes to the takeover board), role operator and viewer.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Three gauges draw in and their numbers count up; the load line draws with a sweep; the uptime number counts; failure shakes with the lock-out reason.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the system and maintenance domains: time zone, NTP server, SSH, web access, restart and factory reset actions.
- Still unbuilt in the real app: Live gauges and load history are design only.

**Backup and restore** (`Backup.dc.html`, 1440 wide, fills, interactive)

- Shows: Backups as a timeline of snapshots: a hero with how fresh the newest one is, each backup as a card with size, setting count and a restore button, a compare view listing exactly which settings differ from now, the nightly schedule, where copies go and the password that encrypts them.
- Try: Back up now (success), Restore on an older snapshot (opens the diff), the destination switches, the keep-count slider, Tweaks > stage failure (wrong model refused), role operator (restore is owner only).
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: The age number counts up over the lead panel; snapshot cards cascade in; diff rows slide in one after another; Back up now is the one filled button; success bursts; failure shakes.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the backup domain: save and restore the router settings file.
- Still unbuilt in the real app: Encrypted archive, snapshots timeline, compare view and off-router destinations are design only.

**Advanced** (`Advanced.dc.html`, 1440 wide, fills, interactive)

- Shows: Every remaining router value without looking like a spreadsheet: a hero with how many values exist and how many you changed, areas as a heat map of where the changes are, values as rows with the readable label first and the raw key second, each with the right control for its type, and Merlin extras as lockable tiles.
- Try: the area chips, the controls on each row (switch, stepper, segmented), Show secrets (owner only), Tweaks > firmware stock (Merlin extras lock with the reason), role operator and viewer, stage failure.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Counts count up; heat cells pop in as a wave; rows cascade; failure shakes with the allowed range.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the app advanced table (every nvram value, catalogue label first, secrets masked).
- Still unbuilt in the real app: Typed controls per row, the change heat map and Merlin add-on management are design only.

### Change history, write stages, takeovers, exports (page id `changes`)

**Change history** (`Changes.dc.html`, 1440 wide, fills, interactive)

- Shows: Waiting changes first, as before and after rows with the guard named and one Apply button. Then the history as one vertical line by day, beside the chosen change with both values, who made it, how it was verified and the undo. A permanent change carries the Level 4 mark and says what its undo does not bring back.
- Try: click a change in the line, Undo, the waiting rows, Apply under guard, the filter, Tweaks > stage failure (an undo that would overwrite someone), dark, lang.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: None on this board; the guard countdown is on Connection guard.
- Normal motion: The chosen marker moves along the line; details fade.
- Stands for: the change history screen.
- Still unbuilt in the real app: The line layout and the side detail are design only.

**Takeovers: connection-loss guard and two-key confirmation** (`Takeover.dc.html`, 1440 wide, fills, interactive)

- Shows: The moment a risky change is live: a full-width guard with a real countdown inside a rotating progress ring, one large "I am still connected" action, what will be restored if time runs out, the live reconnect signal, and below it the two-key confirmation used for destructive actions (factory reset, firmware), where both keys must be turned.
- Try: I am still connected (success burst), Roll back now, Tweaks > stage failure (time ran out), the two key switches (the destructive button only arms when both are on), role operator (the second key is owner only).
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: A progress ring rotates round a number that really counts down from 60; the confirm action is the one filled button; the reconnect line draws; success bursts shapes with a tick; failure shakes with a red pulse and the reason slides in.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the connection-loss guard for network changes and the two-key super confirmation for destructive actions; both exist in the app.
- Still unbuilt in the real app: The reconnect signal line and the progress ring are design; the logic exists.

**Records and exports** (`Records.dc.html`, 1440 wide, fills, interactive)

- Shows: Exports as something you assemble: pick what goes in (toggle chips), the format (large segmented tiles), the date range on a painted month strip, see a live page preview with the size, and below it the audit trail of who exported what.
- Try: the content chips and format buttons, paint the day range, Include secrets (owner only, off by default), Build export (success), Tweaks > stage failure.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: The page preview sheets fan in; the size number counts up; Build is the one filled button; success bursts.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: change history and the device list, which the app can already show; export formats are the app-wide requirement.
- Still unbuilt in the real app: All exports (PDF, CSV, JSON, Markdown), the preview and the audit trail are design only.

### Settings, tabs, appearance, language, modes, locks, regex, updates (page id `app`)

**Settings** (`Settings.dc.html`, 1440 wide, fills, interactive)

- Shows: App settings as one ruled list with an index. The index jumps; the filter has its own regex button. Every row is label and help on the left, control on the right in one column, details behind the info button. No cards.
- Try: the index, the filter and its regex button, every control, the info buttons, Tweaks > dark, lang both, role viewer.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: None.
- Normal motion: Details rise under their row; the index marker moves.
- Stands for: the feature settings and settings screens.
- Still unbuilt in the real app: The single list is design only; the app spreads these over several panels.

**Tabs and new tab** (`Tabs.dc.html`, 1440 wide, fills, interactive)

- Shows: The New tab catalogue: every destination in the nine task groups with its icon, a filter with its regex button, and Open every tab. Beside the groups of open tabs with their colours, pins and close buttons, and the four places tabs can live, drawn as small plans.
- Try: the four positions, the group colours, pin and close, the filter, Open every tab, Tweaks > firmware stock, lang both, dark.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: None.
- Normal motion: The position outline moves; rows tint on hover.
- Stands for: the tab strip and the new tab dialog.
- Still unbuilt in the real app: One navigation whose rows are the tabs, coloured groups and the drawn positions were design only when this was drawn; several screens side by side are on Split view.

**Appearance** (`Appearance.dc.html`, 1440 wide, fills, interactive)

- Shows: The look, edited live: accent as large swatches, light or dark, corner shape and density as segmented buttons, type size as a slider, a preview that uses the same components as the app, and the motion editor with a profile, a global speed and a duration, delay and distance slider per kind of motion.
- Try: accent swatches here mirror Tweaks > accent (change the Tweak to re-tone the whole board), the profile buttons, the per-kind switches and sliders, the speed slider; set Tweaks > motion to calm to see the editor say that reduced motion wins.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Every preview shape changes; the sample card replays its entrance; the hero shape cycles round, round, round; a border rotates on the Apply profile action. With motion calm all of it stills and a notice explains why.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the light and dark theme choice in the app.
- Still unbuilt in the real app: Accent choice, shape, density, type size and the whole motion editor are design only.

**Language and wording** (`Language.dc.html`, 1440 wide, fills, interactive)

- Shows: Language as a live comparison: three large cards (English, Cantonese, both side by side) with the same sample screen in each, a tone slider from plain to playful with a live sample sentence, number and time formats as segmented buttons, and a drop zone for a personal wording file that stays on this computer.
- Try: the three language cards (they mirror Tweaks > lang: change the Tweak to translate the whole board), the tone slider, format buttons, the wording file switches, Tweaks > stage success and failure.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Language cards arrive staggered and tilt on hover; the picked card has a rotating ring; the drop zone outline breathes; success bursts when a wording file loads.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the English and Cantonese labels every catalogue entry already carries.
- Still unbuilt in the real app: Both-at-once mode, tone levels and the personal wording file are design only.

**App modes** (`Focus.dc.html`, 1440 wide, fills, interactive)

- Shows: Ways to run the app itself (not the router): Simple, Expert, Low stimulation, School and Presentation as large mode cards with what each one hides or shows, a before-and-after strip of the same screen in two modes, and switches for what a mode does.
- Try: pick a mode card, the detail switches per mode, the timer stepper for School mode, Tweaks > motion calm (Low stimulation implies it), role viewer.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Mode cards arrive staggered, tilt and round on hover and the picked one grows a coloured ring with a dashed line; with Low stimulation picked the board says motion is off.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: nothing yet; the app has one layout.
- Still unbuilt in the real app: All five app modes are design only. Router bundles are the separate One-click modes board.

**Locks and permissions** (`Locks.dc.html`, 1440 wide, fills, interactive)

- Shows: Who can do what, as a picture: a hero with the lock state and idle timer in a ring, the three roles against every area as a paintable permission grid, per-area locks as switch tiles, signed-in sessions as rows with a sign-out button, and what always needs two keys.
- Try: paint the permission grid (click a cell, then another), the idle slider, area lock switches, Sign out on a session, Lock now (success), Tweaks > role operator and viewer, stage failure.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: A progress ring rotates round the idle countdown; permission cells pop as they are painted; failure shakes the banner with the tries left.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the owner account, encrypted secrets and two-key confirmation that exist today.
- Still unbuilt in the real app: App lock, operator and viewer roles, the permission grid, per-area locks and sessions are design only.

**Regex builder** (`Regex.dc.html`, 1440 wide, fills, interactive)

- Shows: A pattern you build from pieces: the pattern is a row of coloured token chips, each explained in words underneath; a library of ready patterns as segmented buttons; flags as toggle chips; and a live test against real router log lines with every match highlighted and counted.
- Try: the pattern buttons (tokens, explanation and highlighted matches all change, computed live), the Ignore case flag, Tweaks > lang, dark. The search bars on other boards open this builder.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Token chips cascade in; matched text is a highlighted pill that pops; the match count counts; log lines arrive one by one.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: plain search on the app logs screen.
- Still unbuilt in the real app: The builder is design only and is far from full parity with a dedicated regex tool: no token editing by hand, no replace, no flavours other than JavaScript, no debugger, no library saving.

**App updates** (`Updates.dc.html`, 1440 wide, fills, interactive)

- Shows: App updates you can see coming: a hero for a build that is being made right now (Update coming soon) with its number, a pipeline of build stages each with its own state, start time and elapsed time, a labelled estimate, what the build will contain, and when it becomes an ordinary offer.
- Try: Tweaks > stage (loading, empty = up to date, success = updated, failure = checksum), the channel buttons, the install-when buttons, role viewer.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: The current build stage is the marked step with a shimmering connector; the progress bar shimmers; a progress ring marks the estimate; success bursts; failure shakes.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the app version shown in settings.
- Still unbuilt in the real app: Self-update, Update coming soon with live build stages and update history are design only.

### App updates, results and release notes (page id `updates`)

**App updates** (`AppUpdate.dc.html`, 1440 wide, fills, interactive)

- Shows: An update drawn as a line of four stops, Download, Start it, Wait for an answer, Switch over, with both versions named. The line fills as each stop finishes; a stop that fails turns red and says what was put back. Below: the release notes of the new build, night updates and recent updates.
- Try: Update now, then "Canvas only: finish this stop" four times, or "Canvas only: no answer" to see it put back; the night switch and hour; Tweaks > stage success, failure and empty, role operator (only the owner updates), dark.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: The line fills stop by stop; the failing stop shakes once. The full-screen result is on Update takeover.
- Normal motion: Stop marks fill; rows arrive in turn.
- Stands for: the app updates screen and the updater service.
- Still unbuilt in the real app: The line of stops, the rendered notes and the night hour are design only.

**Update takeover** (`StatusTakeover.dc.html`, 1440 wide, fills, interactive)

- Shows: The result of an update taking over the whole screen. Success: the line draws all the way through and the exact values stand under it, what, where, exit code, time taken. Failure: the line stops where it broke, with the failing command, the exit code, the last real lines and the ways out. Success closes by itself after a few seconds; failure stays until it is dismissed.
- Try: Close, then the two preview buttons behind it; Tweaks > stage failure, motion off (the still frame says it all), lang, dark.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default success).
- Dramatic motion: Success draws the line through; failure stops it, shakes the headline once and turns the ground red.
- Normal motion: Facts arrive in turn.
- Stands for: the update and installation results.
- Still unbuilt in the real app: The takeover is design only for updates.

**Release notes** (`ReleaseNotes.dc.html`, 1440 wide, fills, interactive)

- Shows: Release notes written in Markdown, rendered as a page to read: headings, lists, a table, code, a quote and a checklist in the app type scale, 72 characters wide. Source shows the same text unrendered, so nothing is hidden.
- Try: Rendered or Source, the versions on the left, Tweaks > lang both, dark.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: None.
- Normal motion: The chosen version marker moves.
- Stands for: the changelog and the update screen.
- Still unbuilt in the real app: Rendered Markdown is design only; the app shows plain text.

### Navigation, the More menu and split view (page id `navigation`)

**Navigation states** (`Navigation.dc.html`, 1440 wide, fills, interactive)

- Shows: The one navigation in its three states, side by side: expanded at 264 px with the current group open, collapsed to 72 px of icons, and the tabs docked on top while the left bar keeps the same nine groups. The rows are the workspace tabs.
- Try: in the expanded state type in the filter and flip the regex button, fold and open groups, the collapse button at the foot; the dock buttons under the third state; Tweaks > accent, dark (the bar stays dark), firmware stock, lang both.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: None.
- Normal motion: Groups unfold; the current marker grows; the dock switches place.
- Stands for: the left navigation and the tab strip.
- Still unbuilt in the real app: One navigation for both was design only when this was drawn.

**More menu** (`MoreMenu.dc.html`, 1440 wide, fills, interactive)

- Shows: Everything that used to be a second row of icons, in one menu: accessibility, appearance picker, floating traffic, locks, sounds, language, theme and the command palette, each with its present value. Beside it the command palette and the floating traffic window it opens.
- Try: the rows with a value (they change in place), the palette filter and its regex button, the floating window switch, More in the top bar (the same menu opens there), Tweaks > lang both, dark.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: None.
- Normal motion: The menu grows from its button; rows tint.
- Stands for: the top bar icons.
- Still unbuilt in the real app: The single More menu was design only when this was drawn.

**Split view** (`SplitView.dc.html`, 1440 wide, fills, interactive)

- Shows: Several screens of the app side by side. Each panel is one real screen without its side bar and top bar, hosted by dockview and drawn with the theme of the app. Over the panels: the tab search with its regular-expression button, the name of the layout with when it was saved and for whom, Add a screen and Reset layout. Tabs carry icon, name and a Close in words; a pin, a lock and a named coloured group show on the tab. Eleven states: the saved layout (Overview, devices, logs), a rearranged one with a floating group and a named group, a tab being dragged over a drop target, a maximised panel, the tab menu with its shortcuts, Add a screen, Reset layout, reset with Undo, a saved layout that could not be loaded, loading and empty.
- Try: the state buttons at the foot; the tab search (log, or ^(over|log) with the regex button); Add a screen, search in it and pick one; in the tab menu Pin, Lock and the colours; Maximise and Float on a group; Reset layout, then Undo; Tweaks > dark, accent, lang both, motion off, role viewer.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: None.
- Normal motion: A tab arrives from below and its line grows; panels glide to their place in 450 ms when the layout changes; a sash glows under the pointer and while a tab is dragged; the drop target fills from its edge; the floating group lifts in.
- Stands for: the Split view screen that is being built on dockview.
- Still unbuilt in the real app: Drawn while the app work was going on; not evidence about it. Names of the shortcuts (Alt+Shift and a letter) are proposals. Dragging, the sashes and the context menu are drawn, not operated; a drag on the canvas is the state button.

### Table states (page id `tables`)

**Table states** (`TableStates.dc.html`, 1440 wide, fills, interactive)

- Shows: One table in every state: ready, loading, nothing found, could not read, some rows chosen. And the same rows at 360 px, where each row becomes a stacked list item. No word is ever broken: a long name ends in an ellipsis and the full name is in the tooltip.
- Try: the state switch, the selection boxes, Tweaks > lang both (long labels), dark.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: None.
- Normal motion: Loading rows shimmer; the selection bar rises.
- Stands for: every table in the app.
- Still unbuilt in the real app: The stacked phone rows are design only.

### Feature inventory and data folders (page id `inventory`)

**Feature inventory** (`FeatureInventory.dc.html`, 1440 wide, fills, interactive)

- Shows: Every required feature on one screen with its true state, finished, partial or not built, and for anything short of finished, exactly what is missing. The total on top is the sum of the list, drawn as one bar.
- Try: the state filter chips, the filter and its regex button, Tweaks > lang both, dark.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: None.
- Normal motion: The bar grows; rows arrive in turn.
- Stands for: the completeness inventory. The states on this board are sample data, not a report about the app.
- Still unbuilt in the real app: The screen is design only.

**Data folders** (`DataFolders.dc.html`, 1440 wide, fills, interactive)

- Shows: Where the app keeps its data and its saves, how big each is, and their history. The container paths are fixed, so the screen says plainly how to move them: in the deployment, with the exact lines to change. History is a line of recorded points with restore.
- Try: the history switch, Restore on a point, Copy on the lines to change, the keep-for stepper, Tweaks > stage failure (read-only mount), lang both, dark.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: None.
- Normal motion: Points appear along the line.
- Stands for: the data volume of the Docker-hosted app.
- Still unbuilt in the real app: All of it is design only: the app shows no data location and keeps no history of the folder.

### Toolbox and server manager (page id `toolbox`)

**Toolbox** (`Toolbox.dc.html`, 1440 wide, fills, interactive)

- Shows: Network helpers that need no router: a subnet calculator driven by a prefix stepper with a network-and-host bar and counts, a QR maker, a MAC vendor lookup with a device picker, a port reference as chips, a unit converter with sliders and a signal-strength guide as a gauge.
- Try: the prefix stepper (bar and counts follow), the last-octet stepper, the port preset chips, the converter slider, the signal slider, Tweaks > lang, dark.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Tool tiles arrive staggered and tilt on hover; the QR assembles; the bar slides with a spring; the gauge redraws.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: nothing yet; these are app-side tools that do not talk to the router.
- Still unbuilt in the real app: The whole toolbox is design only.

**Minecraft server manager** (`ServerManager.dc.html`, 1440 wide, fills, interactive)

- Shows: A Minecraft server creator and manager that sits naturally in a router app, because a server needs a reserved address and a port forward: server cards with players and memory gauges, a create flow as pickers (edition, version, flavour, target), the four run targets as large cards, a live console and the router wiring it needs.
- Try: the edition and flavour buttons, version stepper, target cards, memory slider, Start (success), Tweaks > stage failure (out of memory), role operator.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Player and memory gauges draw; console lines arrive one by one with a blinking cursor; the start action is the one filled button; success bursts; failure shakes with the reason.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: nothing yet. The router side (reserve an address, forward a port) already exists in the write path.
- Still unbuilt in the real app: The whole server manager is design only: version discovery, plugin install and the four targets (local process, local Docker, SSH process, SSH Docker).

### Deploy assistant and instances (page id `deploy`)

**Deploy assistant** (`Deploy.dc.html`, 1440 wide, fills, interactive)

- Shows: One-click deployment of the web app form of this app: five targets as large cards (Docker, VirtualBox, VMware, USB stick for a spare PC, Raspberry Pi card), a deployment pipeline with live progress, the instance manager with health and actions per instance, and the working link as a QR after each deploy.
- Try: pick a target card, the port presets, Deploy (success with the link), Tweaks > stage failure (port clash), instance switches and actions, role operator (flashing a disk is owner only).
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Target cards arrive staggered and tilt; the current pipeline step rotates with a shimmering connector; the link QR assembles; Deploy is the one filled button; success bursts; failure shakes.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the app already runs as a self-hosted web app and as a Windows desktop app.
- Still unbuilt in the real app: The deploy assistant, appliance images, virtual machine import, disk flashing and the instance manager are design only.

### Documentation website and offline docs (page id `docs`)

**Documentation website** (`Docs.dc.html`, 1440 wide, fills, interactive)

- Shows: The public documentation website: a hero that leads with tasks instead of a file list, task cards with icons and reading time, an interactive "what happens when you apply a change" walkthrough with step buttons, an article reader preview with contents, and the delivery forms (website, offline app, phone PDF).
- Try: the walkthrough step buttons (the pipeline and the explanation move), the task filter chips, the reading-size slider, the edition buttons, Tweaks > lang, dark.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Task cards cascade in and tilt; the walkthrough pipeline step rotates and its connector shimmers; the hero search action is the one filled button.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the documentation website published with the project (99 articles, a wiki and a phone PDF edition).
- Still unbuilt in the real app: This board is the design the website should move toward; screenshots in it are placeholders until captures of a built release exist.

**Help and offline docs** (`Help.dc.html`, 1440 wide, fills, interactive)

- Shows: Help inside the app: a hero offering a guided tour of the current page, tours as cards with progress rings that remember where you stopped, keyboard shortcuts as key caps, the offline documentation with its freshness, and a what-changed strip for the installed version.
- Try: Start a tour, the tour progress cards, the shortcut scheme buttons, Read aloud switch, Tweaks > lang, dark, motion calm.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Tour rings draw; cards cascade in; the Start action is the one filled button; a progress ring marks the tour progress.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the help text every catalogue entry carries (shown beside each control).
- Still unbuilt in the real app: Guided tours, shortcuts sheet and bundled offline docs are design only.

### SSH action catalogue, owner terminal, Entware, flash backup (page id `ssh`)

**SSH action catalogue** (`SshActions.dc.html`, 1440 wide, fills, interactive)

- Shows: Every action the app can run on the router over SSH, as cards sorted into four lanes by how much confirmation each one needs: runs at once, preview first, preview and guard, four keys. A filter by kind, the exact command on every card, and a sheet that states what the command does, how it is confirmed, the brother level it carries and whether it can be undone.
- Try: the kind filter chips (lanes refill), click any card (the sheet rises with the exact command), Run it (a toast confirms), open Restart the router (it sends you to the four keys instead of running), Tweaks > role viewer and operator, stage failure, lang.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Cards cascade into their lanes; the sheet rises with a scrim fade; the four-key lane is the one filled button on its action; the run toast bursts shapes and draws a tick; failure shakes.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the SSH command runner and the write path that already exist; the app already runs nvram, service and log commands.
- Still unbuilt in the real app: The catalogue as one browsable list, the four lanes, the per-action sheet and the brother level per action are design only.

**Owner terminal** (`Terminal.dc.html`, 1440 wide, fills, interactive)

- Shows: A real shell on the router, for the owner role only: a large terminal with the session so far, one-tap commands that type and run themselves, a stop that catches dangerous commands and hands them to the four keys, session recording, an idle lock and a paste guard. Operators and viewers see a locked card with the reason.
- Try: the one-tap commands (output is appended with a live cursor), Try to reboot (the app stops it), Clear, the recording switch, the idle slider, Tweaks > role operator (the terminal locks), firmware, lang.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Output lines arrive one by one with a blinking cursor; the stopped-command strip shakes with a red pulse; the hero action is the one filled button.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the SSH connection the app already holds; today it only runs catalogue commands.
- Still unbuilt in the real app: The free terminal, the dangerous-command stop, recording, the idle lock and the paste guard are design only.

**Entware and add-ons** (`Entware.dc.html`, 1440 wide, fills, interactive)

- Shows: Extra software for Asuswrt-Merlin, kept on a USB drive: Entware health and space, a package shelf with install toggles, the well-known Merlin add-ons as cards with switches, updates waiting, the custom-script switches and the live package log. On stock firmware every tile shows locked with the reason.
- Try: the package chips (each queues an install into pending changes), the add-on switches, Update all (success), Tweaks > firmware stock (tiles lock with the reason), stage empty and failure, lang.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Package tiles arrive staggered; the space gauge draws; log lines arrive one by one with a blinking cursor; Update all is the one filled button; success bursts and failure shakes.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: nothing yet. The router side is plain SSH: opkg and the add-on installer scripts.
- Still unbuilt in the real app: The whole area is design only: Entware setup, the package shelf, add-on cards and script switches.

**Read-only flash backup** (`FlashBackup.dc.html`, 1440 wide, fills, interactive)

- Shows: A byte-for-byte copy of the router flash, read over SSH and never written: the flash as a proportional strip of its six parts, each part as a timeline row with its size, what it holds and its checksum once verified, the copy rate, where the copy is kept and what it is for.
- Try: Copy the next part (the strip fills, the row turns green and its checksum appears), Start again, Tweaks > stage success and failure, role viewer, lang.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: The flash strip fills part by part with a shimmer on the part being read; the current row pulses; the percentage counts up; success bursts and failure shakes.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the SSH connection; the app already reads files from the router.
- Still unbuilt in the real app: Reading the flash parts, the double-read check and the kept-copies list are design only.

### Firmware upload, the dim sum moment and the three-word screen (page id `fwup`)

**Firmware upload** (`FirmwareUpload.dc.html`, 1440 wide, fills, interactive)

- Shows: Uploading a firmware file by hand, as five steps you can see: choose the file (a drop zone that is also a button), five checks that all must pass, the four keys, then the dim sum moment: while the router writes the image and restarts there is nothing useful to press, so the screen says so with a bamboo steamer, rising steam and five buns that fill in as the stages finish. Then the router is back.
- Try: Start over, Choose the file, Run the five checks, Write it (the dim sum moment appears), The router is back; Try a file for another model (it opens the screen that shows three words); Tweaks > motion calm (steam stops, buns rest in place), stage success and failure, role viewer, lang.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: The dim sum moment: the steamer lid lifts and settles, steam drifts up, buns pop in and bob as each stage completes, a progress ring marks the minutes left. The current step is the marked step; the hero action is the one filled button; success bursts and failure shakes.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the firmware domain: installed version and check-for-update.
- Still unbuilt in the real app: Manual upload, the five checks, the dim sum moment and the back-online check are design only.

**Hong Kong Dim Sum only screen** (`DimSumOnly.dc.html`, 1440 wide, fills, interactive)

- Shows: The refusal screen. When a firmware file is for another model, or its signature has been changed, the whole app is replaced by one screen that says "Hong Kong Dim Sum" and nothing else: no reason, no alternative, no button. Under it (click anywhere, or change the stage Tweak) is the ordinary record of what was refused and proof that the router was not touched.
- Try: click anywhere on the screen (it lifts and the record underneath shows), Show the screen again, Tweaks > stage (loading, empty, success and failure show the record page), motion calm (the steam stops), dark, accent, lang (the three words do not change).
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: The three words rise in with a glow; steam drifts up behind them; lifting the screen fades it out. Nothing else moves, on purpose.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: nothing yet.
- Still unbuilt in the real app: The whole refusal screen and the refusal record are design only.

### Live mode and the History manager (page id `live`)

**Live mode** (`LiveMode.dc.html`, 1440 wide, fills, interactive)

- Shows: Live mode: an app-wide switch that writes each small change the moment you make it instead of collecting it for Apply. A hero with the big Live switch, six everyday switches to try it on, the undo toast with its eight-second bar, what is never live (anything that can cut the connection, anything with keys), a live feed and how long Live mode stays on.
- Try: flip any of the six switches (a toast slides in with Undo and a draining bar; the row gets a live mark), Undo on the toast, Keep, turn Live mode off and flip again (the change waits in the pending dock instead), Tweaks > role viewer, motion calm, lang.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Toasts fly in from the right and their bar drains over eight seconds; the Live dot pulses; the hero number counts up; the Live switch is the one filled button while on.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the write path: today every change is previewed and applied on request.
- Still unbuilt in the real app: Live mode, the undo toast and the never-live list are design only.

**History manager** (`HistoryManager.dc.html`, 1440 wide, fills, interactive)

- Shows: Everything the router has ever been told, as something you can work with: a timeline you can select from, a before-and-after diff of one change or of everything between two points, the life of one setting across months, restore to any point, statistics (who, what, when, how often undone) and a simulation panel that shows what a restore would do to the house before you run it. Permanent changes carry the Level 4 mark, and the changes are counted by level.
- Try: click a timeline entry (the diff follows), Compare with... then a second entry (the diff becomes everything between them), Clear, Restore to just before this (a banner confirms), the per-setting buttons (the value trail changes), Now and After restore in the simulation panel, Tweaks > role viewer, stage failure, lang.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Timeline entries cascade in and the selected one grows its marker; diff rows slide in one after another; bars and the undo gauge draw; the restore action is the one filled button; the restore banner bursts shapes and draws a tick.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the app change history with undo for single entries.
- Still unbuilt in the real app: Compare between two points, per-setting history, restore to a point, statistics and the simulation panel are design only.

### Two keys, four keys, the brother warnings and their five levels, the World War 3 warning, the reboot launch and its live timeline (page id `danger`)

**Two-key confirmation** (`SuperConfirm.dc.html`, 1440 wide, fills, interactive)

- Shows: The full-screen super confirmation. Two key cylinders sit on the signal line between this app and the router. Turning key 1 charges the first half of the line, holding key 2 for two seconds charges the rest cell by cell, then a bolt is pushed along the line; when it reaches the router the line connects and the panel says what is running now. What will be written is on screen the whole time, and so is the emergency exit. The states are idle, key 1, holding key 2, both keys, sliding, done, cancelled and expired.
- Try: key 1, then key 2 (it turns itself after two seconds; click it again to let go), then drag the bolt or Slide it for me; Emergency exit at any moment and watch the line drain back; the state switch at the foot jumps to any state; Tweaks > motion standard, calm and off, dark, accent, lang both, role viewer (the keys do nothing).
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: The plug and its key turn a quarter, the 32 marks round it light in turn, the line cells charge one after another, the cylinder rumbles while held, the bolt drags sparks, and on completion the line flashes end to end with three rings and eighteen rays. Cancelling drains the cells in reverse order. 320 ms per turn, 2 s for the hold, 900 ms for the connection.
- Normal motion: The panels rise; the step list follows the state.
- Stands for: the two-key confirmation the app already asks for before a destructive action.
- Still unbuilt in the real app: The full-screen scene, the cylinders and the sliding bolt are design only. On the canvas the hold is one click; the app uses a real press and hold, with the Space key for keyboards.

**Key confirmation, four and five keys** (`FourKey.dc.html`, 1440 wide, fills, interactive)

- Shows: The confirmation before a change at home: a dialog over the dimmed Wi-Fi screen it was asked from, 880 px wide and at most 84% of the height, with a head and a foot that stay and one part that scrolls. Left: the vault and under it the status of the brother; right: one card per key, then how mad he gets in a meeting and About the keys, folded (what each key proves, what needs the keys, the rules). Five keys at Level 4, four at Levels 1 to 3, the keys of the app: tick each person, type the exact name, press and hold (1.5 s, 4 s at Level 4), Ctrl+Shift+Enter or tap 1, 2, 3 in order, and at Level 4 tick that it stays changed. Turning a key turns its cylinder by a quarter with a spring, sends a beam to the core and lights its segment; undoing it turns it back. Holding key 3 fills a ring round the core in step with the button. With every key turned the core opens, one soft ring goes out, and the one dangerous button is enabled. The card that is next is raised; done cards are one line with a tick and can be opened again; later cards are dimmed and can be used in any order. The brother card has a small house (Wi-Fi waves when he is home, a meeting light when he works, a dimmed lamp when he sleeps, dark windows when he is away, a question mark when the app cannot tell, a small shake in a war), where he is, what the schedule says, his devices on the Wi-Fi, what is allowed now against the level of this change, the record, and the two sentences. Cancel is always the first button of the foot; the x at the top cancels too. How mad he gets in a meeting follows the level: ten flames and a small call window that freezes and catches fire, stamped a guess, not a measurement.
- Try: turn all five keys for real: tick, type RT-AX86U (a wrong letter shakes the card), press and hold key 3 (letting go drains it), Ctrl+Shift+Enter or the three taps (wrong order starts again), tick key 5, then Turn all five keys; open a done card and turn its key back; Cancel, the x and Escape; About the keys; at the foot the states, the level (1 to 4) and where he is; Tweaks > record peace, settling and war, motion standard and off, role operator, lang both, dark.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: Cylinders spring round by a quarter, a beam and a spark run to the core, segments light; at the end the segments slide apart, the twelve bolts draw back and one soft ring spreads over 1.4 s. Nothing strobes. A wrong name shakes its card once.
- Normal motion: Cards raise and fold; the house moves slowly. Standard keeps the turns and folds only; off and reduced motion are still.
- Stands for: the key confirmation of the app before a guarded change, and the household status.
- Still unbuilt in the real app: Drawn while the app was being built to the same description in another lane; not evidence about it. A second person for the last key is design only.

**Prepare for brother mad** (`BrotherMad.dc.html`, 1440 wide, fills, interactive)

- Shows: The warning about the brother in its four strengths, each playing inside a small picture of the app. In each of them a small grain of rice turns around beside the sentence about super high expectations. Level 4 is for a change that stays: the line through the house goes dark device by device, invented accusations pile up, and a ledger says what stays changed. Level 1 is a small sheet in the corner (Lots mode). Levels 2, 3 and 4 have a block He will bring up with three to five dated past changes, each stamped Really happened, the same setting first, and a third button, Wait until nobody is on the Wi-Fi, between Back out and going on. Level 2 is a card that shakes, throws rings and says who is home and what they are doing. Level 3 takes the whole screen: sirens, hazard stripes, the line snapping between the router and the devices it feeds, the list of what each person loses, a slow hold to continue, and Back out as the large easy choice. Below them, the same four as calm stills. Level 2 has three made-up lines and two questions, Level 3 five and three, Level 4 eight (five drawn, three counted) and three; every line is stamped Made up. A switch puts him at work, where the meeting words take their place, and another hides the words while the warnings and the questions stay. Back out is there from the first frame and holds the focus. Nothing blocks input for longer than the three-second hold, and Escape always backs out. How mad he gets in a meeting stands in each of the four: ten flames and a small call window that freezes and catches fire, stamped a guess, not a measurement.
- Try: He is at work now; Made-up words off; Play again on each; on Level 4 Back out, Show it again and the four-second hold; Hold 3 seconds to continue (it fills, click again to let go); Back out; Fill the whole board; Tweaks > motion standard and off (the picture stays complete), dark, accent, lang both, role viewer.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: Level 3: the title slams in (520 ms), two sirens sweep every 1.6 s, the stripes run, the line stretches and snaps with eight sparks at 900 ms, the three devices go dark in turn, the hold fills in 3 s. Level 2: one shake of 600 ms and three rings. Level 1: one nudge of 420 ms and a gap that runs along the line. The past changes are stamped one after the other.
- Normal motion: Who is home arrives row by row.
- Stands for: the warning the app shows when an action would disturb somebody.
- Still unbuilt in the real app: The four strengths and the snapping line are design only; knowing what each person is doing needs the household screen.

**Level 4: permanent** (`Level4.dc.html`, 1440 wide, fills, interactive)

- Shows: The warning for a change that does not heal by itself, here a new main Wi-Fi name. Act one: the line runs from the router through five rooms and goes dark device by device, and stays dark; meanwhile three honest questions stand large in the middle, and stay above the rest as a strip. Act two: speech bubbles with things he may make up land on each other, and five of the eight are drawn and the other three counted, every one is stamped Made up; under them is what the change history says. While he is at work the meeting words take their place, and the words can be hidden without hiding the warning. The heading says they are invented; none of them is the opinion of the app. Act three: the ledger of what stays changed, the old name and the new one, 31 devices to rejoin by hand with how long each kind takes, and what undo will and will not bring back. Above the bubbles stands He will bring up: five dated things out of the record and the change history, the same setting first, every one stamped Really happened; they are facts, the bubbles are not. Then Back out, large and first, Wait until nobody is on the Wi-Fi, and a four-second hold. Seven states: playing, settled, holding, continued, backed out, calm still, waiting. How mad he gets in a meeting stands in it: ten flames and a small call window that freezes and catches fire, stamped a guess, not a measurement.
- Try: At work and Hide the words at the foot; Back out (the house lights up again), Show it again, Wait until nobody is on the Wi-Fi, Hold 4 seconds (it fills and goes on to the four keys; click again to let go), the state switch at the foot, Play again; Tweaks > motion standard, calm and off, role operator (only the owner can go on), lang both, dark.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: The three questions arrive 750 ms apart from 0.25 s and leave at 3 s. Eight devices go dark 300 ms apart from 0.6 s; five bubbles slam in 260 ms apart from 3.1 s and jitter for one second; the stamp hits at 5.3 s; the past changes drop in 130 ms apart from 2.9 s, each with its stamp; the ledger is written from 5.9 s. While held, the bubbles jitter. Back out can be pressed at any moment.
- Normal motion: The rooms light again one by one after Back out.
- Stands for: the confirmation the app asks for before changing the name, the password or the security of the main network.
- Still unbuilt in the real app: Drawn while the app work for Level 4 was in progress; the scene, the ledger counts, the block of past changes, the wait button and the invented lines are design only here. The hold is one click on the canvas; the app uses a real press and hold, with the Space key for keyboards. Escape backs out.

**World War 3 warning** (`Nuclear.dc.html`, 1440 wide, fills, interactive)

- Shows: The last scene before a change that cuts somebody off, after the Level 2, 3 and 4 scenes, and after Level 1 while there is a war. A turning radiation sign sends out hazard rings like a shock wave. Beside it a meter drawn to scale: he puts up with 0.1 s, this change takes about so many seconds, which is marked as an estimate (5, 15 and 90 by level, as in the app; Level 4 is for good), and that is so many times too long; 0.1 seconds offline is enough for World War 3. A small turning grain of rice carries the sentence about super high expectations. Under the meter a calm line says that the owner is in control and why the limit is there. Stand down is large, first and focused, Wait until nobody is on the Wi-Fi is beside it, and Launch anyway unlocks after a three-second countdown drawn in the button. Launch goes on to the keys; nothing is written. States: counting, unlocked, during a war, calm still, and the three answers. How mad he gets in a meeting follows the level: ten flames and a small call window that freezes and catches fire, stamped a guess, not a measurement.
- Try: wait three seconds and Launch anyway; Stand down; Wait; Show it again; at the foot the states, the level (1 to 4) and During a war; Tweaks > motion standard, calm and off, record war, role operator and viewer (locked), lang both.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: One soft fade of 1.2 s when it opens, never a strobe: nothing flashes more than once. The sign turns once in 14 s; three hazard rings spread from it, 1.1 s apart, 5 s each; the long bar of the meter fills in 1.6 s; the countdown ring empties in 3 s.
- Normal motion: The answer rises.
- Stands for: the World War 3 warning of the app.
- Still unbuilt in the real app: Drawn while the app work was going on; not evidence about it. Escape backs out.

**The five levels** (`LevelScale.dc.html`, 1440 wide, fills, interactive)

- Shows: Every level beside the others: its number, icon and colour, what it means for the people at home, what the app asks before it goes on, and the settings and actions at that level. A line under the columns shows how far the household scale goes: it ends at 3, and Level 4 is outside it. The search filters all five lists at once. Under that, how mad he gets in a meeting at all five levels side by side, 0, 7, 8, 9 and 10 flames of ten (10 grow out of their row), each with a small call window, stamped a guess, not a measurement.
- Try: type in the search, the regex button, Clear; Tweaks > dark, lang yue and both, accent, motion off.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: None.
- Normal motion: The five heads grow from their feet in order; found rows rise 35 ms apart.
- Stands for: the levels the app works out for each setting.
- Still unbuilt in the real app: One page with all of them, and the search, are design only.

**Made-up words** (`MadeUpWords.dc.html`, 1440 wide, fills, interactive)

- Shows: Every line the warnings may put in his mouth, read from the app so the wording is the same: the meeting lines, which lead at every level while he is at work, and the lines of Levels 2, 3 and 4, each with its Made up stamp. Nobody said any of them. The search works with plain text or a regular expression. One switch hides the words everywhere; the warning on the right shows that it stays, with its questions, without them.
- Try: the search and the regex button; All, At work and the levels; He is at work over the warning; the switch that hides the words; Tweaks > dark, lang yue and both, role viewer, motion off.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: None.
- Normal motion: Found rows rise 35 ms apart; the lines in the warning pop in.
- Stands for: the words and the questions of the app warnings.
- Still unbuilt in the real app: This page, with its search, is design only; the switch is in the app.

**Reboot missile launch sequence** (`MissileLaunch.dc.html`, 1440 wide, fills, interactive)

- Shows: Restarting the router, staged as a launch so that it is impossible to do absent-mindedly: a night-sky launch pad with the rocket on it, a go or hold checklist, a ten-second count with Abort in reach the whole time, lift-off when the command is really sent, and then a hand-over to the live reboot timeline. Below: the sequence, what is actually sent, abort rules and how to switch the show off. The target panel carries the short line that the owner can still do it.
- Try: Abort (the pad says nothing was sent), Reset, Start the count (flames and smoke start, the count runs), Launch now (lift-off: the rocket climbs, the tower falls away, the scene shakes), Watch the reboot live; Tweaks > motion calm (a still pad with a plain 10), role operator (owner only), stage success and failure, lang.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Stars twinkle; during the count the engine flickers, smoke billows and the rocket trembles while the number counts down from ten; at lift-off the flame triples, the rocket climbs, the tower swings away and the whole scene shakes; the launch action is the one filled button.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the reboot command behind the two-key confirmation.
- Still unbuilt in the real app: The launch pad, the checklist, the count with abort and the hand-over to the timeline are design only.

**Live reboot timeline** (`RebootTimeline.dc.html`, 1440 wide, fills, interactive)

- Shows: What happens after lift-off, live: a hero with the elapsed time and a seven-point timeline whose marker travels as each stage is seen (command sent, SSH closed, radios down, system starting, internet up, Wi-Fi up, devices back), a ping strip that turns red while the router is silent, each stage with its expected and actual time, the devices rejoining one by one, how the brother level cools as things return, and what the app does if the router does not come back.
- Try: Next stage (the marker travels, the ping strip grows, devices turn green, the level cools), Replay from the start, Tweaks > stage success and failure (not back after 5 minutes), motion calm, role viewer (can watch), lang.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: The timeline head pulses and travels with a spring; stage markers pop in and the current one grows; ping bars rise one by one; the current stage row pulses; the elapsed number counts; the meter bar flickers while the level is high.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: nothing yet: today the app simply loses its connection during a restart.
- Still unbuilt in the real app: Listening for the router during a restart, the timeline, the ping strip and the rejoin list are design only.

**War prevented** (`WarPrevented.dc.html`, 1440 wide, fills, interactive)

- Shows: What appears when somebody tries a Level 4 change while his devices are on and the lock is on. Full screen: an angry brother on a cracking globe, everything at once. Energy beams come from every side and fizzle out on a shield dome, his missiles stop against its inside, mushroom clouds stand on the horizon, radiation signs turn. WAR PREVENTED is the largest word. His line is in a big bubble with the stamp Made up, because nobody said it. Under it three facts: his devices are on, Level 4 is locked while they are on, nothing was changed; then why the lock is there. Good, keep the peace is first, largest and focused; then Wait until nobody is on the Wi-Fi; the owner also has Unlock for 10 minutes with five keys. States: war prevented, for an operator (no unlock button), unlocked with 10:00 counting down, calm still, the five keys first, and the two answers. How mad he gets in a meeting stands at Level 4: ten flames and a small call window that freezes and catches fire, stamped a guess, not a measurement.
- Try: the three buttons; Unlock, then Open the five keys; at the foot the states (Unlocked really counts) and As an operator; Tweaks > motion standard, calm and off, role operator, lang both.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: Beams run inward, missiles rise to the dome one after another and end in a soft ring (two a second at most, nothing flashes the screen), cracks of the globe breathe over 3.4 s, clouds swell over 6 s, signs turn in 14 s, waves run over the dome, the title lands once.
- Normal motion: The answer rises.
- Stands for: the war prevented screen of the app and the Level 4 lock.
- Still unbuilt in the real app: Drawn while the app was being built to the same description in another lane; not evidence about it. What happens after the keys (the unlocked screen) is a design; the app says it in a short message and in the strip.

### The one purpose, the permanent brother record and the warnings it puts everywhere (page id `record`)

**Permanent brother record** (`BrotherRecord.dc.html`, 1440 wide, fills, interactive)

- Shows: The record of every time a change started something at home. The hero says one of three things: Peace with the days since the last incident, War with the hours since an incident nobody made peace about, or Settling with the strict days that are left; beside it the last twelve months, one mark per entry, and the stamp of the last event. A ruled strip says what that means now: what goes through, when keys are asked, who may go past it, and that waiting until nobody is on the Wi-Fi is always allowed; under it a calm line says that the owner is in control and why the limit is there. The timeline mixes incidents, stamped Really happened with the date and what he really said, with past changes of Level 2 and above out of the change history, which say He may bring this up. Nothing can be deleted: the actions are Make peace, Add a note and Mark as a mistake, which stays, struck through, and is never mentioned in a warning. An incident is about the Router or about Cleanliness: a choice in the form, a mark on each row, and three chips that filter. Super high expectations draws both side by side: a bowl of rice in which one grain turns around, and a router whose light goes out for 0.1 s, with the same alarm rings. Beside the timeline the cleanliness check (six things before he sees it, empty again every day), the chain check, the settings, the exports and the rule. Seven states: peace, war, settling, add an incident, empty, nothing found, altered outside the app.
- Try: the state switch at the foot; Add an incident (day, time, level, the two texts, the related change; empty the first text), then Put it on the record: the war starts and the stamp hits the new entry; Make peace; mark the open incident as a mistake, and the war is over; It started something on a past change; Add a note; Mark as a mistake; Cleanliness in the form; the area chips; tick all six of the check; search, the regex button and the kinds; JSON and CSV; Lots, the strict switch and the days; Tweaks > record, dark, lang both, motion off, role viewer.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: The stamp slams onto the page (420 ms) after the marks of the year have been written one after the other, 70 ms apart; a new entry is stamped the same way and the page shakes once; the grain turns, the light goes out once in six seconds and rings spread for two; a shine crosses the check when all six are ticked; in the altered state the chain breaks at the link that does not match.
- Normal motion: Entries rise 55 ms apart; the links of the chain close in order; the hero changes colour over 500 ms.
- Stands for: the record screen that is being built in the app.
- Still unbuilt in the real app: Drawn while the app work was going on; not evidence about it. The peace, war and settling states use three different sets of demo data. Escape closes the form without writing.

**One purpose** (`Purpose.dc.html`, 1440 wide, fills, interactive)

- Shows: The poster of the one purpose. A big face on a mountain goes through the five levels: calm, annoyed, mad, furious and volcanic. Beside it the purpose in both languages, whatever the language Tweak says, and the line of the level. Under it why bandwidth controls are locked, that the owner is in control, and the tag of a locked setting; then every area of the side bar with its line and the line of each screen that has one; then what the app says after a change. His mood is a guess and the poster says so. The same face, small, stands under the heading of the other boards.
- Try: the five levels, Let it climb and Stop on this level; Tweaks > accent, motion standard, calm and off, dark, lang yue and both, role operator (the sentence about control is the owner's).
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: The face changes colour, brows, eyes and mouth on one spring of 700 ms; steam leaves the ears from Level 2; at Level 4 the crown opens, lava runs down, rocks fly on arcs over 2.6 s and smoke rises. The level climbs by itself every 3.6 s until somebody picks one. Nothing flashes: the glow breathes over 4 s.
- Normal motion: The area cards rise 40 ms apart.
- Stands for: the purpose line, the bandwidth note, the locked tag and the after lines, which the app was being given in another lane.
- Still unbuilt in the real app: The poster itself is a design. The app has the small face and the lines.

**Narcissism meter** (`Narcissism.dc.html`, 1440 wide, fills, interactive)

- Shows: The permanent narcissism meter. He stands in a golden mirror and gets a crown, rays, a world that turns round him and at last a universe; beside it the rank in words, the number, for good, the dial, and the bar to the next rank. Under it the seven ranks, what a change of each level adds (nothing, 1, 5, 20, 100), that a reset is not possible, with a button that cannot be pressed, and What he will bring up: every change with its date and points, by year, back to 2021. The numbers add up to the total. It is stamped a household joke, not a diagnosis.
- Try: the seven ranks (the list, number, dial and bar follow); Tweaks > accent, motion standard, calm and off, dark, lang yue and both.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: The rays turn in 60 s, the crown drops on with a spring and then sways over 4 s, the needle swings to its place, the bar fills, the world goes round him in 14 s, stars breathe over 4 s. Nothing flashes.
- Normal motion: The rows of the list rise 35 ms apart.
- Stands for: the meter and its list, which the app was being given in another lane.
- Still unbuilt in the real app: The page is a design; the app has the card and a list. The seven ranks are a canvas-only control, and the last one adds five changes dated 2027.

**Before he finds out** (`FoundOut.dc.html`, 1440 wide, fills, interactive)

- Shows: Router problems the owner may not know about and settings that were played with past the household limit, as a list to get through before he does. An eye that opens and looks about counts what is still open; each row has its level, what it is, why it is on the list and its date, and I know now, Fix it or Change history, and He found out. He found out opens the scene: searchlights over the house at night, an eye, a router in the beam, footsteps, HE FOUND OUT, the thing, what he says with the stamp Made up, and twice the madness for good. The line over the list is the one every page gets while something is open; under the list the narcissism card and what one change adds. States: the list, nothing to find, the list not read, the router not read, not the owner, and the scene for a problem and for a setting.
- Try: I know now (the count falls), He found out on any row, Not yet, hurry or Put it on the record (the row is marked), the states at the foot; Tweaks > role operator, motion standard, calm and off, dark, lang both.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: The searchlights swing over 4.5 s and meet on the router, the eye opens and looks left and right over 5 s, footsteps come one after another, the title lands once. Nothing flashes.
- Normal motion: Rows rise 55 ms apart and lift on hover.
- Stands for: the screen Before he finds out and its scene in the app.
- Still unbuilt in the real app: The layout of the list, the night scene and the sleeping eye are a design; the app has a smaller scene. The items are demo data.

**Warnings everywhere** (`RecordWarnings.dc.html`, 1440 wide, fills, interactive)

- Shows: Where the record shows up on every other screen, in its three states under each other: the strip under the top bar with the count and the link, the line under every row of Level 1 and above with You changed this before and the date, the bar of waiting changes, and the Undo toast, which after a change of Level 2 and above also offers It started something: put it on the record. Below them six places that carry the same line: the review dialog, the four keys, Apply later, the reboot launch, and Undo and Redo, which ask too. Back out comes first in each of them and has the focus, and over them stands the line that says who is in control.
- Try: It started something in each toast; Peace, Settling and War over the six places; Tweaks > record (the strip of this page and of every other board follows), dark, lang both, motion off.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: In war the strip arrives with one red sweep. A thing put on the record is stamped (380 ms).
- Normal motion: The three states rise one after the other; the line under the six places changes colour.
- Stands for: the strip, the row lines, the waiting bar, the toast and the dialogs of the app.
- Still unbuilt in the real app: Design only. The strip and the waiting bar are also drawn on the other boards through the shared parts, the row lines on Wi-Fi; the other boards do not have the row lines yet. The buttons of the six places are pictures.

**Level 1: a small blip is enough** (`RecordLevel1.dc.html`, 1440 wide, fills, interactive)

- Shows: The smallest warning. With warnings on Lots a change of Level 1 opens a small sheet: what changes, a line with one gap running along it, what he will bring up with its dates and the stamp Really happened, and three buttons: Back out, first and focused, Wait until nobody is on the Wi-Fi, and Change it now; over the buttons stands the short line that the owner can still do it. With Only when it matters the change is written and a nudge with Undo is all. No made-up words at this level. How mad he gets in a meeting stands in it: ten flames and a small call window that freezes and catches fire, stamped a guess, not a measurement.
- Try: Lots and Only when it matters; the three buttons; Show it again; Tweaks > motion off (the gap stands still), dark, lang both, role viewer.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: None; it is the small one.
- Normal motion: The sheet rises, a gap runs along the line every 2.4 s, the two stamps arrive 150 ms apart.
- Stands for: the Level 1 sheet of the app.
- Still unbuilt in the real app: Design only. Escape backs out.

**Not right now** (`RecordRefusal.dc.html`, 1440 wide, fills, interactive)

- Shows: What the app answers when a change waits because of the record. The way on comes first in the sentence, then the reason; a calm line says that the owner is in control and the limit is only there so that the brother does not get mad (for everybody else: so that nobody at home gets mad, and the owner can go past it). It shows the entry that caused it with its date, what he really said and the stamp Really happened, repeats what was asked for, and gives three ways on: Back out, first and focused, Wait until nobody is on the Wi-Fi, which is always allowed, and Go past it with four keys, which belongs to the owner. Under them Open the record and, in war, Make peace first. Two reasons: war and settling.
- Try: War and Settling; each button; Show it again; Tweaks > role operator and viewer (Go past it belongs to the owner, and the sentences change), dark, lang both, motion off.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: The entry is stamped once (380 ms) when the dialog opens.
- Normal motion: The dialog springs up; the answer replaces it.
- Stands for: the Not right now answer of the app.
- Still unbuilt in the real app: Naming the record, Wait and Make peace in this dialog are design only. Escape backs out.

### Full history and logs (page id `history5`)

**Full history** (`FullHistory.dc.html`, 1440 wide, fills, interactive)

- Shows: The full history manager over the local repository that commits every router setting every five minutes. One mark per commit on the day strip, its height by the number of changes, a hatched gap where the router could not be reached, and a marker for now. A commit with a permanent change has the Level 4 colour and mark. Four settings the router rewrites all the time are left out of the timeline by the chip Hide busy settings, on by default; the line under it names them, says 4 hidden, still recorded, and shows them again. Seven tabs: Timeline (what changed, old and new, and whether this app, somebody else, a schedule or the router itself did it), One setting (its value over the week, each value with Put this value back), Compare (two points on the strip, the differences grouped by area, secret values shown only as changed), WAN addresses, Devices seen, Logs and Recorder.
- Try: the seven tabs; any tall mark on the strip; Only with changes; Permanent (only the Level 4 commit); Hide busy settings, or Show them; Who did it; in One setting pick a setting then Put this value back and confirm; in Compare click two marks and watch A and B move; Tweaks > stage, dark, lang both, motion off, role viewer.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: None.
- Normal motion: The marks grow from the baseline in time order; the range between A and B fills; lane segments draw in order; rows arrive 35 ms apart.
- Stands for: change history and the History manager, which only know what this app wrote.
- Still unbuilt in the real app: The five-minute repository, the strip and every tab here are design only.

**Outside address history** (`WanHistory.dc.html`, 1440 wide, fills, interactive)

- Shows: Every public address the line has had in 30 days, kept in the same repository. The current address large with its gateway and name servers, the notice that says whether the provider shares the address, one duration bar per address with the outages underneath, and the list with first seen, last seen and how long. All addresses are from the documentation ranges.
- Try: any bar or row (the two follow each other), Copy, Export, the Provider NAT switch (a canvas preview of the notice), Tweaks > dark, lang, stage.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: None.
- Normal motion: Bars grow from the left in order; outage ticks drop in; the notice cross-fades.
- Stands for: the single current address on the internet screen.
- Still unbuilt in the real app: The address history and the NAT check are design only.

**Logs** (`Logs.dc.html`, 1440 wide, fills, interactive)

- Shows: Everything that is not a setting, in one place and detailed enough to find a fault: router log lines, app server entries, SSH commands with their time, and browser errors. Level and source filters, search with the pattern builder, repeats grouped with a count, the slow commands, the failed requests and the browser errors each in their own panel, and Copy for a bug report, which masks before it copies.
- Try: the levels, the sources, the regex button (a ready pattern narrows to eth7 and wl), any row (its lines open), Copy for a bug report, Tweaks > stage, dark, lang, motion off.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: None.
- Normal motion: The hourly bars grow in order; a row opens under itself; the report slides up.
- Stands for: Logs and tools, which shows only the router log.
- Still unbuilt in the real app: Grouping, the timings, the browser errors and the masked copy are design only.

**Recorder** (`Recorder.dc.html`, 1440 wide, fills, interactive)

- Shows: The recorder itself: a ring that fills until the next commit, the last commit, how many today, the size and Pack now, what is kept and what is masked, the errors, the last commits and Pause, which only the owner can do and which asks for the two keys.
- Try: Pack now, Pause the recorder (asks first, then the ring empties), Start again, Tweaks > role operator (Pause is off), stage, dark, lang, motion off.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: None.
- Normal motion: The ring fills over the five minutes; the seconds count down; the commit squares fill in order.
- Stands for: nothing yet.
- Still unbuilt in the real app: The recorder is design only.

### Motion (page id `motion5`)

**Motion language** (`MotionLanguage.dc.html`, 1440 wide, fills, interactive)

- Shows: Every motion the app uses, one per tile, each with its duration and easing named: page arrive, group open, list stagger, press, switch, segment glide, the roll on a live value, chart draw, toast, dialog, the success sweep along the line, the failure that stops it, unlock and reboot. The resting picture of each tile is its final frame.
- Try: Play on any tile, Play them all, Tweaks > motion calm and off (every tile stands at its final frame), dark, accent, lang.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: Success, failure, unlock and reboot are the dramatic ones and stop under standard.
- Normal motion: All the others.
- Stands for: the animation editor in Appearance, which lists these kinds.
- Still unbuilt in the real app: The names and timings are the contract for the app; the app does not use all of them yet.

**Live without redrawing** (`LiveNoRedraw.dc.html`, 1440 wide, fills, interactive)

- Shows: The rule for live pages: only the cell that changed moves. Left, the right way: one table and one chart where a new reading rolls just its own number with a soft tick and the chart slides by one sample; rows keep their place, focus and selection. Right, the wrong way for contrast, labelled: the whole table fades out and back on every reading. The counter says what each has touched since the page opened.
- Try: Next reading, Play eight readings, Tweaks > motion off (numbers change without moving), dark, lang.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: None.
- Normal motion: A changed number rolls up 450 ms with a tint that fades in 900 ms; the chart slides 1 200 ms linear.
- Stands for: the live tables on Overview and Devices, which are rebuilt on every reading.
- Still unbuilt in the real app: Design only.

### Household and who is using the most (page id `household`)

**Household** (`Household.dc.html`, 1440 wide, fills, interactive)

- Shows: The household day as bars: one row per person, asleep, at work and at home across 24 hours with the present moment marked, and what the app may do to each of them right now. Below, the most brother madness the household allows as four plain levels, with the calm line that says who is in control over them and, under them, Level 4 as a row that says how the owner goes on, and the first person with the devices that say he is home. At the end, how mad he gets in a meeting at all five levels side by side, 0, 7, 8, 9 and 10 flames of ten (10 grow out of their row), each with a small call window, stamped a guess, not a measurement.
- Try: Lock Level 4 while his devices are on and its Unlock button, Tweaks > level4 unlocked and off, the four levels, the presence buttons, the two names, the device chips, Tweaks > lang both, dark, role viewer.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: None.
- Normal motion: The bars grow from midnight; the chosen level tints.
- Stands for: the household screen.
- Still unbuilt in the real app: The day bars are design only; the app has the hours as fields.

**Who's using the most** (`Leaderboard.dc.html`, 1440 wide, fills, interactive)

- Shows: A leaderboard of who is using the connection, with two tabs. "Who's using the most" ranks devices by download plus upload on a podium and a bar list. "Who's uploading or downloading the most" splits the two directions: a Downloading or Uploading switch re-ranks the podium, and two lists sit side by side, because the device that uploads the most (a camera, a backup) is rarely the one that downloads the most. Period buttons cover right now, today, 7 days and 30 days, and any row can be slowed down.
- Try: the two tabs (the indicator springs across and the page changes), Downloading and Uploading on the second tab (the podium and the headline change), the period buttons (Right now switches to Mbps and reorders), Slow down on a row (it queues a limit into pending changes), Tweaks > role viewer, stage failure, lang.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Podium columns grow from the floor in order of rank and the crown bobs over first place; bar fills sweep out behind each row; the tab indicator springs across; the hero number counts up.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the device list; the router already keeps per-device traffic counters when statistics are on.
- Still unbuilt in the real app: The ranking, both tabs, the periods and the one-tap limit are design only.

### Wi-Fi diagnostics (page id `wdiag`)

**Wi-Fi diagnostics** (`WifiDiag.dc.html`, 1440 wide, fills, interactive)

- Shows: Signal first: every Wi-Fi device placed on one scale from weak to strong, a row per band, so the one device that needs help stands out without reading a number. Under it the same devices as a table with network, signal, link rate, live rate and time joined, and the health of each radio.
- Try: the devices on the scale, sort order, Disconnect in a row, Live on and off, Tweaks > dark, lang both, role viewer.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: None.
- Normal motion: Dots pop in from weak to strong; rows arrive one after another; readings tick while Live is on.
- Stands for: the Wi-Fi diagnostics screen.
- Still unbuilt in the real app: The signal scale is design only.

### Ports and hardware (page id `hardware`)

**Ports and hardware** (`PortsHardware.dc.html`, 1440 wide, fills, interactive)

- Shows: The box itself: the back panel drawn as real sockets you can click, with link lights and speeds; the selected port with its speed, what is plugged in and its settings; temperatures as gauges, the processor and memory over the last hour, the lights with a night schedule, what the buttons on the case do, the USB ports and power draw.
- Try: click each socket on the back panel (the port card follows; LAN 3 shows the slow link, LAN 4 shows empty), the speed buttons, the lights switch and brightness, the WPS button role, Tweaks > firmware stock (the lights tile locks), stage failure, role viewer, lang.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Link lights blink at different rates; the selected socket lifts; temperature gauges draw; the processor line draws in with a sweep; the fan icon spins at its real rate; tiles arrive staggered.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the system domain: model, uptime, load and memory.
- Still unbuilt in the real app: The back panel, per-port speeds and settings, temperatures, lights, button roles and power draw are design only.

### Network services, web access and cloud (page id `services`)

**Network services and web access** (`Services.dc.html`, 1440 wide, fills, interactive)

- Shows: Everything the router itself runs and who can reach it: each service as a card with a switch and its port, the question "who can open the router page" answered with three large choices, the certificate with its days left as a gauge, sign-in protection, the addresses allowed in from outside, and an outside check that lists what the internet can actually see.
- Try: the service switches (each queues a change), the three web access choices, the port pickers with presets, the lock-out stepper, the allowed address picker, Check from outside (success), Tweaks > stage failure, role viewer, lang.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Service cards arrive staggered; the days-left gauge draws; the outside check is the one filled button and a radar sweep; success bursts and failure shakes.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the settings catalogue already covers SSH, web access and UPnP as plain fields.
- Still unbuilt in the real app: The service cards, the outside check, the certificate gauge and sign-in protection are design only.

**Cloud** (`Cloud.dc.html`, 1440 wide, fills, interactive)

- Shows: Every way the router talks to somebody else's servers, in one place: a live map of the links that are on, each cloud feature as a card with a switch and a plain sentence about what it sends, a tile that lists what leaves the house and what never does, the linked account, and one switch that cuts all of them at once.
- Try: the feature switches, Cut every cloud link (success), the data-sharing switches, Unlink the account (failure), Tweaks > firmware stock (the names change), role viewer, motion calm (packets stop), lang.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Packets travel along each link that is on; nodes pop in; feature cards arrive staggered; the cut-all action is the one filled button; success bursts and failure shakes.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: nothing yet.
- Still unbuilt in the real app: The whole cloud page is design only: the link map, feature cards, the data list and the cut-all switch.

### Firewall internals (page id `fwint`)

**Firewall internals** (`FirewallInternals.dc.html`, 1440 wide, fills, interactive)

- Shows: What the firewall actually does, under the friendly rules: the path a packet takes through the five chains as boxes you can click, the real rules of the selected chain with how many packets each one has matched, the connection table as a gauge with its busiest devices, a packet tracer that shows which rule would decide a given connection, the dropped-packet log and, on Asuswrt-Merlin, custom rules.
- Try: click each chain on the packet path (the rule list and its description change), the table buttons, the tracer device and port pickers, Trace (success), Tweaks > firmware stock (custom rules lock), role viewer, stage failure, lang.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Dashes run along the packet path between the chains; chain boxes pop in; bars sweep out behind each rule in proportion to its packets; the connection gauge draws; log lines arrive one by one.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the firewall domain as on or off settings and port forwards.
- Still unbuilt in the real app: Reading chains and counters, the connection table, the tracer and custom rules are design only.

### Guest Pro, captive portal and the welcome page designer (page id `guest`)

**Guest Pro and captive portal** (`GuestPro.dc.html`, 1440 wide, fills, interactive)

- Shows: Guest networks done properly: the five Guest Pro profiles as cards with switches (party, shop, kids, smart home, VPN), a designer for the page guests see before they get online with a live phone preview that follows every choice, three ways in (one tap, a passcode, printed vouchers), time and speed limits, vouchers with a QR code, and the guests online now with a way to end a visit.
- Try: the portal style buttons (the phone preview changes title and colour), the three ways in (the preview button and field change), the terms switch, the limit sliders, Make vouchers, Publish (success), End visit on a guest, Tweaks > stage failure, role viewer, lang.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: The phone preview rises in and its background shifts between styles; profile cards arrive staggered; the QR assembles; the hero number counts up; Publish is the one filled button; success bursts and failure shakes.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the guest Wi-Fi on or off setting per band.
- Still unbuilt in the real app: Profiles, the captive portal and its designer, vouchers, limits and the live guest list are design only.

**Welcome page designer** (`PortalDesigner.dc.html`, 1440 wide, fills, interactive)

- Shows: A full page builder for the page guests see, in the manner of the tools web designers use, over the whole window. Top: back, the page name with its saved or unsaved state, undo and redo, phone, tablet and desktop, zoom, Preview, Save, Publish and More (export HTML, export and import JSON, versions). Left: Add (section, two and three columns, heading, text, button, image, icon, Wi-Fi name, list, terms tick, divider, spacer), Layers as a tree with hide, Pages (Welcome, Terms, You are online, Problem) and Templates (Cafe, Home, Event, Night, Plain). Middle: the page in a device frame with rulers, a snap line, hover outlines, a selection with handles and a floating toolbar, and a drop line while dragging. Right: the inspector with Content, Style (text colour, background, gradient, type size, weight, shadow, corner) and Layout (width, align, padding, gap). The foot says the truth: the app serves the page at /portal on the home network and can export it, and the router does not redirect guests to it yet; no block asks guests for a password or a card. States: text selected, empty, dragging, image selected, preview, published with link and code, versions, unsaved, viewer.
- Try: drag a block from Add onto the page (the drop line follows) or click it; click anything on the page; drag the dots of the toolbar, or the handle at the right edge for the width; arrows, duplicate, delete; both texts, colours, sliders; Layers and its eyes; Pages; Templates; undo, redo (also Ctrl+Z, Delete, Escape); devices and zoom; Preview (tick the rules, then Go online); Save; Publish; More; Back with unsaved changes; the states at the foot; Tweaks > lang (the page follows), role viewer, dark, motion off.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: None: a tool to work in.
- Normal motion: Panels slide 200 ms, the selection outline springs, the drop line breathes, dialogs spring up.
- Stands for: a welcome page designer for guest Wi-Fi.
- Still unbuilt in the real app: Design only here; the app was being built to the same description in another lane, and nothing on this board is evidence about it. Export, import and copying the link write no files on the canvas; the code is drawn and does not scan; the pictures are five drawings, uploading one is not drawn; the demo of the dragging state stays until another state is chosen. The router does not redirect guests to the page.

### DSL (page id `dsl`)

**DSL line** (`Dsl.dc.html`, 1440 wide, fills, interactive)

- Shows: The phone-line side of a DSL router (the example is a DSL-AX82U; the RT-AX86U used elsewhere on the canvas has no DSL port, and its empty stage says so): sync speeds and margin as a hero, the tones that carry the data drawn one bar each with download and upload bands and a notch, margin over a day, error counters, the stability slider and line switches, what a resync costs, and line events as a timeline.
- Try: the stability slider, the mode buttons, the line switches, Resync the line (success; the hero warns it costs a minute and asks at brother Level 2), Tweaks > stage empty (no DSL port on this model) and failure, role viewer, motion calm, lang.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: A hundred and fifty tone bars rise one after another; the margin line draws in with a sweep; gauges draw; the hero number counts up; Resync is the one filled button; success bursts and failure shakes.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: nothing yet: the app has only been used with Ethernet-WAN models.
- Still unbuilt in the real app: The whole DSL page is design only.

### The router add-on page (page id `addon`)

**The router's own page for the add-on** (`RouterAddon.dc.html`, 390 by 844, fixed root, interactive)

- Shows: The page the add-on adds to the router's own web interface, drawn in the style of the Asuswrt-Merlin administration pages (the dark grey #4D595D panel) and not in the app's style, because that is where it lives. Title "Material Router", On and Off, the port (8790), "Which version opens (remembered by this browser)" with a Material version card and an Advanced version card, the Open link, and the note that switching it on or off restarts only this app.
- Try: On and Off (the Open link leaves when it is off); the port buttons (the link follows); the two version cards (the link text and address follow); Apply; Tweaks > lang, accent (only the Open link takes the accent), role viewer. Dark has no effect here on purpose: the router page has one look.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: None; this page only carries normal motion.
- Normal motion: The page fades in; the chosen version card lifts; the Open link and the saved line pop in.
- Stands for: the add-on page on the router (addon/webui), reached from the router's own menu.
- Still unbuilt in the real app: Nothing on this board is missing from the add-on.

### Phone boards: where every desktop feature lands (page id `phone`)

**Phone: overview** (`Phone.dc.html`, 390 by 844, fixed root, interactive)

- Shows: The line turned upright: internet, router, then each band and the wired ports with the devices on it and the live figure at the right. One bar on top with the menu, title, search, bell and account; five items at the bottom.
- Try: the quick switches, Tweaks > motion off (the line stays readable), stage, lang both, dark, role viewer.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Traffic runs down the line at a speed that follows the figure.
- Normal motion: Rows arrive in turn; the bottom marker grows.
- Stands for: the overview at phone width.
- Still unbuilt in the real app: The upright line was design only when this was drawn.

**Phone: Wi-Fi** (`PhoneWifi.dc.html`, 390 by 844, fixed root, interactive)

- Shows: Wi-Fi at phone width: the band switcher, then one ruled list for the chosen band, 58 px a row, with the control or the value at the right and the risk as one dot and word.
- Try: the bands, the switches, Tweaks > level4 unlocked (Lock now under the strip), lang both, dark, role viewer.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: None.
- Normal motion: The band marker slides.
- Stands for: the Wi-Fi screen at phone width.
- Still unbuilt in the real app: The band switcher and the single list are design only.

**Phone: menu** (`PhoneNav.dc.html`, 390 by 844, fixed root, interactive)

- Shows: The menu as a full sheet: the filter with its regex button on top, the pinned screens, then the nine task groups. One group is open at a time; every row is a screen and 44 px or taller.
- Try: the groups (one opens, the other folds), any row, Tweaks > lang both, dark, accent.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: None.
- Normal motion: The sheet rises; a group unfolds.
- Stands for: the phone navigation.
- Still unbuilt in the real app: The sheet with nine groups was design only when this was drawn.

**Phone: split view** (`PhoneSplitView.dc.html`, 390 by 844, fixed root, interactive)

- Shows: Below 600 px the workspace is one group: one panel at a time, every panel reachable from the row of tabs and from the list of panels. The list has the names, a Close in words, Add a screen and Reset layout. Nothing of the wide layout is lost; it comes back on a wide window.
- Try: the tabs; Panels (the list); Add a screen; Reset layout, then Undo; the state buttons in the list; Tweaks > lang both, dark, motion off.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: None.
- Normal motion: The list rises; the panel slides in; the marker under the tab glides.
- Stands for: the Split view screen at phone width.
- Still unbuilt in the real app: Drawn while the app work was going on; not evidence about it.

**Phone: devices** (`PhoneDevices.dc.html`, 390 by 844, fixed root, interactive)

- Shows: Devices at phone width: the table turned into stacked list items, so nothing is squeezed. Name and state on two lines, the live figure at the right, 58 px a row, five rows and the filter visible at once.
- Try: the filter chips, any row (its actions open under it), Tweaks > lang both, dark, role viewer.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: None.
- Normal motion: Rows arrive in turn; the action row unfolds.
- Stands for: the devices screen at phone width.
- Still unbuilt in the real app: The stacked rows with actions under the row are design only.

**Phone: connection guard** (`PhoneGuard.dc.html`, 390 by 844, fixed root, interactive)

- Shows: The guard takeover on a phone: the whole screen is the question. A real countdown inside a rotating progress ring, one full-width confirm action in the thumb zone, a quieter roll-back action and what will be restored.
- Try: I am still connected (success), Roll back now (failure), Tweaks > stage, motion calm (the ring stills, the number stays), lang.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: A progress ring rotates round a number that counts down; lead panel behind it; the confirm action is the one filled button; success bursts with a drawn tick; failure shakes with a red pulse.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the connection-loss guard, at phone width.
- Still unbuilt in the real app: The progress ring; the guard logic exists.

**Phone: tools** (`PhoneTools.dc.html`, 390 by 844, fixed root, interactive)

- Shows: Phone tools: the tool picker as a segmented control, a result hero with the average and a latency line, target chips, and the live log as a short terminal.
- Try: the tool buttons, target chips, Run (success), Tweaks > stage failure.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: The latency line draws in; log lines arrive one by one; the Run action is the one filled button.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: ping, traceroute and lookup run on the router.
- Still unbuilt in the real app: The latency line and live log are design only.

**Phone: first run** (`PhoneSetup.dc.html`, 390 by 844, fixed root, interactive)

- Shows: First run on a phone: a radar finds the router, the five steps are a compact pipeline, the sign-in method is two thumb-size buttons, and the single Next action sits in the thumb zone.
- Try: the sign-in buttons, the reveal eye, Next (success), Tweaks > stage loading, empty and failure.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: A radar sweeps with blips; the current step rotates; Next is the one filled button; success bursts; failure shakes.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the first-run screens at phone width.
- Still unbuilt in the real app: The scan radar is design only.

**Phone: settings and notifications** (`PhoneSettings.dc.html`, 390 by 844, fixed root, interactive)

- Shows: Phone settings: the four notifications that need you as a stack, then look, language and motion as thumb-size segmented controls, and the app lock switch.
- Try: the language, theme and motion buttons (they mirror the Tweaks), the lock switch, Tweaks > lang, dark, motion.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus `stage` (loading, empty, ready, success, failure; default ready).
- Dramatic motion: Toasts fly in in sequence; segmented indicators slide with a spring.
- Normal motion: staggered spring entrances for every tile and row, hover lift and tilt, press ripple and scale, spring switch thumbs, sliding segmented indicators, expanding chips, animated focus rings.
- Stands for: the language and theme choices the app stores.
- Still unbuilt in the real app: The notification stack and motion choice are design only.

**Phone: two-key confirmation** (`PhoneSuper.dc.html`, 390 by 844, fixed root, interactive)

- Shows: The two keys at phone width: the same scene with the line turned upright. What will be written is at the top, the two cylinders and the bolt go down the line to the router, and the emergency exit stays at the foot under the thumb.
- Try: key 1, key 2, then the bolt or Slide it for me; Emergency exit; Tweaks > motion, dark, accent, lang both.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: The keys turn, the upright line charges, the bolt runs down to the router and the line connects.
- Normal motion: None.
- Stands for: the two-key confirmation at phone width.
- Still unbuilt in the real app: Design only.

**Phone: prepare for brother mad** (`PhoneMad.dc.html`, 390 by 844, fixed root, interactive)

- Shows: Level 3 and Level 4 at phone width. Level 3: the stripes, sirens and the snapping line, five stamped lines, who loses what, four dated past changes and three questions, in a part that scrolls. At work the meeting words take over. Back out is the large button under the thumb; Wait until nobody is on the Wi-Fi and the slow hold are above it, and nothing covers them. How mad he gets in a meeting stands in it: ten flames and a small call window that freezes and catches fire, stamped a guess, not a measurement.
- Try: Level 4, At work and Hide words (canvas only, at the foot), the hold, Back out, Tweaks > motion off, dark, lang both.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: The title slams, the sirens sweep, the line snaps, the hold fills in 3 s.
- Normal motion: None.
- Stands for: the warning at phone width.
- Still unbuilt in the real app: Design only. The phone also vibrates twice when the line snaps, unless vibration is off.

**Phone: Level 4** (`PhoneLevel4.dc.html`, 390 by 844, fixed root, interactive)

- Shows: Level 4 at phone width: the house in one row, the three questions, the dated past changes stamped Really happened, the stamped bubbles, then the ledger, in a part that scrolls. Below it, never covered: the four-second hold, Wait until nobody is on the Wi-Fi, and Back out, the large one under the thumb, which holds the focus. How mad he gets in a meeting stands in it: ten flames and a small call window that freezes and catches fire, stamped a guess, not a measurement.
- Try: scroll the middle; At work and Hide words (canvas only); Back out, Show it again, the hold (click again to let go), Open the four keys; Tweaks > motion off, lang both, role viewer.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: The rooms go dark one by one, the bubbles slam in, the stamp hits, the hold fills in 4 s.
- Normal motion: The rooms light again after Back out.
- Stands for: the Level 4 warning at phone width.
- Still unbuilt in the real app: Design only here. The phone also vibrates once for the stamp, unless vibration is off.

**Phone: World War 3 warning** (`PhoneNuclear.dc.html`, 390 by 844, fixed root, interactive)

- Shows: The World War 3 warning at phone width: the sign, the line, the turning grain, the meter, the short line that the owner can still do it, and the three buttons under each other. Stand down is the lowest and the largest, under the thumb, and has the focus; Launch anyway is the smallest and the farthest, with its countdown. How mad he gets in a meeting is left out here for lack of room.
- Try: wait three seconds; the buttons; During a war (canvas only, at the foot); Tweaks > motion off, lang both, role viewer.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: One soft fade, the sign turns, the rings spread.
- Normal motion: None.
- Stands for: the World War 3 warning at phone width.
- Still unbuilt in the real app: Design only. The phone vibrates once when it opens, unless vibration is off.

**Phone: permanent brother record** (`PhoneRecord.dc.html`, 390 by 844, fixed root, interactive)

- Shows: The record at phone width. The strip is the first thing under the app bar, then the hero with its one number, then three tabs so that nothing of the desktop screen is missing: Record (search with its regex button, the timeline and its actions, which scroll), Rules (what goes through now, the line that says who is in control, the two pictures of super high expectations, the cleanliness check, the chain check, the exports) and Settings. Add an incident opens a sheet from the bottom. All seven states.
- Try: the three tabs; the six ticks in Rules; the area chips; Add an incident; Make peace; the actions of an entry; search; Tweaks > record, dark, lang both, motion off.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: The stamp slams onto the hero, unless motion is off.
- Normal motion: Entries rise one after the other; the sheet springs up.
- Stands for: the record screen at phone width.
- Still unbuilt in the real app: Design only. The state switch is canvas only and is in Settings.

**Phone: the Level 1 sheet** (`PhoneRecordLevel1.dc.html`, 390 by 844, fixed root, interactive)

- Shows: The Level 1 sheet at phone width, over Wi-Fi: the row it came from with its warning line, the two things he will bring up, the short line that the owner can still do it, and the three buttons under each other. Back out is the lowest and the largest, under the thumb, and has the focus. How mad he gets in a meeting stands in it: ten flames and a small call window (left out with both languages) that freezes and catches fire, stamped a guess, not a measurement.
- Try: the three buttons, Show it again, Tweaks > record, dark, lang both, motion off.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: None.
- Normal motion: The sheet springs up from below; a gap runs along the line.
- Stands for: the Level 1 sheet at phone width.
- Still unbuilt in the real app: Design only.

**Phone: full history** (`PhoneHistory.dc.html`, 390 by 844, fixed root, interactive)

- Shows: The full history at phone width: the day strip across the whole width, then the chip that hides busy settings, then one compact row per change. Compare and One setting use the same strip and lane.
- Try: Timeline, One setting and Compare; any tall mark; Tweaks > dark, lang both.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: None.
- Normal motion: The marks grow in time order.
- Stands for: change history at phone width.
- Still unbuilt in the real app: Design only. Devices, logs and the recorder have their own phone rows in the menu.

**Phone: outside address history** (`PhoneWan.dc.html`, 390 by 844, fixed root, interactive)

- Shows: The outside address at phone width: the address now, the provider notice, the 30 day bars and one row per address.
- Try: Copy, any row, Tweaks > dark, lang both.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: None.
- Normal motion: The bars grow from the left.
- Stands for: the internet screen at phone width.
- Still unbuilt in the real app: Design only.

**Phone: logs** (`PhoneLogs.dc.html`, 390 by 844, fixed root, interactive)

- Shows: The logs at phone width: the levels as one row of counts that are also the filter, the sources as chips, then grouped rows that open in place.
- Try: the levels, the sources, any row, Copy for a bug report, Tweaks > dark, lang both.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: None.
- Normal motion: A row opens under itself.
- Stands for: logs at phone width.
- Still unbuilt in the real app: Design only.

**Phone: key confirmation** (`PhoneKeys.dc.html`, 390 by 844, fixed root, interactive)

- Shows: The key confirmation at phone width, as a centred sheet with a margin over the dimmed Wi-Fi screen: the level and the change, then one part that scrolls with the brother status, the vault (which stays at the top while the cards pass under it) and the key cards, and a foot that always shows Cancel and the turn button beside each other. Same keys, same states, every control at least 48 px. How mad he gets in a meeting follows the level, after the last card: ten flames and a small call window that freezes and catches fire, stamped a guess, not a measurement.
- Try: scroll down, tick, type RT-AX86U, hold key 3, tap 1, 2, 3 in order, tick key 5, turn; Cancel; the three canvas-only buttons at the bottom edge step through the states, the level and where he is; Tweaks > record war, motion off, lang both, role operator.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: The same cylinders, beams, hold ring and opening core, smaller.
- Normal motion: Cards raise and fold; the house moves slowly.
- Stands for: the key confirmation at phone width.
- Still unbuilt in the real app: Drawn while the app was being built to the same description in another lane; not evidence about it.

**Phone: war prevented** (`PhoneWarPrevented.dc.html`, 390 by 844, fixed root, interactive)

- Shows: War prevented at phone width: the scene at the top, the word across it, his line with its stamp, the three facts and the reason, and the buttons under each other with Good, keep the peace largest and focused. How mad he gets in a meeting is left out here for lack of room.
- Try: the buttons; the two canvas-only buttons at the bottom edge (state, operator); Tweaks > motion off, lang both, role operator.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: The same scene, smaller.
- Normal motion: None.
- Stands for: the war prevented screen at phone width.
- Still unbuilt in the real app: Design only; the app was built in another lane.

**Phone: welcome page designer** (`PhonePortalDesigner.dc.html`, 390 by 844, fixed root, interactive)

- Shows: The same designer on a phone, the page first. Top: back, the page name with its saved state, undo, redo, More. The page fills the middle with its selection and toolbar. Below: the truth about /portal in one line that opens nothing, then Add, Layers, Pages, Edit, Preview and Publish; Add, Layers, Pages (with Templates) and the inspector come as bottom sheets over the lower part, so the page stays in view.
- Try: tap something on the page, then Edit; Add a block; the eyes in Layers; Templates under Pages; undo; Preview; Publish; More; the canvas-only button at the bottom edge steps through the nine states; Tweaks > lang both, dark, role viewer, motion off.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: None.
- Normal motion: Sheets rise.
- Stands for: the designer at phone width.
- Still unbuilt in the real app: Design only, as on the desktop board. Blocks are moved with the arrows here; dragging is a desktop thing.

**Phone: one purpose** (`PhonePurpose.dc.html`, 390 by 844, fixed root, interactive)

- Shows: The poster at phone width: the face and the purpose in both languages first, the five levels under the thumb, then why bandwidth is locked, the nine areas and the after lines. The page scrolls. The lines of the single screens are on the desktop poster only; on a phone they stand under the heading of their own screen.
- Try: the five levels, Let it climb, scroll; Tweaks > accent, motion, dark, lang both.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: The same face, smaller.
- Normal motion: The area cards rise.
- Stands for: the purpose line, the bandwidth note and the after lines at phone width.
- Still unbuilt in the real app: The poster is a design.

**Phone: narcissism meter** (`PhoneNarcissism.dc.html`, 390 by 844, fixed root, interactive)

- Shows: The narcissism meter at phone width: the mirror and the number first, the rank, the bar, then the seven ranks, the points per level, that a reset is not possible, and What he will bring up by year. The page scrolls. The dial is left out; the bar says the same.
- Try: the seven ranks, scroll; Tweaks > motion, dark, lang both.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: The same mirror, smaller.
- Normal motion: The rows rise.
- Stands for: the meter at phone width.
- Still unbuilt in the real app: A design, as on the desktop.

**Phone: before he finds out** (`PhoneFoundOut.dc.html`, 390 by 844, fixed root, interactive)

- Shows: The same list at phone width, one card per thing with its three actions under it, and the scene as a full sheet with Not yet, hurry and Put it on the record under the thumb. The page scrolls. The narcissism card is left to its own board.
- Try: I know now, He found out, the two buttons of the scene; Tweaks > motion, dark, lang both, role operator.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: The same scene, smaller.
- Normal motion: Cards rise.
- Stands for: the screen and its scene at phone width.
- Still unbuilt in the real app: A design, as on the desktop.

**Phone: map** (`PhoneLineMap.dc.html`, 390 by 844, fixed root, interactive)

- Shows: The map on a phone: nine letter tiles, and the chosen line as a vertical track with every station, 52 px a stop. The train is at the current one; search looks through all lines at once.
- Try: the tiles, any station (the train moves), search; Tweaks > lang both, dark, motion.
- Tweaks: accent, dark, motion, firmware, role, record, lang.
- Dramatic motion: The track grows when the line changes.
- Normal motion: Stops arrive in turn.
- Stands for: the map of the phone.
- Still unbuilt in the real app: Design only.

### Shared shell components (page id `components`)

**Navigation (shared component)** (`Rail.dc.html`, 264 px wide component, interactive)

- Shows: The one dark navigation every desktop board imports: router name, a filter with its regex button, the pinned screens, then nine task groups. Each row is the workspace tab for that screen, with its icon, name and a close button on hover or focus. Only the group of the current screen is open.
- Try: type in the filter, flip the regex button, fold and open groups, the collapse button at the foot; Tweaks > page (any id such as wifi, edmap, history), mode collapsed, pending, firmware stock, lang, dark, accent, motion.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus its content props.
- Dramatic motion: None.
- Normal motion: Groups unfold, the current marker grows, close buttons fade in.
- Stands for: the left navigation and the tab strip, which were two columns.
- Still unbuilt in the real app: One navigation for both was design only when this was drawn. Drag to reorder is not shown on the canvas.

**Top bar (shared component)** (`TopBar.dc.html`, 1176 px wide component, interactive)

- Shows: The top bar every desktop board imports: one 64 px row with search and its regex button, the household allowance, Live or Review, undo, redo, notifications, More and the account; the strip of the permanent brother record (peace calm, settling amber, war red, with the count and the link); then the page title, the line with his face (what he would say about this screen, then the one purpose), on bandwidth screens the note why they are locked with Unlock for the owner, and the small line that lights the part of the network this screen affects, the slim read-only bar when the policy locks the router, and the sections of the screen.
- Try: More (the menu opens), Live and Review, the regex button, Unlock for 10 minutes with Tweaks > policy on, the sections; Tweaks > record (peace, settling, war), seg (which part of the line is lit), title, tabs, active, role, lang, dark.
- Tweaks: accent, dark, motion, firmware, role, record, lang, plus its content props.
- Dramatic motion: None; traffic runs along the lit part of the small line.
- Normal motion: The menu grows from its button; the Live marker slides.
- Stands for: the app header, which was two rows of icons.
- Still unbuilt in the real app: The small line and the More menu were design only when this was drawn.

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
