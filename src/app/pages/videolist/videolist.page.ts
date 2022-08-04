import { Component, OnInit, ViewChild, NgZone } from '@angular/core';
import { IonContent } from '@ionic/angular';
import { IonicNativePluginExample } from 'src/app/plugins/IonicNativePluginExample';
import { CameraService } from 'src/app/providers/camera.service';
import { GeneralService } from 'src/app/providers/general.service';
import { HttpService } from 'src/app/providers/http.service';
import { GlobaldataService } from 'src/app/providers/globaldata.service';

@Component({
  selector: 'app-videolist',
  templateUrl: './videolist.page.html',
  styleUrls: ['./videolist.page.scss'],
})
export class VideolistPage implements OnInit {
  @ViewChild(IonContent, { read: IonContent, static: false }) myContent: IonContent;
  userData: any;
  videosList = [];

  isOpen: boolean = false;
  isOpenIndex = null;

  showForm: boolean = false;
  formData: any;

  connectedDevices = [];
  isMeasuring: boolean = false;

  deviceData = [];
  chartData = [];

  sessionId: any = '';
  relationId: any = '';

  constructor(
    public camera: CameraService,
    public general: GeneralService,
    public http: HttpService,
    public zone: NgZone,

  ) { }

  ngOnInit() {
  }

  async ionViewWillEnter() {
    this.clearVars();
    this.sessionId = GlobaldataService.sessionId;
    this.userData = GlobaldataService.patientData;
    this.getVideoList(GlobaldataService.sessionId);
    //this.getFormData();
    await this.connectionManager();
  }

  ionViewDidEnter() {
    this.myContent.scrollToPoint(0, 0);
    this.addListeners();
    this.connectedDevices = GlobaldataService.connectedDevices.filter((e) => e.status == 'true');
    if (this.connectedDevices.length <= 0) {
      this.general.presentToast('Please connect atleast 1 sensor!');
      this.general.goToPage('tabs/sensors');
    }
  }

  clearVars() {
    this.videosList = [];
    this.isOpen = false;
    this.isOpenIndex = null;
    this.showForm = false;
    this.isMeasuring = false;
  }

  getVideoList(id) {
    this.http.get2(`GetSessionVideos/${id}`, false).subscribe((res: any) => {
      if (res.status == true) {
        this.videosList = res.data.videos;
      }
    })
  }

  getFormData() {
    this.http.get2('GetForm', false).subscribe((res: any) => {
      if (res.status == true) {
        this.formData = res.data.form;
      }
    })
  }

  async recVid(i) {
    this.isOpenIndex = i;
    this.isOpen = true;
  }

  timesUp(event) {
    if (event.action == "done") {
      setTimeout(async () => {
        this.isOpen = false;
        this.toggleMeasuring();
        let res = await this.camera.recordVid(1, 10);
        this.toggleMeasuring();
        if (res) {
          await this.general.presentLoading();
          this.uploadVid(res[0].fullPath, this.isOpenIndex);
        }
      })
    }
  }

  deleteVideo(i) {
    this.videosList[i].video = '';
  }

  uploadVid(path, i) {

    let data = {
      user_id: this.userData.id,
      screen_id: this.videosList[i].id,
      deviceData: JSON.stringify(this.videosList[i].deviceData),
      session_id: this.sessionId,
      relation_id: this.relationId
    }
    this.camera.uploadVideo(path, 'UploadVideo', path.split('/').pop(), data).subscribe(async (res: any) => {
      if (res.status == true) {
        await this.general.stopLoading();
        let data = [];
        this.videosList[i].deviceData.map((val, i) => {
          data.push({
            index: i,
            x: val.macID.data.freeAcc.freeAccX,
            y: val.macID.data.freeAcc.freeAccY,
            z: val.macID.data.freeAcc.freeAccZ,
            label: ''
          });
        })
        this.chartData[i] = data;
        this.relationId = res.data.relation_id;
        this.videosList[i].url = res.data.video_link;
        this.showForm = true;
      }
    }, async (e) => {
      console.log(e)
      await this.general.stopLoading();
    })
  }

  selectPain(e, i) {
    this.videosList[i].pain = e.detail.value == true ? 1 : 0;
  }

  async connectionManager() {
    console.log("calling connectionManager function from js")
    await IonicNativePluginExample.connectionManager()
  }

  addListeners() {
    IonicNativePluginExample.addListener('DEVICE_PLOT_DATA', ({ message }) => {
      //console.log('DEVICE_PLOT_DATA >>> ', message);
      this.zone.run(() => {
        this.deviceData.push(message);
        this.videosList[this.isOpenIndex].deviceData.push(message);
      })
    });
  }

  async toggleMeasuring() {
    this.isMeasuring = !this.isMeasuring;

    if (this.isMeasuring) {
      console.log('Measuring has been started')
      await IonicNativePluginExample.startMeasure()
    } else {
      console.log('Measuring has been stopped')
      await IonicNativePluginExample.stopMeasure()
    }
  }

  formSubmitEvent($event) {
    let data = {
      videos: this.videosList,
      formData: $event,
      user_id: this.userData.id,
      session_id: this.sessionId,
      relation_id: this.relationId
    };

    let v = this.videosList.filter(e => e.url == '')
    if (v.length == this.videosList.length) {
      this.general.presentToast('Please Record atleast 1 Video.')
      return
    }
    this.http.post2('SaveForm', data, true).subscribe((res: any) => {
      this.general.stopLoading();
      if (res.status) {
        this.clearVars();
        GlobaldataService.sessionId = '';
        this.general.presentToast('Session Saved Successfully!')
        this.general.goToPage('tabs/history');
      }
    }, (e) => {
      console.log(e)
    })


  }

}
