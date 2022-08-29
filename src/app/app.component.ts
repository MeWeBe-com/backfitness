import { Component } from '@angular/core';
import { SplashScreen } from '@capacitor/splash-screen';
import { Platform } from '@ionic/angular';
import { ScreenOrientation, OrientationType } from '@robingenz/capacitor-screen-orientation';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  
  constructor(
    private platform: Platform
  ) {
    this.initializeApp();
  }

  initializeApp(){
    this.platform.ready().then(() => {
      setTimeout(() => {
        SplashScreen.hide();
        this.lockOrientation();
      }, 500)
    });
  }

  lockOrientation = async () => {
    await ScreenOrientation.lock({ type: OrientationType.PORTRAIT });
  };

}
