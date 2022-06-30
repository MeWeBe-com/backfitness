import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'home',
        loadChildren: () => import('../pages/home/home.module').then(m => m.HomePageModule)
      },
      {
        path: 'patientdetail',
        loadChildren: () => import('../pages/patientdetail/patientdetail.module').then(m => m.PatientdetailPageModule)
      },
      {
        path: 'forms',
        loadChildren: () => import('../pages/forms/forms.module').then(m => m.FormsPageModule)
      },
      {
        path: 'history',
        loadChildren: () => import('../pages/history/history.module').then(m => m.HistoryPageModule)
      },
      {
        path: 'historydetails',
        loadChildren: () => import('../pages/historydetails/historydetails.module').then(m => m.HistorydetailsPageModule)
      },
      {
        path: 'videolist',
        loadChildren: () => import('../pages/videolist/videolist.module').then(m => m.VideolistPageModule)
      },
      {
        path: 'sensors',
        loadChildren: () => import('../pages/sensors/sensors.module').then(m => m.SensorsPageModule)
      },
      {
        path: '',
        redirectTo: '/tabs/home',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '',
    redirectTo: '/tabs/home',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
})
export class TabsPageRoutingModule { }
