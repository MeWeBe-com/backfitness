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
  name:any = "Movement Details";

  constructor() { }

  ngOnInit() {
  }

  ionViewWillEnter(){
    this.videoData = GlobaldataService.videoData;
    this.name = GlobaldataService.patientData.name;
  }

}
