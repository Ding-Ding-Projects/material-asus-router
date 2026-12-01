# Line map: the layout

The app looked like every dashboard: a side bar, a heading, stacked strips and cards. The line map replaces that with one idea that belongs to a router: the network is a transit system, every task group is a line, every screen is a station, and one departures board says what matters now. It is our own drawing: no real operator's roundel, map, typeface or colours.

## Parts

1. **Lines.** The nine groups of `nav-model.js` get a letter, a colour and a pattern (so colour is never the only difference): Home H, Devices D, Wi-Fi W, Internet N, Local network L, Security S, Performance P, Router R, App A. A station code is the letter and its place, for example `W3`. Colours are oklch tokens with a light and a dark value, and text on them passes 4.5:1.
2. **Line rail (wide windows, left, 264 px, folds to 84 px).** Not a list of rows with icons: a vertical track in the line's colour with station dots. The open line is drawn full, with the train (a small rounded car) sitting at the current station and sliding when it changes. The other eight lines are short stubs with their letter tile; opening one grows its track. Search, New tab, tab close, pin, groups and every present tab function stay and sit on the stations (the tabs feature keeps its list: style it, do not replace it).
3. **Station sign (page head).** A dark enamel sign across the content width: the letter tile and code, the station name very large, the next and previous station at its ends as links, the lede beneath, the interchange tiles (related screens) at the right where the five small circles are now. The screen's own extras stay.
4. **Departures board.** One split-flap board under the sign replaces the record strip, the found-out strip, the mad line, the bandwidth note and the read-only bar. Rows: Brother (mad line for this screen), Record and narcissism, He could find out, Lock (read-only or bandwidth, with its Unlock button), Waiting changes. Each row: time or state flap, words, action. Only rows with something to say show, worst first; two rows by default with "Show all". Letters flip once when a row changes, never in a loop. Every sentence that is shown today is still shown, word for word. Screen readers get plain text rows.
5. **Platform (content).** A two-track grid on wide windows: a main track and a narrower side track that holds help, meters and lists where the screen has them; one track under 1100 px. Cards become platform panels: a coloured edge in the line's colour, a small engraved label tab, larger first panel, varied widths instead of equal boxes. Settings rows keep every control, tag, Explain and confirmation.
6. **Top bar.** Thinner: search is the widest thing, allowance, Live or Review, undo, redo, bell, settings and account keep their places and names.
7. **Full map (press M, or the map button, or the phone Menu).** Every line and station on one map drawn from `nav-model.js`, with search, keyboard movement along lines, the current station marked, stations with waiting changes or problems flashing once and then holding a mark. Closing returns focus.
8. **Phone.** The bottom bar is a piece of the current line: previous, current, next station, the map button and search. The sign is one line high on scroll. The board shows one row and opens as a sheet. Nothing reachable today may be lost; touch targets are 48 px.
9. **Sign-in, setup, loading, errors.** The same sign and track: loading is the train moving along the stations with the real progress.

## Motion

Train slide, track growth, split-flap flips, sign drop-in, map zoom. All stand still under reduced motion and `.still`, follow the app's motion settings, and never flash more than twice a second.

## Must stay

Every screen, route, tab function, dialog, warning, level badge, language mode, dark and light theme, appearance and density setting, keyboard shortcut, 320 px width, 200 percent text, the dock, the tours and every `data-keep` contract. The words of the warnings do not change.
