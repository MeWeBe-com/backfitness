import { Component, OnInit, ViewChild } from '@angular/core';
import { GlobaldataService } from 'src/app/providers/globaldata.service';
import { GeneralService } from 'src/app/providers/general.service';
import { PlyrComponent } from 'ngx-plyr';
import * as Plyr from 'plyr';
declare var Chart: any;
import { SwiperComponent } from "swiper/angular";

// import Swiper core and required modules
import SwiperCore, { Pagination } from "swiper";
SwiperCore.use([Pagination]);


@Component({
  selector: 'app-forms',
  templateUrl: './forms.page.html',
  styleUrls: ['./forms.page.scss'],
})
export class FormsPage implements OnInit {
  @ViewChild(PlyrComponent, { static: true }) plyr: PlyrComponent;

  videoData = [];
  name:any = "Session Details";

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
    },{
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
  selectedEx = [];
  selectedBfc:any = ''; 

  ageList=[
    {
      name: '5-15',
      value:'5-15'
    },
    {
      name: '16-25',
      value:'16-25'
    },
    {
      name: '26-35',
      value:'26-35'
    },
    {
      name: '36-45',
      value:'36-45'
    },
    {
      name: '46-55',
      value:'46-55'
    },
    {
      name: '56-65',
      value:'56-65'
    },
    {
      name: '66-75',
      value:'66-75'
    },
    {
      name: '76+',
      value:'76+'
    },
  ];

  showDone: boolean = false;


  constructor(
    public general: GeneralService
  ) { }

  ngOnInit() {
  }

  ionViewWillEnter(){
    this.videoData = GlobaldataService.videoData;
    this.name = GlobaldataService.patientData !== undefined ? GlobaldataService.patientData.name : 'Session Details';

    setTimeout(()=>{
      this.videoData.map((v, i)=>{
        this.showChart(i);
      })
    }, 500)
  }

  showChart(i) {
    let ctx = document.getElementById('formChart'+i);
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

  onExceriseSelect(e){
    this.selectedEx = e;
  }

  deleteEx(i){
    this.selectedEx.splice(i, 1)
  }

  submit(){
    if(this.selectedBfc == ''){
      this.general.presentToast('Please Select BFC Option.');
      return
    }
    if(this.selectedEx.length == 0){
      this.general.presentToast('Please Select Excerise(s)');
      return
    }

    this.showDone = !this.showDone;
  }

}
