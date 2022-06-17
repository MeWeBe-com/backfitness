import { Component, OnInit } from '@angular/core';
import { CameraPreview, CameraPreviewOptions } from '@capacitor-community/camera-preview';
import '@capacitor-community/camera-preview'
import { CameraService } from 'src/app/providers/camera.service';
import { GeneralService } from 'src/app/providers/general.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements OnInit {

  constructor(
    public camera: CameraService,
    public general: GeneralService
  ) { }

  ngOnInit() {
  }

  ionViewDidEnter(){
    this.startCamera();
  }

  startCamera() {
    const cameraPreviewOptions: CameraPreviewOptions = {
      position: 'rear',
      width: window.screen.width,
      height: 350,
      parent: "content",
      toBack: false,
      enableHighResolution: true
    };
    CameraPreview.start(cameraPreviewOptions)
  }

  async recVid(){
    CameraPreview.stop();
    let res = await this.camera.recordVid();
    if(res){
      this.general.goToPagewithParam('forms', JSON.stringify(res))
    }
  }

}
