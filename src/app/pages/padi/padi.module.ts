import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PadiPageRoutingModule } from './padi-routing.module';

import { PadiPage } from './padi.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PadiPageRoutingModule
  ],
  declarations: [PadiPage]
})
export class PadiPageModule {}
