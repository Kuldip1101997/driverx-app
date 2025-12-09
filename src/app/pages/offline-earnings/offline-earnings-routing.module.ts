import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { OfflineEarningsPage } from './offline-earnings.page';

const routes: Routes = [
  {
    path: '',
    component: OfflineEarningsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OfflineEarningsPageRoutingModule {}
