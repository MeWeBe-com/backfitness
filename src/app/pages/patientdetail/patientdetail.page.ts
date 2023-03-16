import { Component, OnInit, ViewChild } from '@angular/core';
import { IonContent, AlertController, PickerController } from '@ionic/angular';
import { GeneralService } from 'src/app/providers/general.service';
import { HttpService } from 'src/app/providers/http.service';
import { GlobaldataService } from 'src/app/providers/globaldata.service';
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { Capacitor } from '@capacitor/core';
import { CrashlyticsService } from 'src/app/providers/crashlytics.service';

@Component({
  selector: 'app-patientdetail',
  templateUrl: './patientdetail.page.html',
  styleUrls: ['./patientdetail.page.scss'],
})
export class PatientdetailPage implements OnInit {
  @ViewChild(IonContent, { read: IonContent, static: false }) myContent: IonContent;

  segmentValue: string = 'new';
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

  workList = [
    {
      id: 1,
      name: 'Workplace'
    },
    {
      id: 2,
      name: 'Healthcare'
    },
    {
      id: 3,
      name: 'Sport'
    },
    {
      id: 4,
      name: 'Fitness & wellbeing'
    },
    {
      id: 5,
      name: 'Forces'
    },
    {
      id: 6,
      name: 'Insurance'
    },
    {
      id: 7,
      name: 'Education'
    },
    {
      id: 8,
      name: 'Public'
    },
    {
      id: 9,
      name: 'Security'
    },
    {
      id: 10,
      name: 'other'
    }
  ];

  challengeList = [
    {
      id: 1,
      name: 'Fall'
    },
    {
      id: 2,
      name: 'Stroke'
    },
    {
      id: 3,
      name: 'Osteoarthritis'
    },
    {
      id: 4,
      name: "Parkinson's"
    },
    {
      id: 5,
      name: 'Performance'
    },
    {
      id: 6,
      name: 'Backpain'
    },
    {
      id: 7,
      name: 'Lower pain'
    },
    {
      id: 8,
      name: 'upper pain'
    }
  ];

  screenTypeList: any = [];

  age: string = "";
  clientForm: FormGroup;
  submitted: boolean = false;

  companies = [];

  list = [];
  list2 = [];

  pltfrm: string;

  user: any;
  constructor(
    public general: GeneralService,
    private pickerCtrl: PickerController,
    private alertController: AlertController,
    public formBuilder: FormBuilder,
    public http: HttpService,
    public crash: CrashlyticsService
  ) { }

  ngOnInit() {
    this.initClientForm();
  }

  ionViewWillEnter() {
    this.crash.setContext('Add Patient Page')
    this.user = GlobaldataService.userObject;
    this.pltfrm = Capacitor.getPlatform();
    this.getCompanies();
    this.getScreeningTypeList();
    this.getClientList();
  }

  ionViewDidEnter() {
    this.myContent.scrollToPoint(0, 0);
  }

  segmentChanged(e) {
    this.segmentValue = e.detail.value;
  }

  getScreeningTypeList(){
    this.http.get('GetTypes', false).subscribe((res:any)=>{
      if(res.status == true){
        this.screenTypeList = res.data.options;
      }
    }, (e)=>{
      console.log(e)
    })
  }

  async selectScreeningType() {
    const picker = await this.pickerCtrl.create({
      columns: [
        {
          name: 'screeningType',
          options: this.screenTypeList,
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
            this.general.goToPage(`tabs/videolist/${value.screeningType.value}`);
          },
        },
      ],
    });

    await picker.present();
  }

  initClientForm() {
    this.clientForm = this.formBuilder.group({
      full_name: ['', Validators.required],
      email_address: ['', Validators.required],
      gender: ['', Validators.required],
      age_range: ['', Validators.required],
      height: ['', Validators.required],
      work_status: ['', Validators.required],
      challenges: ['', Validators.required],
      company_id: [''],
      gdpr: [false, Validators.required]
    })
  }

  get getControl() {
    return this.clientForm.controls;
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
            this.age = value.Feets.value + '.' + value.Inches.value + '"';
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

  onSubmit() {
    this.submitted = true;
    if (this.clientForm.invalid || (this.clientForm.value.gdpr == false) || (this.user.role == 'Master User' && this.clientForm.value.company_id == '')) {
      this.general.presentToast('Please fill form correctly');
      return
    }

    this.http.post('AddNewClient', this.clientForm.value, true).subscribe((res: any) => {
      this.general.stopLoading();
      if (res.status == true) {
        GlobaldataService.patientData = res.data.users;
        this.submitted = false;
        this.clientForm.reset();
        if (res.data.users.email_exist == true) {
          this.allowExists();
        } else {
          //this.general.goToPage('tabs/videolist');
          this.selectScreeningType();
        }
      } else {
        this.general.presentAlert('Alert!', res.message)
      }
    }, (e) => {
      this.general.stopLoading();
    })
  }

  async allowExists() {
    const alert = await this.alertController.create({
      header: 'Warning!',
      message: 'Email Exists, Allow duplicate?',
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
            //this.general.goToPage('tabs/videolist');
            this.selectScreeningType();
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
    GlobaldataService.patientData = c;
    this.selectScreeningType();
    //this.general.goToPage('tabs/videolist');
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

}
