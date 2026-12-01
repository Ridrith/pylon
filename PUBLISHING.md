# Publishing Pylon

There are two ways to get Pylon onto phones. Both use the files GitHub builds on every push (see [Releases](../../releases/latest)):

- `pylon.apk` installs directly on an Android phone.
- `pylon-play-store.aab` is the file Google Play wants.

## Option 1: Direct download (works today)

Share the link to the latest release. People open it on their phone, download `pylon.apk` and open it. Android asks once to allow installs from the browser.

Google is rolling out **Android developer verification**: apps installed outside Play will need to come from a verified developer. It takes effect in Brazil, Indonesia, Singapore and Thailand first, and globally from 2027. Before then, verify your identity in the free Android Developer Console, or in Play Console if you publish there, and register the app `com.ohrgames.pylon` with the signing key in this repo. Google's overview: https://support.google.com/android-developer-console/answer/16561738

## Option 2: Google Play

### 1. Create the developer account (one time)

1. Sign up at https://play.google.com/console. The registration fee is a one-time $25.
2. Choose **Personal** (just you) or **Organization** (needs a D-U-N-S number, which can take weeks).
3. Complete identity verification.

**New personal accounts must run a closed test with at least 12 testers, opted in for 14 days in a row, before they can publish to everyone.** Organization accounts skip this. Recruit 15 to 20 testers so a couple dropping out doesn't restart the clock; your autocross club is the obvious place.

### 2. Create the app

Play Console → **Create app**:

- App name: `Pylon: Autocross Timer`
- Default language: English (United States)
- App or game: App. Free or paid: Free.

### 3. Signing

When you upload the first bundle, Play offers **Play App Signing**. Accept it. The key in this repo (`android/pylon-release.p12`) becomes your *upload key*, and Google signs what it delivers with its own key.

One consequence: the Play version and the GitHub `pylon.apk` are signed differently, so one can't update over the other. When you switch a phone to the Play version, export a backup in Pylon, uninstall, install from Play, then restore the backup.

### 4. Fill in "App content" (Policy and programs → App content)

| Section | Answer |
|---|---|
| Privacy policy | `https://github.com/Ridrith/pylon/blob/main/PRIVACY.md` |
| Ads | No, the app has no ads |
| App access | All functionality is available without special access. Note for reviewers: "Settings → Demo mode simulates the RaceBox hardware." |
| Content rating | Run the questionnaire: category *Utility, Productivity, Communication or Other*; answer No to everything. Expect *Everyone*. |
| Target audience | 18 and over (it's a driving tool) |
| News app | No |
| Data safety | **No data collected, no data shared.** Everything stays on the device; exports happen only when the user shares a file. Data is not encrypted in transit because none is transmitted. Users can delete data in the app. |
| Government app | No |
| Financial features | None |
| Health | None |

### 5. Store listing

Copy the text from [`store/LISTING.md`](store/LISTING.md) and upload the graphics from `store/`: the icon, feature graphic and six screenshots.

### 6. Closed test (the 14 days)

1. **Testing → Closed testing → Create track.**
2. Create a release and upload `pylon-play-store.aab` from the latest GitHub release.
3. Add testers by email list or Google Group, then share the opt-in link.
4. Testers must opt in and install. Ask them to open it now and then over the two weeks.
5. New builds: upload the newer `.aab` to the same track. Each GitHub build has a higher version number automatically.

### 7. Production

After 14 days with 12+ testers, **Dashboard → Apply for production**, answer the questions about your test, and once approved, promote the release to **Production**. Reviews usually take a few days.

### Updating later

Push changes to `main`, wait for the GitHub build, upload the new `.aab` in Play Console (Production → Create new release). Google Play currently requires apps to target Android 16 (API 36); Pylon already does. Google raises this each August, so bump `targetSdkVersion` in `android/variables.gradle` once a year.

## iPhone (later)

The same app can be built for iOS with Capacitor, but it needs an Apple Developer account ($99 per year) and a Mac or a macOS build runner. iPhones only allow Bluetooth LE accessories, so classic-Bluetooth OBD adapters such as the OBDLink MX+ won't work there; the RaceBox and BLE adapters will.
