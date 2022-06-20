import { Component, OnInit } from '@angular/core';
import { CameraPreview, CameraPreviewOptions } from '@capacitor-community/camera-preview';
import '@capacitor-community/camera-preview'
import { CameraService } from 'src/app/providers/camera.service';
import { GeneralService } from 'src/app/providers/general.service';
import { App } from '@capacitor/app';
import { BackgroundTask } from '@robingenz/capacitor-background-task';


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
    App.addListener('appStateChange', async ({ isActive }) => {
      console.log('App state changed. Is active?', isActive);

      if (isActive) {
        return;
      }
      // The app state has been changed to inactive.
      // Start the background task by calling `beforeExit`.
      const taskId = await BackgroundTask.beforeExit(async () => {
        for(let i = 0; i < 50; i++){
          console.log(i)
        }
        BackgroundTask.finish({ taskId });
      });
    });
  }

  ionViewDidEnter(){
    this.startCamera();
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
    await CameraPreview.stop();
    setTimeout(async ()=>{
      let res = await this.camera.recordVid(3);
      if(res){
        this.general.goToPagewithParam('tabs/forms', JSON.stringify(res))
      }
    })
  }

}
