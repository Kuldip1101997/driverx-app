import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import * as moment from 'moment';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  selector: 'app-myservices',
  templateUrl: './myservices.page.html',
  styleUrls: ['./myservices.page.scss'],
})
export class MyservicesPage implements OnInit {

  activeButton: any = 'core'
  user: any = []
  checkbox: any = false
  mypendingServices: any = []
  moment: any = moment
  mainList: any = []
  newInterval: any
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
  ) {
    const user = localStorage.getItem('user')
    if (user) {
      this.user = JSON.parse(user)
    }
  }

  ngOnInit() {
    this.getMyPeningServices()
  }

  ionViewWillLeave() {
    if (this.newInterval) {
      clearInterval(this.newInterval)
    }
  }

  countdowntimer() {
    this.newInterval = setInterval(() => {
      this.mypendingServices.forEach(async (element: any) => {
        if (element.expirydate) {
          const d: any = await this.common.countDown(element.expirydate)
          console.log(d)
          if (d) {
            element.days = d.days;
            element.hours = d.hours;
            element.minutes = d.minutes;
            element.seconds = d.seconds;
            element.isExpired = false
          } else {
            element.isExpired = true
          }
        }
      });
      console.log(this.mypendingServices)
    }, 1000)
  }


  getServices(type: any) {
    this.activeButton = type;
    this.mypendingServices = this.mainList.filter((f: any) => f.type === type)
    console.log(this.mypendingServices)
  }

  getMyPeningServices() {
    if (this.newInterval) {
      clearInterval(this.newInterval)
    }
    this.common.showLoading();
    this.service.getServiceByuser({ active: true }).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.mainList = res;
        this.mypendingServices = this.mainList.filter((f: any) => f.type === this.activeButton)
        this.countdowntimer()
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  updatePayment(item: any) {
    if (!item?.checked) {
      this.common.presentToaster("Please read the agreement before payment");
      return;
    }
    this.common.showLoading();
    this.service.updatepayment(item?._id, { active: true }).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.getMyPeningServices()
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  downLoadPdf(item: any,) {
    const name = `${item._id}_${new Date().getTime()}`
    this.common.downloadPDF(item.pdf, name);
    // this.common.openPDF(item.pdf)
  }

  support() {
    this.navCtrl.navigateForward(['/support']);
  }

  goBack() {
    this.navCtrl.back();
  }

  editProfilePage() {
    this.navCtrl.navigateForward(['/edit-profile']);
  }
  apllyCondition(e: any, item: any) {
    console.log(e)
    item.checked = e.target.checked
  }
  pay() {
    if (!this.checkbox) {
      this.common.presentToaster("Please read the agreement before payment");
      return;
    }
  }

}
