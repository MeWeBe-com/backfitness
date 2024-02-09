import { Component, OnInit, ViewChild } from '@angular/core';
import { IonContent, AlertController, PickerController } from '@ionic/angular';
import { GeneralService } from 'src/app/providers/general.service';
import { HttpService } from 'src/app/providers/http.service';
import { GlobaldataService } from 'src/app/providers/globaldata.service';
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { Capacitor } from '@capacitor/core';
import { CrashlyticsService } from 'src/app/providers/crashlytics.service';
import { AnalyticsService } from 'src/app/providers/analytics.service';

@Component({
  selector: 'app-patientdetail',
  templateUrl: './patientdetail.page.html',
  styleUrls: ['./patientdetail.page.scss'],
})
export class PatientdetailPage implements OnInit {
  @ViewChild(IonContent, { read: IonContent, static: false }) myContent: IonContent;

  segmentValue: string = 'new';
  isModalOpen: boolean = false;

  selectedUser: any;
  ageList = [
    {
      name: '5-15',
      value: '5-15'
    },
    {
      name: '16-25',
      value: '16-25'
    },
    {
      name: '26-35',
      value: '26-35'
    },
    {
      name: '36-45',
      value: '36-45'
    },
    {
      name: '46-55',
      value: '46-55'
    },
    {
      name: '56-65',
      value: '56-65'
    },
    {
      name: '66-75',
      value: '66-75'
    },
    {
      name: '76+',
      value: '76+'
    },
  ];

  workList: any = [];
  challengeList: any = [];
  screenTypeList: any = [
    {
        "text": "Quick Screening",
        "value": "3"
    },
    {
        "text": "Full Screening",
        "value": "1"
    },
    {
        "text": "Virtual Screening",
        "value": "2"
    },
    {
        "text": "Stork screening",
        "value": "4"
    },
    {
        "text": "Sit stand screening",
        "value": "5"
    },
    {
        "text": "Leg squat screening",
        "value": "6"
    }
];

  redFlag: any = [
    {
      name: 'Yes',
      value: 'yes'
    },
    {
      name: 'No',
      value: 'no'
    }
  ];

  yellowFlag: any = [
    {
      name: 'Yes',
      value: 'yes'
    },
    {
      name: 'No',
      value: 'no'
    }
  ];

  caudaEquina: any = [
    {
      name: 'Yes',
      value: 'yes'
    },
    {
      name: 'No',
      value: 'no'
    }
  ];

  height: string = "";
  clientForm: FormGroup;
  submitted: boolean = false;

  companies = [];
  list = [];
  list2 = [];

  pltfrm: string;
  user: any;

  selectedMotionScale: number = 0;
  selectedScreeningType: any;
  bodyPainPart = [
    { name: 'Upper', value: 'upper' },
    { name: 'Lower', value: 'lower' },
    { name: 'Both', value: 'both' }
  ];
  selectedPainType: string = 'none';

  constructor(
    public general: GeneralService,
    private pickerCtrl: PickerController,
    private alertController: AlertController,
    public formBuilder: FormBuilder,
    public http: HttpService,
    public crash: CrashlyticsService,
    public analytic: AnalyticsService
  ) { }

  ngOnInit() {
    this.initClientForm();
  }

  async ionViewWillEnter() {
    if (Capacitor.isNativePlatform()) {
      await this.analytic.setCurrentScreen('Add Client', 'AddClientPage');
      await this.crash.setContext('Add Client Page');
    }
    this.user = GlobaldataService.userObject;
    this.pltfrm = Capacitor.getPlatform();
    this.getFormFields();
    this.getCompanies();
    //this.getScreeningTypeList();
    this.getClientList();
  }

  ionViewDidLeave() {
    this.selectedPainType = 'none';
    this.selectedUser = undefined;
    this.selectedMotionScale = 0;
  }

  ionViewDidEnter() {
    this.myContent.scrollToPoint(0, 0);
  }

  segmentChanged(e) {
    this.segmentValue = e.detail.value;
  }

  getScreeningTypeList() {
    this.http.get('GetTypes', false).subscribe((res: any) => {
      if (res.status == true) {
        this.screenTypeList = res.data.options;
      }
    }, (e) => {
      console.log(e)
    })
  }

  initClientForm() {
    this.clientForm = this.formBuilder.group({
      full_name: ['', Validators.required],
      email_address: ['', Validators.required],
      gender: ['', Validators.required],
      age_range: ['', Validators.required],
      height: ['', Validators.required],
      work_status: ['', Validators.required],
      challenges: [[], Validators.required],
      functional_challenge: ['', Validators.required],
      client_red_flag: ['', Validators.required],
      client_yellow_flag: ['', Validators.required],
      client_cauda_flag: ['', Validators.required],
      company_id: [''],
      gdpr: [false, Validators.required],
      terms: [false, [Validators.requiredTrue]]
    })
  }

  get getControl() {
    return this.clientForm.controls;
  }

  getFormFields() {
    this.http.get('GetFormFields', false).subscribe((res: any) => {
      if (res.status == true) {
        this.workList = res.data.worklist;
        this.challengeList = res.data.challengeList;
      }
    }, (e) => {
      console.log(e)
    })
  }

  pinFormatter(value: number) {
    return `${value}%`;
  }

