import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { GlobaldataService } from './globaldata.service';
import { GeneralService } from './general.service';
import { StorageService } from './storage.service';
import { EventsService } from './events.service';
import { HttpService } from './http.service';

@Injectable({
  providedIn: 'root'
})
export class AuthguardService {

  constructor(
    private router: Router,
    private storage: StorageService,
    public general: GeneralService,
    public http: HttpService,
    public events: EventsService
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
          this.http.get('GetUserDetails', false).subscribe((res: any) => {
            if (res.status == true) {
              GlobaldataService.userObject = res.data;
              this.storage.setObject('userObject', res.data);
              resolve(true);
            } else {
              this.general.goToPage('login');
              reject(false);
            }
          }, (e) => {
            console.log(e);
            this.general.goToPage('login');
            reject(false);
          })
        }
      });
    });
  }
}
