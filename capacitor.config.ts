import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.mymotion.assessment',
  appName: 'MyMotion Assessment',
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
