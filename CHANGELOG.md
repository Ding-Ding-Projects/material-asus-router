# Changelog

Every release of Material Asus Router, newest first. Each change names the full commit that made it, so the app can check that the commit really exists on GitHub. Entries are factual and are updated in every task that changes the project.

## [Unreleased] - 2026-11-25

### Added

- Changelog calendar: every change is dated by its commit; pick a range by clicking, dragging or Shift-clicking, several days with Ctrl, a whole week or month, weekdays, ready-made ranges, leave picked days out, filter by kind of change, all from the keyboard too. (11ed3c9d708431d30d488ed59bfc7f76bf1f4aa5)
- Before he finds out: unseen router problems and played-with settings, for the owner. (d5d19d913cc8ae9643cf31a4902501e317578dad)
- Narcissism meter: permanent, per level, undo never lowers it; interactive on the website. (3a38c780199214be406293fdee3ba1c922f90a5f)
- The app says everywhere that its one purpose is to stop your brother getting mad, and bandwidth controls give that one reason for being locked. (036d389d9e5f31d22887cdf6ed2e2b129c07194e)
- Portal creator: design the guest welcome page by dragging blocks, see it on a phone, publish it at /portal. (2cf472d7fcfb85884312d58f2819251a4871e11e)
- The keys are a dialog over the screen. (3d3d7c1746ef4c1aee8bf4b8bb8bc891c8d9d551)
- How mad he gets in a meeting, a meter on every level. (c4c783f8073ad3e868ac33db2bef946b3ae4042e)
- Level 4 is locked while a household device is on the Wi-Fi; five keys unlock it for ten minutes, and trying anyway shows War prevented. (4ecc7a20410d7ef92cb3a4285c3f7e23ae56b804)
- The key confirmation is a vault with the brother status beside it. (4d42cc821c8f78f54d63047f3c6dd7b8f8c7cfce)
- Super high expectations: an animated grain of rice and router light, cleanliness incidents, and a daily cleanliness check. (4d1b44dde6eb23732976c528e1b9e61b626de380)
- Every limit says it is there to keep the peace and that the owner is in control. (930573b67687ceffdfb97a11884f02b33296e884)
- Full history leaves four busy settings out of the timeline; they are still recorded. (930573b67687ceffdfb97a11884f02b33296e884)
- Permanent brother record: incidents that cannot be deleted, peace, notes and mistakes; one open incident lowers what the household allows to Level 0, and for a while after peace to Level 1. (455a5dc327dec583740185630c9895c05ec867a4)
- Warnings everywhere: a line on every screen and under every rated setting, a look ahead before anything is applied, what really happened before, and "wait until nobody is on the Wi-Fi". (455a5dc327dec583740185630c9895c05ec867a4)
- A nuclear warning at Level 2 and up: he puts up with 0.1 seconds. (455a5dc327dec583740185630c9895c05ec867a4)
- Undo in the toast can be pressed again. (455a5dc327dec583740185630c9895c05ec867a4)
- Split view: several screens side by side, dragged, split, pinned, locked and found by a tab search, with a layout kept per person; built with dockview 8.9.1 (MIT), served by the app. (7cffdc8e4cf345fe76f5795e27d241fb30ed0971)
- Words that may be made up on Level 2 and 3 warnings too: 42 phrases that take turns, meeting phrases first during somebody's working hours, real questions to think about first, and a switch to hide the words. (e8674b7eab51e8cf74ed7a5a6ecc6dc8d931d219)
- Level 4, changes that stay changed: Wi-Fi names, passwords and security, the operating mode, the mesh node list and a factory reset. A full-screen warning shows words that may be made up, a fifth key and a four-second hold are checked by the server, and no household limit allows it. (d1838d28f95b712d24bbbf4ebef5384aa41ff680)
- History statistics count Level 4 on its own line. (d1838d28f95b712d24bbbf4ebef5384aa41ff680)
- A recorder: every router setting, the line, devices, internet addresses, the app's log and router log lines, committed to a local repository every five minutes. Secret values are kept only as fingerprints and nothing is sent anywhere. (0703f012a79e48d9dfb58d40f0d3dca8246d2be9)
- Full history: a manager over the recorder with a timeline, one setting over time, comparing two points, internet addresses, devices, logs and the recorder itself. (0703f012a79e48d9dfb58d40f0d3dca8246d2be9)
- The two-key confirmation is a scene that turns, charges and connects; a warning card for changes that drop Wi-Fi and a stronger full-screen warning for changes that take the router down. (0703f012a79e48d9dfb58d40f0d3dca8246d2be9)
- Motion when a page arrives and feedback on every control, stilled by reduced motion. Live pages change in place. (0703f012a79e48d9dfb58d40f0d3dca8246d2be9)
- A rebuilt interface, the Signal line: one side bar with nine task groups in place of two columns, a one-row top bar with a More panel, five places and a menu sheet on a phone, a live line from the internet to the devices on Overview, ruled setting lists, tables that become lists on a phone, and a new light and dark theme from one accent. (e63240a232fe094df2303414231990b2dba8d88e)
- Data folders: where the app keeps its data, what is in it, and a local history of the folder that never leaves it. (e63240a232fe094df2303414231990b2dba8d88e)
- Every feature: a hand-written inventory of what is built, partly built and missing. (e63240a232fe094df2303414231990b2dba8d88e)
- A full-screen result when an app update finishes or fails; a failure stays until it is dismissed, and it can be turned off. (e63240a232fe094df2303414231990b2dba8d88e)
- Release notes and changelog entries are shown as Markdown through one renderer that cannot run anything. (e63240a232fe094df2303414231990b2dba8d88e)
- The published image now carries the documentation and the changelog, which the app showed as empty. (e63240a232fe094df2303414231990b2dba8d88e)
- A ten-minute unlock: the owner can open every restriction on the router for ten minutes by winning a whack-a-mole round (six hits in thirty seconds on a nine-hole board) and then passing the two-key confirmation. The read-only banner carries the button, turns into a countdown with Lock now while the window is open, every change still gets a preview, a read-back, undo and a record of who did it, the server holds the timer, and a restart comes back locked. (710cb204dd23939b658abc9f6b89c4c8ec27b1f0)
- A read-only "Who changed what" page, titled "My brother is mad": the router change ledger with the account that applied each change and the exact value before and after, the app settings revisions, the accounts and the live sessions, a person and kind filter, plain or regex search, a details dialog with every value, and a JSON export that keeps secret values hidden. The source badge reads "others" until a personal wording file is loaded and then uses that file's own name for a self-hosted web app. (0efbe55801fdf05567080435d0f01a8d4d14dbc3)
- A quick Enable button on the connection accounting warning: it runs a real action, asks for the two-key super confirmation, turns the setting on and keeps it in a firewall-start script when one can be created safely. An existing script is left alone. (5a78fe8b7c5753a1b8f0dd6b78cc35f023449b7c)
- A strict read-only monitor policy: every router write is refused by default, and a speed guard blocks every Wi-Fi, traffic-control, hardware-acceleration, WAN, LAN, VPN, filtering, inspection, USB, routing and system setting that can change throughput or the wireless link. A blocked control stays visible, says Super confirmation required, and lists the exact setting names it writes; a finished two-key super confirmation releases one change once. (e8dd8b88f92330503040f13f5362891a15abf22d)
- A "My Wi-Fi is slow" screen: it reads each band's air, noise, temperature and devices plus the router's settings, lists problems to fix and recommendations, and sends each fix to the pending-changes bar so it goes through the usual preview, keys and undo. (c03a9a27723c6f797b7b684762242789521d2afb)
- Staying signed in: a sign-in lasts 90 days from the last use and survives a restart or an update of the app. Sign-ins are saved as a hash of each session cookie, never the cookie itself. (9e9894956b58c3bc69dc41e38f5fb46cf1ba0b18)
- Five feature folders with real controls for Guest Network Pro, Wi-Fi 7 multi-link, per-band radio extras, OpenVPN client details and IPv6, plus PPP keep-alive: the controls on the RT-BE88U model now cover 696 of its 5,493 settings, up from 404. (7b8b49ba00a873f792941be417d92b3b59976b11)
- A pretend router that models one real router (an RT-BE88U on Asuswrt-Merlin 3006, with its real setting names), and a control that is switched off, with the reason, whenever the router does not have its setting. (0e88388de9c6948fbd99287ba5e52f864e750fc5)
- One-click modes: seven ready-made modes (Gaming, Bedtime, Guest party, Work from home, Privacy DNS, Lock it down, Away) as real bundles of changes with exact old and new values, one-tap apply and undo, and a live "is it on" check. (f451a6fa35d7a63f3de301e36be206fb436a2614)
- The mode builder: compose your own mode from any catalogue setting with its real control. (8ea985db77a81e9508deea1baccd33347bc83253)
- A Top talkers screen that ranks who is uploading or downloading the most. (7053b5e1c7f61f1999ae653e564bbaa18b3cbd1b)
- Feature folders with rich controls and a check that every control really works. (9358d7f2d562b2f9761df8835355f719e4546668)
- Safety and records features: two-key super confirmation, element locks, the unlock ladder, support tickets, a built-in authenticator, QR pairing, local version history, exports, bulk actions, a changelog viewer, an offline documentation browser, update progress, front-screen provenance and a setup guide. These are on the safety-records branch and have no commit on the default branch yet.

