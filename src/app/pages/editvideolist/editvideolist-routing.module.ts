import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { EditvideolistPage } from './editvideolist.page';

const routes: Routes = [
  {
    path: '',
    component: EditvideolistPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EditvideolistPageRoutingModule {}
