---
title: Data folders
category: app
order: 60
status: ready
summary: Where the app keeps its own data, how much there is, and its local history.
related: app/app-updates, setup/backing-up-data
---

# Data folders

Open **App, Data folders** (owner only) to see where the app keeps its own data, what is in it, how much space is left and the local history of the folder.

## Local history

A few seconds after the last settled change, the folder is saved to a local repository inside itself. Many quick changes make one save, and a problem with the history never stops the change that caused it. **Save now** saves at once. Nothing is ever sent anywhere.

Sign-ins, caches, logs, temporary files and the two other histories are left out. The encrypted vault and its key are saved as they are on disk, so treat a copy of the folder as private.

## Choosing the place

In a container the folder is a volume fixed at `/data`. Point the `router-data` volume at another place when you deploy, copy the old volume's files across, then start. Run directly, set `DATA_DIR` before starting.

## Not built yet

There is no folder picker or move inside the app, and no upload of the history.
