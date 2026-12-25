# Οδηγός επιδομάτων

Website: https://anastasiadhs.github.io/epidomata/
Android app: https://github.com/anastasiadhs/epidomata/releases/latest/download/epidomata.apk

Everything runs on the visitor's device. There is no server, no account and no database.

## Where things are
- `web/data.js`: the benefits (texts, amounts, dates, links, search words, page names, latest changes).
- `web/feed.json`: the dates that become notifications and calendars.
- `web/engine.js`: the rules that check the answers. `web/questions.js`: the questions.
- `web/apply.js`: for each benefit, what an application needs, the details to fill in and the papers made from them. `web/apply-ui.js`: its pages. `web/pdf.js`, `web/pdf-font.js`: make the PDF on the device.
- `web/assistant.js`: the assistant (rules, not generative AI). `web/notify.js`: which reminders are due; the same rules are in `app/.../Rules.java`.
- `web/install.js`: the page "Get the app", one guide per device. `web/guide/`: its pictures, real screens in Greek with a ring around the button to press. Its QR code is made again with `tools/qr.py` when the site moves.
- `web/legal.js`: terms and privacy. `web/live.js`: offline copy and staying up to date.
- `app/`: the Android app. It opens the live website and official pages inside the app. A change here builds a new app file.
- `tools/calendar.js`, `tools/pages.js`: calendars, one page per benefit and the sitemap. Made at every deploy, not kept in the repository.

## Publishing
A push to `main` runs the tests and publishes the site in about half a minute. If a test fails, nothing is published. The site is also rebuilt every night.
Tests: `for t in engine blanks assistant talk notify apply install; do node tests/$t.js; done`
To try the Android app on an emulator, push to the branch `app-check`; screenshots and logs appear in `app-check-results`. It checks official pages, copy buttons, papers and the reminders themselves.
To try the website on an iPhone, push to the branch `iphone-check`; screenshots and logs appear in `iphone-check-engine`. With `[simulator]` in the commit message, a simulated iPhone is used too (`iphone-check-results`). Neither check marks itself as failed: read the logs, lines that start with FAIL are problems.

New app version: raise `versionCode` and `versionName` in `app/build.gradle.kts` and push. When the new file is out, set `DATA.apk.v` in `web/data.js` to the same `versionCode`: older apps then show "New version of the app". Most changes do not need this, because the app opens the live website.

## Do not delete
The draft release "App signing key" signs the Android app. Keep it as a draft. Without it, installed apps cannot be updated.
