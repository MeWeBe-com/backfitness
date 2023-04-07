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
  businessSectors = [
    {
      name: 'Yoga instructor',
      value: 'yoga_instructor'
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
      value: 'physiotherapist_physical_therapist'
    },
    {
      name: 'Physiotherapy Assistant / Physical Therapy Assistant',
      value: 'physiotherapy_physical_therapy_assistant'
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
  }

  ionViewWillLeave() {
    this.signupForm.reset();
  }

  initForm() {
    this.signupForm = this.formBuilder.group({
      fullname: ['', Validators.required],
      business_name: ['', Validators.required],
      business_sector: ['', Validators.required],
      business_address: ['', Validators.required],
      business_number: ['', Validators.required],
      street_name: ['', Validators.required],
      city: ['', Validators.required],
      post_code: ['', Validators.required],
      country: ['', Validators.required],
      email: ['', [Validators.required, Validators.email, Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      password: ['', [Validators.required]],
      subscribe: [false],
      terms: [false, [Validators.requiredTrue]],
    })
  }

  get getControl() {
    return this.signupForm.controls;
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
        await this.analytic.logEvent('sign_up',  JSON.stringify({ user_object: res.data }));
        this.general.goToPage('tabs');
      }
    }, (e) => {
      console.log(e);
    })
  }

}
