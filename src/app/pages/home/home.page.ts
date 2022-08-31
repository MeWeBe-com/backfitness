import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { GeneralService } from 'src/app/providers/general.service';
import { HttpService } from 'src/app/providers/http.service';
import { App } from '@capacitor/app';
import { CameraPreview, CameraPreviewOptions } from '@awesome-cordova-plugins/camera-preview/ngx';
import { GlobaldataService } from 'src/app/providers/globaldata.service';
import { StorageService } from 'src/app/providers/storage.service';
import { PickerController, AlertController } from '@ionic/angular';
import { EventsService } from 'src/app/providers/events.service';
import { Capacitor } from '@capacitor/core';

import {
  CanvasCameraCameraFacing,
  CanvasCameraUserOptions,
  CanvasCameraFrame,
  CanvasCameraData,
  CanvasCameraEvent,
} from 'com.virtuoworks.cordova-plugin-canvascamera';


declare var posenet;


@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements OnInit {
  @ViewChild('fullsize') fullsizeCanvas: ElementRef;

  appInfo: any;
  appData: any;
  user: any = undefined;

  type = "sensor";

  private flash = false;
  private flipStatus = {
    hasListener: false,
    flipped: false,
    scaleH: 1,
    scaleV: 1,
  };

  private position: CanvasCameraCameraFacing = 'back';
  private options: CanvasCameraUserOptions = {
    canvas: {
      width: window.screen.width,
      height: 300,
    },
    capture: {
      width: window.screen.width,
      height: 300,
    },
    use: 'file',
    fps: 120,
    flashMode: this.flash,
    hasThumbnail: false,
    thumbnailRatio: 1 / 6,
    cameraFacing: this.position,
  };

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
    this.canvasCamInit();

    setTimeout(() => {
      this.startCamera();
    }, 100)

    setTimeout(() => {
      this.setVars();
      this.LoadModel();
    }, 250)
  }

  ionViewWillLeave() {
    this.stopCamera()
  }

  canvasCamInit() {
    CanvasCamera.initialize({
      fullsize: this.fullsizeCanvas.nativeElement,
    });
  }

  startCamera() {
    if (CanvasCamera) {
      CanvasCamera.start(
        this.options,
        (error) => {
        },
        (data) => {
        }
      );
    }
  }

  switch() {
    if (CanvasCamera) {
      this.position = this.position === 'front' ? 'back' : 'front';
      CanvasCamera.cameraPosition(
        this.position,
        (error) => {
        },
        (data: CanvasCameraData) => {
        }
      );
    }
  }

  stopCamera() {
    if (CanvasCamera) {
      CanvasCamera.stop(
        (error) => {
        },
        (data) => {
        }
      );
    }
  }

  async getAppInfo() {
    this.appInfo = await App.getInfo();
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
        this.general.presentToast('Please connect a Sensor!');
      } else {
        this.general.goToPage('tabs/patientdetail');
      }
    } else {
      this.general.goToPage('tabs/patientdetail');
    }
  }

  video: any;
  canvas: any;
  context: any;
  result: any;
  Model: any;

  setVars() {
    this.video = document.getElementById('video') as HTMLElement;
    this.canvas = document.getElementById('canvas') as HTMLElement;
    this.context = this.canvas.getContext('2d');
    //this.result = document.getElementById('result') as HTMLElement;
  }

  LoadModel() {
    //this.result.innerHTML = "Please wait for loading model.";
    posenet.load().then((model) => {
      this.Model = model;
      //this.result.innerHTML = "";

      this.canvas.setAttribute("width", window.screen.width);
      this.canvas.setAttribute("height", 300);

      setTimeout(() => {
        this.DetectVideo();
      }, 100)
    });
  }

  async DetectVideo() {
    this.context.translate((this.canvas.width + window.screen.width) / 2, 0);
    this.context.scale(-1, 1);
    this.context.drawImage(this.video, 0, 0, window.screen.width, 300);
    this.context.setTransform(1, 0, 0, 1, 0, 0);

    await this.Model.estimateSinglePose(this.canvas, { flipHorizontal: false }).then(pose => {
      //this.result.innerHTML = "";
      var scoreLimit = 0.1;

      if (pose.keypoints.length > 0) {
        for (var i = 0; i < pose.keypoints.length; i++) {
          if (pose.keypoints[i].score >= scoreLimit) {
            const x = pose.keypoints[i].position.x;
            const y = pose.keypoints[i].position.y;
            this.context.fillStyle = "#00FFFF";
            this.context.beginPath();
            this.context.arc(x, y, 3, 0, 2 * Math.PI);
            this.context.closePath();
            this.context.fill();
          }
          //this.result.innerHTML += pose.keypoints[i].part + ", " + Math.round(pose.keypoints[i].score * 100) + "%, " + Math.round(pose.keypoints[i].position.x) + ", " + Math.round(pose.keypoints[i].position.y) + "<br>";
        }

        var centerShoulderX = (pose.keypoints[5].position.x + pose.keypoints[6].position.x) / 2;
        var centerShoulderY = (pose.keypoints[5].position.y + pose.keypoints[6].position.y) / 2;
        if (pose.keypoints[5].score >= scoreLimit && pose.keypoints[6].score >= scoreLimit) {
          this.context.beginPath();
          this.context.arc(centerShoulderX, centerShoulderY, 3, 0, 2 * Math.PI);
          this.context.closePath();
          this.context.fill();
        }
        if (pose.keypoints[0].score >= scoreLimit) {
          this.context.strokeStyle = "#0000FF";
          this.context.beginPath();
          this.context.moveTo(pose.keypoints[0].position.x, pose.keypoints[0].position.y);
          this.context.lineTo(centerShoulderX, centerShoulderY);
          this.context.stroke();
        }
        if (pose.keypoints[5].score >= scoreLimit) {
          this.context.strokeStyle = "#FF3333";
          this.context.beginPath();
          this.context.moveTo(centerShoulderX, centerShoulderY);
          this.context.lineTo(pose.keypoints[5].position.x, pose.keypoints[5].position.y);
          this.context.stroke();
        }
        if (pose.keypoints[6].score >= scoreLimit) {
          this.context.strokeStyle = "#FF8800";
          this.context.beginPath();
          this.context.moveTo(centerShoulderX, centerShoulderY);
          this.context.lineTo(pose.keypoints[6].position.x, pose.keypoints[6].position.y);
          this.context.stroke();
        }
        if (pose.keypoints[5].score >= scoreLimit && pose.keypoints[7].score >= scoreLimit) {
          this.context.strokeStyle = "#FFCC22";
          this.context.beginPath();
          this.context.moveTo(pose.keypoints[5].position.x, pose.keypoints[5].position.y);
          this.context.lineTo(pose.keypoints[7].position.x, pose.keypoints[7].position.y);
          this.context.stroke();
        }
        if (pose.keypoints[6].score >= scoreLimit && pose.keypoints[8].score >= scoreLimit) {
          this.context.strokeStyle = "#66DD00";
          this.context.beginPath();
          this.context.moveTo(pose.keypoints[6].position.x, pose.keypoints[6].position.y);
          this.context.lineTo(pose.keypoints[8].position.x, pose.keypoints[8].position.y);
          this.context.stroke();
        }
        if (pose.keypoints[7].score >= scoreLimit && pose.keypoints[9].score >= scoreLimit) {
          this.context.strokeStyle = "#55AA00";
          this.context.beginPath();
          this.context.moveTo(pose.keypoints[7].position.x, pose.keypoints[7].position.y);
          this.context.lineTo(pose.keypoints[9].position.x, pose.keypoints[9].position.y);
          this.context.stroke();
        }
        if (pose.keypoints[8].score >= scoreLimit && pose.keypoints[10].score >= scoreLimit) {
          this.context.strokeStyle = "#00BBFF";
          this.context.beginPath();
          this.context.moveTo(pose.keypoints[8].position.x, pose.keypoints[8].position.y);
          this.context.lineTo(pose.keypoints[10].position.x, pose.keypoints[10].position.y);
          this.context.stroke();
        }
        if (pose.keypoints[11].score >= scoreLimit) {
          this.context.strokeStyle = "#227700";
          this.context.beginPath();
          this.context.moveTo(centerShoulderX, centerShoulderY);
          this.context.lineTo(pose.keypoints[11].position.x, pose.keypoints[11].position.y);
          this.context.stroke();
        }
        if (pose.keypoints[12].score >= scoreLimit) {
          this.context.strokeStyle = "#9999FF";
          this.context.beginPath();
          this.context.moveTo(centerShoulderX, centerShoulderY);
          this.context.lineTo(pose.keypoints[12].position.x, pose.keypoints[12].position.y);
          this.context.stroke();
        }
        if (pose.keypoints[11].score >= scoreLimit && pose.keypoints[13].score >= scoreLimit) {
          this.context.strokeStyle = "#77FF00";
          this.context.beginPath();
          this.context.moveTo(pose.keypoints[11].position.x, pose.keypoints[11].position.y);
          this.context.lineTo(pose.keypoints[13].position.x, pose.keypoints[13].position.y);
          this.context.stroke();
        }
        if (pose.keypoints[12].score >= scoreLimit && pose.keypoints[14].score >= scoreLimit) {
          this.context.strokeStyle = "#0066FF";
          this.context.beginPath();
          this.context.moveTo(pose.keypoints[12].position.x, pose.keypoints[12].position.y);
          this.context.lineTo(pose.keypoints[14].position.x, pose.keypoints[14].position.y);
          this.context.stroke();
        }
        if (pose.keypoints[13].score >= scoreLimit && pose.keypoints[15].score >= scoreLimit) {
          this.context.strokeStyle = "#99FF99";
          this.context.beginPath();
          this.context.moveTo(pose.keypoints[13].position.x, pose.keypoints[13].position.y);
          this.context.lineTo(pose.keypoints[15].position.x, pose.keypoints[15].position.y);
          this.context.stroke();
        }
        if (pose.keypoints[14].score >= scoreLimit && pose.keypoints[16].score >= scoreLimit) {
          this.context.strokeStyle = "#0000CC";
          this.context.beginPath();
          this.context.moveTo(pose.keypoints[14].position.x, pose.keypoints[14].position.y);
          this.context.lineTo(pose.keypoints[16].position.x, pose.keypoints[16].position.y);
          this.context.stroke();
        }
      }
      setTimeout(() => {
        this.DetectVideo();
      }, 20);
    });

  }

}