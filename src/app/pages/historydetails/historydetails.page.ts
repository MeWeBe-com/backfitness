import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { SwiperComponent } from "swiper/angular";

// import Swiper core and required modules
import SwiperCore, { Pagination } from "swiper";
SwiperCore.use([Pagination]);

@Component({
  selector: 'app-historydetails',
  templateUrl: './historydetails.page.html',
  styleUrls: ['./historydetails.page.scss'],
})
export class HistorydetailsPage implements OnInit {

  videoData:any;
  playVideos = [];

  constructor(
    private aroute: ActivatedRoute
  ) { }

  ngOnInit() {
  }

}
