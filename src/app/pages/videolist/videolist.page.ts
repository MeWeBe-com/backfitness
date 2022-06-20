import { Component, OnInit } from '@angular/core';
import { CameraService } from 'src/app/providers/camera.service';
import { GeneralService } from 'src/app/providers/general.service';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Capacitor } from '@capacitor/core';
import { GlobaldataService } from 'src/app/providers/globaldata.service';

@Component({
  selector: 'app-videolist',
  templateUrl: './videolist.page.html',
  styleUrls: ['./videolist.page.scss'],
})
export class VideolistPage implements OnInit {

  list = [
    {
      name: 'Push Ups',
      video: ''
    },
    {
      name: 'Side planks',
      video: ''
    },
    {
      name: 'Yoga',
      video: ''
    },
    {
      name: 'Single-leg deadlifts',
      video: ''
    },
    {
      name: 'Lunges',
      video: ''
    },
    {
      name: 'Sit ups',
      video: ''
    },
    {
      name: 'Squats',
      video: ''
    },
    {
      name: 'Walking',
      video: ''
    }
  ]

  constructor(
    public camera: CameraService,
    public general: GeneralService
  ) { }

  ngOnInit() {
  }

  async recVid(i) {
    setTimeout(async () => {
      let res = await this.camera.recordVid(1);
      if (res) {
        if (Capacitor.getPlatform() == 'android') {
          this.list[i].video = await this.getVideoUrl(res[0].fullPath)
        } else {
          this.list[i].video = await this.getVideoUrl(res[0].localURL)
        }
      }
    })
  }

  async getVideoUrl(path) {
    const file = await Filesystem.readFile({
      path: path,
    });
    return `data:video/mp4;base64,${file.data}`;
  }

  deleteVideo(i){
    this.list[i].video = '';
  }

  toForm() {
    GlobaldataService.videoData = this.list;
    this.general.goToPage('tabs/forms');
  }
  
}
