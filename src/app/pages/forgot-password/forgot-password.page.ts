import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import { contryCode } from 'src/app/contryCode';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.page.html',
  styleUrls: ['./forgot-password.page.scss'],
})
export class ForgotPasswordPage implements OnInit {
  formModel: any = {
    otp: null
  };
  sendotp = false;
  submitted = false;
  passfield = false;
  allContryCode: any = [];
  passwordTypeInput = 'password';
  iconpassword = 'eye-off';
  passwordTypeInput2 = 'password';
  iconpassword2 = 'eye-off';
  selectedContry: any = {}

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
    private service: ServiceService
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

  signUpPage() {
    this.navCtrl.navigateForward(['/sign-in']);
  }

  togglePasswordMode() {
    this.passwordTypeInput = this.passwordTypeInput === 'text' ? 'password' : 'text';
    this.iconpassword = this.iconpassword === 'eye-off' ? 'eye' : 'eye-off';
  }

  togglePasswordMode2() {
    this.passwordTypeInput2 = this.passwordTypeInput2 === 'text' ? 'password' : 'text';
    this.iconpassword2 = this.iconpassword2 === 'eye-off' ? 'eye' : 'eye-off';
  }

  send(form: any) {
    if (form.form.invalid) {
      this.submitted = true;
      // this.common.presentToaster("All fields are required");
      return;
    }

    if (this.formModel?.number.toString().length !== 10) {
      console.log('invaild');
      this.common.presentToaster('Invalid phone number');
      return;
    }

    let isvalied: any = true
    this.common.checkOtpStatus(true, this.formModel.contry + this.formModel.number, 3).then(res => {
      console.log(res, typeof res)
      isvalied = res
      console.log(isvalied, typeof isvalied)
      if (!isvalied) {
        this.common.presentToaster('OTP limit exceeded for 24 hours. Please wait or contact support for assistance.');
        return
      }

      const data = {
        phone: this.formModel.contry.dial_code + this.formModel.number,
        // email:this.formModel.email,
        // fullName:this.formModel.fullname,
        // password:this.formModel.password,
        // type:'USER',
        // otp:this.formModel.otp
      };
      this.common.showLoading();
      this.service.sendOTP(data).subscribe(
        (response: any) => {
          this.common.hideLoading();
          console.log(response);
          if (response.success) {
            this.common.checkOtpStatus(false, this.formModel.contry.dial_code + this.formModel.number, 3)
            this.sendotp = true;
            this.passfield = true;
          }
          // this.navCtrl.navigateRoot(['sign-in'])
        },
        (error: any) => {
          console.log(error);
          this.common.hideLoading();
          this.common.presentToaster(error?.error?.message);
        }
      );
    })
  }

  submit(form: any) {
    if (form.form.invalid) {
      this.submitted = true;
      // this.common.presentToaster("All fields are required");
      return;
    }
    if (this.formModel.password !== this.formModel.cnfpassword) {
      console.log('invaild');
      this.common.presentToaster("Comfirm password don't match with password");
      return;
    }
    console.log(this.formModel);
    const data = {
      otp: this.formModel.otp,
      password: this.formModel.cnfpassword,
      // phone: '911234567890',
      phone: this.formModel.contry.dial_code + this.formModel.number,
      // email: this.formModel.email,
      // fullName: this.formModel.fullname,
      // type: 'USER',
    };
    this.common.showLoading();
    this.service.forgottpassword(data).subscribe((response: any) => {
      this.common.hideLoading();
      console.log(response)
      if (response.success) {
        this.common.presentToaster(response?.message);
        this.sendotp = true
        this.navCtrl.navigateRoot(['/sign-in'])
      }
    }, (error: any) => {
      console.log(error)
      this.common.hideLoading();
      this.common.presentToaster(error?.error?.message);
    })
  }



  selectionChanged(e: any) {
    console.log(e)
    this.selectedContry = e.value
  }
}
