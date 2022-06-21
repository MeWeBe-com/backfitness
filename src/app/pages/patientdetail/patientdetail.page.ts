import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-patientdetail',
  templateUrl: './patientdetail.page.html',
  styleUrls: ['./patientdetail.page.scss'],
})
export class PatientdetailPage implements OnInit {

  segmentValue: string = 'new';

  patientList = [
    {
      name: 'John Doe',
      age: 20,
      gender: 'male',
      userId: 123,
      id: 1,
      email: 'johndoe@gmail.com'
    },
    {
      name: 'Jane Doe',
      age: 27,
      gender: 'female',
      userId: 456,
      id: 2,
      email: 'janedoe@gmail.com'
    },
    {
      name: 'Micheal Jackson',
      age: 38,
      gender: 'male',
      userId: 789,
      id: 3,
      email: 'micheal@gmail.com'
    }
  ]

  selectedUser:any;

  constructor() { }

  ngOnInit() {
  }

  segmentChanged(e) {
    this.segmentValue = e.detail.value;
  }

  userSelect(e){
    this.selectedUser = this.patientList.filter((v)=> v.id == e.detail.value)[0];
  }

}
