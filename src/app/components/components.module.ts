import { NgModule } from "@angular/core";

import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgChartsModule } from "ng2-charts";

import { VideoplayerComponent } from "./videoplayer/videoplayer.component";
import { FormComponent } from "./form/form.component";
import { ChartComponent } from "./chart/chart.component";
import { HistoryChartComponent } from "./history-chart/history-chart.component";

import { PoseChartComponent } from "./pose-chart/pose-chart.component";
import { HumanbodyComponent } from "./humanbody/humanbody.component";

import { DatesPipe } from 'src/app/pipes/dates.pipe';
import { TimesPipe } from 'src/app/pipes/times.pipe';

@NgModule({
  declarations: [
    VideoplayerComponent,
    FormComponent,
    ChartComponent,
    HistoryChartComponent,
    PoseChartComponent,
    HumanbodyComponent,
    DatesPipe,
    TimesPipe
  ],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule,
    ReactiveFormsModule,
    NgSelectModule,
    NgChartsModule
  ],
  exports: [
    VideoplayerComponent,
    FormComponent,
    ChartComponent,
    HistoryChartComponent,
    PoseChartComponent,
    HumanbodyComponent,
    DatesPipe,
    TimesPipe
  ]
})

export class ComponentsModule { }