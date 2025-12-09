import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController, AnimationController, Animation, IonAvatar } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  selector: 'app-padi',
  templateUrl: './padi.page.html',
  styleUrls: ['./padi.page.scss'],
})
export class PadiPage implements OnInit {
  selectedIndex: any = 0
  userData: any = {};
  mainData: any = []
  filterData: any = []
  user: any = []
  coinanimation: any
  @ViewChild(IonAvatar, { read: ElementRef }) card: ElementRef<HTMLIonCardElement> | any;
  whatsappData: any = [];
  template: any = ''

  constructor(private route: ActivatedRoute,
    private common: CommonService,
    private service: ServiceService,
    private navCtrl: NavController,
    private animationCtrl: AnimationController
  ) {
    this.route.queryParams.subscribe((res: any) => {
      this.getService(res?.id)
    });

    const user = localStorage.getItem('user')
    if (user) {
      this.user = JSON.parse(user)
    }
  }


  ngOnInit() {
  }

  ionViewWillEnter() {
    this.flipCoin();
    this.whatsappCreate()
    this.coinanimation = setInterval(() => {
      this.flipCoin();
    }, 6000);
  }

  ionViewWillLeave() {
    clearInterval(this.coinanimation)
  }
  whatsappCreate() {
    this.common.showLoading();
    this.service.whatsappCreate().subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        if (res.success) {
          this.whatsappData = res?.data[0]
        }
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  whatsapp() {
    if (!this.template) {
      this.common.presentToaster("Coming soon, stay tuned !");
      return
    }
    this.common.showLoading();
    this.common.whatsappMessage(this.whatsappData.phoneID, this.user.phone, this.template, this.whatsappData.token).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        window.open(`https://api.whatsapp.com/send?phone=${this.whatsappData.number}`)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  searchEventFired(event: any) {
    console.log(event)
    this.filterData = this.mainData.filter((item: any) => item.subtitle.toLowerCase().includes(event.target.value.toLowerCase()))
  }

  getService(type: any) {
    this.common.showLoading();
    this.service.getServiceById(type).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.userData = res;
        this.filterData = res.subservice;
        this.mainData = res.subservice;
        this.template = res.whatsapp_msg
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  continue(index: any) {
    this.navCtrl.navigateForward(['service'], { queryParams: { id: this.userData._id, index } })
  }

  goBack() {
    this.navCtrl.back();
  }

  editProfilePage() {
    this.navCtrl.navigateForward(['/edit-profile']);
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
