import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { SwiperComponent } from "swiper/angular";
import SwiperCore, { Pagination } from "swiper";
import { PlyrComponent } from 'ngx-plyr';
import * as Plyr from 'plyr';
declare var Chart: any;

SwiperCore.use([Pagination]);

@Component({
  selector: 'app-historydetails',
  templateUrl: './historydetails.page.html',
  styleUrls: ['./historydetails.page.scss'],
})
export class HistorydetailsPage implements OnInit {
  @ViewChild(PlyrComponent, { static: true }) plyr: PlyrComponent;
  userDetail: any;
  videoData = [
    {
      name: 'Movement 1',
      video: 'https://api.flatmeta.io/assets/uploads/defaultimages/fm_image20220628030450_VID_20220628_200437.mp4'
    },
    {
      name: 'Movement 2',
      video: 'https://api.flatmeta.io/assets/uploads/defaultimages/fm_image20220628030544_VID_20220628_200534.mp4'
    }
  ];
  playVideos = [];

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
    
  ]
  constructor(
    private aRoute: ActivatedRoute
  ) { }

  ngOnInit() {

    this.aRoute.params.subscribe((params: any) => {
      this.userDetail = JSON.parse(params.data);
    });
  }

  ionViewWillEnter(){
    setTimeout(()=>{
      this.videoData.map((v, i)=>{
        this.showChart(i);
      })
    }, 500)
  }

  onExceriseSelect(e) {
    this.selectedEx = e;
  }

  deleteEx(i) {
    this.selectedEx.splice(i, 1)
  }

  showChart(i) {
    let ctx = document.getElementById('hisChart'+i);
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

}
