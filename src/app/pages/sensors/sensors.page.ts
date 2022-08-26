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

  isScanning: boolean = false;

  devices = [];
  isMeasuring: boolean = false;
  deviceHZ:any = null;

  isConnecting: boolean = false;

  constructor(
    public zone: NgZone,
    public general: GeneralService
  ) { }

  ngOnInit() {
  }

  async ionViewWillEnter() {
    this.devices = [];
    await this.connectionManager();
    this.addListeners();
  }

  ionViewDidEnter() {
    setTimeout(() => {
      this.scanDevice();
    }, 1000)
  }

  doRefresh(event) {
    setTimeout(() => {
      this.scanDevice();
      event.target.complete();
    }, 500);
  }

  addListeners() {
    IonicNativePluginExample.addListener("EVENT_LISTENER_NAMEQ", ({ message }) => {
      //console.log("Notifying->", message);
      this.zone.run(() => {
        if (typeof message == 'string') {
          message = JSON.parse(message);
        }
        this.isScanning = false;
        this.devices = message;
        GlobaldataService.connectedDevices = message;
        if (this.isConnecting == true) {
          this.general.stopLoading();
          this.isConnecting = false;
        }
      })
    });
  }

  async scanDevice() {
    this.isScanning = true;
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
    await IonicNativePluginExample.connectSpecifiDevice({ udid })
  }

  async connectToDevice(e, device: any) {
    this.isConnecting = true;
    if (this.isConnecting) {
      await this.general.presentLoading();
    }
    await this.connectSpecifiDevice(device.macId);
  }

  async toggleMeasuring() {
    this.isMeasuring = !this.isMeasuring;

    if (this.isMeasuring) {
      console.log('Measuring has been started')
      await IonicNativePluginExample.startMeasure()
    } else {
      console.log('Measuring has been stopped')
      await IonicNativePluginExample.stopMeasure()
    }
  }

  async resetHeading() {
    await IonicNativePluginExample.callXsensfunc({
      name: 'startHeading',
      paramOne: ''
    });
  }
  
  async onHZChange() {
    await IonicNativePluginExample.callXsensfunc({
      name: 'setOutPutRate',
      paramOne: this.deviceHZ || ''
    });
  }

}
