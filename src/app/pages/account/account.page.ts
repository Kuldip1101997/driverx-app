import { getCurrencySymbol, getLocaleCurrencyCode } from '@angular/common';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { AnimationController, IonAvatar, NavController, Animation } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { EventService } from 'src/app/event.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  selector: 'app-account',
  templateUrl: './account.page.html',
  styleUrls: ['./account.page.scss'],
})
export class AccountPage implements OnInit {
  name: any;
  openalert = false
  deleteccountpopup = false
  // imagesSource:any;
  user: any = []
  coinanimation: any
  @ViewChild(IonAvatar, { read: ElementRef }) card: ElementRef<HTMLIonCardElement> | any;
  currencySymbol: any


  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private animationCtrl: AnimationController,
    private events: EventService
  ) {
    this.events.subscribe('user', (data: any) => {
      const user = localStorage.getItem('user')
      if (user) {
        this.user = JSON.parse(user)
      }
    });
  }

  ngOnInit() {
  }

  getCurrencySign(locale: string, currency: string): string {
    const formatter = new Intl.NumberFormat(locale,
      {
        style: 'currency',
        // currency: currency,
        // minimumFractionDigits: 0,
        // maximumFractionDigits: 0,
      }
    )
    // Currency.getInstance(locale)
    const parts = formatter.formatToParts(0);
    const currencySign = parts.find(part => part.type === 'currency')?.value || '';
    console.log(parts)
    return currencySign;
  }

  alertButtons = [
    {
      text: 'No',
      cssClass: 'alert-button-cancel',
      handler: () => { this.openalert = false }

    },
    {
      text: 'Yes',
      cssClass: 'alert-button-confirm',
      handler: () => { this.SignOut() }
    },
  ];

  alertButtonss = [
    {
      text: 'No',
      cssClass: 'alert-button-cancel',
      handler: () => { this.openalert = false }

    },
    {
      text: 'Yes',
      cssClass: 'alert-button-confirm',
      handler: () => { this.deleteAccount() }
    },
  ];



  ionViewWillEnter() {
    const d: any = getLocaleCurrencyCode(navigator.language)
    console.log(d)
    this.currencySymbol = getCurrencySymbol(d, 'narrow')
    console.log(this.currencySymbol)

   
    const user = localStorage.getItem('user')
    if (user) {
      this.user = JSON.parse(user)
    }
if( this.user?.phone){
  this.getprofiledata();

  this.flipCoin();
}
   
    this.coinanimation = setInterval(() => {
      this.flipCoin();
    }, 6000);
    const userLocale = navigator.language || 'en-US';

    const currencySign = this.getCurrencySign(userLocale, 'USD');
    console.log(navigator.language, currencySign)
    // this.getCurrencySign(userLocale,'USD')
  }

  ionViewWillLeave() {
    clearInterval(this.coinanimation)
  }

  getprofiledata() {
    this.common.showLoading();
    this.service.getProfile().subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        console.log(res.data.fullName);
        this.name = res?.data?.fullName
        this.user = res?.data;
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

  myservices() {
    this.navCtrl.navigateForward(['/tabs/myservices']);
  }


  paymentPage() {
    this.navCtrl.navigateForward(['/tabs/payment']);
  }

  HowItWorksPage() {
    this.navCtrl.navigateForward(['/tabs/how-it-works']);
  }

  PrivacyPoliciesPage() {
    this.navCtrl.navigateForward(['/tabs/privacy-policies']);
  }

  termsAndConditionspage() {
    this.navCtrl.navigateForward(['/tabs/terms-and-conditions']);
  }

  offlineEarnings() {
    this.navCtrl.navigateForward(['/offline-earnings']);
  }

  support() {
    this.navCtrl.navigateForward(['/support']);
  }

  faq() {
    this.navCtrl.navigateForward(['/faq']);
  }

  edit() {
    this.navCtrl.navigateForward(['edit-profile']);
  }

  SignOut() {
    // this.openalert=true
    localStorage.setItem('user', '');
    localStorage.setItem('token', '');
    this.navCtrl.navigateRoot(['/sign-in']);
    // this.common.presentToaster(res?.message);
  }

  SignOutpop() {
    this.openalert = true
  }

  deleteAccount() {
    this.common.showLoading();
    this.service.deleteAccount().subscribe(
      (res: any) => {
        this.common.hideLoading();
        this.common.presentToaster(res?.data?.message);
        localStorage.setItem('user', '');
        localStorage.setItem('token', '');
        this.navCtrl.navigateRoot(['/sign-up']);
        console.log(res);
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  flipCoin() {
    const flipAnimation: Animation = this.animationCtrl.create('flip-animation')
      .addElement(this.card.nativeElement)
      .duration(1000)
      .iterations(3)
      .fromTo('transform', 'rotateY(0deg)', 'rotateY(180deg)')
      .fromTo('transform', 'rotateY(-180deg)', 'rotateY(0deg)')
    flipAnimation.play();
  }
}
