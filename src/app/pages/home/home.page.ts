import { Component, OnInit } from '@angular/core';
import { GeneralService } from 'src/app/providers/general.service';
import { HttpService } from 'src/app/providers/http.service';
import { App } from '@capacitor/app';
import { CameraPreview, CameraPreviewOptions } from '@awesome-cordova-plugins/camera-preview/ngx';
import { GlobaldataService } from 'src/app/providers/globaldata.service';
import { StorageService } from 'src/app/providers/storage.service';
import { PickerController } from '@ionic/angular';


@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements OnInit {
  isPopoverOpen: boolean = false;
  appInfo: any;
  appData: any;

  user: any;

  constructor(
    public general: GeneralService,
    public http: HttpService,
    public storage: StorageService,
    private cameraPreview: CameraPreview,
    private pickerCtrl: PickerController
  ) { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.user = GlobaldataService.userObject;
    if(this.user.role!= 'Master User'){
      this.getAppData();
    }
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

  // async presentAlert() {
  //   const alert = await this.alertController.create({
  //     header: 'Select your data source',
  //     inputs: [
  //       {
  //         label: 'Sensor',
  //         type: 'radio',
  //         value: 'sensor',
  //       },
  //       {
  //         label: 'Pose augmentation',
  //         type: 'radio',
  //         value: 'poseaugmentation',
  //       },
  //       {
  //         label: 'Both',
  //         type: 'radio',
  //         value: 'both',
  //       },
  //     ],
  //     buttons: [
  //       {
  //         text: 'Cancel',
  //         role: 'cancel'
  //       }, {
  //         text: 'Confirm',
  //         handler: (data) => {
  //           GlobaldataService.detectionType = data;
  //           this.general.goToPage('tabs/patientdetail')
  //         }
  //       }
  //     ],

  //   });

  //   await alert.present();
  // }

  logOut() {
    this.isPopoverOpen = !this.isPopoverOpen;
    GlobaldataService.clearGobal();
    this.storage.clear();
    this.general.goToPage('login');
  }

  async openPicker() {
    const picker = await this.pickerCtrl.create({
      mode: 'md',
      columns: [
        {
          name: 'source',
          options: [
            {
              text: 'Sensor',
              value: 'sensor',
            },
            {
              text: 'Pose augmentation',
              value: 'poseaugmentation',
            },
            {
              text: 'Both',
              value: 'both',
            },
          ],
        }
      ],
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'Confirm',
          handler: (value) => {
            console.log(value);
            GlobaldataService.detectionType = value.source.value;
            setTimeout(()=>{
              this.general.goToPage('tabs/patientdetail')
            }, 250);
          },
        },
      ],
    });

    await picker.present();
  }

}
