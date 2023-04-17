import { Component, OnInit, Input, ViewChild, SimpleChanges, OnChanges } from '@angular/core';
import { ChartConfiguration, ChartOptions, ChartType } from "chart.js";
import { BaseChartDirective } from 'ng2-charts';

@Component({
  selector: 'app-history-chart',
  templateUrl: './history-chart.component.html',
  styleUrls: ['./history-chart.component.scss'],
})
export class HistoryChartComponent implements OnInit {

  @ViewChild(BaseChartDirective) chart?: BaseChartDirective;

  @Input() chartData: any;
  @Input() label: any;

  public lineChartOptions: ChartOptions<'line'> = {
    responsive: true,
    scales: {
        y: {
            suggestedMin: -3,
            suggestedMax: 3
        }
    },
    plugins: {
      tooltip: {
        enabled: false
      },
    }
  };
  public lineChartLegend = false;

  public lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: [
      '',
    ],
    datasets: [
      {
        data: [0, 0, 0, 0, 0],
        label: 'X',
        fill: false,
        tension: 0.5,
        borderColor: 'red',
        borderWidth: 1,
        pointRadius: 0
      }
      ,
      {
        data: [0, 0, 0, 0, 0],
        label: 'Y',
        fill: false,
        tension: 0.5,
        borderColor: 'blue',
        borderWidth: 1,
        pointRadius: 0
      },
      {
        data: [0, 0, 0, 0, 0],
        label: 'Z',
        fill: false,
        tension: 0.5,
        borderColor: 'green',
        borderWidth: 1,
        pointRadius: 0
      }
    ],

  };

  public myData2: ChartConfiguration<'line'>['data'] = {
    labels: [
      '',
    ],
    datasets: [
      {
        data: [0, 0, 0, 0, 0],
        label: 'X',
        fill: false,
        tension: 0.5,
        borderColor: 'red',
        borderWidth: 1,
        pointRadius: 0
      }
      ,
      {
        data: [0, 0, 0, 0, 0],
        label: 'Y',
        fill: false,
        tension: 0.5,
        borderColor: 'blue',
        borderWidth: 1,
        pointRadius: 0
      },
      {
        data: [0, 0, 0, 0, 0],
        label: 'Z',
        fill: false,
        tension: 0.5,
        borderColor: 'green',
        borderWidth: 1,
        pointRadius: 0
      }
    ],

  };

  constructor() { }

  ngOnInit() {
  }

  ngOnChanges(changes: SimpleChanges): void {
    setTimeout(() => {
      let newArr = changes.chartData.currentValue;
      let leb: [] = changes.label.currentValue;

      this.clearChart();
      this.lineChartData.datasets = newArr;
      this.lineChartData.labels = leb;

      setTimeout(() => {
        this.chart?.update();
      }, 250)

    }, 100)
  }

  clearChart() {
    this.lineChartData = JSON.parse(JSON.stringify(this.myData2));
    this.chart?.update();
  }

}
