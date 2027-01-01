# Lingo Lagoon

A game-like Sesotho (Southern Sotho, South African spelling) learning app with daily lessons, streaks, hearts, XP, gems and an axolotl mascot.
Each lesson teaches first (how it works, then every word in a sentence) and then tests.

Plain HTML, CSS and JavaScript: no build step.

Run it by opening `index.html`, or serve it with `python3 -m http.server`.

- `content.js`: units, lessons, words and sentences (edit this to add content or change language)

**Before relying on the course, ask a Sesotho speaker to check `content.js`.** It was cross-checked only
against web search summaries. There is no audio unless the device has a Sesotho voice.
- `app.js`: game logic and mascot art
- `styles.css`: look and feel

Built for a 10-year-old: replaying a finished lesson starts a harder challenge level (typing from memory), hearts return every 30 minutes,
and the "Words" tab lists every word to practise aloud with a parent.

Progress is saved in the browser (`localStorage`), so it does not sync between devices.
