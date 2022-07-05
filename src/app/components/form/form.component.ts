import { Component, OnInit, Input } from '@angular/core';
import { GlobaldataService } from 'src/app/providers/globaldata.service';
import { GeneralService } from 'src/app/providers/general.service';
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
declare var Chart: any;

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss'],
})
export class FormComponent implements OnInit {

  @Input() data = [];

  excerise = [
    {
      name: 'Pushups',
      val: 'Pushups'
    },
    {
      name: 'Squats',
      val: 'Squats'
    },
    {
      name: 'Lunges',
      val: 'Lunges'
    },
    {
      name: 'Interval training',
      val: 'Interval training'
    },
    {
      name: 'Abdominal Crunches.',
      val: 'Abdominal Crunches.'
    },
    {
      name: 'Bent-over Row',
      val: 'Bent-over Row'
    },
    {
      name: 'Overhead dumbbell presses',
      val: 'overhead dumbbell presses'
    },
    {
      name: 'Dumbbell rows',
      val: 'Dumbbell rows'
    },{
      name: 'Single-leg deadlifts',
      val: 'Single-leg deadlifts'
    },
    {
      name: 'Burpees',
      val: 'Burpees'
    },
    {
      name: 'Side planks',
      val: 'Side planks'
    },
    {
      name: 'Planks',
      val: 'Planks'
    },
    {
      name: 'Glute bridge',
      val: 'Glute bridge'
    },
    {
      name: 'Side squats',
      val: 'Side squats'
    },


  ];
  selectedEx = [];
  selectedBfc:any = ''; 

  improved = [
    {
      name: 1,
      value: 1
    },
    {
      name: 2,
      value: 2
    },
    {
      name: 3,
      value: 3
    },
    {
      name: 4,
      value: 4
    },
    {
      name: 5,
      value: 5
    },
    {
      name: 6,
      value: 6
    },
    {
      name: 7,
      value: 7
    },
    {
      name: 8,
      value: 8
    },
    {
      name: 9,
      value: 9
    },
    {
      name: 10,
      value: 10
    },
    
  ];

  patientForm: FormGroup;

  constructor(
    public general: GeneralService,
    public formBuilder: FormBuilder
  ) { }

  ngOnInit() {
    console.log(this.data)
    this.initForm()
  }

  initForm(){
    this.patientForm = this.formBuilder.group({
      formName: 'patienForm',
      formData: this.formBuilder.array(this.data.map(e=> this.createItem(e))),
    })

    console.log(this.patientForm.value)
  }


  createItem(e): FormGroup {
    return this.formBuilder.group({
      id: e.id,
      question: [e.question, Validators.required],
      sub_heading: [e.sub_heading, Validators.required],
      type: [e.type, Validators.required],
      option: [e.option, Validators.required]
    });
  }

  onExceriseSelect(e){
    this.selectedEx = e;
  }

  deleteEx(i){
    this.selectedEx.splice(i, 1)
  }

  submit(){
    if(this.selectedBfc == ''){
      this.general.presentToast('Please Select BFC Option.');
      return
    }
    if(this.selectedEx.length == 0){
      this.general.presentToast('Please Select Excerise(s)');
      return
    }

    this.general.goToPage('tabs/history')
  }

}
