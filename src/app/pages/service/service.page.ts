import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { serviceData } from 'src/app/serviceData';
import { premiumService } from 'src/app/premiumService';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import { NavController, AnimationController, Animation, IonAvatar } from '@ionic/angular';
import { Device } from '@capacitor/device';
import { contryCode } from 'src/app/contryCode';

@Component({
  selector: 'app-service',
  templateUrl: './service.page.html',
  styleUrls: ['./service.page.scss'],
})
export class ServicePage implements OnInit {
  coreService: any = [];
  premiumServiceData: any = [];
  samplaimg: any = [];
  userData: any = {};
  icon: any = ''
  routedata: any = {};
  user: any = []
  imagShow=true;
  coinanimation: any
  @ViewChild(IonAvatar, { read: ElementRef }) card: ElementRef<HTMLIonCardElement> | any;
  whatsappData: any = [];
  template: any = ''
  filterData: any = []
  selectedSubservice: any = ''
  isModal=false

  formModel: any = {
    // email: 'abcde@yopmail.com',
    // fullname: 'abcde',
    // number: 9876543211,
    // password: '123456',
    // contry: '+91'
  };
  config: any = {
    // displayFn: (item: any) => { return item.hello.world; }, //to support flexible text displaying for each item
    displayKey: "dialWithContry", //if objects array passed which key to be displayed defaults to description
    search: true, //true/false for the search functionlity defaults to false,
    height: '150px', //height of the list so that if there are more no of items it can show a scroll defaults to auto. With auto height scroll will never appear
    placeholder: 'Dial Code', // text to be displayed when no item is selected defaults to Select,
    customComparator: () => { },// a custom function using which user wants to sort the items. default is undefined and Array.sort() will be used in that case,
    limitTo: 0, // number thats limits the no of options displayed in the UI (if zero, options will not be limited)
    moreText: 'more', // text to be displayed whenmore than one items are selected like Option 1 + 5 more
    noResultsFound: 'No results found!', // text to be displayed when no items are found while searching
    searchPlaceholder: 'Search', // label thats displayed in search input,
    searchOnKey: 'dialWithContry', // key on which search should be performed this will be selective search. if undefined this will be extensive search on all keys
    clearOnSelection: false,// clears search criteria when an option is selected if set to true, default is false
    inputDirection: 'ltr', // the direction of the search input can be rtl or ltr(default)
    // selectAllLabel: 'Select all', // label that is displayed in multiple selection for select all
    enableSelectAll: false, // enable select all option to select all available items, default is false
  }
  selectedContry: any = {}
  sendotp = true;
  submitted = false;
  allContryCode: any = [];
  passwordTypeInput = 'password';
  iconpassword = 'eye-off';

  constructor(private route: ActivatedRoute,
    private common: CommonService,
    private service: ServiceService,
    private navCtrl: NavController,
    private animationCtrl: AnimationController
  ) {
    console.log(serviceData);
    this.coreService = serviceData;
    console.log(this.coreService);
    this.premiumServiceData = premiumService;
    this.route.queryParams.subscribe((res: any) => {
      this.getService(res?.id, res.index)
    });

    const user = localStorage.getItem('user')
    if (user) {
      this.user = JSON.parse(user)
    }
    console.log(contryCode);
    this.allContryCode = contryCode;
    console.log(this.allContryCode);
  }

  ngOnInit() { }

  ionViewWillEnter() {
    this.whatsappCreate()
    this.flipCoin();

    this.coinanimation = setInterval(() => {
      this.flipCoin();
    }, 6000);
  }

  ionViewWillLeave() {
    clearInterval(this.coinanimation)
  }

  selectionChanged(e: any) {
    console.log(e)
    this.selectedContry = e.value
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
      (err: any) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  async whatsapp2(form:any) {
    if (form.form.invalid) {
      this.submitted = true;
      return;
    }
    this.isModal= false;
    this.user.phone =  this.formModel.contry.dial_code +this.formModel.number.toString()
   console.log( this.formModel)
   this.whatsapp() 
  }

  async whatsapp() {

    if(!this.user.phone){
      this.isModal=true;
      return
    }

    if (!this.template) {
      this.common.presentToaster("Coming soon, stay tuned !");
      return
    }
    this.common.showLoading();
    this.common.whatsappMessage(this.whatsappData.phoneID, this.user.phone, this.template, this.whatsappData.token).subscribe(
     async (res: any) => {
       
        console.log(res);
        const info = await Device.getInfo();
        console.log(info);
        if (info.operatingSystem === 'android') {
          this.common.hideLoading();
          window.open(
            `https://api.whatsapp.com/send?phone=${this.whatsappData.number}`
          );
        } else if (info.operatingSystem === 'ios') {
          this.common.hideLoading();
          // window.location.href = `whatsapp//send?phone=${this.whatsappData.number}`;
          window.open(
            `https://wa.me/${this.whatsappData.number}`,
          );
        } else {
          this.common.hideLoading();
        window.open(`https://wa.me/${this.whatsappData.number}`)
        }
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  getService(type: any, index: any) {
    this.common.showLoading();
    this.service.getServiceById(type).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        if (index) {
          this.userData = res.subservice[index];
        } else {
          this.userData = res;
        }
        this.template = res.whatsapp_msg
        this.icon = res.icon
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  goBack() {
    this.imagShow=false
    this.userData = {}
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
