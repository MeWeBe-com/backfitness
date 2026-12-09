import type { CapacitorConfig } from "@capacitor/cli";

/**
 * HUMAN BALANCE — the store apps' configuration.
 *
 * One deliberate architectural choice, agreed in PROJECT_PLAN_MOBILE.md §4:
 * the app's screens are NOT bundled here. `server.url` points the WebView at
 * the platform's own /mobileapp, so one deploy updates the website, the PWA
 * and both store apps together, and the camera / MediaPipe / upload code
 * stays the platform's (CLAUDE.md §0). The `www` folder holds only the
 * offline page the WebView shows when the server cannot be reached.
 *
 * Reviewer guidance for this pattern is in STORE-SUBMISSION.md.
 *
 * Bundle / application id confirmed by Aku, 17 Sep 2026: ai.humanbalance.app
 * (fallback ai.humanbalanceai.app - change BEFORE the first store upload,
 * never after).
 */
const LIVE = "https://humanbalance-5ttmhq3oja-nw.a.run.app"; // swap for https://humanbalance.ai once the custom domain is mapped

const config: CapacitorConfig = {
  appId: "ai.humanbalance.app",
  appName: "Human Balance AI",
  webDir: "www",
  server: {
    url: `${LIVE}/mobileapp`,
    // The WebView may only navigate inside the platform; everything else opens in the system browser.
    allowNavigation: ["humanbalance-5ttmhq3oja-nw.a.run.app", "humanbalance.ai", "*.humanbalance.ai"],
    // Shown when the server is unreachable (from www/).
    errorPath: "offline.html",
    cleartext: false,
  },
  ios: {
    contentInset: "automatic",
    scheme: "humanbalance",
    limitsNavigationsToAppBoundDomains: false,
    backgroundColor: "#0c1427",
  },
  android: {
    backgroundColor: "#0c1427",
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: false,
  },
  plugins: {
    SplashScreen: { launchShowDuration: 1200, launchAutoHide: true, backgroundColor: "#0c1427", showSpinner: false, androidScaleType: "CENTER_CROP" },
    StatusBar: { style: "DARK", backgroundColor: "#0c1427", overlaysWebView: true },
    LocalNotifications: { smallIcon: "ic_stat_hb", iconColor: "#c8ff2e" },
  },
};

export default config;
