---
title: The change-safety screens
category: safety
order: 10
summary: The Live and Review switch, the four keys, the Level 3 warning, the reboot launch, live progress, the history manager and the household screen with its top talkers tab.
status: in-progress
related: safety/change-safety, safety/change-history, safety/undo-changes, safety/super-confirmation
---

This page describes what you see and press. The server rules behind it are in [Change safety, live mode and the household](change-safety.md).

## The top bar

Four things sit beside the search box. The **allowance chip** reads, for example, "Allowance: Level 1 · Your brother is home (desk PC on Wi-Fi)"; it opens the household screen. The **Live / Review** switch chooses how changes apply. **Undo** and **Redo** buttons show their shortcuts in a tooltip. When nobody is set up yet the chip says so, and when your brother has only wired devices it says it cannot tell.

## Live and Review

In **Live** mode (the default) a change applies by itself after a short pause that you can use to discard it; there is nothing to review. A change that needs the four keys waits until you leave the field you are typing in, then asks for them. If you cancel the keys the change stays in the pending-changes bar, where **Apply now** tries again and **Details** shows the exact old and new values. In **Review** mode the same bar shows **Review and apply**, and you check the preview first. In both modes **Later** schedules the change for a set time or for when the house is quiet (nobody's devices on the home Wi-Fi).

After a live change an **Undo** toast stays for eight seconds. The screen you are on reads the router
again behind what you see and swaps the new picture in when it is ready, without a loading flash and
without closing the sections you opened.

## Screens that refresh by themselves

Overview, the traffic screens, logs, the maps and canvases, Wi-Fi diagnostics and the other screens
that keep reading the router change only what is different: numbers update where they are, meters
glide, and new rows arrive one by one. What you typed, the box you are in, your scroll position and
open sections stay as they are. When the router answers the same as before, maps and canvases are not
redrawn at all.

## Undo and redo

`Ctrl+Z` undoes the last router change, `Ctrl+Shift+Z` or `Ctrl+Y` redoes it. They also live in the Ctrl+K palette, in the right-click menu and in the top bar. They never run while focus is in a text field, a text area or a menu, so those keep their own undo. An undo or redo is itself a change with an impact level, so it asks for the same keys.

## Impact levels on every control

Every setting that has a level shows a small badge beside its name: Level 0 green, Level 1 blue, Level 2 amber, Level 3 red and Level 4 plum, each with its own icon. The review dialog lists the reasons behind the highest level and an estimate of how long the house is disturbed.

## War prevented: Level 4 while his devices are on

Level 4 is locked while any device of somebody in the household is on the home Wi-Fi. Trying one anyway shows **War prevented** and changes nothing: the server refuses it (423, `L4_LOCKED`), whatever keys come with it. If the router cannot be read, the careful answer is locked. When nobody in the household has a device set up, there is nothing to lock on.

The owner can **unlock it for ten minutes with five keys**. The top bar then counts down and locks again with one press; a restart is always locked. Unlocking is not confirming: the change still asks for its own five keys. A change that waits until nobody is on the Wi-Fi needs no unlocking. Switching the lock off, under Change safety, takes the five keys too. What the brother says on that screen is made up and stamped so.

## Before he finds out

The **Before he finds out** screen lists two things: router problems the Wi-Fi check finds that nobody has looked at, and settings that were changed past the household's limit. **I know now** clears a line. **He found out** opens its own scene, puts the thing on the permanent record and adds twice the points of its level to the narcissism meter, because he found it first. A line on every page counts what is open, for the owner only. The router is only read, when the screen opens and every ten minutes while the app is in front. When the router can not be read the screen says so instead of saying there is nothing. Changes made outside this app are not found.

## Narcissism meter

Every madness adds to a meter that only goes up: Level 1 adds 1, Level 2 adds 5, Level 3 adds 20 and Level 4 adds 100. Each warning says what you will get, the message after a change says what you got, and the line under the top bar shows the number on every screen. The whole meter is on the permanent brother record, under Change safety and in Household, and **What he will bring up** lists everything with its date.

Undo puts a setting back and never lowers the meter, and an undo is not counted as a new madness. Peace or marking a mistake leaves it too. There is no reset. What was already in the change history and on the record counts with its own date, because he brings up the past from years ago. Actions and reboots count when they are allowed to go. The file is `narcissism-meter.jsonl` in the data folder; it is only added to, each line carries the hash of the line before it, and a change made outside the app shows. It is a household joke, not a diagnosis, and nothing is sent anywhere.

## One purpose

The app says everywhere that it has one purpose: to stop your brother getting mad. The line stands under every page heading with a reason of its own for that page, on the sign-in and loading screens, in the side bar, in the confirmations and on the Unkick page. What he would do is a guess and nothing is measured.

Locked settings say **Locked so brother stays calm**, and every lock reason ends with the same sentence. On the screens that share out the internet a note says that bandwidth controls are locked for one reason only. It says locked only while they are. Setting **Warnings** to fewer hides the page lines; the lock reasons stay. The locks themselves did not change.

## How mad he gets in a meeting

Every level has a meter of ten flames, because even one second lights him up: none at Level 0, seven at Level 1, eight, nine and ten. It stands on every warning, in the vault and on War prevented, and all five together under Change safety and Household. It is a guess and says so; no meeting is read.

## Four keys

A change above the level your household chose, or above what it allows right now, asks for four keys, in any order. With the default choice of Level 1, a Level 1 change asks for none:

1. **Acknowledge** each person who is affected.
2. **Type the name** of the change exactly.
3. **Hold** the button for the time the server asks for (1.5 seconds).
4. Press **Ctrl+Shift+Enter**.

The dialog is a vault. Each key you finish turns its cylinder, sends a beam to the core and lights its part of the ring; the last one opens it. A finished key folds to one line and can be opened again. A Level 4 change has a fifth key, and holding takes four seconds. With less motion every state stands still.

**Brother status** stands beside it: whether he is home, what the schedule says now, which of his devices are on the home Wi-Fi, what keeps the peace against what this change is, the state of the permanent record, and an estimate of the outage. It says only what is known. The dialog also draws a picture of what the change does.

If the household does not allow this much disturbance right now, the dialog says who limits it and why. Only the owner can override that, and the override still needs the four keys.

## Level 3: Prepare for brother mad

Before the keys, a Level 3 change fills the screen with a warning headed **Prepare for brother mad**. Cancel is always available and the Continue button waits a moment so the warning is read. With reduced motion the warning is a still page.

## The words he may make up

Level 2, 3 and 4 warnings show words your brother may invent: three on Level 2, five on Level 3 and eight on Level 4, each stamped **made up**. They come from 42 phrases and move on each time. When somebody's weekly schedule says **at work** now, the meeting phrases lead ("You cut my meeting off.", "My boss saw me freeze.") and the warning names the working hours; it only reads the schedule and cannot know about a real meeting. Otherwise Level 2 and 3 carry one meeting phrase, since a call can be at any time.

**Think first** lists questions that are real, such as "Could he be in a meeting right now?" and "Who puts it back if it goes wrong?". The words can be turned off with **Show the made-up words on warnings** on this screen's settings; the warnings, the questions and the keys stay.

## Level 4: he will make things up

A Level 4 change stays changed until somebody changes it back. Its full-screen warning shows the devices going dark, then words your brother may invent about you, such as "Selfish!" and "You always do this.". Each one is stamped **made up**. Three lines say what is really true: every device is joined again by hand, waiting does not fix it, and an undo drops the devices a second time. The focus starts on **Back out, keep the peace**; going on takes a four-second hold, by pointer or with Space or Enter. With reduced motion the scene is a still page.

After it come **five keys**: the four above, with a four-second hold, and **It stays changed**, a box to tick.

## Rebooting: the launch control

A reboot cannot be sent with a button. After the four keys a launch panel opens: lift the **safety cover**, flip the **arm** switch, read the **launch code** and type it back (three wrong tries abort the launch), hold **key 1 and key 2** together, start the **10 second countdown** (**ABORT** works until the end), then press the big red button. The panel shows the run's timeline until the router answers again and its settings have been read back.

## Progress for everything that takes time

Applying, undoing, restoring, a quiet apply and a reboot all show a live timeline that keeps updating until the router has really answered. The dialog can be hidden; the run continues.

## The history manager

Open **History manager** from the Safety section. It has seven views:

- **Timeline**: every change by day or by area, with who made it, the mode, the impact and any owner override.
- **Compare**: pick any two versions or bookmarks and read what differs.
- **One setting**: the history of a single setting, with a button to put it back.
- **Bookmarks**: named points you can restore.
- **Statistics**: changes per day, per impact, per person and the most changed settings.
- **Pending**: changes waiting for a time or a quiet house, with a Cancel button.
- **Export**: JSON, CSV, Markdown, HTML or PDF of the entries that match the filters. Secrets are never included, and a CSV cell that starts with a formula character is neutralised.

The filters are area, mode, impact, person and dates. The search box has the regex builder beside it; a pattern is checked before it is sent.

Every entry opens into its changes, each with a **before and after picture** built from its real old and new values: the Wi-Fi spectrum for channels, the address pool for DHCP and the router address, the packet path for port rules, firewall decisions, queue bars, VPN routing, the weekly parental grid, the network map for device lists, and a generic before-and-after for everything else. The same picture appears in the four-key dialog, the review dialog and the progress dialog. Each is labelled as a visual explanation, plays on demand and has a **Step** button that reduced motion uses.

**Restore** puts one setting, or everything, back to a point. Secrets are skipped and reported, never restored.

## The household

The **Household** screen has five views. **People** has the household limit, "Most brother madness allowed" (0 to 3), then one card per person: name in English and Cantonese, the devices that say they are home, the Home Assistant entities, a weekly schedule you paint with a brush (at work, sleeping, at home, erase; drag, or use the arrow keys and Space) and what they put up with at work, asleep, at home and away. The first person is **Your brother** (你兄弟). **Who is home** shows presence. **Home Assistant** stores the address and token (the token goes to the vault and is never shown again). **Home Wi-Fi** chooses which networks count as home and sets the time zone.

Presence comes only from which home Wi-Fi network a device is connected to, and from Home Assistant entities the owner picked. There are no pings, no address tracking, no location and nothing is stored. A person with only wired devices shows as unknown, which counts as home.

### Who uses the most

The **Who uses the most** tab, also available as its own **Top talkers** screen under Monitor, ranks devices by what they are downloading or uploading right now, over the last minute, or in total. Devices that belong to a person carry their name, and a second list totals each person. It reads the router's connection table every three seconds and says plainly when the router does not count bytes.

## What is not finished

The screens are driven against the pretend router and checked in a desktop-size browser; the 360 px layout, a real router and a real Home Assistant are not yet verified.
