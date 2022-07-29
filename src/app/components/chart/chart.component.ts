import { Component, OnInit } from '@angular/core';
declare var Chart: any;
import { ChartConfiguration, ChartOptions, ChartType } from "chart.js";

@Component({
  selector: 'app-chart',
  templateUrl: './chart.component.html',
  styleUrls: ['./chart.component.scss'],
})
export class ChartComponent implements OnInit {

  constructor() { }

  ngOnInit() { }

  public lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: [
      '1',
      '2',
      '3',
      '4',
      '5',
      '6',
    ],
    datasets: [
      {
        data: [-12, 19, 3, 5, 2, -15],
        label: 'X',
        fill: false,
        tension: 0.5,
        borderColor: 'red',
        borderWidth: 1
      }
      ,
      {
        data: [5, 19, 23, -35, 20, 15],
        label: 'Y',
        fill: false,
        tension: 0.5,
        borderColor: 'blue',
        borderWidth: 1
      },
      {
        data: [12, -19, 8, 25, -12, 21],
        label: 'Z',
        fill: false,
        tension: 0.5,
        borderColor: 'green',
        borderWidth: 1
      }
    ],

  };
  public lineChartOptions: ChartOptions<'line'> = {
    responsive: true,
    plugins: {
      tooltip: {
        enabled: false
      },
      
    }
  };
  public lineChartLegend = false;

}
