import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.backfitness.app',
  appName: 'Back Fitness',
  webDir: 'www',
  bundledWebRuntime: false,
  plugins: {
    SplashScreen: {
      launchAutoHide: false,
      splashFullScreen: true,
      splashImmersive: false,
      androidScaleType: "CENTER_CROP",
    }
  },
};

export default config;
