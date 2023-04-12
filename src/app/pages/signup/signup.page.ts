import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { HttpService } from 'src/app/providers/http.service';
import { StorageService } from '../../providers/storage.service';
import { GeneralService } from '../../providers/general.service';
import { GlobaldataService } from 'src/app/providers/globaldata.service';
import { CrashlyticsService } from 'src/app/providers/crashlytics.service';
import { AnalyticsService } from 'src/app/providers/analytics.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.page.html',
  styleUrls: ['./signup.page.scss'],
})
export class SignupPage implements OnInit {

  signupForm: FormGroup;
  submitted: boolean = false;
  loading: boolean = false;

  companies: any = [];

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
    await this.analytic.setCurrentScreen('Signup', 'SignupPage');
    await this.crash.setContext('Signup Page');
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
        GlobaldataService.loginToken = res.access_token;
        await this.storage.setObject('login_token', { token: res.access_token })
        this.getUserDetails();
      } else {
        this.general.presentToast(res.message);
      }
    }, (e) => {
      this.general.stopLoading()
    })
  }

  getUserDetails() {
    this.http.get('GetUserDetails', false).subscribe(async (res: any) => {
      if (res.status == true) {
        GlobaldataService.userObject = res.data;
        await this.analytic.logEvent('sign_up', JSON.stringify({ user_object: res.data }));
        this.general.goToPage('tabs');
      }
    }, (e) => {
      console.log(e);
    })
  }

}
