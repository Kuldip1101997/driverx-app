import { Component, ElementRef, EventEmitter, OnInit, ViewChild } from '@angular/core';
import { AnimationController, IonAvatar, NavController, Animation } from '@ionic/angular';
import { contryCode } from 'src/app/contryCode';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import { Camera, CameraResultType } from '@capacitor/camera';
import { EventService } from 'src/app/event.service';
import { FileOpener, FileOpenerOptions } from '@capacitor-community/file-opener';

@Component({
  selector: 'app-edit-profile',
  templateUrl: './edit-profile.page.html',
  styleUrls: ['./edit-profile.page.scss'],
})
export class EditProfilePage implements OnInit {
  ee: EventEmitter<any> = new EventEmitter<any>();
  formModel: any = {};
  allContryCode: any = [];
  submitted = false;
  verified = false;
  imageData: any = {
    image: '',
  };
  isEdit: any = false
  coinanimation: any
  @ViewChild(IonAvatar, { read: ElementRef }) card: ElementRef<HTMLIonCardElement> | any;
  selectedContry: any = {}
  fullProfileData: any = {}

  config: any = {
    // displayFn: (item: any) => { return item.hello.world; }, //to support flexible text displaying for each item
    displayKey: "dialWithContry", //if objects array passed which key to be displayed defaults to description
    search: true, //true/false for the search functionlity defaults to false,
    height: '200px', //height of the list so that if there are more no of items it can show a scroll defaults to auto. With auto height scroll will never appear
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

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private animationCtrl: AnimationController,
    private events: EventService
  ) {
    console.log(contryCode);
    this.allContryCode = contryCode;
    console.log(this.allContryCode);
  }

  ngOnInit() { }

  contryList(e: any) {
    this.selectedContry = e
    console.log(e)
  }

  ionViewWillEnter() {
    this.getprofiledata();

    this.flipCoin();
    this.coinanimation = setInterval(() => {
      this.flipCoin();
    }, 6000);
  }

  ionViewWillLeave() {
    clearInterval(this.coinanimation)
  }

  takePicture = async () => {
    const image: any = await Camera.getPhoto({
      quality: 50,
      allowEditing: false,
      resultType: CameraResultType.Uri,
      // source: CameraSource.Prompt,
    });

    console.log(image);
    const response = await fetch(image.webPath);
    const blob = await response.blob();
    console.log(blob);
    // Convert the captured image to Base64
    const name = `${new Date().getTime()}.png`;

    // this.common.showLoading();
    const reader: any = new FileReader();
    reader.onloadend = () => {
      const base64Data = reader.result.split(',')[1];
      this.imageData = {
        blob,
        name,
        image: 'data:image/jpeg;base64,' + base64Data,
      };
      console.log(this.imageData.image);
      // this.imagesSource = 'data:image/jpeg;base64,' + base64Data;
      // Now, you have the base64Data.
    };
    reader.readAsDataURL(blob);
  };

  getprofiledata() {
    this.common.showLoading();
    this.service.getProfile().subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        console.log(res.data.fullName);

        this.formModel = {
          email: res?.data?.email,
          fullname: res?.data?.fullName,
          number: res?.data?.code?.phone,
          contry: this.allContryCode.find((f: any) => f?.dial_code === res?.data?.code?.code),
          nationality: res?.data?.code?.nationality,
        };

        this.fullProfileData = res?.data

        this.imageData.image = res?.data?.profile || '../../../assets/images/profile-default.png';
        localStorage.setItem('user', JSON.stringify(res.data));
        this.events.publish('user', JSON.stringify(res.data))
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
  update(form: any) {
    console.log('clicked');
    if (form.form.invalid) {
      this.submitted = true;
      return;
    }
    const data = {
      email: this.formModel.email,
      fullName: this.formModel.fullname,
      phone: this.formModel.contry.dial_code + this.formModel.number,
      // password: this.formModel.password,
      // type: 'USER',
      // otp: this.formModel.otp,
      code: {
        code: this.formModel.contry.dial_code,
        phone: this.formModel.number,
        nationality: this.formModel.nationality,
      },
      profile: this.imageData.image,
    };
    this.common.showLoading();
    this.service.updateProfile(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        this.submitted = false;
        console.log(res);
        if (res.status === true) {

          if (res?.data?.otp === true) {
            this.verified = true;
            this.common.presentToaster(res.data.message);
          } else {
            this.isEdit = false
            this.getprofiledata();
            this.common.presentToaster('Profile updated successfully');
          }

        }
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.data?.message);
      }
    );
  }
  Verify(form: any) {
    console.log('clicked');
    if (form.form.invalid) {
      this.submitted = true;
      return;
    }
    const data = {
      email: this.formModel.email,
      fullName: this.formModel.fullname,
      phone: this.formModel.contry.dial_code + this.formModel.number,
      // password: this.formModel.password,
      // type: 'USER',
      otp: this.formModel.otp,
      code: {
        code: this.formModel.contry.dial_code,
        phone: this.formModel.number,
        nationality: this.formModel.nationality,
      },
      profile: this.imageData.image,
    };
    this.common.showLoading();
    this.service.updateProfile(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        if (res.status === true) {
          this.isEdit = false
          this.verified = false;
          this.formModel.otp = '';
          this.getprofiledata();
          if (res?.data?.otp === true) {
            this.verified = true;
          }
          this.common.presentToaster('OTP verified successfully!');
        }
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


  selectionChanged(e: any) {
    console.log(e)
    this.selectedContry = e.value
  }

  async openPdf(url: any, title?: any) {

    // console.log(url)
    // const fileOpenerOptions: FileOpenerOptions = {
    //   filePath: url,
    //   contentType: 'application/pdf',
    //   openWithDefault: true,
    // };
    // await FileOpener.open(fileOpenerOptions);
    window.open(url, '_blank')

    // await PDFViewer.open({
    //   url,  // Replace with your PDF URL
    //   // title,
    // });
  }
}
