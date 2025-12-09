import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.page.html',
  styleUrls: ['./sign-in.page.scss'],
})
export class SignInPage implements OnInit {
  formModel: any = {}
  submitted = false
  secure = true
  // valide=false
  // validp=false
  passwordTypeInput = 'password';
  iconpassword = 'eye-off';
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
  ) { }

  ngOnInit() {
  }

  togglePasswordMode() {
    this.passwordTypeInput = this.passwordTypeInput === 'text' ? 'password' : 'text';
    this.iconpassword = this.iconpassword === 'eye-off' ? 'eye' : 'eye-off';
  }

  signUpPage() {
    this.navCtrl.navigateForward(['/sign-up']);
  }

  forgotPasswordPage() {
    this.navCtrl.navigateForward(['/forgot-password']);
  }
  // searchEventFirede(){
  //   this.valide=false
  // }
  // searchEventFiredp(){
  //   this.validp=false
  // }

  homePage(form: any) {
    // this.navCtrl.navigateForward(['/tabs/home']);
    if (form.form.invalid) {
      this.submitted = true
      // this.valide=true
      // this.validp=true
      // this.common.presentToaster("All fields are required");
      return
    }
    console.log(this.formModel)
    const data = {
      email: this.formModel.email,
      password: this.formModel.password,
    }
    this.common.showLoading();
    this.service.login(data).subscribe((response: any) => {
      this.common.hideLoading();
      console.log(response)

      if (response.status === true) {
        // this.valide=false
        // this.validp=false
        this.formModel = {
          email: '',
          password: '',
        };
        localStorage.setItem('user', JSON.stringify(response?.data));
        localStorage.setItem('token', response?.data?.token);
        // this.common.presentToaster(res?.message);
        this.navCtrl.navigateRoot(['tabs/home']);
      }
      // this.navCtrl.navigateRoot(['tabs/home'])
    }, (error: any) => {
      // this.valide=false
      // this.validp=false
      console.log(error)
      this.common.hideLoading();
      this.common.presentToaster(error?.error?.message);
    })
  }
}
