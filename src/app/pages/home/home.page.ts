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

  ionViewWillLeave(){
    CameraPreview.stop();
  }

  startCamera() {
    const cameraPreviewOptions: CameraPreviewOptions = {
      position: 'rear',
      width: window.screen.width,
      height: 300,
      parent: "content",
      toBack: false,
      y: 56,
      enableHighResolution: true
    };
    CameraPreview.start(cameraPreviewOptions)
  }

  async recVid(){
    
    let res = await this.camera.recordVid(3);
    if(res){
      this.general.goToPagewithParam('tabs/forms', JSON.stringify(res))
    }
  }

}
