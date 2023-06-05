import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { HttpService } from 'src/app/providers/http.service';
import { StorageService } from '../../providers/storage.service';
import { GeneralService } from '../../providers/general.service';
import { GlobaldataService } from 'src/app/providers/globaldata.service';
import { CrashlyticsService } from 'src/app/providers/crashlytics.service';
import { AnalyticsService } from 'src/app/providers/analytics.service';
import { Capacitor } from '@capacitor/core';

@Component({
  selector: 'app-usersignup',
  templateUrl: './usersignup.page.html',
  styleUrls: ['./usersignup.page.scss'],
})
export class UsersignupPage implements OnInit {

  signupForm: FormGroup;
  submitted: boolean = false;
  loading: boolean = false;

  companies: any = [];
  isCompanyFocused:boolean= false;

  constructor(
    public general: GeneralService,
    public formBuilder: FormBuilder,
    private storage: StorageService,
    public http: HttpService,
    public crash: CrashlyticsService,
    public analytic: AnalyticsService
  ) { }

  ngOnInit() {
    this.initForm();
  }

  async ionViewWillEnter() {
    if (Capacitor.isNativePlatform()) {
      await this.analytic.setCurrentScreen('Signup', 'SignupPage');
      await this.crash.setContext('Signup Page');
    }
    this.getAllCompanies();
  }

  ionViewWillLeave() {
    this.signupForm.reset();
  }

  initForm() {
    this.signupForm = this.formBuilder.group({
      fullname: ['', Validators.required],
      company_id: ['', Validators.required],
      email: ['', [Validators.required, Validators.email, Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      password: ['', [Validators.required]],
      subscribe: [false],
      terms: [false, [Validators.requiredTrue]],
      privacy: [false, [Validators.requiredTrue]]
    })
  }

  get getControl() {
    return this.signupForm.controls;
  }

  getAllCompanies() {
    this.http.get2('GetAllCompanies', false).subscribe((res: any) => {
      if (res.status == true) {
        this.companies = res.data;
      }
    }, (e) => {
      console.log(e)
    })
  }

  onSubmit() {
    this.submitted = true;
    if (this.signupForm.invalid) {
      return;
    }
    this.http.post2('Register', this.signupForm.value, true).subscribe(async (res: any) => {
      this.general.stopLoading();
      if (res.status == true) {
        this.general.presentAlert('Success', res.data.message);
        this.general.goToPage('login');
      } else {
        this.general.presentToast(res.message);
      }
    }, (e) => {
      this.general.stopLoading()
    })
  }

  openUrl(url: string) {
    open(url, '_blank');
  }

}
