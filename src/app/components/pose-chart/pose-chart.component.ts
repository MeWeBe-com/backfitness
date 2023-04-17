import { Component, OnInit, Input, ViewChild, SimpleChanges, OnChanges } from '@angular/core';
import { ChartConfiguration, ChartOptions, ChartType } from "chart.js";
import { BaseChartDirective } from 'ng2-charts';

@Component({
  selector: 'app-pose-chart',
  templateUrl: './pose-chart.component.html',
  styleUrls: ['./pose-chart.component.scss'],
})
export class PoseChartComponent implements OnInit {

  
  @ViewChild(BaseChartDirective) chart?: BaseChartDirective;

  @Input() chartData: any;

  public lineChartOptions: ChartOptions<'line'> = {
    responsive: true,
    scales: {
      y: {
          suggestedMin: -2,
          suggestedMax: 2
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
        label: 'LX',
        fill: false,
        tension: 0.5,
        borderColor: 'red',
        borderWidth: 1,
        pointRadius: 0
      }
      ,
      {
        data: [0, 0, 0, 0, 0],
        label: 'LY',
        fill: false,
        tension: 0.5,
        borderColor: 'blue',
        borderWidth: 1,
        pointRadius: 0
      },
      {
        data: [0, 0, 0, 0, 0],
        label: 'LZ',
        fill: false,
        tension: 0.5,
        borderColor: 'green',
        borderWidth: 1,
        pointRadius: 0
      },
      {
        data: [0, 0, 0, 0, 0],
        label: 'RX',
        fill: false,
        tension: 0.5,
        borderColor: 'yellow',
        borderWidth: 1,
        pointRadius: 0
      }
      ,
      {
        data: [0, 0, 0, 0, 0],
        label: 'RY',
        fill: false,
        tension: 0.5,
        borderColor: 'purple',
        borderWidth: 1,
        pointRadius: 0
      },
      {
        data: [0, 0, 0, 0, 0],
        label: 'RZ',
        fill: false,
        tension: 0.5,
        borderColor: 'orange',
        borderWidth: 1,
        pointRadius: 0
      },
      
    ],

  };

  public myData2: ChartConfiguration<'line'>['data'] = {
    labels: [
      '',
    ],
    datasets: [
      {
        data: [0, 0, 0, 0, 0],
        label: 'LX',
        fill: false,
        tension: 0.5,
        borderColor: 'red',
        borderWidth: 1,
        pointRadius: 0
      }
      ,
      {
        data: [0, 0, 0, 0, 0],
        label: 'LY',
        fill: false,
        tension: 0.5,
        borderColor: 'blue',
        borderWidth: 1,
        pointRadius: 0
      },
      {
        data: [0, 0, 0, 0, 0],
        label: 'LZ',
        fill: false,
        tension: 0.5,
        borderColor: 'green',
        borderWidth: 1,
        pointRadius: 0
      },
      {
        data: [0, 0, 0, 0, 0],
        label: 'RX',
        fill: false,
        tension: 0.5,
        borderColor: 'yellow',
        borderWidth: 1,
        pointRadius: 0
      }
      ,
      {
        data: [0, 0, 0, 0, 0],
        label: 'RY',
        fill: false,
        tension: 0.5,
        borderColor: 'purple',
        borderWidth: 1,
        pointRadius: 0
      },
      {
        data: [0, 0, 0, 0, 0],
        label: 'RZ',
        fill: false,
        tension: 0.5,
        borderColor: 'orange',
        borderWidth: 1,
        pointRadius: 0
      },
      
    ],

  };

  constructor() { }

  ngOnInit() {

  }

  ngOnChanges(changes: SimpleChanges): void {
    setTimeout(() => {
      let newArr = changes.chartData.currentValue;
      this.clearChart();
      newArr.map((val, i) => {
        this.pushOne(val.lx, val.ly, val.lz, val.rx, val.ry, val.rz, '');
      });
    }, 100)
  }

  public pushOne(lx, ly, lz, rx, ry, rz, l): void {
    this.lineChartData.datasets.forEach((lines, i) => {

      if (lines.label == "LX") {
        lines.data.push(lx);
      }

      if (lines.label == "LY") {
        lines.data.push(ly);
      }

      if (lines.label == "LZ") {
        lines.data.push(lz);
      }


      if (lines.label == "RX") {
        lines.data.push(rx);
      }

      if (lines.label == "RY") {
        lines.data.push(ry);
      }

      if (lines.label == "RZ") {
        lines.data.push(rz);
      }

    });

    this.lineChartData?.labels?.push(l);
    this.chart?.update();
  }

  clearChart() {
    this.lineChartData = JSON.parse(JSON.stringify(this.myData2));
    this.chart?.update();
  }

}
