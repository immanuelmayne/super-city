# Super City

A 3D city, island and adventure game that runs in the browser. Build a house on your home
island, chop trees, visit the city, get any job, drive, sail and fly.

## Play
- **Online:** https://immanuelmayne.github.io/super-city/ (once GitHub Pages is turned on).
  On a phone, open it and choose "Add to Home Screen" / "Install app" to get an app icon
  that works offline.
- **On this computer:** double-click `index.html` (three.js is bundled, so no internet is
  needed), or serve the folder with `npm run serve` and open http://localhost:8080

Progress is saved in the browser's local storage.

## Files
- `index.html` - the whole game (one file, no build step)
- `three.min.js` - 3D library (three.js r128), bundled for offline play
- `manifest.webmanifest`, `sw.js`, `icons/` - installable web app and offline support
- `capacitor.config.json`, `package.json` - Android app wrapper (Capacitor)
- `store/` - Google Play listing text and privacy policy

## Android app (Google Play)
Building and uploading need Android Studio and your own Google Play developer account.

1. Install Node.js (LTS) and Android Studio.
2. In `capacitor.config.json`, change `com.YOURNAME.supercity` to a unique id you own
   (for example `com.immanuel.supercity`). It can never change after you publish.
3. Create and open the Android project:
   ```
   npm install
   npm run android:add
   npm run android:open
   ```
   `android:add` and `android:sync` copy the game into `www/` first (that folder is
   generated, so it is not committed).
4. In Android Studio: set the launcher icon (right-click `app/res` > New > Image Asset,
   use `icons/icon-512.png`), and set `versionCode` / `versionName` in
   `android/app/build.gradle`.
5. Publish `store/PRIVACY_POLICY.md` as a public web page (GitHub Pages works). Fill in the
   date and contact first.
6. Build > Generate Signed Bundle / APK > Android App Bundle. Create a keystore and keep it
   and its passwords safe and out of git (losing them means you cannot update the app).
7. In Play Console (one-time $25 fee): create the app, fill the listing from
   `store/STORE_LISTING.md`, complete app content (privacy URL, no ads, content rating,
   data safety = no data collected), run the required closed test (new personal accounts:
   12+ testers for 14 days; check Play Console for the current rule), then upload the `.aab`
   to Production.

**Updating later:** change `index.html`, bump `versionCode`, run `npm run android:sync`,
build a new signed bundle and upload it as a new release.
