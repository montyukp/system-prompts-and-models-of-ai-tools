# Lingo Lagoon

A game-like Sesotho (Southern Sotho, South African spelling) learning app with daily lessons, streaks, hearts, XP, gems and an axolotl mascot.
Plain HTML, CSS and JavaScript: no build step.

Run it by opening `index.html`, or serve it with `python3 -m http.server`.

- `content.js`: units, lessons, words and sentences (edit this to add content or change language)

**Before relying on the course, ask a Sesotho speaker to check `content.js`.** It was cross-checked only
against web search summaries. There is no audio unless the device has a Sesotho voice.
- `app.js`: game logic and mascot art
- `styles.css`: look and feel

Progress is saved in the browser (`localStorage`), so it does not sync between devices.
