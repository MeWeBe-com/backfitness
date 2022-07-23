import { Component, OnInit, NgZone } from '@angular/core';
import { IonicNativePluginExample } from 'src/app/plugins/IonicNativePluginExample';
import { GlobaldataService } from 'src/app/providers/globaldata.service';
import { GeneralService } from 'src/app/providers/general.service';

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
  constructor(
    public zone: NgZone,
    public general: GeneralService
  ) { }

  ngOnInit() {
  }

  scanning: boolean = false;
  devices = [];

  async ionViewWillEnter(){
    await this.connectionManager();
    this.addListeners();
    this.devices = GlobaldataService.connectedDevices;
    
  }

  ionViewDidEnter(){
  }

  addListeners() {
    IonicNativePluginExample.addListener("EVENT_LISTENER_NAMEQ", ({message}) => {
      console.log("Notifying->", message);
      this.zone.run(async()=>{
        

        let res = GlobaldataService.connectedDevices.filter(e=> e[2] == 'true');
        console.log(res)

        let a = message.filter(e=> e[2] == 'false');

        let temp = [...res , ...a];
        console.log(temp)

        this.devices = [... new Set(temp)]
        console.log('my devices' , this.devices);

      })
      //this.devices = message
      this.scanning = false
    });
  }

  async scanDevice() {
    console.log("calling scanDevice function from js")
    await IonicNativePluginExample.scanDevices()
  }

  async connectionManager() {
    console.log("calling connectionManager function from js")
    await IonicNativePluginExample.connectionManager()
  }

  async CoonectionScanStopWhenViewWillDisappear() {
    console.log("calling CoonectionScanStopWhenViewWillDisappear function from js")
    await IonicNativePluginExample.CoonectionviewWillDisappear()
  }

  async connectSpecifiDevice(udid: string) {
    console.log("calling CoonectionScanStopWhenViewWillDisappear function from js")
    await IonicNativePluginExample.connectSpecifiDevice({udid})
  }

  async connectToDevice(e, device: string) {

    if(e.detail.checked){
      let arr = [device[0], device[1], 'true'];
      GlobaldataService.connectedDevices.push(arr);
    }else{
      
      let arr = GlobaldataService.connectedDevices.filter(e=> e[1] != device[1]);
      GlobaldataService.connectedDevices = arr;
    }
    await this.connectSpecifiDevice(device[1]);
    
  }

}
