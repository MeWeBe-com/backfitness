import { Component } from '@angular/core';
import { SplashScreen } from '@capacitor/splash-screen';
import { Platform } from '@ionic/angular';
import { ScreenOrientation, OrientationType } from '@robingenz/capacitor-screen-orientation';
import { CrashlyticsService } from './providers/crashlytics.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  
  constructor(
    private platform: Platform,
    public crash: CrashlyticsService
  ) {
    this.initializeApp();
  }

  initializeApp(){
    this.platform.ready().then(() => {
      setTimeout(async() => {
        SplashScreen.hide();
        this.lockOrientation();
        await this.crash.setEnabled()
      }, 500)
    });
  }

  lockOrientation = async () => {
    await ScreenOrientation.lock({ type: OrientationType.PORTRAIT });
  };

}
