import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { HttpService } from 'src/app/providers/http.service';
import { StorageService } from '../../providers/storage.service';
import { GeneralService } from '../../providers/general.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.page.html',
  styleUrls: ['./signup.page.scss'],
})
export class SignupPage implements OnInit {

  signupForm: FormGroup;
  submitted: boolean = false;
  loading: boolean = false;

  constructor(
    public general: GeneralService,
    public formBuilder: FormBuilder,
    private storage: StorageService,
    public http: HttpService,

  ) { }

  ngOnInit() {
    this.initForm();
  }

  ionViewWillLeave() {
    this.signupForm.reset();
  }

  initForm() {
    this.signupForm = this.formBuilder.group({
      first_name: ['', Validators.required],
      last_name: ['', Validators.required],
      business_name: ['', Validators.required],
      business_sector: ['', Validators.required],
      business_address: ['', Validators.required],
      business_number: ['', Validators.required],
      street_name: ['', Validators.required],
      town_city: ['', Validators.required],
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
  }

}
