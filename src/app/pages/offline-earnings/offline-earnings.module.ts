import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { OfflineEarningsPageRoutingModule } from './offline-earnings-routing.module';

import { OfflineEarningsPage } from './offline-earnings.page';
import { SelectDropDownModule } from 'ngx-select-dropdown'
// import { NO_ERRORS_SCHEMA } from '@angular/compiler';
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    OfflineEarningsPageRoutingModule,
    SelectDropDownModule
  ],
  declarations: [OfflineEarningsPage],
  schemas: [
    NO_ERRORS_SCHEMA,
    CUSTOM_ELEMENTS_SCHEMA
  ]
})
export class OfflineEarningsPageModule { }
