import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Filesystem, Directory } from '@capacitor/filesystem';

@Component({
  selector: 'app-forms',
  templateUrl: './forms.page.html',
  styleUrls: ['./forms.page.scss'],
})
export class FormsPage implements OnInit {
  
  videoData:any;
  playVideo:any = "";

  constructor(
    private aroute: ActivatedRoute
  ) { }

  ngOnInit() {
    this.aroute.params.subscribe((params: any) => {
      if (params) {
        this.videoData = JSON.parse(params.data);
        this.getVideoUrl(this.videoData[0].fullPath)
      }
    });
  }

  async getVideoUrl(fullPath) {
    const file = await Filesystem.readFile({
      path: fullPath,
    });
    this.playVideo =  `data:video/mp4;base64,${file.data}`;
  }



}
