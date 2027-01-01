# HIIGSASHO — Luxury Planner & Streak Tracker

A responsive Somali/English planner starter app with a premium midnight-navy and gold design.

## Included
- Somali and English interface toggle
- Daily plans: add, complete, and delete
- Current streak and longest streak
- Calendar with completed-plan days
- Progress overview and weekly activity
- Dark/light appearance toggle\n- Daily browser notification reminder with selectable time and a test button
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
