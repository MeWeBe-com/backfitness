import { Component, OnInit } from '@angular/core';
import { GeneralService } from 'src/app/providers/general.service';
import { GlobaldataService } from 'src/app/providers/globaldata.service';
import { PickerController } from '@ionic/angular';

@Component({
  selector: 'app-patientdetail',
  templateUrl: './patientdetail.page.html',
  styleUrls: ['./patientdetail.page.scss'],
})
export class PatientdetailPage implements OnInit {

  segmentValue: string = 'new';


  list = [
    {
      id: 1,
      name: 'Mark Wood',
      userId: '111',
      date: '25/06/2022',
    },
    {
      id: 2,
      name: 'Ian Bell',
      userId: '222',
      date: '25/06/2022',
    },
    {
      id: 3,
      name: 'Liam Dawson',
      userId: '333',
      date: '24/06/2022',
    },
    {
      id: 4,
      name: 'David Payne',
      userId: '444',
      date: '23/06/2022',
    },
    {
      id: 5,
      name: 'Mark Wood',
      userId: '111',
      date: '22/06/2022',
    },
    {
      id: 6,
      name: 'Sturat Broad',
      userId: '555',
      date: '15/06/2022',
    },
    {
      id: 7,
      name: 'James Anderson',
      userId: '666',
      date: '10/06/2022',
    }
  ]

  list2 = [];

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

  patientList = [
    {
      id: 1,
      userId: 123,
      name: 'John Doe',
      email: 'johndoe@gmail.com',
      gender: 'male'
    },
    {
      id: 2,
      userId: 456,
      name: 'Jane Doe',
      email: 'janedoe@gmail.com',
      gender: 'female'
    },
    {
      id: 3,
      userId: 789,
      name: 'Micheal Jackson',
      email: 'micheal@gmail.com',
      gender: 'male'
    }
  ]

  enterUser = {
    name: '',
    email: '',
    gender: ''
  }

  selectedUser: any;

  age: string = "";

  constructor(
    public general: GeneralService,
    private pickerCtrl: PickerController
  ) { }

  ngOnInit() {
  }

  ionViewDidEnter() {
    this.list2 = [...this.list];
  }

  segmentChanged(e) {
    this.segmentValue = e.detail.value;
  }

  toNext() {
    if (this.segmentValue == 'new') {
      if (this.enterUser.name == '') {
        this.general.presentToast('Please Enter Name');
        return
      }
      if (this.enterUser.email == '') {
        this.general.presentToast('Please Enter Email');
        return
      }
      if (this.enterUser.gender == '') {
        this.general.presentToast('Please Select Gender');
        return
      }
      this.selectedUser = this.enterUser;
    }
    GlobaldataService.patientData = this.selectedUser;
    this.general.goToPage('tabs/videolist');
  }

  userSelect(e) {
    this.selectedUser = this.patientList.filter((v) => v.id == e.detail.value)[0];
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
        if (currentSer.name.toLowerCase().indexOf(searchTerm.toLowerCase()) > -1 || currentSer.userId.toLowerCase().indexOf(searchTerm.toLowerCase()) > -1) {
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
      this.list.sort((a, b) => parseInt(a.userId) - parseInt(b.userId));
    }
  }

  async openPicker() {
    const picker = await this.pickerCtrl.create({
      columns: [
        {
          name: 'Feets',
          options: [
            {
              text: '2 foot',
              value: '2',
            },
            {
              text: '3 foot',
              value: '3',
            },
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
            },
            {
              text: '12 inches',
              value: '12',
            },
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
            console.log(value)
            this.age = value.Feets.value + '.' + value.Inches.value + '"';
          },
        },
      ],
    });

    await picker.present();
  }


}
