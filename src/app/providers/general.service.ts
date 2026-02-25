import { Injectable } from '@angular/core';
import { AlertController, LoadingController, ToastController, PopoverController, ModalController, MenuController, NavController } from '@ionic/angular';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class GeneralService {
  loading: any;


  // globalUrl: string = 'https://alphaapi2.backfitness.ai/api/';
  // globalStickmanUrl:string = 'http://alphaconnect2.backfitness.ai/api/'
  // globalVidUrl: string = 'http://alphaconnect2.backfitness.ai/api/'

  globalUrl: string = 'https://alphaapi2.backfitness.ai/api/';
  globalStickmanUrl:string = 'http://alphaapi2.backfitness.ai/api/'
  globalVidUrl: string = 'http://alphaapi2.backfitness.ai/api/'


  constructor(
    public alertController: AlertController,
    public loadingController: LoadingController,
    public toastController: ToastController,
    private router: Router,
    public modalController: ModalController,
    private popoverController: PopoverController,
    private menu: MenuController,
    public navController: NavController
  ) {

  }

  validateEmail(mail) {
    if (/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(mail)) {
      return true
    }
    return false
  }

  async presentAlert(h, m) {
    const alert = await this.alertController.create({
      header: h,
      message: m,
      buttons: ['OK']
    });

    await alert.present();
  }

  async presentToast(m, d = 2000) {
    const toast = await this.toastController.create({
      message: m,
      duration: d
    });
    toast.present();
  }

  async presentLoading(m = 'Processing') {
    this.loading = await this.loadingController.create({
      message: m,
      showBackdrop: true
    });
    await this.loading.present();
  }

  async presentCustomLoading(m = 'Processing') {
    this.loading = await this.loadingController.create({
      cssClass: 'myLoader',
      spinner: null,
      message: `
        <div class="loader d-flex align-items-center justify-content-between">
          <div class="icon">
            <ion-icon name="close-circle-outline" style="color: #fff; font-size: 15px;"></ion-icon>
          </div>
          <div>
            <ion-spinner name="crescent" color="primary"></ion-spinner>
          </div>
          <div class="text">${m}</div>
        </div>
      `,
      htmlAttributes: {
        onclick: () => {
          this.stopLoading();
        },
      },
      showBackdrop: true
    });
    await this.loading.present();
  }

  async stopLoading() {
    if (this.loading) {
      await this.loadingController.dismiss();
    } else {
      setTimeout(async () => {
        await this.loadingController.dismiss();
      }, 2000);
    }
  }

  closeModal() {
    this.modalController.dismiss();
  }

  async closePopover() {
    await this.popoverController.dismiss();
  }

  async closePopoverWithData(data) {
    await this.popoverController.dismiss(data);
  }

  goToPage(page) {
    this.router.navigate(['/' + page]);
  }

  goToPagewithParam(page, data) {
    this.router.navigate(['/' + page, { data: data }]);
  }

  goBack() {
    this.navController.back();
  }

  toggleMenu() {
    this.menu.toggle();
  }

  romanize(num) {
    if (isNaN(num))
      return NaN;
    let digits = String(+num).split(""),
      key = ["", "C", "CC", "CCC", "CD", "D", "DC", "DCC", "DCCC", "CM",
        "", "X", "XX", "XXX", "XL", "L", "LX", "LXX", "LXXX", "XC",
        "", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"],
      roman = "",
      i = 3;
    while (i--)
      roman = (key[+digits.pop() + (i * 10)] || "") + roman;
    return (Array(+digits.join("") + 1).join("M") + roman).toLowerCase();
  }

}