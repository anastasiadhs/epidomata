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
- `web/legal.js`: terms and privacy. `web/live.js`: offline copy and staying up to date.
- `app/`: the Android app. It opens the live website and official pages inside the app. A change here builds a new app file.
- `tools/calendar.js`, `tools/pages.js`: calendars, one page per benefit and the sitemap. Made at every deploy, not kept in the repository.

## Publishing
A push to `main` runs the tests and publishes the site in about half a minute. If a test fails, nothing is published. The site is also rebuilt every night.
Tests: `for t in engine blanks assistant talk notify apply; do node tests/$t.js; done`
To try the Android app on an emulator, push to the branch `app-check`; screenshots appear in `app-check-results`.

## Do not delete
The draft release "App signing key" signs the Android app. Keep it as a draft. Without it, installed apps cannot be updated.
