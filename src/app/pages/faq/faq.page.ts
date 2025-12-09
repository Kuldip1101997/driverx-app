import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  selector: 'app-faq',
  templateUrl: './faq.page.html',
  styleUrls: ['./faq.page.scss'],
})
export class FaqPage implements OnInit {
  downIcon: any = 1;
  faqData: any = []

  constructor(
    private navCtrl: NavController,
    private service: ServiceService,
    private common: CommonService,
  ) { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.getFaq()
  }

  goBack() {
    this.navCtrl.back();
  }

  getFaq() {
    this.common.showLoading();
    this.service.getFaq().subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.faqData = res?.data
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

}
