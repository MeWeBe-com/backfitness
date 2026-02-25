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
import { Capacitor } from '@capacitor/core';
import { IapService } from 'src/app/providers/iap.service';
import { EventsService } from 'src/app/providers/events.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
})
export class ProfilePage implements OnInit {

  isSubscriptionModalOpen: boolean = false;
  coachInviteModal: boolean = false;
  buyScreeningModal: boolean = false;
  trailSubscriptionOpen: boolean = false;
  thankyouModal: boolean = false;
  isTrial: any;
  isSubscription: any;

  profileForm: FormGroup;
  coachForm: FormGroup;
  submitted: boolean = false;
  loading: boolean = false;
  companies: any = [];
  subscription: any;
  isOwner: boolean = false;
  userType: any;

  businessSectors = [
    {
      name: 'Yoga instructor',
      value: 'yoga_instuctor'
    },
    {
      name: 'Pilates instructor',
      value: 'pilates_instructor'
    },
    {
      name: 'Movement therapist',
      value: 'movement_therapist'
    },
    {
      name: 'Strength and conditioning specialist',
      value: 'strength_and_conditioning_specialist'
    },
    {
      name: 'Student',
      value: 'student'
    },
    {
      name: 'Data coordinator',
      value: 'data_coordinator'
    },
    {
      name: 'Physiotherapist / Physical Therapist',
      value: 'physiotherapist_physical'
    },
    {
      name: 'Physiotherapy Assistant / Physical Therapy Assistant',
      value: 'physiotherapy_assistant'
    },
    {
      name: 'Carer',
      value: 'carer'
    },
    {
      name: 'Nurse',
      value: 'nurse'
    },
    {
      name: 'Wellness Coach',
      value: 'wellness_coach'
    },
    {
      name: 'Medical',
      value: 'medical'
    }
  ];

  offerings: any;
  selectedPlan: any = undefined;
  selectedSku: any = undefined;

  offeringsPackages: any;
  purchaseType: any = '';
  platform: any;

  showRestoreButton: boolean = false;

  constructor(
    public general: GeneralService,
    public formBuilder: FormBuilder,
    private storage: StorageService,
    public http: HttpService,
    public crash: CrashlyticsService,
    public analytic: AnalyticsService,
    private iab: InAppBrowser,
    private alertController: AlertController,
    private zone: NgZone,
    public iap: IapService,
    public events: EventsService
  ) { }

  ngOnInit() {
    this.initForm();
    this.initCoachForm();
  }

  async ionViewWillEnter() {
    this.showRestoreButton = GlobaldataService.showRestoreButton;
    this.platform = Capacitor.getPlatform();
    if (Capacitor.isNativePlatform()) {
      await this.analytic.setCurrentScreen('Profile', 'ProfilePage');
      await this.crash.setContext('Profile Page');
    }
    this.userType = GlobaldataService.userObject;
    this.getAllCompanies();
    this.getSubscriptionDetail();

    if (Capacitor.getPlatform() == 'ios') {
      //await this.iap.initGlassfy();
      this.getOffers();
      this.getPackageOffers();
      if (GlobaldataService.userObject.company_owner == true) {
        this.checkRestore()
      }
    }
  }

  ionViewDidEnter() {
    this.isOwner = GlobaldataService.userObject.company_owner;
    this.isSubscription = GlobaldataService.userObject.subscription_expired;
    this.isTrial = GlobaldataService.userObject.trial_expired;

    this.profileForm.patchValue(GlobaldataService.userObject)
  }

  async checkRestore() {
    // let result = await this.iap.permissions();
    // if (result) {
    //   this.http.post('CheckRestore', result, false).subscribe({
    //     next: (res: any) => {
    //       if (res.status == true) {
    //         this.showRestoreButton = res.data.is_restore;
    //       }
    //     },
    //     error: (err) => {
    //       console.log(err)
    //     },
    //   })
    // }
  }

  ionViewWillLeave() {
    this.profileForm.reset();
  }

  async getOffers() {
    // let offering = await this.iap.getOfferings();
    // this.offerings = offering.filter((e: any) => { return e.offeringId == 'consumable' });
  }

  async getPackageOffers() {
    // let offering = await this.iap.getOfferings();
    // this.offeringsPackages = offering.filter((e: any) => { return e.offeringId !== 'consumable' });
  }

  async purchaseNow(sku: any) {

    await this.general.presentLoading();
    // let res = await this.iap.purchase(sku);
    // await this.general.stopLoading();

    // if (res) {
    //   this.purchaseCompleted(res, GlobaldataService.userObject.user_id);
    // }
  }

  purchaseCompleted(purchasedData, user_id) {
    let dt = {
      data: JSON.stringify(purchasedData),
      user_id: user_id,
      package_id: this.selectedPlan == 0 ? 3 : this.selectedPlan == 1 ? 4 : this.selectedPlan == 2 ? 5 : ''
    };
    this.http.post('PackageCompleted', dt, true).subscribe((res: any) => {
      this.general.stopLoading();
      if (res.status == true) {
        this.getSubscriptionDetail();
        this.buyScreeningModal = false;
        this.purchaseType = 'topup';
        this.thankyouModal = true;
        //this.general.presentToast('Payment Successfull!');
      }
    }, (e) => {
      this.general.stopLoading();
      console.log(e)
    })
  }

