import { Component, OnInit, NgZone } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { HttpService } from 'src/app/providers/http.service';
import { StorageService } from '../../providers/storage.service';
import { GeneralService } from '../../providers/general.service';
import { GlobaldataService } from 'src/app/providers/globaldata.service';
import { CrashlyticsService } from 'src/app/providers/crashlytics.service';
import { AnalyticsService } from 'src/app/providers/analytics.service';
import { Capacitor } from '@capacitor/core';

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

  offerings = [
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

  constructor(
    public general: GeneralService,
    public formBuilder: FormBuilder,
    private storage: StorageService,
    public http: HttpService,
    public crash: CrashlyticsService,
    public analytic: AnalyticsService,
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
  }

  ionViewWillLeave() {
    this.signupForm.reset();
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
      gdpr: [false, Validators.requiredTrue],
      terms: [false, Validators.requiredTrue],
      privacy: [false, Validators.requiredTrue],
      // package_id: ['', Validators.required]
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

  selectPlan(i, sku){
    this.selectedPlan = i;
    this.selectedSku = sku;
    this.signupForm.patchValue({
      package_id: this.selectedPlan + 1
    })
  }

  onSubmit() {
    this.submitted = true;
    if (this.signupForm.invalid) {
      return;
    }
    this.http.post2('InAppRegister', this.signupForm.value, true).subscribe(async (res: any) => {
      this.general.stopLoading();
      if (res.status == true) {
        this.general.presentToast(res.data.message);
        this.general.goBack();
      } else {
        this.general.presentToast(res.message);
      }
    }, (e) => {
      this.general.stopLoading()
      console.log(e)
    })
  }

  openUrl(url) {
    open(url, '_blank');
  }

}
