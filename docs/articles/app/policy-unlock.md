---
title: The ten-minute unlock
category: app
order: 36
summary: Open every restriction on the router for ten minutes, after a whack-a-mole round and the two-key confirmation.
status: ready
related: safety/change-safety, safety/change-history
---

The app is read-only by policy: every router write is refused, and a second guard blocks the settings that can slow the Wi-Fi or the internet. The **ten-minute unlock** is the deliberate exception. It opens everything for ten minutes, then closes by itself.

## Where it is

The read-only banner at the top of every router screen carries an **Unlock for 10 minutes** button. The same action is in the command palette (`Ctrl+K`, "Unlock the router for 10 minutes") and in the top bar's lock button.

Only the owner can do it. An operator or a viewer sees the button but is refused, with the reason.

## What it takes

Three things, in order, and none of them alone is enough.

1. **You have to be the owner**, already signed in to this app.
2. **A whack-a-mole round.** Nine holes, one mole at a time, six hits inside thirty seconds. Click a hole with a mole, or press its number on the keyboard. Every hole is a real button, so the round works with a screen reader and with Tab and Enter.
3. **The two-key super confirmation**, the same ceremony the app uses for every destructive action: turn key 1, hold key 2, slide all the way.

The server checks the round it issued, the number of hits, and the elapsed time, then checks the single-use token from the confirmation. It also checks the account. Nothing is written into the browser that could be replayed.

## While it is open

- **Every restriction is off**: the read-only mode, the grants list and the speed guard.
- **Every change still goes through the normal path**: a preview, the safety timer, a read-back and one-click undo. The app does not become a raw shell.
- **Every change is recorded with your name**, so the change history and the who-changed-what page show exactly who did it.
- **The banner changes** to "Unlocked. Every restriction is off for N more minutes" with a **Lock now** button, so ending it early takes one click.

## How it ends

- **After ten minutes**, by itself. The page notices within a few seconds and shows the read-only banner again.
- **When you press Lock now**, immediately.
- **When the app restarts**, immediately. The opening lives in memory only and is never restored from saved settings, so a restart always comes back locked.

The server holds the timer, so closing the page or losing the connection does not extend it.

## What it records

The unlock itself is written into the app's saved settings as the last opening: the time, your name and when it ends. That shows up in **Version history** as a settings revision. The changes you make inside the window are recorded in the change ledger as usual.

## Limits worth knowing

- **The round is a ceremony, not a proof.** A scripted client that speaks the same endpoints could send a made-up result. What actually protects the router is the account, the session, the single-use token and the deliberate speed bump. Treat the round as a way to stop an accidental click and a half-asleep person, not as a security boundary.
- **No address is recorded** for who unlocked it, for the same reason no change records one: the app does not store where a request came from.
- **Ten minutes is the maximum.** The server clamps any longer request.

## Accessibility

- The board is a labelled grid of buttons; the mole's hole says so in its accessible name, and a status line announces each move and the score.
- Number keys 1 to 9 play without a pointer.
- Under reduced motion the mole disappears and appears without the pop animation, and the countdown still works.
- Escape or Cancel closes the round and unlocks nothing.
