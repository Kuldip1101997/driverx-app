import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { AnimationController, NavController, Animation, IonAvatar } from '@ionic/angular';
import { serviceData } from 'src/app/serviceData';
import { premiumService } from 'src/app/premiumService';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import { EventService } from 'src/app/event.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements OnInit {
  coreService: any = [];
  premiumServiceData: any = [];
  mainCoreData: any = []
  mainPremiumData: any = []
  // searchService:any
  Services: any = [];
  user: any = []
  coinanimation: any
  @ViewChild(IonAvatar, { read: ElementRef }) card: ElementRef<HTMLIonCardElement> | any;

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private animationCtrl: AnimationController,
    private events: EventService
  ) {
    // console.log(serviceData);
    // this.coreService = serviceData;
    // console.log(this.coreService);
    // this.premiumServiceData = premiumService;

    this.events.subscribe('user', (data: any) => {
      const user = localStorage.getItem('user')
      if (user) {
        this.user = JSON.parse(user)
        console.log('home=========>', this.user)
      }
    });
  }

  ngOnInit() {
  }

  ionViewWillEnter() {
    const user = localStorage.getItem('user')
    if (user) {
      this.user = JSON.parse(user)
    }
    this.getService('core');
    this.getService('premium');
    this.flipCoin();

    this.coinanimation = setInterval(() => {
      this.flipCoin();
    }, 6000);
  }

  ionViewWillLeave() {
    clearInterval(this.coinanimation)
  }

  searchEventFired(event: any) {
    console.log(event)
    this.coreService.forEach((element: any) => {
      if (element.title.toLowerCase().includes(event.target.value.toLowerCase())) {
        element.isSerch = 'blur(0px)'
      } else if (element?.subservice?.length > 0) {
        let s = 0
        element?.subservice.forEach((ele: any) => {
          if (ele.subtitle.toLowerCase().includes(event.target.value.toLowerCase())) {
            s = s + 1
          }
        });

        if (s > 0) {
          element.isSerch = 'blur(0px)'
        } else {
          element.isSerch = 'blur(5px)'
        }
      } else {
        element.isSerch = 'blur(5px)'
      }
    });
    const isInc = this.coreService.filter((f: any) => f.title.toLowerCase().includes(event.target.value.toLowerCase()))
    console.log(isInc)
    if (isInc.length === 0) {
      const general = this.coreService.find((f: any) => f.title.toLowerCase().includes('general'))
      general.isSerch = 'blur(0px)'
    } else if (event.target.value.length > 0) {
      if(!('general').includes(event.target.value.toLowerCase())){
 const general = this.coreService.find((f: any) => f.title.toLowerCase().includes('general'))
      general.isSerch = 'blur(5px)'
      }
    }

    this.premiumServiceData.forEach((element: any) => {
      if (element.title.toLowerCase().includes(event.target.value.toLowerCase())) {
        element.isSerch = 'blur(0px)'
      } else if (element?.subservice?.length > 0) {
        let s = 0
        element?.subservice.forEach((ele: any) => {
          if (ele.subtitle.toLowerCase().includes(event.target.value.toLowerCase())) {
            s = s + 1
          }
        });

        if (s > 0) {
          element.isSerch = 'blur(0px)'
        } else {
          element.isSerch = 'blur(5px)'
        }
      } else {
        element.isSerch = 'blur(5px)'
      }
    });


    // this.premiumServiceData = searchService2;
    // const searchService = this.mainCoreData.filter((item: any) => item.title.toLowerCase().includes(event.target.value.toLowerCase()))
    // const searchService2 = this.mainPremiumData.filter((item: any) => item.title.toLowerCase().includes(event.target.value.toLowerCase()))
    // this.premiumServiceData = searchService2;
    // this.coreService = searchService;
  }

  servicepage(item: any) {
    console.log(item)
    // if (!item.subservice || item?.subservice?.length === 0) {
    this.navCtrl.navigateForward(['service'], { queryParams: { id: item._id } })
    // } else {
    //   this.navCtrl.navigateForward(['padi'], { queryParams: { id: item._id } })

    // }

  }

  rout() {
    // console.log('clicked')
    this.navCtrl.navigateForward(['/edit-profile']);
  }

  getService(type: any) {
    this.common.showLoading();
    this.service.getalldata(type).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.Services = res;
        if (type === 'core') {
          this.mainCoreData = res;
          this.coreService = res;
        } else {
          this.mainPremiumData = res;
          this.premiumServiceData = res;
        }

      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  // getImage(name:any){
  //   switch(name) {
  //     case x:
  //       // code block
  //       break;
  //     case y:
  //       // code block
  //       break;
  //     default:
  //       // code block
  //   }
  // }

  flipCoin() {
    const flipAnimation: Animation = this.animationCtrl.create('flip-animation')
      .addElement(this.card.nativeElement)
      .duration(1000)
      .iterations(3)
      .fromTo('transform', 'rotateY(0deg)', 'rotateY(180deg)')
      .fromTo('transform', 'rotateY(-180deg)', 'rotateY(0deg)')
    // .fromTo('transform', 'rotateY(-180deg)', 'rotateY(-90deg)')
    // .fromTo('transform', 'rotateY(-90deg)', 'rotateY(0deg)');


    // if (this.flipState === 'front') {
    //   this.flipState = 'back';
    // } else {
    //   this.flipState = 'front';
    // }

    flipAnimation.play();
  }
}
