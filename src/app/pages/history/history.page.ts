import { Component, OnInit, ViewChild } from '@angular/core';
import { IonContent } from '@ionic/angular';
import { GeneralService } from 'src/app/providers/general.service';
import { HttpService } from 'src/app/providers/http.service';
import { GlobaldataService } from 'src/app/providers/globaldata.service';

@Component({
  selector: 'app-history',
  templateUrl: './history.page.html',
  styleUrls: ['./history.page.scss'],
})
export class HistoryPage implements OnInit {
  @ViewChild(IonContent, { read: IonContent, static: false }) myContent: IonContent;

  user: any = undefined;

  appData: any;
  list = []
  list2 = [];
  searchItem:string = '';

  constructor(
    public general: GeneralService,
    public http: HttpService
  ) { }

  ngOnInit() {
  }
  
  ionViewWillEnter() {
    this.user = GlobaldataService.userObject;
    if (this.user.role != 'Master User') {
      this.getAppData();
    }
    this.getClientList();
  }

  ionViewDidEnter(){
    this.myContent.scrollToPoint(0, 0);
  }

  ionViewWillLeave(){
    this.searchItem = '';
  }

  getAppData() {
    this.http.get(`GetCompanyDetails/${GlobaldataService.userObject.company_id}`, false).subscribe((res: any) => {
      if (res.status == true) {
        this.appData = res.data;
      }
    }, (e) => {
      console.log(e)
    })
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
    }
    else if (type == 'date') {
      this.list = this.list.sort((a, b) => (new Date(a.date) > new Date(b.date)) ? 1 : ((new Date(b.date) > new Date(a.date)) ? -1 : 0))     
    } else if (type == 'ids') {
      this.list = this.list.sort((a, b) => parseInt(a.client_id) - parseInt(b.client_id));
    }
  }

}
