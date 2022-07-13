import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PatientdetailPageRoutingModule } from './patientdetail-routing.module';

import { PatientdetailPage } from './patientdetail.page';
import { NgSelectModule } from '@ng-select/ng-select';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    NgSelectModule,
    PatientdetailPageRoutingModule
  ],
  declarations: [PatientdetailPage]
})
export class PatientdetailPageModule {}
