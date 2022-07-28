import { Component, OnInit, ViewChild, NgZone } from '@angular/core';
import { IonContent } from '@ionic/angular';
import { IonicNativePluginExample } from 'src/app/plugins/IonicNativePluginExample';
import { CameraService } from 'src/app/providers/camera.service';
import { GeneralService } from 'src/app/providers/general.service';
import { HttpService } from 'src/app/providers/http.service';
import { GlobaldataService } from 'src/app/providers/globaldata.service';
declare var Chart: any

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

  devices = [];
  connectedDevices = [];
  isMeasuring: boolean = false;
  isScanning: boolean = false;

  deviceData = [];

  constructor(
    public camera: CameraService,
    public general: GeneralService,
    public http: HttpService,
    public zone: NgZone,

  ) { }

  ngOnInit() {
  }

  async ionViewWillEnter() {
    this.userData = GlobaldataService.patientData;
    this.getVideoList();
    this.getFormData();
    await this.connectionManager();
  }

  ionViewDidEnter() {
    this.myContent.scrollToPoint(0, 0);
    this.addListeners();
    setTimeout(() => {
      this.scanDevice();
    }, 1000)
  }

  getVideoList() {
    this.http.get2('GetVideos', false).subscribe((res: any) => {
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
    this.camera.uploadVideo(path, 'UploadVideo', path.split('/').pop()).subscribe(async (res: any) => {
      if (res.status == true) {
        await this.general.stopLoading();
        this.videosList[i].url = res.data;
        this.showForm = true;
        setTimeout(() => {
          this.showChart(i);
        }, 100)
      }
    }, async (e) => {
      console.log(e)
      await this.general.stopLoading();
    })
  }

  showChart(i) {
    let ctx = document.getElementById('vidChart' + i);
    let myChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: [
          '1',
          '2',
          '3',
          '4',
          '5',
          '6'
        ],
        datasets: [{
          label: 'X',
          lineTension: 0.4,
          data: [12, 19, 3, 5, 2, 15],
          borderColor: [
            'red',
          ],
          borderWidth: 1
        },
        {
          label: 'Y',
          lineTension: 0.4,
          data: [10, 19, 13, 15, 12, 15],
          borderColor: [
            'green',
          ],
          borderWidth: 1
        },
        {
          label: 'Z',
          lineTension: 0.4,
          data: [5, 19, 23, 35, 20, 15],
          borderColor: [
            'blue',
          ],
          borderWidth: 1
        }]
      }
    });
  }

  selectPain(e, i) {
    this.videosList[i].pain = e.detail.value;
  }

  async connectionManager() {
    console.log("calling connectionManager function from js")
    await IonicNativePluginExample.connectionManager()
  }

  addListeners() {
    IonicNativePluginExample.addListener("EVENT_LISTENER_NAMEQ", ({ message }) => {
      console.log("Notifying->", message);
      this.zone.run(() => {
        this.isScanning = false;
        this.devices = message;       
        this.connectedDevices = this.devices.filter((e)=> e[2] == 'true');

        debugger;
        if(this.connectedDevices.length <= 0){
          this.general.presentToast('Please connect atleast 1 sensor!')!
          this.general.goToPage('tabs/sensors');
        }
      })
    });

    IonicNativePluginExample.addListener('DEVICE_PLOT_DATA', ({ message }) => {
      console.log('DEVICE_PLOT_DATA >>> ', message);
      this.zone.run(() => {
        this.deviceData.push(message);
      })
    });
  }

  async scanDevice() {
    this.isScanning = true;
    console.log("calling scanDevice function from js")
    await IonicNativePluginExample.scanDevices()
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
    console.log(this.devices, this.deviceData);
    //return
    let data = {
      videos: this.videosList,
      formData: $event,
      user_id: this.userData.id
    };

    let v = this.videosList.filter(e => e.url == '')
    if (v.length == this.videosList.length) {
      this.general.presentToast('Please Record atleast 1 Video.')
      //return
    }
    this.http.post2('SaveForm', data, true).subscribe((res: any) => {
      this.general.stopLoading();
      if (res.status) {
        this.showForm = false;
        this.general.presentToast('Session Saved Successfully!')
        this.general.goToPage('tabs/history');
      }
    }, (e) => {
      console.log(e)
    })


  }

}
