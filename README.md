# HIIGSASHO — Luxury Planner & Streak Tracker

A responsive Somali/English planner starter app with a premium midnight-navy and gold design.

## Included
- Somali and English interface toggle
- Daily plans: add, complete, and delete
- Current streak and longest streak
- Calendar with completed-plan days
- Progress overview and weekly activity
- Dark/light appearance toggle
- Daily browser notification reminder with selectable time and a test button
- Local browser storage (data stays in the current browser/device)

## Run on Windows 11
1. Install Node.js LTS from https://nodejs.org/
2. Extract this ZIP.
3. Open the `HIIGSASHO` folder in VS Code.
4. Open Terminal in VS Code and run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL shown in the terminal (usually http://localhost:5173).

## Build the website
```bash
npm run build
```
The production website files will be created in the `dist` folder.

## Important notes
- This is a working frontend starter, not a published Play Store app.
- Plans are saved locally in the browser. They do not sync between devices or accounts yet.
- Browser reminders require notification permission and the app to remain open in a browser tab. Reliable reminders while the app is fully closed require native Android local notifications or a push-notification backend.
- The project is ready to extend with Capacitor for an Android build after the web app is tested. Android Studio and Android SDK are required for a native Android package.
- Streak rule: a date counts only when every plan entered for that date is marked complete. A day with no plans does not count.


## Prepare the Android app (APK / AAB)

Requirements: Node.js LTS, Android Studio, and the Android SDK.

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create the Android project once:
   ```bash
   npm run android:add
   ```
3. Build and sync the app:
   ```bash
   npm run android:sync
   ```
4. Open the native Android project:
   ```bash
   npm run android:open
   ```
5. In Android Studio, use **Build → Build Bundle(s) / APK(s) → Build APK(s)** for an APK, or **Build → Generate Signed Bundle / APK → Android App Bundle** for a Play Store AAB.

The Android project is created locally by Capacitor; the ZIP does not contain a prebuilt APK/AAB. Browser reminders currently remain browser-based and need a native local-notifications integration for reliable reminders when the app is fully closed.

## Install HIIGSASHO on Android as an app (PWA)

This project now includes a web app manifest, 192px/512px install icons, and a service worker for offline app-shell caching.

1. Publish the project to a host that serves HTTPS (for example, Vercel or Netlify).
2. Open the published website in Chrome on Android.
3. Tap Chrome's three-dot menu, then choose **Install app** (or **Add to Home screen**, depending on the browser/version).
4. Confirm. HIIGSASHO will appear on the phone's home screen and open in standalone app mode.

PWA installation requires a secure HTTPS website (localhost is also accepted for development). This ZIP is prepared for installation but has not itself been published online. User plans are still stored locally on each device/browser and do not sync across devices.
