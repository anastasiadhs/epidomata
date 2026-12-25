# Οδηγός επιδομάτων

Website: https://anastasiadhs.github.io/epidomata/
Android app: https://github.com/anastasiadhs/epidomata/releases/latest/download/epidomata.apk

- `web/` is the website (source of truth). A change here redeploys the site.
- `web/feed.json` holds the dates that the Android app turns into notifications.
- `app/` is the Android app. It opens the live website and falls back to a bundled copy when offline. A change here rebuilds the APK.

An independent guide, not an official government service.
