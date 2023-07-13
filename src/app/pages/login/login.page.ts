import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { HttpService } from 'src/app/providers/http.service';
import { StorageService } from '../../providers/storage.service';
import { GeneralService } from '../../providers/general.service';
import { GlobaldataService } from 'src/app/providers/globaldata.service';
import { CrashlyticsService } from 'src/app/providers/crashlytics.service';
import { IonContent, AlertController, ModalController } from '@ionic/angular';
import { ForgetpasswordComponent } from 'src/app/components/forgetpassword/forgetpassword.component';
import { AnalyticsService } from 'src/app/providers/analytics.service';
import { InAppBrowser, InAppBrowserOptions } from '@awesome-cordova-plugins/in-app-browser/ngx';
import { Capacitor } from '@capacitor/core';
import { Keyboard } from '@capacitor/keyboard';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {
  @ViewChild(IonContent, { read: IonContent, static: false }) myContent: IonContent;

  loginForm: FormGroup;
  loading: boolean = false;
  platform: any;

  constructor(
    public general: GeneralService,
    public formBuilder: FormBuilder,
    private storage: StorageService,
    public http: HttpService,
    public crash: CrashlyticsService,
    private alertController: AlertController,
    public modalController: ModalController,
    public analytic: AnalyticsService,
    private iab: InAppBrowser
  ) { }

  ngOnInit() {
    this.initLoginForm();

    Keyboard.addListener('keyboardDidShow', info => {
      setTimeout(()=>{
        this.myContent.scrollByPoint(0, 200, 100);
      }, 100)
    });
  }

  async ionViewWillEnter() {
    this.platform = Capacitor.getPlatform();
    if (Capacitor.isNativePlatform()) {
      await this.analytic.setCurrentScreen('Login', 'LoginPage');
      await this.crash.setContext('Login Page');
    }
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
    this.http.post2('Login', this.loginForm.value, false).subscribe(async (res: any) => {
      if (res.status == true) {
        this.loading = false;
        GlobaldataService.loginToken = res.access_token;
        await this.storage.setObject('login_token', { token: res.access_token });

        if (Capacitor.isNativePlatform()) {
          await this.analytic.logEvent('login', JSON.stringify({ user_emaiil: this.loginForm.value.email }));
        }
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
      message: 'Enter email associated to your account to receive a password reset code:',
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
            if (!this.general.validateEmail(data.email)) {
              this.general.presentToast('Enter Correct Email');
            } else {
              this.sendEmail(data.email);
            }
          }
        }
      ]
    });

    await alert.present();
  }

  sendEmail(email: string) {
    //this.presentModal();
    this.http.post2('ForgetPassword', { email: email }, true).subscribe((res: any) => {
      this.general.stopLoading()
      if (res.status == true) {
        this.general.presentToast(res.data.message);
        this.presentModal();
      } else {
        this.general.presentToast(res.data.message);
      }
    }, (e) => {
      this.general.stopLoading()
      console.log(e)
    })
  }

  async presentModal() {
    const modal = await this.modalController.create({
      component: ForgetpasswordComponent,
    });
    return await modal.present();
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
      }
    })
  }

  openUrl(url) {
    open(url, '_blank');
  }

}
