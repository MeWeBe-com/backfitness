import { Component, OnInit } from '@angular/core';
import { GeneralService } from 'src/app/providers/general.service';
import { HttpService } from 'src/app/providers/http.service';
import { App } from '@capacitor/app';
import { CameraPreview, CameraPreviewOptions } from '@awesome-cordova-plugins/camera-preview/ngx';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements OnInit {
  appInfo: any;
  appData: any;

  constructor(
    public general: GeneralService,
    public http: HttpService,
    private cameraPreview: CameraPreview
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

  ionViewWillEnter() {
    this.getAppData();
  }

  ionViewDidEnter() {
    this.getAppInfo();
    this.startCamera();
  }

  async ionViewWillLeave() {
    await this.cameraPreview.stopCamera();
  }

  async getAppInfo() {
    this.appInfo = await App.getInfo();
    console.log(this.appInfo)
  }

  startCamera() {
    const cameraPreviewOpts: CameraPreviewOptions = {
      x: 0,
      y: 56,
      width: window.screen.width,
      height: 300,
      camera: 'back',
      toBack: false,
      tapFocus: false,
      previewDrag: false,
      storeToFile: false,
      disableExifHeaderStripping: false
    }

    this.cameraPreview.startCamera(cameraPreviewOpts).then(
      (res) => {
        console.log(res)
      },
      (err) => {
        console.log(err)
      });
  }

  getAppData() {
    this.http.get2('GetCompanyDetails&id=1', false).subscribe((res: any) => {
      if (res.status == true) {
        this.appData = res.data;
      }
    }, (e) => {
      console.log(e)
    })
  }

}
