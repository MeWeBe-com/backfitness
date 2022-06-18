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

  constructor(
    private aroute: ActivatedRoute
  ) { }

  ngOnInit() {
  }

}
