import { Component, OnInit } from '@angular/core';
import { GeneralService } from 'src/app/providers/general.service';
import { HttpService } from 'src/app/providers/http.service';
import { App } from '@capacitor/app';
import { CameraPreview, CameraPreviewOptions } from '@awesome-cordova-plugins/camera-preview/ngx';
import { GlobaldataService } from 'src/app/providers/globaldata.service';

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
      },
      (err) => {
        console.log(err)
      });
  }

  getAppData() {
    this.http.get2('GetCompanyDetails/1', false).subscribe((res: any) => {
      console.log(res)  
      if (res.status == true) {
        this.appData = res.data;
        GlobaldataService.sessionId = res.data.session_id;
        console.log(GlobaldataService.sessionId)
      }
    }, (e) => {
      console.log(e)
    })
  }

}
