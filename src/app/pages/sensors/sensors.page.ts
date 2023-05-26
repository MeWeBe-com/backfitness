import { Component, OnInit, NgZone } from '@angular/core';
import { IonicNativePluginExample } from 'src/app/plugins/IonicNativePluginExample';
import { GlobaldataService } from 'src/app/providers/globaldata.service';
import { GeneralService } from 'src/app/providers/general.service';
import { CrashlyticsService } from 'src/app/providers/crashlytics.service';
import { AnalyticsService } from 'src/app/providers/analytics.service';
import { Capacitor } from '@capacitor/core';

@Component({
  selector: 'app-sensors',
  templateUrl: './sensors.page.html',
  styleUrls: ['./sensors.page.scss'],
})
export class SensorsPage implements OnInit {

  isScanning: boolean = false;

  devices = [];
  isMeasuring: boolean = false;

  isConnecting: boolean = false;

  deviceHZ: any = '30';

  constructor(
    public zone: NgZone,
    public general: GeneralService,
    public crash: CrashlyticsService,
    public analytic: AnalyticsService
  ) { }

  ngOnInit() {
  }

  async ionViewWillEnter() {

    if(Capacitor.isNativePlatform()){
      await this.analytic.setCurrentScreen('Sensor', 'SensorPage');
    }
    await this.crash.setContext('Sensor Page')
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

    IonicNativePluginExample.addListener('BATTERY_UPDATE', ({message}) => {

      //console.log('Notifying BATTERY_UPDATE SCANNING->', this.isScanning);

      if(this.isScanning) return;

      if (typeof message == 'string') {
        message = JSON.parse(message);
      }
      //console.log('Notifying BATTERY_UPDATE->', JSON.stringify(message));
      this.devices = message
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

  async onHZChange(e) {
    await IonicNativePluginExample.callXsensfunc({
      name: 'setOutPutRate',
      paramOne: this.deviceHZ || ''
    });
  }

}
