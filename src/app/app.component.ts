import { Component, NgZone } from '@angular/core';
import { SplashScreen } from '@capacitor/splash-screen';
import { Platform } from '@ionic/angular';
import { ScreenOrientation, OrientationType } from '@capawesome/capacitor-screen-orientation';
import { CrashlyticsService } from './providers/crashlytics.service';
import { Capacitor } from '@capacitor/core';
import { EventsService } from './providers/events.service';
import { HttpService } from './providers/http.service';
import { App, URLOpenListenerEvent } from '@capacitor/app';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {

  isModalOpen: boolean = false;
  appUpdateUrl: string = '';
  appUpdateMessage: string = '';

  constructor(
    private platform: Platform,
    public crash: CrashlyticsService,
    public events: EventsService,
    public http: HttpService,
    private zone: NgZone
  ) {
    this.initializeApp();
  }

  initializeApp() {
    this.platform.ready().then(() => {
      if(Capacitor.isNativePlatform()){
        this.getAppInfo();
      }
      setTimeout(async () => {
        this.setupDeeplink();
        SplashScreen.hide();
        if (Capacitor.isNativePlatform()) {
          this.lockOrientation();
          await this.crash.setEnabled()
        }
      }, 500)
    });
  }

  getAppInfo() {
    this.http.get2('GetAppVersion', false).subscribe({
      next: async (res: any) => {
        this.appUpdateMessage = res.data.force_update;
        let AppInfo = await App.getInfo();
        if (Capacitor.getPlatform() == 'android') {
          if (parseFloat(AppInfo.version) < parseFloat(res.data.android_version)) {
            this.appUpdateUrl = res.data.android_link;
            this.isModalOpen = true;
          }
        } else if (Capacitor.getPlatform() == 'ios') {
          if (parseFloat(AppInfo.version) < parseFloat(res.data.ios_version)) {
            this.appUpdateUrl = res.data.ios_link;
            this.isModalOpen = true;
          }
        }
      },
      error: (err) => {

      },
    })
  }

  lockOrientation = async () => {
    await ScreenOrientation.lock({ type: OrientationType.PORTRAIT });
  };

  setupDeeplink() {
    App.addListener('appUrlOpen', (event: URLOpenListenerEvent) => {
      this.zone.run(() => {
        console.log(event);
        // Example url: https://beerswift.app/tabs/tab2
        // slug = /tabs/tab2
        // const slug = event.url.split(".app").pop();
        // if (slug) {
        //     this.router.navigateByUrl(slug);
        // }
        // If no match, do nothing - let regular routing
        // logic take over
      });
    });
  }

}
