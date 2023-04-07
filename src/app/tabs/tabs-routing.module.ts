import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: '',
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
        path: 'history',
        loadChildren: () => import('../pages/history/history.module').then(m => m.HistoryPageModule)
      },
      {
        path: 'profile',
        loadChildren: () => import('../pages/profile/profile.module').then(m => m.ProfilePageModule)
      },
      {
        path: 'historydetails/:id',
        loadChildren: () => import('../pages/historydetails/historydetails.module').then(m => m.HistorydetailsPageModule)
      },
      {
        path: 'videolist/:id/:motionScale/:quickType',
        loadChildren: () => import('../pages/videolist/videolist.module').then(m => m.VideolistPageModule)
      },
      {
        path: 'editvideolist/:id',
        loadChildren: () => import('../pages/editvideolist/editvideolist.module').then(m => m.EditvideolistPageModule)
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