  async openPicker() {
    const picker = await this.pickerCtrl.create({
      columns: [
        {
          name: 'Feets',
          options: [
            {
              text: '4 foot',
              value: '4',
            },
            {
              text: '5 foot',
              value: '5',
            },
            {
              text: '6 foot',
              value: '6',
            },
            {
              text: '7 foot',
              value: '7',
            },
          ],
        },
        {
          name: 'Inches',
          options: [
            {
              text: '0 inches',
              value: '0',
            },
            {
              text: '1 inches',
              value: '1',
            },
            {
              text: '2 inches',
              value: '2',
            },
            {
              text: '3 inches',
              value: '3',
            },
            {
              text: '4 inches',
              value: '4',
            },
            {
              text: '5 inches',
              value: '5',
            },
            {
              text: '6 inches',
              value: '6',
            },
            {
              text: '7 inches',
              value: '7',
            },
            {
              text: '8 inches',
              value: '8',
            },
            {
              text: '9 inches',
              value: '9',
            },
            {
              text: '10 inches',
              value: '10',
            },
            {
              text: '11 inches',
              value: '11',
            }
          ],
        }
      ],
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'Confirm',
          handler: (value) => {
            this.height = value.Feets.value + '.' + value.Inches.value + '"';
          },
        },
      ],
    });

    await picker.present();
  }

  getCompanies() {
    this.http.get('GetAllCompanies', false).subscribe((res: any) => {
      if (res.status == true) {
        this.companies = res.data
      }
    }, (e) => {
      console.log(e)
    })
  }

  redFlagCheck(e) {
    if (e.detail.value == 'yes') {
      //this.showRedFlagAlert();
    }
  }

  showRedFlagAlert() {
    this.general.presentAlert('Alert', 'We can not accept this screening, please refer to a Doctor');
    this.general.goBack();
  }

  onSubmit() {
    this.submitted = true;
    if (this.clientForm.invalid || (this.clientForm.value.gdpr == false) || (this.clientForm.value.terms == false)|| (this.user.role == 'Master User' && this.clientForm.value.company_id == '')) {
      this.general.presentToast('Please fill form correctly');
      return
    }

    this.http.post('AddNewClient', this.clientForm.value, true).subscribe(async (res: any) => {
      this.general.stopLoading();
      if (res.status == true) {

        if(Capacitor.isNativePlatform()){
          await this.analytic.logEvent('add_new_client', JSON.stringify({ added_by: GlobaldataService.userObject.email, added_user: this.clientForm.value }));
        }
        GlobaldataService.patientData = res.data.users;
        this.selectedUser = res.data.users;
        this.submitted = false;
        this.clientForm.reset();
        if (res.data.users.email_exist == true) {
          this.allowExists();
        } else {
          this.isModalOpen = true;
        }
      } else {
        this.general.presentAlert('Alert!', res.message)
      }
    }, (e) => {
      this.general.stopLoading();
    })
  }

  challengeChange($event) {
    this.clientForm.patchValue({
      challenges: $event.detail.value
    })
  }

  async allowExists() {
    const alert = await this.alertController.create({
      header: 'Warning!',
      message: 'Email Exists, Allow duplicate?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'OK',
          role: 'confirm',
          handler: () => {
            this.isModalOpen = true;
          }
        }
      ]
    });

    await alert.present();

  }

  getClientList() {
    this.http.get('GetClients', false).subscribe((res: any) => {
      if (res.status == true) {
        this.list = res.data.users;
        this.list2 = res.data.users;
      }
    })
  }

  initializeItems(): void {
    this.list = this.list2;
  }

  searchList(e) {
    this.initializeItems();
    const searchTerm = e.detail.value;
    if (!searchTerm) {
      return;
    }
    this.list = this.list2.filter(currentSer => {
      if (currentSer.name && searchTerm) {
        if (currentSer.name.toLowerCase().indexOf(searchTerm.toLowerCase()) > -1 || currentSer.id.toString().indexOf(searchTerm.toLowerCase()) > -1) {
          return true;
        }
        return false;
      }
    });
  }

  sortList(type) {
    if (type == 'name') {
      this.list.sort((a, b) => (a.name > b.name) ? 1 : ((b.name > a.name) ? -1 : 0))
    }
    else if (type == 'date') {
      this.list.sort((a, b) => (a.date > b.date) ? 1 : ((b.date > a.date) ? -1 : 0))
    } else if (type == 'ids') {
      this.list.sort((a, b) => parseInt(a.id) - parseInt(b.id));
    }
  }

  selectClient(c) {
    this.selectedUser = c;
    GlobaldataService.patientData = c;
    this.isModalOpen = true;
  }

  motionScaleChange(e) {
    this.selectedMotionScale = e.detail.value;
  }

  selectScreenType(e) {
    this.selectedScreeningType = e.detail.value;
  }

  onBodyPartSelection($event) {
    console.log($event)
  }

  submitScreenType() {
    if (this.selectedScreeningType == undefined || this.selectedMotionScale == undefined || (this.selectedScreeningType == '3' && this.selectedPainType == 'none')) {
      this.general.presentToast('Please select all options!')
      return
    }
    if (this.selectedPainType == 'both') {
      this.selectedScreeningType = 1;
    }
    this.isModalOpen = false;
    setTimeout(() => {
      this.general.goToPage(`tabs/videolist/${this.selectedScreeningType}/${this.selectedMotionScale}/${this.selectedPainType}`);
    })
  }

  async deleteClient(id) {
    const alert = await this.alertController.create({
      header: 'Confirm!',
      message: 'Are you sure you want to delete?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          handler: () => {

          }
        },
        {
          text: 'OK',
          role: 'confirm',
          handler: () => {
            this.http.get(`DeleteClient/${id}`, true).subscribe((res: any) => {
              this.general.stopLoading();
              if (res.status == true) {
                this.getClientList();
                this.general.presentToast(res.data.message)
              }
            }, (e) => {
              this.general.stopLoading()
              console.log(e)
            })
          }
        }
      ]
    });

    await alert.present();

  }

  openUrl(url) {
    open(url+`?platform=${Capacitor.getPlatform()}`, '_blank');
  }

}
