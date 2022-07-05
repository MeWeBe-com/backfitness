import { NgModule } from "@angular/core";

import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { PlyrModule } from 'ngx-plyr';
import { NgSelectModule } from '@ng-select/ng-select';

import { VideoplayerComponent } from "./videoplayer/videoplayer.component";
import { FormComponent } from "./form/form.component";

@NgModule({
  declarations: [
    VideoplayerComponent,
    FormComponent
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
    FormComponent
  ]
})

export class ComponentsModule { }