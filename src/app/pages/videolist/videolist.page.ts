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
      name: 'Movement 1',
      video: ''
    },
    {
      name: 'Movement 2',
      video: ''
    },
    {
      name: 'Movement 3',
      video: ''
    },
    {
      name: 'Movement 4',
      video: ''
    },
    {
      name: 'Movement 5',
      video: ''
    },
    {
      name: 'Movement 6',
      video: ''
    },
    {
      name: 'Movement 7',
      video: ''
    },
    {
      name: 'Movement 8',
      video: ''
    },
    {
      name: 'Movement 9',
      video: ''
    },
    {
      name: 'Movement 10',
      video: ''
    },

  ]

  constructor(
    public camera: CameraService,
    public general: GeneralService
  ) { }

  ngOnInit() {
  }

  async recVid(i) {
    setTimeout(async () => {
      let res = await this.camera.recordVid(1, 10);
      if (res) {
       await this.general.presentLoading();
        this.uploadVid(res[0].fullPath, i)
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
  
  onChange(){
    let a = this.list.filter(e=> e.video == '');
    return a.length != 0 ? true : false;
  }

  uploadVid(path, i){
    this.camera.uploadVideo(path, 'UploadBoxesImage', path.split('/').pop()).subscribe(async (res: any) => {
      if (res.status == true) {
        await this.general.stopLoading();
        this.list[i].video = res.data.url;
      }
    }, async (e)=>{
      console.log(e)
      await this.general.stopLoading();
    })
  }
}
