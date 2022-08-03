import { Component, OnInit, ViewChild } from '@angular/core';
import { IonContent } from '@ionic/angular';
import { AlertController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/providers/general.service';
import { HttpService } from 'src/app/providers/http.service';
import SwiperCore, { Pagination } from "swiper";
SwiperCore.use([Pagination]);


@Component({
  selector: 'app-historydetails',
  templateUrl: './historydetails.page.html',
  styleUrls: ['./historydetails.page.scss'],
})
export class HistorydetailsPage implements OnInit {
  @ViewChild(IonContent, { read: IonContent, static: false }) myContent: IonContent;
  sessionId: any;
  userId: any;
  userDetail: any;

  excerise = [
    {
      name: 'Pushups',
      val: 'Pushups'
    },
    {
      name: 'Squats',
      val: 'Squats'
    },
    {
      name: 'Lunges',
      val: 'Lunges'
    },
    {
      name: 'Interval training',
      val: 'Interval training'
    },
    {
      name: 'Abdominal Crunches.',
      val: 'Abdominal Crunches.'
    },
    {
      name: 'Bent-over Row',
      val: 'Bent-over Row'
    },
    {
      name: 'Overhead dumbbell presses',
      val: 'overhead dumbbell presses'
    },
    {
      name: 'Dumbbell rows',
      val: 'Dumbbell rows'
    }, {
      name: 'Single-leg deadlifts',
      val: 'Single-leg deadlifts'
    },
    {
      name: 'Burpees',
      val: 'Burpees'
    },
    {
      name: 'Side planks',
      val: 'Side planks'
    },
    {
      name: 'Planks',
      val: 'Planks'
    },
    {
      name: 'Glute bridge',
      val: 'Glute bridge'
    },
    {
      name: 'Side squats',
      val: 'Side squats'
    },


  ];
  selectedEx = [
    {
      name: 'Lunges',
      val: 'Lunges'
    },
    {
      name: 'Interval training',
      val: 'Interval training'
    },
  ];

  ageList = [
    {
      name: '5-15',
      value: '5-15'
    },
    {
      name: '16-25',
      value: '16-25'
    },
    {
      name: '26-35',
      value: '26-35'
    },
    {
      name: '36-45',
      value: '36-45'
    },
    {
      name: '46-55',
      value: '46-55'
    },
    {
      name: '56-65',
      value: '56-65'
    },
    {
      name: '66-75',
      value: '66-75'
    },
    {
      name: '76+',
      value: '76+'
    },
  ];

  improved = [
    {
      name: 1,
      value: 1
    },
    {
      name: 2,
      value: 2
    },
    {
      name: 3,
      value: 3
    },
    {
      name: 4,
      value: 4
    },
    {
      name: 5,
      value: 5
    },
    {
      name: 6,
      value: 6
    },
    {
      name: 7,
      value: 7
    },
    {
      name: 8,
      value: 8
    },
    {
      name: 9,
      value: 9
    },
    {
      name: 10,
      value: 10
    },

  ];

  chartData = [];

  constructor(
    private aRoute: ActivatedRoute,
    public general: GeneralService,
    public http: HttpService,
    private alertController: AlertController
  ) { }

  ngOnInit() {
    this.aRoute.params.subscribe((params: any) => {
      this.sessionId = JSON.parse(params.id);
      this.userId = JSON.parse(params.userId);
      this.getData(JSON.parse(params.id), JSON.parse(params.userId))
    });
  }

  ionViewDidEnter() {
    this.myContent.scrollToPoint(0, 0);
  }

  getData(id, uid) {
    this.http.get2(`GetSessionData&id=${id}&user_id=${uid}`, true).subscribe((res: any) => {
      this.general.stopLoading();
      console.log(res)
      if (res.status == true) {
        this.userDetail = {
          user: res.data.clients,
          date: res.data.created_at,
          formData: res.data.formData,
          videoData: res.data.videos
        }

        this.userDetail.videoData.map((val, i) => {
          let data = [];

          val.deviceData.map((val, i) => {
            data.push(
              {
                index: i,
                x: val.macID.data.freeAcc.freeAccX,
                y: val.macID.data.freeAcc.freeAccY,
                z: val.macID.data.freeAcc.freeAccZ,
                label: ''
              }
            );
          })
          this.chartData[i] = data;
        })

      }

    }, (e) => {
      this.general.stopLoading()
    })
  }

  onExceriseSelect(e) {
    this.selectedEx = e;
  }

  deleteEx(i) {
    this.selectedEx.splice(i, 1)
  }

  deletesSession(e) {
    this.presentAlert();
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
            this.http.get2(`DeleteSessionData&id=${this.sessionId}&user_id=${this.userId}`, true).subscribe((res: any) => {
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
      id: this.sessionId,
      user_id: this.userId
    }
    this.http.post2('UpdateForm', data, true).subscribe((res: any) => {
      this.general.stopLoading();
      this.general.presentToast('Record Updated!')
    }, (e) => {
      console.log(e)
    })
  }

}
