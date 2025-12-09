import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  selector: 'app-how-it-works',
  templateUrl: './how-it-works.page.html',
  styleUrls: ['./how-it-works.page.scss'],
})
export class HowItWorksPage implements OnInit {
  user: any = []
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
  ) {
    const user = localStorage.getItem('user')
    if (user) {
      this.user = JSON.parse(user)
    }
  }

  ngOnInit() {
  }

  goBack() {
    this.navCtrl.back();
  }

  editProfilePage() {
    this.navCtrl.navigateForward(['/edit-profile']);
  }
}
