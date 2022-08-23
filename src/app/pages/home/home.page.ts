import { Component, OnInit } from '@angular/core';
import { GeneralService } from 'src/app/providers/general.service';
import { HttpService } from 'src/app/providers/http.service';
import { App } from '@capacitor/app';
import { CameraPreview, CameraPreviewOptions } from '@awesome-cordova-plugins/camera-preview/ngx';
import { GlobaldataService } from 'src/app/providers/globaldata.service';
import { StorageService } from 'src/app/providers/storage.service';
import { PickerController, AlertController } from '@ionic/angular';
import { EventsService } from 'src/app/providers/events.service';
import { Capacitor } from '@capacitor/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements OnInit {

  appInfo: any;
  appData: any;
  user: any = undefined;

  type = "sensor";

  constructor(
    public general: GeneralService,
    public http: HttpService,
    public storage: StorageService,
    public events: EventsService,
    private cameraPreview: CameraPreview,
    private pickerCtrl: PickerController,
    private alertController: AlertController
  ) { }

  ngOnInit() {
    this.events.receiveLogin().subscribe((res: any) => {
      GlobaldataService.userObject = res;
      this.user = res;
      if (this.user.role != 'Master User') {
        this.getAppData();
      }
    })
  }

  ionViewWillEnter() {
    this.user = GlobaldataService.userObject;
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
      toBack: true,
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
    this.http.get(`GetCompanyDetails/${GlobaldataService.userObject.company_id}`, false).subscribe((res: any) => {
      if (res.status == true) {
        this.appData = res.data;
        GlobaldataService.sessionId = res.data.session_id;
      }
    }, (e) => {
      console.log(e)
    })
  }

  async logOut() {
    GlobaldataService.clearGobal();
    this.user = undefined;
    this.storage.clear();
    if (Capacitor.isNativePlatform()) {
      await this.cameraPreview.stopCamera();
    }
    this.general.goToPage('login');
    // const alert = await this.alertController.create({
    //   header: 'Confirm!',
    //   message: 'Are you sure you want to Logout?',
    //   buttons: [
    //     {
    //       text: 'Cancel',
    //       role: 'cancel',
    //       handler: () => {
    //       },
    //     },
    //     {
    //       text: 'Okay',
    //       role: 'confirm',
    //       handler: async() => {
    //         GlobaldataService.clearGobal();
    //         this.user = undefined;
    //         this.storage.clear();
    //         await this.cameraPreview.stopCamera();
    //         this.general.goToPage('login');
    //       },
    //     },
    //   ],
    // });

    // await alert.present();
  }

  radioChange(e) {
    this.type = e.target.value;
  }

  startSession() {
    GlobaldataService.detectionType = this.type;
    let connectedDevices = GlobaldataService.connectedDevices.filter((e) => e.status == 'true');
    if (GlobaldataService.detectionType == 'sensor' || GlobaldataService.detectionType == 'both') {
      if (connectedDevices.length <= 0) {
        this.general.presentToast('Please connect atleast 1 sensor!');
      }else {
        this.general.goToPage('tabs/patientdetail');
      }
    } else {
      this.general.goToPage('tabs/patientdetail');
    }
  }

}
