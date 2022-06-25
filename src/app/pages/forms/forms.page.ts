import { Component, OnInit, ViewChild } from '@angular/core';
import { GlobaldataService } from 'src/app/providers/globaldata.service';
import { PlyrComponent } from 'ngx-plyr';
import * as Plyr from 'plyr';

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
  ]


  constructor() { }

  ngOnInit() {
  }

  ionViewWillEnter(){
    this.videoData = GlobaldataService.videoData;
    this.name = GlobaldataService.patientData !== undefined ? GlobaldataService.patientData.name : 'Session Details';
  }

  onExceriseSelect(e){
    this.selectedEx = e;
  }

  deleteEx(i){
    this.selectedEx.splice(i, 1)
  }

}
