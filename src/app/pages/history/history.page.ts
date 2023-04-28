import { Component, OnInit, ViewChild } from '@angular/core';
import { IonContent, AlertController } from '@ionic/angular';
import { GeneralService } from 'src/app/providers/general.service';
import { GlobaldataService } from 'src/app/providers/globaldata.service';
import { HttpService } from 'src/app/providers/http.service';
import { CrashlyticsService } from 'src/app/providers/crashlytics.service';
import { AnalyticsService } from 'src/app/providers/analytics.service';
import { Capacitor } from '@capacitor/core';

@Component({
  selector: 'app-history',
  templateUrl: './history.page.html',
  styleUrls: ['./history.page.scss'],
})
export class HistoryPage implements OnInit {
  @ViewChild(IonContent, { read: IonContent, static: false }) myContent: IonContent;

  appData: any;
  list = []
  list2 = [];
  searchItem:string = '';
  userData:any;

  constructor(
    public general: GeneralService,
    public http: HttpService,
    private alertController: AlertController,
    public crash: CrashlyticsService,
    public analytic: AnalyticsService
  ) { }

  ngOnInit() {
  }
  
  async ionViewWillEnter() {
    if(Capacitor.isNativePlatform()){
      await this.analytic.setCurrentScreen('History', 'HistoryPage');
      await this.crash.setContext('History Page')
    }
    this.list = [];
    this.list2 = [];
    this.userData = GlobaldataService.userObject;
    this.getClientList();
  }

  ionViewDidEnter(){
    this.myContent.scrollToPoint(0, 0);
  }

  ionViewWillLeave(){
    this.searchItem = '';
  }

  getClientList() {
    this.http.get('GetClientsHistory', false).subscribe((res: any) => {
      if (res.status == true) {
        this.list = res.data.users;
        this.list2 = res.data.users;
      }
    })
  }

  initializeItems(): void {
    this.list = this.list2;
  }

  searchList(e) {
    this.initializeItems();
    const searchTerm = e.detail.value;
    if (!searchTerm) {
      return;
    }
    this.list = this.list2.filter(currentSer => {
      if (currentSer.fullname && searchTerm) {
        if (currentSer.fullname.toLowerCase().indexOf(searchTerm.toLowerCase()) > -1 || currentSer.client_id.toString().indexOf(searchTerm.toLowerCase()) > -1) {
          return true;
        }
        return false;
      }
    });
  }

  sortList(type) {
    if (type == 'name') {
      this.list = this.list.sort((a, b) => (a.fullname > b.fullname) ? 1 : ((b.fullname > a.fullname) ? -1 : 0))
    } else if (type == 'date') {
      this.list = this.list.sort((a, b) => (new Date(a.date) > new Date(b.date)) ? 1 : ((new Date(b.date) > new Date(a.date)) ? -1 : 0))     
    } else if (type == 'ids') {
      this.list = this.list.sort((a, b) => parseInt(a.client_id) - parseInt(b.client_id));
    } else if (type == 'type') {
      this.list = this.list.sort((a, b) => (a.type_name > b.type_name) ? 1 : ((b.type_name > a.type_name) ? -1 : 0))
    } 
  }

  async deleteClientHistory(id) {
    const alert = await this.alertController.create({
      header: 'Confirm!',
      message: 'Are you sure you want to delete?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          handler: () => {

          }
        },
        {
          text: 'OK',
          role: 'confirm',
          handler: () => {
            this.http.get2(`DeleteSessionData/${id}`, true).subscribe(async (res: any) => {
              this.general.stopLoading();
              if (res.status == true) {
                await this.analytic.logEvent('delete_session',  JSON.stringify({delete_by: GlobaldataService.userObject.email, delete_session_id: id}));
                this.getClientList();
                this.general.presentToast(res.data.message);
              }
            }, (e) => {
              console.log(e)
            })
          }
        }
      ]
    });

    await alert.present();

  }

}
