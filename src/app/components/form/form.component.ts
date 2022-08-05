import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { GlobaldataService } from 'src/app/providers/globaldata.service';
import { GeneralService } from 'src/app/providers/general.service';
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { Capacitor } from '@capacitor/core';
declare var Chart: any;

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss'],
})
export class FormComponent implements OnInit {

  @Input() data: any;
  @Input() showAutoFill: boolean;

  bcfOptions = [
    {
      name: 'B',
      value: 'b'
    },
    {
      name: 'C',
      value: 'c'
    },
    {
      name: 'F',
      value: 'f'
    },
  ]

  pvladss = [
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
  ]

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
    }, {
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
  selectedExVal = [];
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

  @Output() submitEvent = new EventEmitter<any>();
  @Output() deleteSession = new EventEmitter<any>();

  pltfrm: string;

  constructor(
    public general: GeneralService,
    public formBuilder: FormBuilder
  ) {
    this.pltfrm = Capacitor.getPlatform();
  }

  ngOnInit() {
    this.initForm()
    if (this.showAutoFill == false) {
      this.autoFillFormHistory(this.data);
    }
  }

  initForm() {
    this.patientForm = this.formBuilder.group({
      fallRisk: [''],
      bcf: ['', [Validators.required]],
      pvladss: [''],
      excerise: [''],
      clientImproved: [''],
      responderSpeed: [''],
      notes: ['']
    })
  }

  get getControl() {
    return this.patientForm.controls;
  }

  autoFillFormHistory(data) {
    this.patientForm.get('fallRisk').setValue(data.fallRisk);
    this.patientForm.get('bcf').setValue(data.bcf);
    this.pvladss.forEach((e) => {
      data.pvladss.map((v) => {
        if (e.value == v.value) {
          e.selected = v.selected;
        }
      })
    })
    this.excerise.forEach((e) => {
      data.excerise.map((v) => {
        if (e.val == v) {
          this.selectedEx.push(e);
          this.selectedExVal.push(e.val)
        }
      })
    })
    this.patientForm.get('clientImproved').setValue(parseInt(data.clientImproved));
    this.patientForm.get('responderSpeed').setValue(data.responderSpeed);
    this.patientForm.get('notes').setValue(data.notes);
  }

  autoFillForm() {
    this.patientForm.get('fallRisk').setValue('yes');
    this.patientForm.get('bcf').setValue('c');
    this.pvladss[2].selected = true;
    this.selectedEx = [this.excerise[2], this.excerise[3]];
    this.patientForm.get('excerise').setValue([this.excerise[2], this.excerise[3]]);
    this.patientForm.get('clientImproved').setValue(7);
    this.patientForm.get('responderSpeed').setValue('medium');
  }

  onPvlaChange(e, i) {
    this.pvladss[i].selected = e.detail.checked;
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

  onExceriseSelect(e) {
    this.selectedEx = e;
  }

  deleteEx(i) {
    this.selectedEx.splice(i, 1)
  }

  onSubmit() {
    this.patientForm.patchValue({
      pvladss: this.pvladss
    })

    if (this.patientForm.invalid) {
      this.general.presentToast('Please Select BFC Option');
      return false;
    }
    this.submitEvent.emit(this.patientForm.value);
    if (this.showAutoFill == true) {
      this.patientForm.reset();
    }
  }

  sessionDelete() {
    this.deleteSession.emit(true);
  }

}
