---
title: The permanent brother record
category: safety
order: 16
summary: One incident is enough. A record that only grows, what it does to the rules, and the warnings it puts everywhere.
status: in-progress
related: safety/change-safety, safety/change-safety-interface, safety/change-history
---

Open **Permanent brother record** in the Home group, or press the line under the top bar. It keeps what went wrong at home, and beside it every past change of Level 2 or higher from the change history, because those may be brought up too.

## Peace, war and settling

| State | When | What the house allows |
| --- | --- | --- |
| Peace | Nothing open, and the strict time is over | The household's own limit |
| War | An incident nobody made peace about | Level 0 |
| Settling | Peace was made less than 14 days ago (you choose the days) | Level 1 |

Anything above that asks for the keys, and only the owner can go past it. A change that waits until nobody is on the Wi-Fi is still allowed. **Be strict after an incident** switches these rules off; the warnings stay. If the record cannot be read, the app treats it as a war.

## Super high expectations

He has super high expectations: even a grain of rice turned around is enough to start a war. That goes for cleanliness as much as for the router, so an incident is about one or the other, the timeline can show cleanliness alone, and the sentence with its turning grain is on every warning. The **Cleanliness check** has six things to tick; it is kept in this browser and cleared every day.

## Why there are limits

The limits are here so your brother does not get mad, not because you cannot control the router. Every one of them names the way past it: the owner can go past the household's limit with the keys, and can unlock the read-only router.

## Putting something on the record

Say when it happened, how bad it was, what happened and what was said. It cannot be deleted. Afterwards you can **make peace**, **add a note**, or mark it as **a mistake**: a mistake stays, struck through, and no warning mentions it again. After a change of Level 2 or higher the Undo message also offers **It started something**, which opens the form with the setting filled in.

## Warnings everywhere

- A line under the top bar on every screen says whether there is peace and how many incidents are on record.
- Every setting with a level has a warning under its name, with the date you last changed it when it was Level 2 or higher.
- Before anything is applied, a warning comes first, whether or not keys are needed: a small sheet at Level 1, and the scenes at Level 2, 3 and 4. Undo, redo, restore and actions ask too.
- After the Level 2, 3 and 4 scene (and after Level 1 during a war) a nuclear warning follows: he puts up with 0.1 seconds, this change takes about so many, so many times too long. Launching stays locked for three seconds; it never flashes. With **Less**, only Level 3 and 4 and a war bring it.
- The scenes list what **really happened**, with dates, the same setting first. Words somebody may make up keep their **made up** stamp.
- **Wait until nobody is on the Wi-Fi** is a third choice when the change can be sent later. A locked setting that needs the two keys cannot wait.
- Choose **Less** under Warnings to be asked only from Level 2 up.

## Who sees it, and where it is kept

What happened is for the owner only. Other accounts see the state and the count. Each entry is a line in `brother-record.jsonl` in the data folder and carries a hash of the line before it, so a change made outside the app shows. This finds an edit; it does not prevent one by somebody who can write to the folder. Export as JSON or CSV. Nothing is sent anywhere, and who is home is never stored.

## What is not finished

It was driven in the demo at 1440 and 390 pixels, with a mouse and the keyboard, not on a real router. A change that a feature applies on its own address without the shared apply route still gets the server's rules, but not the warning first.
