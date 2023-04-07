import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { HttpService } from 'src/app/providers/http.service';
import { StorageService } from '../../providers/storage.service';
import { GeneralService } from '../../providers/general.service';
import { GlobaldataService } from 'src/app/providers/globaldata.service';
import { CrashlyticsService } from 'src/app/providers/crashlytics.service';
import { AnalyticsService } from 'src/app/providers/analytics.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
})
export class ProfilePage implements OnInit {

  profileForm: FormGroup;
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
    await this.analytic.setCurrentScreen('Profile', 'ProfilePage');
    await this.crash.setContext('Profile Page');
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
      company_id: [''],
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
      password: [''],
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

}
