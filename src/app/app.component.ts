import { Component } from '@angular/core';
import { SplashScreen } from '@capacitor/splash-screen';
import { Platform } from '@ionic/angular';
import { ScreenOrientation, OrientationType } from '@capawesome/capacitor-screen-orientation';
import { CrashlyticsService } from './providers/crashlytics.service';
import { Capacitor } from '@capacitor/core';
import { EventsService } from './providers/events.service';
import { IapService } from './providers/iap.service';
import { HttpService } from './providers/http.service';
import { GlobaldataService } from './providers/globaldata.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {

  constructor(
    private platform: Platform,
    public crash: CrashlyticsService,
    public events: EventsService,
    private iap: IapService,
    public http: HttpService
  ) {
    this.initializeApp();

  }

  initializeApp() {
    this.platform.ready().then(() => {
      setTimeout(async () => {
        SplashScreen.hide();
        if (Capacitor.isNativePlatform()) {
          this.lockOrientation();
          await this.crash.setEnabled()
        }
      }, 500)
    });
  }

  lockOrientation = async () => {
    await ScreenOrientation.lock({ type: OrientationType.PORTRAIT });
  };

}
