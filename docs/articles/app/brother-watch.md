---
title: Who changed what
category: app
order: 35
summary: One read-only page that names the account behind every recorded router change, with the exact value before and after.
status: ready
related: safety/change-history, app/accounts-and-roles
---

"Who changed what" lives in the **Records** section of the sidebar. Its screen title is **My brother is mad**, because the reason most people open it is that something changed and nobody will admit to it.

The page reads; it never writes. There is no undo, no restore and no button that touches the router.

## What it is for

Answer three questions without guessing:

- **Who** made a change, by the account that applied it.
- **What** changed, setting by setting, with the exact value before and after.
- **When** it happened, in UTC, with your own local time in the tooltip.

## What it reads

The page joins the records the app already keeps:

| Record | What it answers |
| --- | --- |
| Router change ledger | The account that applied each change, the exact values, the risk, the status and whether it can still be undone |
| App settings revisions | Changes to the app's own saved settings, recorded for comparison |
| Accounts | Every account, its role and how many sessions it has open now |
| Sessions | How many people are signed in at this moment |

## Reading the log

Each row shows the time, the person, the kind of change, the risk and the values.

- **Router change** rows come from the change engine. They name the account that applied them.
- **App settings** rows come from the app's own revision file. Most of them were written by the app itself and carry no account, so the person is shown as **unrecorded**. That is the honest label, not a missing row.

Filters are plain buttons: press a person or a kind to narrow the list, and press it again to widen it. The count on each button is the number of matching rows.

### Search

The search box has its own regular-expression builder beside it (the small tune button, or <kbd>Alt</kbd>+<kbd>R</kbd> to switch modes). Plain mode matches the whole row as text, including values. Regex mode uses the browser's own engine with bounded input, so a bad pattern reports itself instead of freezing the page.

## The details dialog

Press **Details** on a row to open everything that row holds:

- the exact timestamp,
- the account name, its role and its internal id,
- the risk, the status and the note the change carried,
- every changed setting, with the value before and the value after,
- for an app settings revision, the path-by-path difference from the revision before it.

Values are shown in a monospace block so personal wording never rewrites a setting name or a value.

**Secret values stay hidden.** A password, a key or a pre-shared secret is stored by the app in its encrypted vault, not in the change record, so the dialog shows `(hidden)` and never the value.

## The source badge

Every row, the page header and the details dialog carry a badge naming where the change came from.

- With no personal wording file loaded, the badge reads **others**.
- With a personal wording file loaded, the badge shows your own name for a self-hosted web app, because the app rewrites its visible labels from your file. The shipped personal wording file maps that phrase to its own term, so the badge reads that term instead.

The badge follows the file, not the other way round: load a file and it changes immediately, clear the file and it returns to **others**. Nothing private is stored in the app's source.

## Export

**Export** downloads one JSON file with every recorded change, every value and every account. It is the same data the page shows, with secret values still hidden. The file is named `change-audit.json`.

## What it cannot tell you

The page is only as complete as the records behind it, and it says so on screen:

- **No address or browser.** The app records which account made a router change. It does not store the address or browser the change came from, so the page does not pretend to know.
- **Changes made outside the app are invisible.** Anything done in the router's own web interface, or over plain SSH from another machine, never reaches this ledger.
- **An app settings revision is not always attributed.** Those writes are recorded by the app without an account, so they read **unrecorded**.
- **A record lives as long as its store.** The router ledger keeps the newest 200 changes; the revision file keeps its history until somebody prunes it from **Version history**.

## Privacy and safety

- The page is read-only for every signed-in account; it exposes no write route at all.
- Secret values are never included, in the page or in the export.
- The export is a plain download made in your browser; nothing is sent anywhere.
