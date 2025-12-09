import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular'
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import { Browser } from '@capacitor/browser';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.page.html',
  styleUrls: ['./notification.page.scss'],
})
export class NotificationPage implements OnInit {
  Services: any = [];
  maineServices: any = [];

  isAccess:any=false
  user:any={}

  alertButtonss = [
    {
      text: 'Cancel',
      cssClass: 'alert-button-cancel',
      handler: () => { this.isAccess = false }

    },
    {
      text: 'Sign in',
      cssClass: 'alert-button-confirm',
      handler: () => { this.onLogin()}
    },
  ];

  constructor(private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService
  ) {
    const user = localStorage.getItem('user')
    if (user) {
      this.user = JSON.parse(user)
    }
  }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.getService()
  }

  async openCapacitorSite(url: any) {
    if (url) {
      await Browser.open({ url });
    }
  };
 


  onLogin(){
    this.navCtrl.navigateRoot(['/sign-in']);
  }

  getService(event?: any) {
    this.common.showLoading();
    this.service.getnews().subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.Services = res;
        this.maineServices = res;
        if (event) {
          event.target.complete();
        }
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  vote() {
    if( this.user.phone){
      this.navCtrl.navigateRoot(['poll'])
    }else{
      this.isAccess = true 
    }
   
  }

  goBack() {
    this.navCtrl.back();
  }

  searchNews(e: any) {
    this.Services = this.maineServices.filter((f: any) => f?.heading?.toLowerCase().includes(e?.detail?.value?.toLowerCase()))
  }

  handleRefresh(event: any) {
    // setTimeout(() => {
    //   event.target.complete();
    // }, 2000);
    this.getService(event)
  }

}
