import { Component } from '@angular/core';
import { SplashScreen } from '@capacitor/splash-screen';
import { Platform } from '@ionic/angular';
import { ScreenOrientation, OrientationType } from '@capawesome/capacitor-screen-orientation';
import { CrashlyticsService } from './providers/crashlytics.service';
import { Capacitor } from '@capacitor/core';
import { EventsService } from './providers/events.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  isTrailModalOpen: boolean = false;
  subscription_link: any;

  constructor(
    private platform: Platform,
    public crash: CrashlyticsService,
    public events: EventsService
  ) {
    this.initializeApp();

    this.events.receiveLogin().subscribe((res: any)=>{
      console.log(res);

      if(res.user_subscription ==false){
        this.isTrailModalOpen = true;
        this.subscription_link = res.subscription_link;
      }
    })
  }

  initializeApp(){
    this.platform.ready().then(() => {
      setTimeout(async() => {
        SplashScreen.hide();
        if(Capacitor.isNativePlatform()){
          this.lockOrientation();
          await this.crash.setEnabled()
        }
      }, 500)
    });
  }

  lockOrientation = async () => {
    await ScreenOrientation.lock({ type: OrientationType.PORTRAIT });
  };

  openBrowser(){
    open(this.subscription_link, '_blank')
  }

}
