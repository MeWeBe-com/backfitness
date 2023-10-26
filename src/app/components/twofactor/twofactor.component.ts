import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { GeneralService } from 'src/app/providers/general.service';
import { GlobaldataService } from 'src/app/providers/globaldata.service';
import { FormGroup, FormBuilder, Validators, Form } from "@angular/forms";
import { AlertController } from '@ionic/angular';
import { HttpService } from 'src/app/providers/http.service';
import { StorageService } from '../../providers/storage.service';

@Component({
  selector: 'app-twofactor',
  templateUrl: './twofactor.component.html',
  styleUrls: ['./twofactor.component.scss'],
})
export class TwofactorComponent implements OnInit {

  showForm: boolean = false;
  passwordForm: FormGroup;
  showPass: boolean = false;

  @ViewChild('inputOne') ionInputOne;
  @ViewChild('inputTwo') ionInputTwo;
  @ViewChild('inputThree') ionInputThree;
  @ViewChild('inputFour') ionInputFour;

  constructor(
    public general: GeneralService,
    public http: HttpService,
    public formBuilder: FormBuilder,
    public alertController: AlertController,
    public storage: StorageService
  ) { }

  code = {
    one: '',
    two: '',
    three: '',
    four: ''
  }

  ngOnInit() {
    this.initForm();
  }

  initForm() {
    this.passwordForm = this.formBuilder.group({
      email: '',
      password: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/[A-Z]/),
        Validators.pattern(/[a-z]/),
        Validators.pattern(/[0-9]/),
        Validators.pattern(/[!@#$]/),
      ]],
      confirmPassword: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/[A-Z]/),
        Validators.pattern(/[a-z]/),
        Validators.pattern(/[0-9]/),
        Validators.pattern(/[!@#$]/),
      ]],
    })
  }

  get getControl() {
    return this.passwordForm.controls;
  }

  change(e, i) {
    if (i == 1 && e.detail.value != '') {
      this.code.one = e.detail.value;
      this.ionInputTwo.setFocus();
    } else if (i == 2 && e.detail.value != '') {
      this.code.two = e.detail.value;
      this.ionInputThree.setFocus();
    } else if (i == 3 && e.detail.value != '') {
      this.code.three = e.detail.value;
      this.ionInputFour.setFocus();
    } else if (i == 4 && e.detail.value != '') {
      this.code.four = e.detail.value;
    }
  }

  submit() {
    let a = { two_fa_code: this.code.one + this.code.two + this.code.three + this.code.four, };
    this.http.post('VerifyTwoFactorCode', a, true).subscribe(async (res: any) => {
      this.general.stopLoading();
      if (res.status == true) {
        await this.storage.setObject('login_token', { token: GlobaldataService.loginToken });

        this.general.goToPage('tabs');
        this.general.closeModal();
      } else {
        this.general.presentToast(res.data.message);
      }
    }, (e) => {
      console.log(e);
      this.general.stopLoading();
    })
  }

  ResendCode(email) {
    this.http.post('ResendTwoFactorCode', { email: email }, true).subscribe((res: any) => {
      if (res.status == true) {
        this.general.presentToast(res.data.message);
        this.general.stopLoading();
      } else {
        this.general.presentToast(res.data.message);
        this.general.stopLoading();
      }
    })
  }

}
