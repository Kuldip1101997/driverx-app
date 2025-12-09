import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  selector: 'app-privacy-policies',
  templateUrl: './privacy-policies.page.html',
  styleUrls: ['./privacy-policies.page.scss'],
})
export class PrivacyPoliciesPage implements OnInit {
  terms: any;
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
  ) { }

  ngOnInit() {
  }
  ionViewWillEnter() {
    this.termsAndPolicy();
  }

  termsAndPolicy() {
    this.common.showLoading();
    this.service.privacyPolicy().subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.terms = res.data[0].privacy;
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  goBack() {
    this.navCtrl.back();
  }
}
