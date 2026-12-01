# Super City

A 3D city, island and adventure game for the web, Android and iOS. Build a house on your home
island, chop trees, visit the city, get any job, drive, sail and fly.

## Play
- **Online:** https://immanuelmayne.github.io/super-city/
  On a phone, open it and choose "Add to Home Screen" / "Install app" to get an app icon
  that works offline.
- **Android (test build):** open the latest run of the **Android** workflow under the repo's
  Actions tab, download `super-city-apk`, unzip it and install the `.apk` on your phone.

Progress is saved on the device.

## ImmaniVerse
**ImmaniVerse** (https://immanuelmayne.github.io/super-city/immaniverse/) is the hub where all of
Immani's games are played from one site: Super City and ImmaniCraft.
- `immaniverse/` - the hub pages; the game list is in `immaniverse/games.js`
- `scripts/build-immaniverse.mjs` - copies the hub, plus the ImmaniCraft game from its own
  repository, into `dist/immaniverse/`. Locally, with ImmaniCraft cloned next to this repo:
  `npm run build:immaniverse`
- The Web workflow rebuilds it on every push to `main` and once a day, so ImmaniCraft
  updates show up automatically.

## How it is built
- `index.html` - the whole game (HTML, CSS and one JavaScript module)
- `public/` - files copied as-is: web app manifest, service worker (offline play), icons
- [Vite](https://vite.dev) bundles the game and three.js into `dist/`
- [Capacitor](https://capacitorjs.com) wraps `dist/` into the native apps in `android/` and `ios/`
- `store/` - Play Store listing text and privacy policy

Every push to `main` runs three GitHub Actions workflows:

| Workflow | Output |
|---|---|
| Web | Publishes the game to GitHub Pages |
| Android | Debug `.apk` you can install, plus a signed Play Store `.aab` once the signing secrets exist |
| iOS | Unsigned iOS simulator build (proves the app compiles; needs no Mac) |

## Work on it locally
Needs Node.js 24 or newer.
```
npm install
npm run dev        # live-reloading dev server
npm run build      # production build into dist/
npm run sync       # build and copy it into android/ and ios/
```
`npm run android` opens Android Studio; `npm run ios` opens Xcode (Mac only).

## Google Play release
1. Create an upload keystore once (Android Studio: Build > Generate Signed Bundle > Create new,
   or `keytool -genkey -v -keystore upload.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000`).
   Keep the file and its passwords safe and **never commit them**; losing them blocks updates.
2. In GitHub: repo Settings > Secrets and variables > Actions, add:
   - `ANDROID_KEYSTORE_BASE64` - the keystore file base64-encoded
     (PowerShell: `[Convert]::ToBase64String([IO.File]::ReadAllBytes("upload.jks"))`)
   - `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`
3. The next Android run uploads `super-city-play-bundle` (the signed `.aab`). The version code
   is the workflow run number, so each build can be uploaded as a new release.
4. In Play Console (one-time $25 fee): create the app, fill the listing from
   `store/STORE_LISTING.md`, link the privacy policy (fill in the date and contact in
   `store/PRIVACY_POLICY.md` first; it needs a public URL), complete content rating and data
   safety (no data collected), run the required closed test, then upload the `.aab`.

## Apple App Store
Building for real iPhones, TestFlight and the App Store needs an Apple Developer account
($99/year). Until then the iOS workflow only produces a simulator build. With an account, the
iOS workflow can be extended to sign the app and upload it to TestFlight from the cloud, so a
Mac is still not required.

The app id on both stores is `io.github.immanuelmayne.supercity`; it cannot change after publishing.
