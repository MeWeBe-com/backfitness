import { NgModule } from "@angular/core";

import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { PlyrModule } from 'ngx-plyr';
import { NgSelectModule } from '@ng-select/ng-select';

import { VideoplayerComponent } from "./videoplayer/videoplayer.component";
import { FormComponent } from "./form/form.component";

import { DatesPipe } from 'src/app/pipes/dates.pipe';
import { TimesPipe } from 'src/app/pipes/times.pipe';

@NgModule({
  declarations: [
    VideoplayerComponent,
    FormComponent,
    DatesPipe,
    TimesPipe
  ],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule,
    PlyrModule,
    ReactiveFormsModule,
    NgSelectModule
  ],
  exports: [
    VideoplayerComponent,
    FormComponent,
    DatesPipe,
    TimesPipe
  ]
})

export class ComponentsModule { }