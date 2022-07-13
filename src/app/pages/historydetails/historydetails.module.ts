import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { HistorydetailsPageRoutingModule } from './historydetails-routing.module';

import { HistorydetailsPage } from './historydetails.page';
import { SwiperModule } from "swiper/angular";
import { ComponentsModule } from '../../components/components.module';
import { NgSelectModule } from '@ng-select/ng-select';
import { DatesPipe } from '../../pipes/dates.pipe';
import { TimesPipe } from 'src/app/pipes/times.pipe';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SwiperModule,
    ComponentsModule,
    NgSelectModule,
    HistorydetailsPageRoutingModule
  ],
  declarations: [HistorydetailsPage, DatesPipe, TimesPipe]
})
export class HistorydetailsPageModule { }
