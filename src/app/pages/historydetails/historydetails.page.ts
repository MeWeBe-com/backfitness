import { Component, OnInit, ViewChild, NgZone, Inject, LOCALE_ID  } from '@angular/core';
import { IonContent } from '@ionic/angular';
import { AlertController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/providers/general.service';
import { HttpService } from 'src/app/providers/http.service';
import { GlobaldataService } from 'src/app/providers/globaldata.service';
import { CrashlyticsService } from 'src/app/providers/crashlytics.service';
import SwiperCore, { Pagination } from "swiper";
import { SwiperComponent } from "swiper/angular";
import { AnalyticsService } from 'src/app/providers/analytics.service';
import { Capacitor } from '@capacitor/core';
SwiperCore.use([Pagination]);
import { DatePipe } from '@angular/common';


@Component({
  selector: 'app-historydetails',
  templateUrl: './historydetails.page.html',
  styleUrls: ['./historydetails.page.scss'],
})
export class HistorydetailsPage implements OnInit {
  @ViewChild(IonContent, { read: IonContent, static: false }) myContent: IonContent;
  @ViewChild('swiper', { static: false }) swiper?: SwiperComponent;
  activeIndex: number = 0;

  userData: any;
  relationId: any = null;
  userDetail: any;

  chartData = [];

  generating_video: boolean = false;
  isExerciseModalOpen: boolean = false;
  date = new Date();

  constructor(
    private aRoute: ActivatedRoute,
    public general: GeneralService,
    public http: HttpService,
    private alertController: AlertController,
    public zone: NgZone,
    public crash: CrashlyticsService,
    public analytic: AnalyticsService,
    @Inject(LOCALE_ID) private locale: string,
    public datePipe: DatePipe
  ) { }

  ngOnInit() {
    this.aRoute.params.subscribe((params: any) => {
      this.relationId = JSON.parse(params.id);
      this.getData(JSON.parse(params.id))
    });
  }

  async ionViewWillEnter() {
    if(Capacitor.isNativePlatform()){
      await this.analytic.setCurrentScreen('History Details', 'HistoryDetailsPage');
      await this.crash.setContext('History Detail Page');
    }
    this.userDetail = null;
    this.userData = GlobaldataService.userObject;
  }

  ionViewDidEnter() {
    this.myContent.scrollToPoint(0, 0);
  }

  getData(rid) {
    //this.http.get(`GetSessionData/${rid}`, true).subscribe(async(res: any) => {
    this.http.get(`GetSessionDataWithPose/${rid}`, true).subscribe(async (res: any) => {
      await this.general.stopLoading();
      if (res.status == true) {
        this.userDetail = {
          user: res.data.user,
          date: res.data.created_at,
          formData: res.data.formData,
          videoData: res.data.videos,
          created_at: res.data.created_at,
          username: res.data.fullname,
          exercises: res.data.exercises
        }
      }
    }, async (e) => {
      await this.general.stopLoading()
    })
  }

  deletesSession(e) {
    this.presentAlert();
  }

  onSwiper($event) {
    this.activeIndex = $event.activeIndex;
  }

  onSlideChange() {
    this.zone.run(() => {
      this.activeIndex = this.swiper.swiperRef.activeIndex;
    })
  }

  async presentAlert() {
    const alert = await this.alertController.create({
      header: 'Confirm!',
      message: 'Are you sure you want to delete?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          handler: () => {

          }
        },
        {
          text: 'OK',
          role: 'confirm',
          handler: () => {
            this.http.get2(`DeleteSessionData/${this.relationId}`, true).subscribe((res: any) => {
              this.general.stopLoading();
              if (res.status == true) {
                this.general.presentToast(res.data.message)
                this.general.goBack();
              }
            }, (e) => {
              console.log(e)
            })
          }
        }
      ]
    });

    await alert.present();

  }

  formSubmitEvent(e) {
    let data = {
      formData: e,
      relation_id: this.relationId,
    }
    this.http.post2(`UpdateFormdata/${this.relationId}`, data, true).subscribe((res: any) => {
      this.general.stopLoading();
      this.general.presentToast('Record Updated!');
      this.general.goBack();
    }, (e) => {
      console.log(e)
    })
  }

  toEdit() {
    GlobaldataService.listenerPage = 'editvideo';
    this.general.goToPage('/tabs/editvideolist/' + this.relationId);
  }

  generateStickman(id, i) {
    this.generating_video = true;
    this.userDetail.videoData[i].generating_video = true;
    this.http.getforStickman(`GenerateStickManVideo/${id + '/' + i}`, false).subscribe((res: any) => {
      if (res.status == true) {
        this.userDetail.videoData[parseInt(res.data.index)].pose_video_link = res.data.pose_video_link;
        this.generating_video = false;
        this.userDetail.videoData[i].generating_video = false;
      }
    }, (e) => {
      console.log(e)
    })
  }

  showStickman(e, i) {
    this.userDetail.videoData[i].show_stickman = e.detail.checked;
  }

}
