import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { HttpService } from 'src/app/providers/http.service';
import { StorageService } from '../../providers/storage.service';
import { GeneralService } from '../../providers/general.service';
import { GlobaldataService } from 'src/app/providers/globaldata.service';
import { CrashlyticsService } from 'src/app/providers/crashlytics.service';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {

  loginForm: FormGroup;
  loading: boolean = false;

  constructor(
    public general: GeneralService,
    public formBuilder: FormBuilder,
    private storage: StorageService,
    public http: HttpService,
    public crash: CrashlyticsService,
    private alertController: AlertController
  ) { }

  ngOnInit() {
    this.initLoginForm();
  }

  ionViewWillEnter() {
    this.crash.setContext('Login Page')
  }

  ionViewWillLeave() {
    this.loginForm.reset();
  }

  initLoginForm() {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email, Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      password: ['', [Validators.required]],
    })
  }

  get getLoginControl() {
    return this.loginForm.controls;
  }

  onKeydown(event) {
    if (event.keyCode === 32) {
      return false;
    }
  }

  onSubmitLogin() {
    if (this.loginForm.invalid) {
      return
    };
    this.loading = true;
    this.http.post2('Login', this.loginForm.value, false).subscribe((res: any) => {
      if (res.status == true) {
        this.loading = false;
        GlobaldataService.loginToken = res.access_token;
        this.storage.setObject('login_token', { token: res.access_token })
        this.general.goToPage('tabs');
      } else {
        this.loading = false;
        this.general.presentToast(res.message);
      }
    }, (e) => {
      this.loading = false;
      console.log(e)
    })

  }

  async presentAlertPrompt() {
    const alert = await this.alertController.create({
      header: 'Forgot Password?',
      message: 'Enter Email associated to your Account to receive Password Reset Code.',
      inputs: [
        {
          name: 'email',
          type: 'email',
          placeholder: 'Enter Email'
        }
      ],
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          cssClass: 'secondary'
        }, {
          text: 'Submit',
          handler: (data) => {
            console.log(data);
            if (!this.general.validateEmail(data.email)) {
              this.general.presentToast('Enter Correct Email');
            } else {
              //this.sendEmail(data.email);
            }
          }
        }
      ]
    });

    await alert.present();
  }

}
