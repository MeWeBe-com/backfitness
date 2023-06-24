import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GlobaldataService {

  constructor() { }

  public static deviceToken: string = '';
  public static userObject: any = undefined;
  public static loginToken: any = '';
  public static videoData = [];
  public static patientData: any;
  public static connectedDevices = [];

  public static sessionId: any = null;
  public static detectionType: string = '';
  public static listenerPage: string = 'videolist';

  public static showRestoreButton: boolean = false;
 

  static clearGobal() {
    this.userObject = undefined;
    this.loginToken = '';
    this.deviceToken = '';
    this.sessionId = null;
  }

}