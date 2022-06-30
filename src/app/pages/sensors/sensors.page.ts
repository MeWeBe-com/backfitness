import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-sensors',
  templateUrl: './sensors.page.html',
  styleUrls: ['./sensors.page.scss'],
})
export class SensorsPage implements OnInit {

  list = [
    {
      name: 'DOT 1',
      mac: 'D4:22:HH:00:2E:51'
    },
    {
      name: 'DOT 2',
      mac: 'P7:88:FF:05:4R:63'
    },
    {
      name: 'DOT 3',
      mac: 'R5:64:GG:87:6T:77'
    },
    {
      name: 'DOT 4',
      mac: 'W2:45:EE:66:9L:56'
    },
    {
      name: 'DOT 5',
      mac: 'A6:68:KK:37:8V:69'
    }
  ]
  constructor() { }

  ngOnInit() {
  }

}
