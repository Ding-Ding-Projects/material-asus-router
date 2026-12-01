---
title: Portal creator
category: wireless
order: 13
summary: Design the guest welcome page by hand, see it on a phone, and publish it on the home network.
status: ready
related: wireless/slow-wifi, router/wifi
---

The portal creator is a page builder for the page your guests see. Open **Portal creator** in the Wi-Fi group.

## Build a page

1. Choose a page in the bar: Welcome, Terms, You are online or Problem.
2. Start from a template (Cafe, Home, Event, Night or Plain), or drag blocks from **Add**. A line shows where the block will land. A click or a tap adds it too.
3. Choose a block to change it. **Content** holds its words and links, **Style** its colours, size, corners and shadow, **Layout** its width, alignment and spaces. Drag the side handle to change the width.
4. **Layers** lists every block, and **Page** sets the background, the lettering and the widest size.
5. See it as a phone, a tablet or a desktop. **Preview** lets you follow the buttons.

| Keys | What they do |
| --- | --- |
| Up, Down | Choose the block before or after |
| Alt with Up or Down | Move the block |
| Ctrl+D, Delete | Copy or remove the block |
| Ctrl+C, Ctrl+V | Copy and paste a block |
| Ctrl+Z, Ctrl+Shift+Z | Undo, redo |
| Ctrl+S | Save |
| Escape | Choose what holds the block |

## Save and publish

**Save** keeps a version; the last 50 are under **Files and versions**. Guests see nothing until you **Publish**, and after a later save they keep the published page until you publish again. The published page is at `/portal` on the address of this app. **Take it down** switches it off.

You can export a page as HTML, export the design as a file and import it again.

## What it does not do

- The router does not send guests to this page by itself yet. Share the link, or export the page.
- The Terms tick only has to be on before a button works. It does not give or stop internet access.
- Nothing is asked of guests and nothing is stored about them.

## Safety

Only the owner can save and publish. A design may hold only the blocks listed, and the server checks it again before it keeps or shows it. The page has no script, loads nothing from anywhere else, and words are always written out as words. Web addresses in buttons must start with http or https. Pictures are made smaller in the browser and kept inside the design.

## Verification

`tests/features/portal-designer.test.mjs` covers the checks, the tree edits, publishing and who may do what. The editor was driven in the demo at 1440, 1024 and 390 pixels. It was not tried with real guests.
