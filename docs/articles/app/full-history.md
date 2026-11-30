---
title: Full history and the recorder
category: app
order: 61
status: ready
summary: Every router setting, the line, devices, internet addresses and logs, kept in a local repository with a commit every five minutes.
related: safety/change-history, app/data-folders
---

# Full history and the recorder

Open **Home, Full history** (owner only).

## What is recorded

Every five minutes the recorder reads the router (it never writes to it) and makes one commit in `history/recorder` inside the data folder, even when nothing changed:

- `settings/` every setting the router reports, one line each
- `events/` what changed: settings (and whether this app did it), the internet address, the connection, restarts, devices joining and leaving
- `readings/` the line, load, memory, temperatures, radios and devices
- `logs/` the app's own log (requests, refusals, slow router commands, server and browser faults) and new router log lines
- `wan/addresses.jsonl` every internet address with when it was first and last seen

An unreachable router is recorded too. Nothing is sent anywhere.

## Secrets

A value that is or may hold a secret (passwords, keys, sign-in lists, certificates, pins, accounts) is kept only as a salted fingerprint. You can see that it changed, never what it is. Commands and requests are kept by shape, without their data.

## The screen

**Timeline**, **One setting** (with a way to put an old value back through the changes bar), **Compare** any two points, **Internet addresses**, **Devices seen**, **Logs** (with a copy for a bug report) and **Recorder**.

When the provider shares one address between homes, the app shows the address the router itself learned from outside, or says that none is known. No outside service is asked.

## Settings

`RECORD=0` turns the recorder off. `RECORD_EVERY_MS` changes the interval. Small files are packed by themselves; nothing is deleted.
