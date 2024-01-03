import { Component, OnInit, ViewChild, NgZone, ElementRef } from '@angular/core';
import { IonContent } from '@ionic/angular';
import { IonicNativePluginExample } from 'src/app/plugins/IonicNativePluginExample';
import { CameraService } from 'src/app/providers/camera.service';
import { GeneralService } from 'src/app/providers/general.service';
import { HttpService } from 'src/app/providers/http.service';
import { GlobaldataService } from 'src/app/providers/globaldata.service';
import { CrashlyticsService } from 'src/app/providers/crashlytics.service';
import { AnalyticsService } from 'src/app/providers/analytics.service';
import { ActivatedRoute } from '@angular/router';
import { Capacitor } from '@capacitor/core';

@Component({
  selector: 'app-editvideolist',
  templateUrl: './editvideolist.page.html',
  styleUrls: ['./editvideolist.page.scss'],
})
export class EditvideolistPage implements OnInit {
  @ViewChild(IonContent, { read: IonContent, static: false }) myContent: IonContent;
  @ViewChild('fileInput', { static: false }) fileInput: ElementRef;
  isVideoUploadModalOpen: boolean = false;
  isVideoUploadErrorModalOpen: boolean = false;

  patientData: any;
  userData: any;
  videosList = [];

  isOpen: boolean = false;
  isOpenIndex: number = 0;

  showForm: boolean = false;
  formData: any;

  connectedDevices = [];
  isMeasuring: boolean = false;

  deviceData = [];

  sessionId: any = '';
  relationId: any = '';
  detectionType: any = '';
  typeId: any = '';
  motionScale: any = '';
  videoIndexForVirtual: any = null;
  bodyPainParts: any = [];

  balance: any = '';
  core: any = '';
  flex: any = ''
  autoEmail: boolean = false;

  constructor(
    private aRoute: ActivatedRoute,
    public camera: CameraService,
    public general: GeneralService,
    public http: HttpService,
    public zone: NgZone,
    public crash: CrashlyticsService,
    public analytic: AnalyticsService
  ) { }

  ngOnInit() {
    this.aRoute.params.subscribe((params: any) => {
      if (params.id) {
        this.clearVars();
        this.relationId = params.id;
        this.getVideoEditList(params.id)
      }
    });
  }

  async ionViewWillEnter() {

    if(Capacitor.isNativePlatform()){
      await this.analytic.setCurrentScreen('Edit Screening', 'EditScreeningPage');
      await this.crash.setContext('Edit Screening Page');
    }

    GlobaldataService.listenerPage = 'editvideo';
    this.clearVars();
    this.userData = GlobaldataService.userObject;
    await this.connectionManager();
  }

  ionViewDidEnter() {
    this.myContent.scrollToPoint(0, 0);
    this.addListeners();
  }

  clearVars() {
    this.videosList = [];
    this.isOpen = false;
    this.isOpenIndex = 0;
    this.showForm = false;
    this.isMeasuring = false;
    this.relationId = '';
  }

  getVideoEditList(id) {
    this.http.get(`GetSessionEditVideosWithPose/${id}`, false).subscribe((res: any) => {
      if (res.status == true) {
        this.patientData = res.data.user;
        this.sessionId = res.data.session_id;
        this.relationId = res.data.relation_id;
        this.videosList = res.data.videos;
        this.typeId = res.data.type_id;
        this.bodyPainParts = res.data.pain_parts;
        this.detectionType = res.data.recording_type;
        this.formData = res.data.formData;
        this.balance = res.data.balance;
        this.core = res.data.core;
        this.flex = res.data.flexibility;
        this.showForm = true;
        this.connectedDevices = GlobaldataService.connectedDevices.filter((e) => e.status == 'true');
        if (this.detectionType == 'sensor' || this.detectionType == 'both') {
          if (this.connectedDevices.length <= 0) {
            this.general.presentToast('Please connect atleast 1 sensor!');
            this.general.goToPage('tabs/sensors');
          }
        }
      }
    })
  }

  async recVid(i) {
    this.isOpenIndex = i;
    this.isOpen = true;
  }

