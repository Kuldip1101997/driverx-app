import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss']
})
export class TabsPage {
  currentTabs: any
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

  constructor(
    private navCtrl: NavController,
  ) { 
    const user = localStorage.getItem('user')
    if (user) {
      this.user = JSON.parse(user)
    }
  }
  onAccount(){
    if( this.user.phone){
      this.navCtrl.navigateRoot(['/tabs/account']);
    }else{
      this.navCtrl.navigateRoot(['/tabs/account']);
      // this.isAccess = true 
    }
   
  
  }

  onLogin(){
    this.navCtrl.navigateRoot(['/sign-in']);
  }


  selected(e: any) {
    console.log(e)
    this.currentTabs = e.tab
  }
  
}
