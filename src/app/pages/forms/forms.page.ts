import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Capacitor } from '@capacitor/core';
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

  videoData:any;
  playVideos = [];

  constructor(
    private aroute: ActivatedRoute
  ) { }

  ngOnInit() {
    this.aroute.params.subscribe((params: any) => {
      if (params) {
        this.videoData = JSON.parse(params.data);
        this.videoData.map((v)=>{
          if(Capacitor.getPlatform() == 'android'){
            this.getVideoUrl(v.fullPath);
          }else{
            this.getVideoUrl(v.localURL);
          }
        })
      }
    });
  }

  async getVideoUrl(path) {
    const file = await Filesystem.readFile({
      path: path,
    });
    let res = `data:video/mp4;base64,${file.data}`;
    this.playVideos.push({url: res});
  }


}