  uploadScreenVideo(i) {
    this.videoIndexForVirtual = i;
    this.fileInput.nativeElement.click();
  }

  uploadFileWeb = async (e) => {
    if (e.target.files.length > 0) {
      await this.general.presentCustomLoading();
      let data = {
        client_id: this.patientData.id,
        screen_id: this.videosList[this.videoIndexForVirtual].id,
        deviceData: JSON.stringify(this.videosList[this.videoIndexForVirtual].deviceData),
        session_id: this.sessionId,
        relation_id: this.relationId,
        video_detail_id: this.videosList[this.videoIndexForVirtual].video_detail_id,
        recording_type: GlobaldataService.detectionType,
        type_id: this.typeId
      };
      this.http.uploadImages(e.target.files[0], 'UploadVideoWithPose', JSON.stringify(data)).subscribe(async (res: any) => {
        await this.general.stopLoading();
        if (res.status == true) {

          if(Capacitor.isNativePlatform()){
            await this.analytic.logEvent('video_upload', JSON.stringify({ uploaded_by: GlobaldataService.userObject.email, uploaded_video_detail: res.data }));
          }
          this.fileInput.nativeElement.value = '';
          this.videosList[this.videoIndexForVirtual].filter_data = res.data.filter_data;
          this.videosList[this.videoIndexForVirtual].pose_data = res.data.pose_data;
          this.videosList[this.videoIndexForVirtual].label = res.data.label;
          this.relationId = res.data.relation_id;
          this.videosList[this.videoIndexForVirtual].url = res.data.video_link;
          this.videosList[this.videoIndexForVirtual].video_poster = res.data.video_poster;
          this.videosList[this.videoIndexForVirtual].video_detail_id = res.data.video_detail_id;
          this.videosList[this.videoIndexForVirtual].recording_type = res.data.recording_type;
          setTimeout(() => {
            //this.isVideoUploadModalOpen = true;
            this.showForm = true;
          }, 500)
        } else {
          this.general.presentToast(res.data.message);
        }
      },
        async (e) => {
          if(Capacitor.isNativePlatform()){
            await this.analytic.logEvent('video_upload_failed', JSON.stringify({ uploaded_by: GlobaldataService.userObject.email, uploaded_video_error: e }));

          }
          await this.general.stopLoading();
          //this.isVideoUploadErrorModalOpen = true;
        })
    }
  }

