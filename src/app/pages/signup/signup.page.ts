import { Component, OnInit, NgZone } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { HttpService } from 'src/app/providers/http.service';
import { StorageService } from '../../providers/storage.service';
import { GeneralService } from '../../providers/general.service';
import { GlobaldataService } from 'src/app/providers/globaldata.service';
import { CrashlyticsService } from 'src/app/providers/crashlytics.service';
import { AnalyticsService } from 'src/app/providers/analytics.service';
import { IapService } from 'src/app/providers/iap.service';
import { Capacitor } from '@capacitor/core';
import { InAppBrowser, InAppBrowserOptions } from '@awesome-cordova-plugins/in-app-browser/ngx';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.page.html',
  styleUrls: ['./signup.page.scss'],
})
export class SignupPage implements OnInit {

  signupForm: FormGroup;
  submitted: boolean = false;
  loading: boolean = false;
  business_sectors: any = [];
  platform: any;

  selectedPlan: any = undefined;
  selectedSku: any = undefined;

  androidOfferings = [
    {
      skus: [
        {
          product: {
            title: 'Package One',
            currencyCode: '$',
            price: '540'
          }
        }
      ]
    },
    {
      skus: [
        {
          product: {
            title: 'Package Two',
            currencyCode: '$',
            price: '780 '
          }
        }
      ]
    }
  ]

  offerings: any;

  constructor(
    public general: GeneralService,
    public formBuilder: FormBuilder,
    private storage: StorageService,
    public http: HttpService,
    public crash: CrashlyticsService,
    public analytic: AnalyticsService,
    public iap: IapService,
    private iab: InAppBrowser,
    private zone: NgZone
  ) { }

  ngOnInit() {
    this.initForm();
  }

  async ionViewWillEnter() {
    this.platform = Capacitor.getPlatform();
    this.getAllBusinessSectors();
    if (Capacitor.isNativePlatform()) {
      await this.analytic.setCurrentScreen('Signup', 'SignupPage');
      await this.crash.setContext('Signup Page');
    }
    if (Capacitor.getPlatform() == 'ios') {
      await this.iap.initGlassfy();
      this.getOffers();
    }
  }

  ionViewWillLeave() {
    this.signupForm.reset();
  }

  async getOffers() {
    let offering = await this.iap.getOfferings();
    this.offerings = offering.filter((e: any) => { return e.offeringId !== 'consumable' });
  }

  async purchaseNow(sku, userData) {
    let res = await this.iap.purchase(sku);
    this.purchaseCompleted(res, userData)
  }

  purchaseCompleted(purchasedData, userData) {
    let dt = {
      data: JSON.stringify(purchasedData),
      user_id: userData.data.user_id,
      package_id: this.selectedPlan == 0 ? 2 : 1
    };
    this.http.post('SubscriptionsCompleted', dt, true).subscribe((res: any) => {
      this.general.stopLoading();
      if (res.status == true) {
        this.general.presentToast('Payment Successfull!');
      }
    }, (e) => {
      this.general.stopLoading();
      console.log(e)
    })
  }

  initForm() {
    this.signupForm = this.formBuilder.group({
      fullname: ['', Validators.required],
      business_name: ['', Validators.required],
      business_sector: ['', Validators.required],
      business_address: [''],
      business_number: [''],
      street_name: [''],
      city: [''],
      post_code: [''],
      email: ['', [Validators.required, Validators.email, Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      password: ['', [Validators.required]],
      gdpr: [false, Validators.requiredTrue]
    })
  }

  get getControl() {
    return this.signupForm.controls;
  }

  getAllBusinessSectors() {
    this.http.get2('BusinessSector', false).subscribe((res: any) => {
      if (res.status == true) {
        this.business_sectors = res.data.worklist;
      }
    }, (e) => {
      console.log(e)
    })
  }

  onSubmit() {
    if (Capacitor.getPlatform() == 'ios' && this.selectedPlan == undefined) {
      this.general.presentToast('Please Select Payment Plan!')
      return
    }
    this.submitted = true;
    if (this.signupForm.invalid) {
      return;
    }
    this.http.post2('InAppRegister', this.signupForm.value, true).subscribe(async (res: any) => {
      this.general.stopLoading();
      if (res.status == true) {
        this.general.presentToast(res.data.message);
        if (Capacitor.getPlatform() == 'ios') {
          this.purchaseNow(this.selectedSku, res);
        } else {
          let d = {
            ...res.data,
            user_id: res.data.user_id,
            package_id: this.selectedPlan == 0 ? 2 : 1
          };
          this.payAndroid(d);
        }
      } else {
        this.general.presentToast(res.message);
      }
    }, (e) => {
      this.general.stopLoading()
      console.log(e)
    })
  }

  payAndroid(data) {
    this.http.postPayment('https://business.mymotion.ai/api/AndroidPayment', data, true).subscribe((res: any) => {
      this.general.stopLoading();
      if (res.status == true) {
        this.openBrowser(res.data.link);
      }
    }, (e) => {
      this.general.stopLoading()
      console.log(e)
    });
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
      if (res.url.includes('mymotion.ai/ThankYou')) {
        setTimeout(() => {
          this.general.presentToast('Registration Successfull!');
        }, 100);
        browser.close();
      } else if (res.url.includes('mymotion.ai/Failed')) {
        setTimeout(() => {
          this.general.presentToast('Registration Failed!');
        }, 100);
        browser.close();
      }
    }, err => {
      console.error(err);
    });
  }

  openUrl(url) {
    open(url, '_blank');
  }

}
