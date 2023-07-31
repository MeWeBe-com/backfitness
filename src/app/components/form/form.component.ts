import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { GlobaldataService } from 'src/app/providers/globaldata.service';
import { GeneralService } from 'src/app/providers/general.service';
import { HttpService } from 'src/app/providers/http.service';
import { FormGroup, FormBuilder, Validators } from "@angular/forms";

declare var Chart: any;

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss'],
})
export class FormComponent implements OnInit {

  @Input() data: any;
  @Input() relationId: any;
  @Input() showAutoFill: boolean;
  @Input() updateBtn: boolean;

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

  excerise = [];

  selectedEx = [];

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


  constructor(
    public general: GeneralService,
    public http: HttpService,
    public formBuilder: FormBuilder
  ) { }

  ngOnInit() {
    if (this.relationId == null) {
      this.getExercises();
    } else {
      this.getExercisesForHistory(this.relationId);
    }
    this.initForm();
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

  getExercises() {
    this.http.get('GetExercises', false).subscribe((res: any) => {
      this.excerise = res.data;
    }, (e) => {
      console.log(e)
    })
  }

  getExercisesForHistory(id) {
    this.http.post('GetExercisesForSession', { relation_id: id }, false).subscribe((res: any) => {
      this.excerise = res.data;
    }, (e) => {
      console.log(e)
    })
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
    this.selectedEx = data.excerise;
    this.patientForm.get('clientImproved').setValue(parseInt(data.clientImproved));
    this.patientForm.get('responderSpeed').setValue(data.responderSpeed);
    this.patientForm.get('notes').setValue(data.notes);
  }

  autoFillForm() {
    this.patientForm.get('fallRisk').setValue('yes');
    this.patientForm.get('bcf').setValue('c');
    this.pvladss[2].selected = true;
    this.selectedEx = [
      { ...this.excerise[0].data[0], type: this.excerise[0].type, in: this.general.romanize(1), assigned: true },
      { ...this.excerise[4].data[0], type: this.excerise[4].type, in: this.general.romanize(1), assigned: true },
      { ...this.excerise[5].data[0], type: this.excerise[5].type, in: this.general.romanize(1), assigned: true }
    ];
    this.excerise[0].data[0].assigned = true;
    this.excerise[4].data[0].assigned = true;
    this.excerise[5].data[0].assigned = true;
    this.patientForm.get('clientImproved').setValue(7);
    this.patientForm.get('responderSpeed').setValue('medium');
  }

  onPvlaChange(e, i) {
    this.pvladss[i].selected = e.detail.checked;
  }

  selectExercise(ex, type, index, ind) {
    if (this.selectedEx.length >= 3) {
      this.general.presentToast('Delete one to add');
      return;
    }

    const exerciseExists = this.selectedEx.some((selected) => selected.id === ex.id);
    if (!exerciseExists) {
      let e = {
        ...ex,
        assigned: true,
        type: type,
        in: this.general.romanize(index + 1)
      };
      this.selectedEx.push(e);
    }

    this.excerise[ind].data[index].assigned = true;
  }

  sendEmail() {

    if (this.selectedEx.length < 3) {
      this.general.presentToast('Please select atleast 3 exercises!')
      return
    }

    let data = {
      relation_id: this.relationId,
      excerise: this.selectedEx
    }
    this.http.post('SendManualEmail', data, true).subscribe((res: any) => {
      this.general.stopLoading();
      if (res.status == true) {
        this.general.presentToast('The email was sent!');
      }
    }, (e) => {
      console.log(e)
    })
  }

  deleteEx(i) {
    this.excerise.forEach((e: any) => {
      if (e.type == this.selectedEx[i].type) {
        e.data.forEach(ele => {
          if (ele.id == this.selectedEx[i].id) {
            ele.assigned = false;
          }
        });
      }
    })
    setTimeout(() => {
      this.selectedEx.splice(i, 1);
    })
  }

  onSubmit() {
    this.patientForm.patchValue({
      pvladss: this.pvladss,
      excerise: this.selectedEx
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

  toEdit() {
    GlobaldataService.listenerPage = 'editvideo';
    this.general.goToPage('/tabs/editvideolist/' + this.relationId);
  }

}
