import { Component, OnInit } from '@angular/core';
import { GeneralService } from 'src/app/providers/general.service';
import { GlobaldataService } from 'src/app/providers/globaldata.service';

@Component({
  selector: 'app-patientdetail',
  templateUrl: './patientdetail.page.html',
  styleUrls: ['./patientdetail.page.scss'],
})
export class PatientdetailPage implements OnInit {

  segmentValue: string = 'new';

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

  selectedUser:any;

  constructor(
    public general: GeneralService
  ) { }

  ngOnInit() {
  }

  segmentChanged(e) {
    this.segmentValue = e.detail.value;
  }

  toNext(){
    if(this.segmentValue == 'new'){      
      if(this.enterUser.name == ''){
        this.general.presentToast('Please Enter Name');
        return
      }
      if(this.enterUser.email == ''){
        this.general.presentToast('Please Enter Email');
        return
      }
      if(this.enterUser.gender == ''){
        this.general.presentToast('Please Select Gender');
        return
      }
      this.selectedUser = this.enterUser;
    }   
    GlobaldataService.patientData = this.selectedUser;
    this.general.goToPage('tabs/videolist');
  }

  userSelect(e){
    this.selectedUser = this.patientList.filter((v)=> v.id == e.detail.value)[0];   
  }

}
