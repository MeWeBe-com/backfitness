import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { VideolistPageRoutingModule } from './videolist-routing.module';

import { VideolistPage } from './videolist.page';
import { NgChartsModule } from 'ng2-charts';
import { ComponentsModule } from '../../components/components.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    NgChartsModule,
    ComponentsModule,
    VideolistPageRoutingModule
  ],
  declarations: [VideolistPage]
})
export class VideolistPageModule {}
