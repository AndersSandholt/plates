# Plates

A training and meal planning app that installs on an iPhone from Safari, without the App Store. It works offline and keeps all data on the phone.

## Install

1. Open the app's web address in Safari.
2. Tap **Share**, then **Add to Home Screen**.
3. Open Plates from the new icon and set it up there. Safari and the installed app don't share data.

## Change it

Edit the files in `src`, then build:

```bash
python3 src/build.py
```

The build writes the finished app to the top folder, which GitHub Pages serves. Phones pick up a new version the next time the app is opened with a connection, and show it the time after that.

- `src/data.js`: foods, recipes and exercises
- `src/ui.js`: translations
- `src/app.js`: the app itself

Fonts: Barlow, under the SIL Open Font License (`fonts/LICENSE.txt`).
