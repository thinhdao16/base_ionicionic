import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.ionic.conference',
  appName: 'Ionic React Conference App',
  webDir: 'dist',
   server: {
    cleartext: true,
    url:"http://192.168.1.115:3000"
  },
  plugins: {
    SplashScreen: {
      launchAutoHide: true,
      showSpinner: false
    },
    PushNotifications: {
      presentationOptions: ["badge", "sound", "alert"]
    },
  },
};

export default config;
