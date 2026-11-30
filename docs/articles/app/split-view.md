---
title: Split view
category: app
order: 15
summary: Several screens side by side in panes you can drag, split, pin and lock, with a layout kept for each person.
status: in-progress
related: app/workspace-tabs, app/command-palette
---

Open **Split view** in the Home group, or from Ctrl+K. It starts with Overview on the left, Devices at the top right and Logs below.

## What you can do

- **Add a screen** lists every screen with a search. The same screen can be open twice.
- Drag a tab onto the edge of another pane to split it, or onto its middle to join it. Drag the line between panes to resize them.
- Each tab has a **Close** button with its name. Right-click a tab, or use the keyboard, to pin, lock, move, float or maximise it.
- **Search tabs** finds an open tab; the `.*` button switches to a pattern with its own builder.
- **Reset layout** puts the first layout back, and **Undo reset** is there for twelve seconds.
- The layout is remembered in this browser for the signed-in person. Below 600 pixels every pane folds into one group.

| Keys | Does |
| --- | --- |
| Alt+Shift+W | Close the tab |
| Alt+Shift+P, Alt+Shift+L | Pin, lock |
| Alt+Shift+arrows | Move the tab to the next group |
| Alt+Shift+N | Move it to a new group |
| Alt+Shift+M | Maximise the group |

## How it works

Panes are built with dockview 8.9.1 (MIT), served by the app itself from `/vendor/dockview` with its licence; its hashes are checked by the tests. Each pane is this app without its bars, in a frame from the same address. Only `/?pane=1` may be framed, and only by the app itself; every other page refuses to be framed. Moving a pane does not load it again, and a change made in one pane shows in another when that pane next reads the router.

## What is not finished

The tabs in the side bar are still the app's own strip. A pane in the background keeps reading the router. Split view was driven with a mouse and a keyboard in the demo, at 1440, 1024 and 390 pixels; it was not driven on a real router or with a touch screen.
