import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { HistorydetailsPageRoutingModule } from './historydetails-routing.module';

import { HistorydetailsPage } from './historydetails.page';
import { SwiperModule } from "swiper/angular";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SwiperModule,
    HistorydetailsPageRoutingModule
  ],
  declarations: [HistorydetailsPage]
})
export class HistorydetailsPageModule {}
