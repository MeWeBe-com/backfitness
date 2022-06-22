import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { SwiperComponent } from "swiper/angular";
import SwiperCore, { Pagination } from "swiper";

import { PlyrComponent } from 'ngx-plyr';
import * as Plyr from 'plyr';


SwiperCore.use([Pagination]);

@Component({
  selector: 'app-historydetails',
  templateUrl: './historydetails.page.html',
  styleUrls: ['./historydetails.page.scss'],
})
export class HistorydetailsPage implements OnInit {
  @ViewChild(PlyrComponent, { static: true }) plyr: PlyrComponent;
  
  videoData:any;
  playVideos = [];
  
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
  constructor(
    private aroute: ActivatedRoute
  ) { }

  ngOnInit() {
  }

}
