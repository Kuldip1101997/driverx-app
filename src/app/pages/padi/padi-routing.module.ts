import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PadiPage } from './padi.page';

const routes: Routes = [
  {
    path: '',
    component: PadiPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PadiPageRoutingModule {}
