# Pylon

Autocross telemetry for Android, built for the **RaceBox Mini / Mini S** with optional **OBD-II** engine data.

- Run timer with live delta against your best run, spoken result at the finish
- Start/finish lines set from the recorded track, with every run re-timed when they change
- Track map coloured by speed or by where time was gained and lost
- Speed, delta, lateral/longitudinal G, RPM and throttle graphs lined up by distance
- Sector table with an "ideal run" from your best sectors
- OBD-II via ELM327-type adapters: Bluetooth LE (OBDLink CX, Vgate iCar Pro BLE/2S, Veepeak BLE) or classic Bluetooth (OBDLink MX+/LX, most ELM327 clones)
- CSV / GPX export through Android's share sheet, JSON backup and restore
- Demo mode with a simulated RaceBox and OBD adapter

## Install

Open the [latest release](../../releases/latest) on your phone, download `pylon.apk` and open it. Android will ask you to allow installs from your browser the first time.

## How it is built

The whole app is one HTML file, `src/pylon.html`, that also works on its own in Chrome on Android (Web Bluetooth). `src/native.js` bridges the Capacitor plugins (native Bluetooth LE, classic Bluetooth serial, files, share, keep-awake, text-to-speech), and `npm run build` inlines that bridge into `www/index.html`. Every push to `main` builds a signed APK on GitHub Actions and publishes it as a release.

Local build: `npm ci && npm run sync`, then open `android/` in Android Studio.

### Signing

`android/pylon-release.p12` is the app's signing key, encrypted with a long random password that lives only in the repository secret `PYLON_KEYSTORE_PASSWORD`. Without that secret CI still builds, but with a throwaway key, so the APK will not install over an existing Pylon.