  initForm() {
    this.profileForm = this.formBuilder.group({
      user_id: [''],
      company_id: [''],
      fullname: ['', Validators.required],
      business_name: ['', Validators.required],
      business_sector: ['', Validators.required],
      business_address: [''],
      business_number: [''],
      company_owner: [false],
      street_name: [''],
      city: [''],
      post_code: [''],
      email: ['', [Validators.required, Validators.email, Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      password: [''],
    })
  }

  initCoachForm() {
    this.coachForm = this.formBuilder.group({
      company_id: [''],
      full_name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email, Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
    });

    setTimeout(() => {
      this.coachForm.patchValue({
        company_id: GlobaldataService.userObject.company_id
      })
    })
  }

  get getCoachControl() {
    return this.coachForm.controls;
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
      if (res.status == true) {
        GlobaldataService.userObject = res.data;
        this.storage.setObject('userObject', res.data);
        this.general.presentToast('Profile update successfull')
      } else {
        this.general.presentToast(res.message);
      }
    }, (e) => {
      this.general.stopLoading()
    })
  }

  getSubscriptionDetail() {
    this.http.get('Subscriptions/' + GlobaldataService.userObject.user_id, false).subscribe((res: any) => {
      if (res.status == true) {
        this.subscription = res.data.subscription;
      }
    }, (e) => {
      console.log(e)
    })
  }

  async cancelSubsription(url, status) {
    const alert = await this.alertController.create({
      header: 'Warning!',
      message: status == 'active' ? 'Are you sure you want to cancel subscription?' : 'Are you sure you want to Re-subscribe?',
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
    browser.on('exit').subscribe((res) => {
      this.zone.run(() => {
        this.getSubscriptionDetail();
      })
    })
  }

  async showDeleteAccount() {
    const alert = await this.alertController.create({
      header: 'Warning',
      subHeader: 'This action is Irreversible!',
      message: 'Are you sure you want to Delete account?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          cssClass: 'secondary'
        }, {
          text: 'Confirm',
          handler: () => {
            this.deleteAccount()
          }
        }
      ]
    });

    await alert.present();
  }

  deleteAccount() {
    this.http.get('DeleteUser', true).subscribe(async (res: any) => {
      this.general.stopLoading();
      if (res.status == true) {
        if (Capacitor.isNativePlatform()) {
          await this.analytic.logEvent('AccountDelete', JSON.stringify({ user: GlobaldataService.userObject }));
        }
        GlobaldataService.clearGobal();
        this.storage.clear();
        this.general.goToPage('login');
        this.general.presentAlert('Alert', res.data.message);
      }
    }, (e) => {
      this.general.stopLoading();
      console.log(e)
    })
  }

  onCoachSubmit() {
    this.http.post('InviteCoach', this.coachForm.value, true).subscribe((res: any) => {
      this.general.stopLoading();
      if (res.status == true) {
        this.general.presentToast('Invitation Sent!')
      } else {
        this.general.presentToast(res.message)
      }
    }, (e) => {
      this.general.stopLoading();
      console.log(e)
    })
  }

  payAndroid(url: string) {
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
      if (res.url.includes('backfitness.ai/ThankYou')) {
        setTimeout(() => {
          this.thankyouModal = true;
          //this.general.presentToast('Payment Successfull!');
        }, 100);
        browser.close();
      } else if (res.url.includes('backfitness.ai/Failed')) {
        setTimeout(() => {
          this.general.presentToast('Payment Failed!');
        }, 100);
        browser.close();
      }
    }, err => {
      console.error(err);
    });
  }

  async restorePurchase() {
    let res = await this.iap.restore();
    this.http.post('PurchaseRestore', res, true).subscribe({
      next: (res: any) => {
        this.general.stopLoading();
        if (res.status == true) {
          this.general.presentToast(res.data.message);
          this.showRestoreButton = false;
        }
      },
      error: (err) => {
        this.general.stopLoading();

      },
    })
  }

  async purchasePackageNow(sku, i) {
    // await this.general.presentLoading();
    // let res = await this.iap.purchase(sku);
    // await this.general.stopLoading();

    // if (res) {
    //   this.purchasePackageCompleted(res, i)
    // }
  }

  purchasePackageCompleted(purchasedData: any, i) {
    let dt = {
      data: JSON.stringify(purchasedData),
      user_id: GlobaldataService.userObject.user_id,
      package_id: (i + 1)
    };
    this.http.post('SubscriptionsCompleted', dt, true).subscribe({
      next: (res: any) => {
        this.general.stopLoading();
        if (res.status == true) {
          this.getUserDetails();
          this.getSubscriptionDetail();
          this.purchaseType = 'subscription';
          this.thankyouModal = true;
          //this.general.presentToast('Payment Successfull!');
        }
      },
      error: (e) => {
        this.general.stopLoading();
      }
    })
  }

  getUserDetails() {
    this.http.get('GetUserDetails', false).subscribe(async (res: any) => {
      if (res.status == true) {
        this.events.publishLogin(res.data);
        GlobaldataService.userObject = res.data;
        this.isSubscription = res.data.subscription_expired;
        this.isTrial = res.data.trial_expired;
        this.storage.setObject('userObject', res.data);
        this.trailSubscriptionOpen = false;
      } else {
        this.general.goToPage('login');
      }
    }, (e) => {
      this.general.goToPage('login');
    })
  }

  openLink(url: string) {
    open(url + `?platform=${Capacitor.getPlatform()}`, '_blank');
  }

}
