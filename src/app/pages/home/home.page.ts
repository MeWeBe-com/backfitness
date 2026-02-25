import { Component, OnInit, ElementRef, ViewChild, NgZone } from '@angular/core';
import { GeneralService } from 'src/app/providers/general.service';
import { HttpService } from 'src/app/providers/http.service';
import { App } from '@capacitor/app';
import { GlobaldataService } from 'src/app/providers/globaldata.service';
import { StorageService } from 'src/app/providers/storage.service';
import { AlertController } from '@ionic/angular';
import { EventsService } from 'src/app/providers/events.service';
import { CrashlyticsService } from 'src/app/providers/crashlytics.service';
import { AnalyticsService } from 'src/app/providers/analytics.service';
import { Capacitor } from '@capacitor/core';
declare var posenet;

import { IapService } from 'src/app/providers/iap.service';
import { InAppBrowser, InAppBrowserOptions } from '@awesome-cordova-plugins/in-app-browser/ngx';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements OnInit {

  @ViewChild('video', { static: true }) videoRef!: ElementRef<HTMLVideoElement>;
  @ViewChild('canvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;

  appInfo: any;
  appData: any;
  user: any = undefined;

  type = "sensor";

  video: any;
  canvas: any;
  context: any;
  currentStream: any;
  result: any;
  Model: any;
  isLeaving: boolean = false;
  showToggle: boolean = false;

  isTrailExpiredOpen: boolean = false;
  platform: any;
  offerings: any;
  selectedPlan: any = undefined;
  offersModal: boolean = false;
  thankyouModal: boolean = false;
  currentFacing: 'user' | 'environment' = 'user';


  constructor(
    public general: GeneralService,
    public http: HttpService,
    public storage: StorageService,
    public events: EventsService,
    private alertController: AlertController,
    public crash: CrashlyticsService,
    public analytic: AnalyticsService,
    public zone: NgZone,
    public iap: IapService,
    private iab: InAppBrowser
  ) { }

  ngOnInit() {
    this.events.receiveLogin().subscribe((res: any) => {
      GlobaldataService.userObject = res;
      this.user = res;
      this.getAppData();
    })
    // App.addListener('appStateChange', ({ isActive }) => {
    //   if (!isActive) {
    //     this.stopCamera();
    //     if (this.type != 'sensor') {
    //       this.LoadModel();
    //     } else {
    //       this.UnloadModel();
    //     }
    //   } else {
    //     this.startCamera();
    //     if (this.type != 'sensor') {
    //       this.LoadModel();
    //     } else {
    //       this.UnloadModel();
    //     }
    //   }
    // });
  }

  async ionViewWillEnter() {
    this.platform = Capacitor.getPlatform();
    this.getAppData();
    this.type = 'sensor';
    this.isLeaving = false;
    this.user = GlobaldataService.userObject;
    if (Capacitor.isNativePlatform()) {
      await this.analytic.setCurrentScreen('Home', 'HomePage');
      await this.crash.setContext('Home');
    }

    if (Capacitor.getPlatform() == 'ios') {
      //await this.iap.initGlassfy();
      this.getOffers();
    }
  }

  async ionViewDidEnter() {
    this.getAppInfo();
    this.setVars();
    if (Capacitor.isNativePlatform()) {
      posenet.load().then((model) => {
        this.Model = model;
        setTimeout(async () => {
          await this.startCamera('user');
        }, 100)
      });

    }
    this.setVars();
  }

  ionViewWillLeave() {
    this.isLeaving = true;
    this.stopCamera();
  }


  async startCamera(facing: 'user' | 'environment' = 'user') {
    try {
      this.currentFacing = facing;
      const constraints = {
        video: { facingMode: facing } // default way (works on most devices)
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      const video = this.videoRef.nativeElement;
      video.srcObject = stream;

      video.onloadedmetadata = () => {
        this.canvas.setAttribute("width", video.width);
        this.canvas.setAttribute("height", video.height);
      }
      setTimeout(() => { this.DetectVideo(); }, 100);
      this.currentStream = stream; // save it for switching later
    } catch (error) {
      console.error('Camera error:', error);
    }
  }

  setVars() {
    this.video = this.videoRef.nativeElement;
    this.video.setAttribute('playsinline', 'true');
    this.video.setAttribute('webkit-playsinline', 'true');
    this.canvas = this.canvasRef.nativeElement;
    this.context = this.canvas.getContext('2d');
  }

  async switch() {
    if (!this.currentStream) return;

    // stop the old track
    this.currentStream.getVideoTracks().forEach(track => track.stop());

    // decide new facing mode
    this.currentFacing = this.currentFacing === 'user' ? 'environment' : 'user';

    await this.startCamera(this.currentFacing);
  }

  stopCamera() {
    if (this.currentStream) {
      // stop all tracks (video + audio if any)
      this.currentStream.getTracks().forEach(track => track.stop());

      // clear video element
      const video = this.videoRef.nativeElement;
      video.srcObject = null;

      this.currentStream = null;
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
    const alert = await this.alertController.create({
      header: 'Confirm!',
      message: 'Are you sure you want to Logout?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          handler: () => {
          },
        },
        {
          text: 'Okay',
          role: 'confirm',
          handler: async () => {
            GlobaldataService.clearGobal();
            this.user = undefined;
            this.storage.clear();
            this.general.goToPage('login');

            if (Capacitor.isNativePlatform()) {
              await this.analytic.logEvent('logout', JSON.stringify({ user: GlobaldataService.userObject }));
            }
          },
        },
      ],
    });

    await alert.present();
  }

  radioChange(e) {
    this.type = e.target.value;
    if (this.type == 'poseaugmentation') {
      this.showToggle = true;
    } else {
      this.showToggle = false;
    }
  }

  toggleChange(e) {
    // if (e.detail.checked) {
    //   this.zone.run(() => {
    //     //this.LoadModel();
    //   })
    // } else {
    //   this.zone.run(() => {
    //     //this.UnloadModel();
    //   })
    // }
  }

  async startSession() {
    if (this.user.trial_expired === true || this.user.subscription_expired === true) {
      this.isTrailExpiredOpen = true;
      return
    };

    GlobaldataService.detectionType = this.type;
    let connectedDevices = GlobaldataService.connectedDevices.filter((e) => e.status == 'true');
    if (GlobaldataService.detectionType == 'sensor' || GlobaldataService.detectionType == 'both') {
      if (connectedDevices.length <= 0) {
        this.general.presentToast('Please connect a Sensor!');
        return
      } else {
        if (Capacitor.isNativePlatform()) {
          await this.analytic.logEvent('start_session', JSON.stringify({ sessionType: GlobaldataService.detectionType }));
        }
        this.general.goToPage('tabs/patientdetail');
      }
    } else {
      if (Capacitor.isNativePlatform()) {
        await this.analytic.logEvent('start_session', JSON.stringify({ sessionType: GlobaldataService.detectionType }));
      }
      this.general.goToPage('tabs/patientdetail');
    }
    // setTimeout(() => {
    //   this.UnloadModel();
    // }, 1000);
  }

  async DetectVideo() {
    this.context.translate((this.canvas.width + this.video.width) / 2, 0);
    this.context.scale(-1, 1);
    this.context.drawImage(this.video, 0, 0, this.video.width, this.video.height);
    this.context.setTransform(1, 0, 0, 1, 0, 0);
    await this.Model.estimatePoses(this.canvas, { flipHorizontal: false, decodingMethod: 'multi-person', maxPoseDetections: 5, scoreThreshold: 0.5, nmsRadius: 20 }).then(pose => {
      let scoreLimit = 0.2;
      if (pose.length > 0) {
        for (let n = 0; n < pose.length; n++) {
          if (n < 1) {
            let k = pose[n].keypoints;
            if (k.length > 0) {
              for (let i = 0; i < k.length; i++) {
                if (k[i].score >= scoreLimit) {
                  const x = k[i].position.x;
                  const y = k[i].position.y;
                  this.context.fillStyle = "#00FFFF";
                  this.context.beginPath();
                  this.context.arc(x, y, 3, 0, 2 * Math.PI);
                  this.context.closePath();
                  this.context.fill();
                }
              }

              this.context.lineWidth = 4;
              let centerShoulderX = (k[5].position.x + k[6].position.x) / 2;
              let centerShoulderY = (k[5].position.y + k[6].position.y) / 2;
              if (k[5].score >= scoreLimit && k[6].score >= scoreLimit) {
                this.context.beginPath();
                this.context.arc(centerShoulderX, centerShoulderY, 3, 0, 2 * Math.PI);
                this.context.closePath();
                this.context.fill();
              }
              if (k[0].score >= scoreLimit) {
                this.context.strokeStyle = "#0000FF";
                this.context.beginPath();
                this.context.moveTo(k[0].position.x, k[0].position.y);
                this.context.lineTo(centerShoulderX, centerShoulderY);
                this.context.stroke();
              }
              if (k[5].score >= scoreLimit) {
                this.context.strokeStyle = "#FF3333";
                this.context.beginPath();
                this.context.moveTo(centerShoulderX, centerShoulderY);
                this.context.lineTo(k[5].position.x, k[5].position.y);
                this.context.stroke();
              }
              if (k[6].score >= scoreLimit) {
                this.context.strokeStyle = "#FF8800";
                this.context.beginPath();
                this.context.moveTo(centerShoulderX, centerShoulderY);
                this.context.lineTo(k[6].position.x, k[6].position.y);
                this.context.stroke();
              }
              if (k[5].score >= scoreLimit && k[7].score >= scoreLimit) {
                this.context.strokeStyle = "#FFCC22";
                this.context.beginPath();
                this.context.moveTo(k[5].position.x, k[5].position.y);
                this.context.lineTo(k[7].position.x, k[7].position.y);
                this.context.stroke();
              }
              if (k[6].score >= scoreLimit && k[8].score >= scoreLimit) {
                this.context.strokeStyle = "#66DD00";
                this.context.beginPath();
                this.context.moveTo(k[6].position.x, k[6].position.y);
                this.context.lineTo(k[8].position.x, k[8].position.y);
                this.context.stroke();
              }
              if (k[7].score >= scoreLimit && k[9].score >= scoreLimit) {
                this.context.strokeStyle = "#FFFF77";
                this.context.beginPath();
                this.context.moveTo(k[7].position.x, k[7].position.y);
                this.context.lineTo(k[9].position.x, k[9].position.y);
                this.context.stroke();
              }
              if (k[8].score >= scoreLimit && k[10].score >= scoreLimit) {
                this.context.strokeStyle = "#BBFF66";
                this.context.beginPath();
                this.context.moveTo(k[8].position.x, k[8].position.y);
                this.context.lineTo(k[10].position.x, k[10].position.y);
                this.context.stroke();
              }
              if (k[11].score >= scoreLimit) {
                this.context.strokeStyle = "#227700";
                this.context.beginPath();
                this.context.moveTo(centerShoulderX, centerShoulderY);
                this.context.lineTo(k[11].position.x, k[11].position.y);
                this.context.stroke();
              }
              if (k[12].score >= scoreLimit) {
                this.context.strokeStyle = "#9999FF";
                this.context.beginPath();
                this.context.moveTo(centerShoulderX, centerShoulderY);
                this.context.lineTo(k[12].position.x, k[12].position.y);
                this.context.stroke();
              }
              if (k[11].score >= scoreLimit && k[13].score >= scoreLimit) {
                this.context.strokeStyle = "#77FF00";
                this.context.beginPath();
                this.context.moveTo(k[11].position.x, k[11].position.y);
                this.context.lineTo(k[13].position.x, k[13].position.y);
                this.context.stroke();
              }
              if (k[12].score >= scoreLimit && k[14].score >= scoreLimit) {
                this.context.strokeStyle = "#0066FF";
                this.context.beginPath();
                this.context.moveTo(k[12].position.x, k[12].position.y);
                this.context.lineTo(k[14].position.x, k[14].position.y);
                this.context.stroke();
              }
              if (k[13].score >= scoreLimit && k[15].score >= scoreLimit) {
                this.context.strokeStyle = "#99FF99";
                this.context.beginPath();
                this.context.moveTo(k[13].position.x, k[13].position.y);
                this.context.lineTo(k[15].position.x, k[15].position.y);
                this.context.stroke();
              }
              if (k[14].score >= scoreLimit && k[16].score >= scoreLimit) {
                this.context.strokeStyle = "#0000CC";
                this.context.beginPath();
                this.context.moveTo(k[14].position.x, k[14].position.y);
                this.context.lineTo(k[16].position.x, k[16].position.y);
                this.context.stroke();
              }
            }
          }
        }
      }
      setTimeout(() => {
        this.DetectVideo();
      });
    });
  }


  setupPayment() {
    if (this.platform == 'ios') {
      this.isTrailExpiredOpen = false;
      this.offersModal = true;
    } else {
      this.isTrailExpiredOpen = false;
      this.openBrowser('https://business.backfitness.ai/packages');
    }
  }

  openBrowser(url: string) {
    const options: InAppBrowserOptions = {
      zoom: 'no',
      location: 'no',
      toolbar: 'no',
      fullscreen: 'yes',
      clearcache: 'no',
      clearsessioncache: 'no',
      cleardata: 'no',
      hardwareback: 'no',
      useWideViewPort: 'no',
      enableViewportScale: 'yes',
      presentationstyle: 'fullscreen'
    };
    const browser = this.iab.create(url, '_blank', options);
    browser.on('loadstart').subscribe((res) => {
      if (res.url.includes('backfitness.ai/ThankYou')) {
        setTimeout(() => {
          this.getUserDetails()
          this.thankyouModal = true;
        }, 100);
        browser.close();
      } else if (res.url.includes('backfitness.ai/Failed')) {
        setTimeout(() => {
          this.general.presentToast('Payment Failed!');
        }, 100);
        browser.close();
      }
    }, err => {
      console.error(err);
    });
  }

  async getOffers() {
    // let offering = await this.iap.getOfferings();
    // this.offerings = offering.filter((e: any) => { return e.offeringId !== 'consumable' });
  }

  async purchaseNow(sku: any) {

    // await this.general.presentLoading();
    // let res = await this.iap.purchase(sku);
    // await this.general.stopLoading();

    // if(res){
    //   this.purchaseCompleted(res)
    // }
  }

  purchaseCompleted(purchasedData) {
    let dt = {
      data: JSON.stringify(purchasedData),
      user_id: this.user.user_id,
      package_id: this.selectedPlan == 0 ? 1 : 2
    };
    this.http.post('SubscriptionsCompleted', dt, true).subscribe((res: any) => {
      this.general.stopLoading();
      if (res.status == true) {
        this.getUserDetails();
        this.general.presentToast('Payment Successfull!');
        this.offersModal = false;
      }
    }, (e) => {
      this.general.stopLoading();
      console.log(e)
    })
  }

  getUserDetails() {
    this.http.get('GetUserDetails', false).subscribe((res2: any) => {
      if (res2.status == true) {
        this.events.publishLogin(res2.data);
        GlobaldataService.userObject = res2.data;
        this.user = res2.data;
        this.storage.setObject('userObject', res2.data);
      } else {
        this.general.goToPage('login');
      }
    }, (e) => {
      this.general.goToPage('login');
    })
  }

}