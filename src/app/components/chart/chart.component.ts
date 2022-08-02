import { Component, OnInit, Input, ViewChild, SimpleChanges, OnChanges } from '@angular/core';
import { ChartConfiguration, ChartOptions, ChartType } from "chart.js";
import { BaseChartDirective } from 'ng2-charts';

@Component({
  selector: 'app-chart',
  templateUrl: './chart.component.html',
  styleUrls: ['./chart.component.scss'],
})
export class ChartComponent implements OnInit, OnChanges {
  @ViewChild(BaseChartDirective) chart?: BaseChartDirective;

  @Input() chartData: any;

  public lineChartOptions: ChartOptions<'line'> = {
    responsive: true,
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
        borderWidth: 1
      }
      ,
      {
        data: [0, 0, 0, 0, 0],
        label: 'Y',
        fill: false,
        tension: 0.5,
        borderColor: 'blue',
        borderWidth: 1
      },
      {
        data: [0, 0, 0, 0, 0],
        label: 'Z',
        fill: false,
        tension: 0.5,
        borderColor: 'green',
        borderWidth: 1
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
        borderWidth: 1
      }
      ,
      {
        data: [0, 0, 0, 0, 0],
        label: 'Y',
        fill: false,
        tension: 0.5,
        borderColor: 'blue',
        borderWidth: 1
      },
      {
        data: [0, 0, 0, 0, 0],
        label: 'Z',
        fill: false,
        tension: 0.5,
        borderColor: 'green',
        borderWidth: 1
      }
    ],

  };

  constructor() { }

  ngOnInit() {

  }

  ngOnChanges(changes: SimpleChanges): void {
    //console.log(changes);
    setTimeout(() => {
      let dataArr = changes.chartData.currentValue.filter((e) =>
        (e.x >= 1 || e.x <= -1)
        &&
        (e.y >= 1 || e.y <= -1)
        &&
        (e.z >= 1 || e.z <= -1)
      );
      let newArr = this.getEveryNth(dataArr, Math.round(dataArr.length / 50));

      this.clearChart();

      setTimeout(() => {
        newArr.map((val, i) => {
          this.pushOne(val.x, val.y, val.z, '');
        });
      }, 100)

    }, 100)
  }

  getEveryNth(arr, nth) {
    const result = [];
    for (let i = 0; i < arr.length; i += nth) {
      result.push(arr[i]);
    }
    return result;
  }

  public pushOne(xd, yd, zd, l): void {
    this.lineChartData.datasets.forEach((lines, i) => {

      if (lines.label == "X") {
        lines.data.push(xd);
      }

      if (lines.label == "Y") {
        lines.data.push(yd);
      }

      if (lines.label == "Z") {
        lines.data.push(zd);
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
