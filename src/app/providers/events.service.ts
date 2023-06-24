import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EventsService {
  private LoginObj = new Subject<any>();
  private checkRestore = new Subject<boolean>();

  constructor() { }

  publishLogin(data: any) {
    this.LoginObj.next(data);
  }

  receiveLogin(): Subject<any> {
    return this.LoginObj;
  }

  pubilishCheckRestore(data: boolean) {
    this.checkRestore.next(data)
  }

  receiveCheckRestore(): Subject<boolean> {
    return this.checkRestore;
  }
}
