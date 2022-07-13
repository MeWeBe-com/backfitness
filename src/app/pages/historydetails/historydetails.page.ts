import { Component, OnInit, ViewChild } from '@angular/core';
import { IonContent } from '@ionic/angular';
import { AlertController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { GeneralService } from 'src/app/providers/general.service';
import { HttpService } from 'src/app/providers/http.service';
import SwiperCore, { Pagination } from "swiper";
declare var Chart: any;
import { ChartConfiguration, ChartOptions, ChartType } from "chart.js";

SwiperCore.use([Pagination]);

@Component({
  selector: 'app-historydetails',
  templateUrl: './historydetails.page.html',
  styleUrls: ['./historydetails.page.scss'],
})
export class HistorydetailsPage implements OnInit {
  @ViewChild(IonContent, { read: IonContent, static: false }) myContent: IonContent;
  sessionId: any;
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


  public lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: [
      '1',
      '2',
      '3',
      '4',
      '5',
      '6',
    ],
    datasets: [
      {
        data: [12, 19, 3, 5, 2, 15],
        label: 'X',
        fill: false,
        tension: 0.5,
        borderColor: 'red',
        borderWidth: 1
      }
      ,
      {
        data: [5, 19, 23, 35, 20, 15],
        label: 'Y',
        fill: false,
        tension: 0.5,
        borderColor: 'blue',
        borderWidth: 1
      }
    ],
    
  };
  public lineChartOptions: ChartOptions<'line'> = {
    responsive: true,
  };
  public lineChartLegend = true;

  constructor(
    private aRoute: ActivatedRoute,
    public general: GeneralService,
    public http: HttpService,
    private alertController: AlertController
  ) { }

  ngOnInit() {
    this.aRoute.params.subscribe((params: any) => {
      this.sessionId = JSON.parse(params.id);
      this.getData(JSON.parse(params.id))
    });
  }

  ionViewDidEnter(){
    this.myContent.scrollToPoint(0, 0);
  }

  getData(id) {
    this.http.get2('GetSessionData&id=' + id, true).subscribe((res: any) => {
      this.general.stopLoading()
      if (res.status == true) {
        this.userDetail = {
          user: res.data.clients,
          date: res.data.created_at,
          formData: res.data.formData,
          videoData: res.data.videos
        }
        setTimeout(() => {
          this.userDetail.videoData.map((val, i) => {
            //this.showChart(i)
          })
        }, 500)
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

  showChart(i) {
    let ctx = document.getElementById('hisChart' + i);
    let myChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: [
          '1',
          '2',
          '3',
          '4',
          '5',
          '6'
        ],
        datasets: [{
          label: 'X',
          lineTension: 0.4,
          data: [12, 19, 3, 5, 2, 15],
          borderColor: [
            'red',
          ],
          borderWidth: 1
        },
        {
          label: 'Y',
          lineTension: 0.4,
          data: [10, 19, 13, 15, 12, 15],
          borderColor: [
            'green',
          ],
          borderWidth: 1
        },
        {
          label: 'Z',
          lineTension: 0.4,
          data: [5, 19, 23, 35, 20, 15],
          borderColor: [
            'blue',
          ],
          borderWidth: 1
        }]
      }
    });
  }

  deletesSession(e) {
    this.presentAlert();
  }

  async presentAlert() {
    const alert = await this.alertController.create({
      header: 'Confirm!',
      message:'Are you sure you want to delete?',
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
            this.http.get2('DeleteSessionData&id=' + this.sessionId, true).subscribe((res: any) => {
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
      id: this.sessionId
    }
    this.http.post2('UpdateForm', data, true).subscribe((res: any) => {
      this.general.stopLoading();
      this.general.presentToast('Record Updated!')
    }, (e) => {
      console.log(e)
    })
  }

}