### Changed

- Live mode applies every change by itself after a short pause, with nothing to review; a change that needs the four keys waits until you leave the field, then asks for them once. (9e9894956b58c3bc69dc41e38f5fb46cf1ba0b18)
- The four keys are asked only above the level the household chose or above what it allows right now. With the default choice of Level 1, a Level 1 change no longer asks for them. An owner override and a reboot still do. (9e9894956b58c3bc69dc41e38f5fb46cf1ba0b18)
- The speed test, DNS benchmark, port checker, device traffic, channel analyser, Wi-Fi QR, Wake-on-LAN and uptime example keep their own preferences in the app and no longer create settings on the router. (7cf23e89c229ab501b27c7aebc5fc9a651cbf8fe)
- NAT-PMP, 802.11k roaming, the guest device limit, the lights switch and the firmware check follow the names and values the 3006 firmware uses. (d4855154b25a97c638a35d76099d72823fbf936a)
- Ports screen: live port jacks with link, speed and duplex read from the switch chip, the chip named, port roles, hardware acceleration, jumbo frame size and IPTV multicast settings. Hardware screen: live processor, radio and fan dials, light schedule, RGB colour for gaming models and the button settings. A "who uses the most" tab on Device traffic ranks top downloaders and uploaders. Settings whose names may not exist on every firmware are offered only when the router lists them.

