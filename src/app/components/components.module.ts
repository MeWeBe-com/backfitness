import { NgModule } from "@angular/core";

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { PlyrModule } from 'ngx-plyr';


import { VideoplayerComponent } from "./videoplayer/videoplayer.component";

@NgModule({
  declarations: [
    VideoplayerComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule,
    PlyrModule
  ],
  exports: [
    VideoplayerComponent
  ]
})

export class ComponentsModule { }