  timesUp(event) {
    if (event.action == "done") {
      setTimeout(async () => {
        this.isOpen = false;
        if ((this.detectionType == 'sensor' || this.detectionType == 'both') && this.videosList[this.isOpenIndex].allow_sensor == '1') {
          this.videosList[this.isOpenIndex].deviceData = [];
          this.resetHeading(); // reset heading for serson on every video record
          this.toggleMeasuring(); // Start Sensor
        }

        let res = await this.camera.recordVid(1, this.videosList[this.isOpenIndex].duration);

        if ((this.detectionType == 'sensor' || this.detectionType == 'both') && this.videosList[this.isOpenIndex].allow_sensor == '1') {
          this.toggleMeasuring(); // Stop Sensor
        }

        if (res.code == 3) {
          this.general.presentToast('User Cancelled Video!');
        } else {
          await this.general.presentCustomLoading();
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
      client_id: this.patientData.id,
      screen_id: this.videosList[i].id,
      deviceData: JSON.stringify(this.videosList[i].deviceData),
      session_id: this.sessionId,
      relation_id: this.relationId,
      video_detail_id: this.videosList[i].video_detail_id,
      recording_type: GlobaldataService.detectionType,
      type_id: this.typeId
    };
    this.camera.uploadVideo(path, 'UploadVideoWithPose', path.split('/').pop(), JSON.stringify(data)).subscribe(async (res: any) => {
      await this.general.stopLoading();
      if (res.status == true) {

        if(Capacitor.isNativePlatform()){
          await this.analytic.logEvent('video_upload', JSON.stringify({ uploaded_by: GlobaldataService.userObject.email, uploaded_video_detail: res.data }));
        }
        this.videosList[i].filter_data = res.data.filter_data;
        this.videosList[i].pose_data = res.data.pose_data;
        this.videosList[i].label = res.data.label;
        this.relationId = res.data.relation_id;
        this.videosList[i].url = res.data.video_link;
        this.videosList[i].video_poster = res.data.video_poster;
        this.videosList[i].video_detail_id = res.data.video_detail_id;
        this.videosList[i].recording_type = res.data.recording_type;
        setTimeout(() => {
          //this.isVideoUploadModalOpen = true;
          this.showForm = true;
        }, 500)
      }
    }, async (e) => {

      if(Capacitor.isNativePlatform()){
        await this.analytic.logEvent('video_upload_failed', JSON.stringify({ uploaded_by: GlobaldataService.userObject.email, uploaded_video_error: e }));
      }
      await this.general.stopLoading();
      //this.isVideoUploadErrorModalOpen = true;
      console.log(e)
    })
  }

  selectPain(e, i) {
    this.videosList[i].pain = e.detail.value == 'true' ? 1 : 0;
  }

  async connectionManager() {
    //console.log("calling connectionManager function from js")
    await IonicNativePluginExample.connectionManager()
  }

  addListeners() {
    IonicNativePluginExample.addListener('DEVICE_PLOT_DATA', ({ message }) => {
      this.zone.run(() => {
        if (GlobaldataService.listenerPage == 'editvideo') {
          this.deviceData.push(message);
          this.videosList[this.isOpenIndex].deviceData.push(message);
        }
      })
    });
  }

  async toggleMeasuring() {
    this.isMeasuring = !this.isMeasuring;

    if (this.isMeasuring) {
      //console.log('Measuring has been started')
      await IonicNativePluginExample.startMeasure()
    } else {
      //console.log('Measuring has been stopped')
      await IonicNativePluginExample.stopMeasure()
    }
  }

  async resetHeading() {
    await IonicNativePluginExample.callXsensfunc({
      name: 'startHeading',
      paramOne: ''
    });
  }

  formSubmitEvent($event) {
    let data = {
      videos: this.videosList,
      formData: $event,
      client_id: this.patientData.id,
      session_id: this.sessionId,
      relation_id: this.relationId,
      pain_parts: this.bodyPainParts
    };

    let v = this.videosList.filter(e => e.url == '')
    if (v.length == this.videosList.length) {
      this.general.presentToast('Please Record atleast 1 Video.')
      return
    }
    this.http.post('SaveForm', data, true).subscribe((res: any) => {
      this.general.stopLoading();
      if (res.status) {
        this.clearVars();
        GlobaldataService.sessionId = '';
        this.general.presentToast('Session Saved Successfully!')
        this.general.goToPage('tabs/history');
      }
    }, (e) => {
      console.log(e);
      this.general.stopLoading();
    })

    // updating BCF SLider data
    if($event.excerise.length != 3){
      let bcf = {
        relation_id: this.relationId,
        balance: this.balance,
        core: this.core,
        flexibility: this.flex,
        pain_parts: this.bodyPainParts,
        auto_email: this.autoEmail
      }
  
      this.http.post('UpdateExerciseData', bcf, false).subscribe((res: any) => {
        console.log(res)
      })      
    }
  }

  SaveCompanyVideoData() {
    this.formSubmitEvent({
      fallRisk: '',
      bcf: '',
      pvladss: [
        {
          name: 'P',
          value: 'p',
          selected: false
        },
        {
          name: 'V',
          value: 'v',
          selected: false
        },
        {
          name: 'L',
          value: 'l',
          selected: false
        },
        {
          name: 'A',
          value: 'a',
          selected: false
        },
        {
          name: 'DSS',
          value: 'dss',
          selected: false
        }
      ],
      excerise: [],
      clientImproved: '',
      responderSpeed: '',
      notes: ''
    })
  }

  pinFormatter(value: number) {
    return `${value}%`;
  }

  balanceChange(e) {
    this.balance = e.detail.value;
  }

  coreChange(e) {
    this.core = e.detail.value;
  }

  flexChange(e) {
    this.flex = e.detail.value
  }

  changeAutoEmail(e:any){
    console.log(e);
    this.autoEmail = e.detail.checked;
  }

}
