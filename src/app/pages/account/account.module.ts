import { NgModule, LOCALE_ID } from '@angular/core';
import { CommonModule, registerLocaleData } from '@angular/common';
import { FormsModule } from '@angular/forms';
import localeGu from '@angular/common/locales/gu';
import { IonicModule } from '@ionic/angular';

import { AccountPageRoutingModule } from './account-routing.module';

import { AccountPage } from './account.page';

registerLocaleData(localeGu, 'gu-IN');

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AccountPageRoutingModule
  ],
  declarations: [AccountPage],
  providers: [{ provide: LOCALE_ID, useValue: 'gu-IN' }],
})
export class AccountPageModule { }
