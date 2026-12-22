# Doodlehorn

Downhill mountain bike racing for Android. Tilt to ride, brake for the hairpins, climb five leagues, or draw your own track.

**Download the latest version:** https://github.com/theboyjones-oss/doodlehorn/releases/latest/download/Doodlehorn.apk

## What is where

- `src/track.js`: tracks, riding, rivals and racing. No screen code, so a future online server can share it
- `src/leagues.js`: the five leagues and 20 tracks
- `src/view.js`, `src/biker.js`: the 3D world
- `src/controls.js`: tilt and touch
- `src/game.js`: screens, leagues and saving
- `app/`: the Android app

`build.sh` bundles `src` into the app. `tests/build-local.sh 4` then makes a signed `Doodlehorn.apk` with version code 4. Pushing a new `Doodlehorn.apk` to `main` publishes it as a release.

The signing key is private and must never be added here: anyone holding it could publish fake updates.
