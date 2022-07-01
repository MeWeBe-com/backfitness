import { Component, OnInit } from '@angular/core';
import { CameraPreview, CameraPreviewOptions } from '@capacitor-community/camera-preview';
import '@capacitor-community/camera-preview'
import { GeneralService } from 'src/app/providers/general.service';
import { App } from '@capacitor/app';
import { BackgroundTask } from '@robingenz/capacitor-background-task';


@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements OnInit {
  appInfo: any;

  constructor(
    public general: GeneralService
  ) { }

  ngOnInit() {
    // App.addListener('appStateChange', async ({ isActive }) => {
    //   console.log('App state changed. Is active?', isActive);

    //   if (isActive) {
    //     return;
    //   }
    //   // The app state has been changed to inactive.
    //   // Start the background task by calling `beforeExit`.
    //   const taskId = await BackgroundTask.beforeExit(async () => {
    //     for(let i = 0; i < 50; i++){
    //       console.log(i)
    //     }
    //     BackgroundTask.finish({ taskId });
    //   });
    // });
  }

  ionViewDidEnter() {
    this.getAppInfo();
    this.startCamera();
  }

  async ionViewWillLeave() {
    await CameraPreview.stop()
  }

  async getAppInfo() {
    this.appInfo = await App.getInfo();
    console.log(this.appInfo)
  }

  startCamera() {
    const cameraPreviewOptions: CameraPreviewOptions = {
      position: 'rear',
      width: window.screen.width,
      height: 300,
      parent: "content",
      toBack: false,
      y: 56,
      enableHighResolution: true
    };
    CameraPreview.start(cameraPreviewOptions)
  }

}
