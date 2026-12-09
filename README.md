Human Balance AI - native project (Capacitor 8)

Read ../DEV-TEAM-INSTRUCTIONS.html first.

  npm ci            (Node 22 or newer)
  npx cap sync
  npx cap open ios       -> Xcode 26+, Swift Package Manager, team: Quintessence Limited
  npx cap open android   -> Android Studio, JDK 21, SDK 36

The app's screens load from the live platform (server.url in capacitor.config.ts);
www/ holds only the offline page.
