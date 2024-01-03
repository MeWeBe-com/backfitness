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
  selector: 'app-videolist',
  templateUrl: './videolist.page.html',
  styleUrls: ['./videolist.page.scss'],
})
export class VideolistPage implements OnInit {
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
  typeId: any = '';
  motionScale: any = '';
  videoIndexForVirtual: any = null;
  bodyPainParts: any = [];

  balance: any = '';
  core: any = '';
  flex: any = '';
  screenType: any = undefined;
  quickType:any = '';
  autoEmail: boolean = false;

  constructor(
    public camera: CameraService,
    public general: GeneralService,
    public http: HttpService,
    public zone: NgZone,
    private aRoute: ActivatedRoute,
    public crash: CrashlyticsService,
    public analytic: AnalyticsService
  ) { }

  ngOnInit() {
    this.aRoute.params.subscribe((params: any) => {
      if (params.id) {
        this.screenType = parseInt(params.id);
        this.motionScale = params.motionScale;
        this.quickType = params.quickType;
        this.getVideoList(GlobaldataService.patientData.company_id, params.id, params.quickType);
      }
    });
  }

  async ionViewWillEnter() {
    if (Capacitor.isNativePlatform()) {
      await this.analytic.setCurrentScreen('Screening', 'ScreeningPage');
      await this.crash.setContext('Screening Page');
    }
    GlobaldataService.listenerPage = 'videolist';
    this.clearVars();
    this.userData = GlobaldataService.userObject;
    this.patientData = GlobaldataService.patientData;
    if (Capacitor.isNativePlatform()) {
      await this.connectionManager();
    }
  }

  ionViewDidEnter() {
    this.myContent.scrollToPoint(0, 0);
    this.addListeners();
    if (this.screenType && this.screenType != 2) {
      this.connectedDevices = GlobaldataService.connectedDevices.filter((e) => e.status == 'true');
      if (GlobaldataService.detectionType == 'sensor' || GlobaldataService.detectionType == 'both') {
        if (this.connectedDevices.length <= 0) {
          this.general.presentToast('Please connect atleast 1 sensor!');
          this.general.goToPage('tabs/sensors');
        }
      }
    }
  }

  clearVars() {
    this.videosList = [];
    this.isOpen = false;
    this.isOpenIndex = 0;
    this.showForm = false;
    this.isMeasuring = false;
    this.relationId = '';
  }

  getVideoList(id, typeId, qt) {
    let data = {
      body_part: qt
    }
    this.http.post(`GetSessionVideos/${id}/${typeId}`, data, false).subscribe((res: any) => {
      if (res.status == true) {
        this.videosList = res.data.videos;
        this.sessionId = res.data.session_id;
        this.typeId = res.data.type_id;
      } else {
        this.general.presentToast(res.data.message);
        this.general.goBack();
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

  uploadScreenVideo(i) {
    this.videoIndexForVirtual = i;
    this.fileInput.nativeElement.click();
  }

  uploadFileWeb = async (e) => {
    if (e.target.files.length > 0) {
      await this.general.presentCustomLoading();
      let data = {
        motion_scale: this.motionScale,
        client_id: this.patientData.id,
        screen_id: this.videosList[this.videoIndexForVirtual].id,
        deviceData: JSON.stringify(this.videosList[this.videoIndexForVirtual].deviceData),
        session_id: this.sessionId,
        relation_id: this.relationId,
        video_detail_id: this.videosList[this.videoIndexForVirtual].video_detail_id,
        recording_type: GlobaldataService.detectionType,
        type_id: this.typeId,
        body_part: this.quickType
      };
      // if(((e.target.files[0].size / 1024) / 1024) > 50){
      //   this.general.presentToast('File too large!')
      //   return
      // }
      
      this.http.uploadImages(e.target.files[0], 'UploadVideoWithPose', JSON.stringify(data)).subscribe(async (res: any) => {
        await this.general.stopLoading();
        if (res.status == true) {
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

          if(Capacitor.isNativePlatform()){
            await this.analytic.logEvent('video_upload', JSON.stringify({ uploaded_by: GlobaldataService.userObject.email, uploaded_video_detail: res.data }));
          }

        } else {
          this.general.presentToast(res.data.message);
        }
      },
        async (e) => {

          if(Capacitor.isNativePlatform()){
            await this.analytic.logEvent('video_upload_failed', JSON.stringify({ uploaded_by: GlobaldataService.userObject.email, uploaded_video_error: e }));
            await this.general.stopLoading();
          }
          
          //this.isVideoUploadErrorModalOpen = true;
          console.log(e)
        })
    }
  }

  timesUp(event) {
    if (event.action == "done") {
      setTimeout(async () => {
        this.isOpen = false;
        if ((GlobaldataService.detectionType == 'sensor' || GlobaldataService.detectionType == 'both') && this.videosList[this.isOpenIndex].allow_sensor == 1) {
          this.videosList[this.isOpenIndex].deviceData = [];
          this.resetHeading(); // reset heading for serson on every video record
          this.toggleMeasuring(); // Start Sensor
        }

        let res = await this.camera.recordVid(1, this.videosList[this.isOpenIndex].duration);

        if ((GlobaldataService.detectionType == 'sensor' || GlobaldataService.detectionType == 'both') && this.videosList[this.isOpenIndex].allow_sensor == 1) {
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
      motion_scale: this.motionScale,
      client_id: this.patientData.id,
      screen_id: this.videosList[i].id,
      deviceData: JSON.stringify(this.videosList[i].deviceData),
      session_id: this.sessionId,
      relation_id: this.relationId,
      video_detail_id: this.videosList[i].video_detail_id,
      recording_type: GlobaldataService.detectionType,
      type_id: this.typeId,
      body_part: this.quickType
    };
    this.camera.uploadVideo(path, 'UploadVideoWithPose', path.split('/').pop(), JSON.stringify(data)).subscribe(async (res: any) => {
      await this.general.stopLoading();
      if (res.status == true) {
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

        if(Capacitor.isNativePlatform()){
          await this.analytic.logEvent('video_upload', JSON.stringify({ uploaded_by: GlobaldataService.userObject.email, uploaded_video_detail: res.data }));
        }
      }
    }, async (e) => {
      await this.general.stopLoading();

      if(Capacitor.isNativePlatform()){
        await this.analytic.logEvent('video_upload_failed', JSON.stringify({ uploaded_by: GlobaldataService.userObject.email, uploaded_video_error: e }));
      }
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
        if (GlobaldataService.listenerPage == 'videolist') {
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
    this.autoEmail = e.detail.checked;
  }

}