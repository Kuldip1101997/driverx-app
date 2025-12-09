import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import { contryCode } from 'src/app/contryCode';
import { contryLength } from 'src/app/countryLenght';
@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.page.html',
  styleUrls: ['./sign-up.page.scss'],
})
export class SignUpPage implements OnInit {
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
  selectedContry: any = {}
  sendotp = true;
  submitted = false;
  allContryCode: any = [];
  passwordTypeInput = 'password';
  iconpassword = 'eye-off';



  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService
  ) {
    console.log(contryCode);
    this.allContryCode = contryCode;
    console.log(this.allContryCode);
  }

  ngOnInit() {
    // this.checkLenth()
  }

  checkLenth() {
    contryCode.forEach((element: any) => {
      console.log(typeof element.phoneLength)
      // const c = contryLength.find((f: any) => f.code === element.code);
      // if (typeof element.phoneLength !== 'object') {
      //   element.phoneLength = [element.phoneLength]
      // }
      element.dialWithContry = element.dial_code + ' ' + element.name

    });
    console.log(contryCode)
  }

  contryList(e: any) {
    this.selectedContry = e
    console.log(e)
  }

  signInPage() {
    this.navCtrl.navigateForward(['/sign-in']);
  }

  togglePasswordMode() {
    this.passwordTypeInput = this.passwordTypeInput === 'text' ? 'password' : 'text';
    this.iconpassword = this.iconpassword === 'eye-off' ? 'eye' : 'eye-off';
  }

  submit(form: any) {
    if (form.form.invalid) {
      this.submitted = true;
      // this.common.presentToaster("All fields are required");
      return;
    }


    if (!this.selectedContry.phoneLength.includes(Number(this.formModel.number.toString().length))) {
      this.common.presentToaster("Invalid phone number");
      return
    }


    // if (this.formModel?.number.toString().length !== 10) {
    //   console.log('invaild');
    //   this.common.presentToaster('Invalid your phone number');
    //   return;
    // }
    let isvalied: any = true
    this.common.checkOtpStatus(true, this.formModel.contry + this.formModel.number, 3).then(res => {
      console.log(res, typeof res)
      isvalied = res
      console.log(isvalied, typeof isvalied)
      if (!isvalied) {
        this.common.presentToaster('OTP limit exceeded for 24 hours. Please wait or contact support for assistance.');
        return
      }

      this.common.showLoading();
      console.log(this.formModel);
      const data = {
        email: this.formModel.email,
        // name:this.formModel.name,
        phone: this.formModel.contry.dial_code + this.formModel.number,
        // password:this.formModel.password,
        type: 'signup',
      };
      this.service.sendOTP(data).subscribe(
        (response: any) => {
          console.log(response);
          this.common.hideLoading();
          if (response.success) {
            this.common.checkOtpStatus(false, this.formModel.contry + this.formModel.number, 3)
            this.sendotp = false;
            this.common.presentToaster(response?.message);
          }
        },
        (error: any) => {
          console.log(error);
          this.common.hideLoading();
          this.common.presentToaster(error?.error?.message);
        }
      );

    })

  }

  submitdata(form: any) {
    if (form.form.invalid) {
      this.submitted = true;
      // this.common.presentToaster("All fields are required");
      return;
    }
    // if (this.formModel.password !== this.formModel.confirm) {
    //   console.log('invaild');
    //   this.common.presentToaster("Comfirm password don't match with password");
    //   return;
    // }

    if (!this.selectedContry.phoneLength.includes(Number(this.formModel.number.toString().length))) {
      this.common.presentToaster("Invalid phone number");
      return
    }


    console.log(this.formModel);
    const data = {
      email: this.formModel.email,
      fullName: this.formModel.fullname,
      phone: this.formModel.contry.dial_code + this.formModel.number,
      password: this.formModel.password,
      type: 'USER',
      otp: this.formModel.otp,
      code: {
        code: this.formModel.contry.dial_code,
        phone: this.formModel.number,
        nationality: 'Indian'
      }
    };
    this.common.showLoading();
    this.service.signUp(data).subscribe(
      (response: any) => {
        console.log(response)
        // this.formModel = {
        //   email: '',
        //   fullName: '',
        //   phone: '',
        //   password: '',
        //   otp: '',
        // };
        this.common.hideLoading();
        if (response.success) {

          this.common.presentToaster("Congratulations! 🎉 You're now part of our community. Welcome aboard!");
          this.navCtrl.navigateRoot(['/sign-in']);
          this.sendotp = true;
        }
        console.log(response);
      },
      (error: any) => {
        console.log(error);
        this.common.hideLoading();
        this.common.presentToaster(error?.error?.message);
      }
    );
  }

  policy() {
    this.navCtrl.navigateRoot(['/privacy-policies']);
  }

  terms() {
    this.navCtrl.navigateRoot(['/terms-and-conditions']);
  }

  selectionChanged(e: any) {
    console.log(e)
    this.selectedContry = e.value
  }
}
