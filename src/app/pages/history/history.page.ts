import { Component, OnInit } from '@angular/core';
import { GeneralService } from 'src/app/providers/general.service';

@Component({
  selector: 'app-history',
  templateUrl: './history.page.html',
  styleUrls: ['./history.page.scss'],
})
export class HistoryPage implements OnInit {

  list = [
    {
      id: 1,
      name: 'Najam Us Saqib',
      userId: '111',
      date: '25/06/2022',
    },
    {
      id: 2,
      name: 'Saqib Khan',
      userId: '222',
      date: '25/06/2022',
    },
    {
      id: 3,
      name: 'Haseeb Hanif',
      userId: '333',
      date: '24/06/2022',
    },
    {
      id: 4,
      name: 'John Doe',
      userId: '444',
      date: '23/06/2022',
    },
    {
      id: 5,
      name: 'Najam Us Saqib',
      userId: '111',
      date: '22/06/2022',
    },
    {
      id: 6,
      name: 'Sturat Broad',
      userId: '555',
      date: '15/06/2022',
    },
    {
      id: 7,
      name: 'James Anderson',
      userId: '666',
      date: '10/06/2022',
    }
  ]

  list2 = [];

  constructor(
    public general: GeneralService
  ) { }

  ngOnInit() {
  }

  ionViewDidEnter(){
    this.list2 = [...this.list];
  }

  initializeItems(): void {
    this.list = this.list2;
  }

  searchList(e){
    this.initializeItems();
    const searchTerm = e.detail.value;
    if (!searchTerm) {
      return;
    }
    this.list = this.list2.filter(currentSer => {
      if (currentSer.name && searchTerm) {
        if (currentSer.name.toLowerCase().indexOf(searchTerm.toLowerCase()) > -1 || currentSer.userId.toLowerCase().indexOf(searchTerm.toLowerCase()) > -1) {
          return true;
        }
        return false;
      }
    });
  }

  sortList(type){
    if(type == 'name'){
      this.list.sort((a,b) => (a.name > b.name) ? 1 : ((b.name > a.name) ? -1 : 0))
    }
    else if(type == 'date'){
      this.list.sort((a,b) => (a.date > b.date) ? 1 : ((b.date > a.date) ? -1 : 0))
    }else if(type == 'ids'){
      this.list.sort((a,b) => parseInt(a.userId) - parseInt(b.userId));
    }
  }

  toDetail(u){
    this.general.goToPagewithParam('tabs/historydetails', JSON.stringify(u));
  }

}
