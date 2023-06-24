import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { GlobaldataService } from './globaldata.service';
import { GeneralService } from './general.service';
import { StorageService } from './storage.service';
import { EventsService } from './events.service';
import { HttpService } from './http.service';
import { CrashlyticsService } from './crashlytics.service';
import { Capacitor } from '@capacitor/core';
import { AnalyticsService } from './analytics.service';

@Injectable({
  providedIn: 'root'
})
export class AuthguardService {

  constructor(
    private router: Router,
    private storage: StorageService,
    public general: GeneralService,
    public http: HttpService,
    public events: EventsService,
    public crash: CrashlyticsService,
    public analytic: AnalyticsService
  ) { }

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean | Observable<boolean> | Promise<boolean> {
    return new Promise((resolve, reject) => {
      this.storage.getObject('login_token').then((res: any) => {
        if (res == null) {
          this.general.goToPage('login');
          reject(false);
        } else {
          GlobaldataService.loginToken = res.token;
          this.http.get('GetUserDetails', false).subscribe(async (res2: any) => {
            if (res2.status == true) {
              if(res2.data.company_owner == true && Capacitor.getPlatform() == 'ios'){
                this.events.pubilishCheckRestore(true);
              }
              this.events.publishLogin(res2.data);
              GlobaldataService.userObject = res2.data;
              this.storage.setObject('userObject', res2.data);
              if(Capacitor.isNativePlatform()){
                await this.analytic.setUserId((res2.data.user_id).toString())
                await this.crash.setUserId((res2.data.user_id).toString())
              }
              resolve(true);
            } else {
              this.general.goToPage('login');
              reject(false);
            }
          }, (e) => {
            this.general.goToPage('login');
            reject(false);
          })
        }
      });
    });
  }
}