### Fixed

- The warnings keep their title and their way back on screen on a phone and in both languages. (e8674b7eab51e8cf74ed7a5a6ecc6dc8d931d219)
- Screens no longer flicker while they refresh. A screen that reads the router again, on a timer or after a live change, now changes only what is different instead of rebuilding itself, so entrance animations are not replayed, there is no loading flash, and typed text, focus, scroll position and opened sections stay. The top bar is redrawn only when it changes. (1f6ffeeacf137c798c0e2bfaff9f6fab7ab8944b)
- Every router command answers about five times faster: the SSH connection no longer waits on delayed acknowledgements, which cost about 175 ms a command on Linux. A change of a dozen commands could outlast the test safety timer and be put back, which turned five tests red. (7e7fc31cc6a82a3bbf1891a5942846f0617d88a6)
- The page no longer scrolls past the end of the app, which slid the side navigation away and left an empty band below it. (7a023210cf630eb904aa9d32aa03917b079c1f51)
- With nobody set up in the household, the four-key confirmation asks to acknowledge every device at home instead of naming the placeholder member. (20113e7c0794a7094ec9630004ed5636808716d6)
- The Postman collection lists every action again. (c03a9a27723c6f797b7b684762242789521d2afb)
- The pending-changes bar follows the Live and Review switch at once instead of at the next edit. (9e9894956b58c3bc69dc41e38f5fb46cf1ba0b18)
- The documentation site deployment and the publication language check. (4947429ea58beaf880fd7251a292cfadce109fd7)

## [0.1.0] - 2026-11-25

### Added

- The documentation website with 99 articles, a wiki and a phone-sized PDF edition. (38d94c077237c203e77bf7c9f13f38e3a330cb4d)
- The router manager core, the design canvas and the delivery files. (15322d98b360a2066aa3af3ce80b9e9a3d9c5369)
- The repository itself. (62de8742db4097a91da3e4aa64c4300bef900b65)
