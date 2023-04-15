import { Component, OnInit, NgZone } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { HttpService } from 'src/app/providers/http.service';
import { StorageService } from '../../providers/storage.service';
import { GeneralService } from '../../providers/general.service';
import { GlobaldataService } from 'src/app/providers/globaldata.service';
import { CrashlyticsService } from 'src/app/providers/crashlytics.service';
import { AnalyticsService } from 'src/app/providers/analytics.service';
import { InAppBrowser, InAppBrowserOptions } from '@awesome-cordova-plugins/in-app-browser/ngx';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
})
export class ProfilePage implements OnInit {

  profileForm: FormGroup;
  submitted: boolean = false;
  loading: boolean = false;
  companies: any = [];
  isModalOpen: boolean = false;
  subscription: any;

  constructor(
    public general: GeneralService,
    public formBuilder: FormBuilder,
    private storage: StorageService,
    public http: HttpService,
    public crash: CrashlyticsService,
    public analytic: AnalyticsService,
    private iab: InAppBrowser,
    private alertController: AlertController,
    private zone: NgZone
  ) { }

  ngOnInit() {
    this.initForm();
  }

  async ionViewWillEnter() {
    //await this.analytic.setCurrentScreen('Profile', 'ProfilePage');
    //await this.crash.setContext('Profile Page');
    this.getAllCompanies();
    this.getSubscriptionDetail();
  }

  ionViewDidEnter() {
    this.profileForm.patchValue(GlobaldataService.userObject)
  }

  ionViewWillLeave() {
    this.profileForm.reset();
  }

  initForm() {
    this.profileForm = this.formBuilder.group({
      user_id: [''],
      fullname: ['', Validators.required],
      company_id: [''],
      email: ['', [Validators.required, Validators.email, Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      password: ['']
    })
  }

  getAllCompanies() {
    this.http.get2('GetAllCompanies', false).subscribe((res: any) => {
      if (res.status == true) {
        this.companies = res.data;
        setTimeout(() => {
          this.profileForm.patchValue({ company_id: GlobaldataService.userObject.company_id })
        }, 500)
      }
    }, (e) => {
      console.log(e)
    })
  }

  get getControl() {
    return this.profileForm.controls;
  }

  onSubmit() {
    this.submitted = true;
    if (this.profileForm.invalid) {
      return;
    }
    this.http.post('UpdateProfile', this.profileForm.value, true).subscribe(async (res: any) => {
      this.general.stopLoading();
      console.log(res)
      if (res.status == true) {
        //GlobaldataService.loginToken = res.access_token;
        //await this.storage.setObject('login_token', { token: res.access_token })

      } else {
        this.general.presentToast(res.message);
      }
    }, (e) => {
      this.general.stopLoading()
    })
  }

  getSubscriptionDetail() {
    this.http.get('Subscriptions/' + 50, false).subscribe((res: any) => {
      if (res.status == true) {
        this.subscription = res.data.subscription;
      }
    }, (e) => {
      console.log(e)
    })
  }

  async cancelSubsription(url) {
    const alert = await this.alertController.create({
      header: 'Warning!',
      message: 'Are you sure you want to cancel subscription?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        }, {
          text: 'Confirm',
          handler: () => {
            this.openBrowser(url)
          }
        }
      ]
    });

    await alert.present();
  }

  openBrowser(url: string) {
    const options: InAppBrowserOptions = {
      zoom: 'no',
      location: 'no',
      toolbar: 'no',
      fullscreen: 'yes',
      clearcache: 'no',
      clearsessioncache: 'no',
      cleardata: 'no',
      hardwareback: 'no',
      useWideViewPort: 'no',
      enableViewportScale: 'yes',
      presentationstyle: 'fullscreen'
    };
    const browser = this.iab.create(url, '_blank', options);

    browser.on('loadstart').subscribe((res) => {
      if (res.url == 'https://alphacms2.mymotion.ai/login') {
        browser.close();
        this.zone.run(() => {
          this.getSubscriptionDetail();
        })
      }
    }, err => {
      console.error(err);
    });
  }

}
