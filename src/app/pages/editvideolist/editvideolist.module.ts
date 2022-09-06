import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EditvideolistPageRoutingModule } from './editvideolist-routing.module';

import { EditvideolistPage } from './editvideolist.page';
import { ComponentsModule } from '../../components/components.module';
import { CountdownModule } from 'ngx-countdown';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ComponentsModule,
    CountdownModule,
    EditvideolistPageRoutingModule
  ],
  declarations: [EditvideolistPage]
})
export class EditvideolistPageModule {}
