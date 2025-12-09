import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { ServiceService } from 'src/app/service.service';
import { CommonService } from 'src/app/common.service';

@Component({
  selector: 'app-poll',
  templateUrl: './poll.page.html',
  styleUrls: ['./poll.page.scss'],
})
export class PollPage implements OnInit {
  showpersent = false
  percentage = 100
  percentage2 = 20
  changbtn = true
  changbtn2 = false
  Poll: any = [];
  mainePoll: any = [];
  formModel: any = {};
  handleChange: any
  submitted = false
  anslenth: any
  anspr: any
  persent: any
  localid: any = {}
  query: any = ''

  constructor(
    private navCtrl: NavController,
    private service: ServiceService,
    private common: CommonService,
  ) {
    console.log(this.formModel)
  }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.getPoll()
  }

  persentage(opt: any, answered: any) {
    const anslenth = answered.length
    const anspr = opt.pr
    // console.log('lenth',const anslenth)
    // response.options.map((item:any)=>{console.log(item.pr),const anspr=item.pr})
    // console.log('pr',const anspr)
    const persent = Math.round((anspr) / anslenth * 100)
    console.log('%', persent)
    return persent
  }

  showper(answered: any) {
    // console.log('showper',answered)
    const localuser: any = localStorage.getItem('user')
    console.log('local', JSON.parse(localuser))
    const localdata = JSON.parse(localuser)
    console.log('localdata', localdata._id)
    console.log(answered)
    const condition = answered.find((item: any) => item.user === localdata._id)
    console.log(condition)
    return condition ? true : false
  }

  getPoll() {
    this.common.showLoading();
    this.service.getallPoll().subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.Poll = res;
        this.mainePoll = res;
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  Submit(prop: any) {
    console.log('chesk id', prop)
    console.log(this.formModel)
    // if (prop.form.invalid) {
    //   this.submitted = true
    //   return
    // }
    console.log(this.formModel)
    const data = {
      ans: this.formModel.ans,
    }
    const id = prop
    this.common.showLoading();
    this.service.updatepolldata(data, id).subscribe((response: any) => {
      this.common.hideLoading();
      console.log(response)
      this.getPoll()

      // this.showpersent=true
      // this.changbtn=false
      // this.changbtn2=true
    }, (error: any) => {
      console.log(error)
      this.common.hideLoading();
      this.common.presentToaster(error?.error?.message);
    })
    this.showpersent = true
    this.changbtn = false
    this.changbtn2 = true
  }

  Submitnav() {
    this.navCtrl.navigateRoot(['padi'])
    // this.showpersent=true
  }

  goBack() {
    this.navCtrl.back();
  }

  searchPoll(e: any) {
    // console.log(e)
    this.Poll = this.mainePoll.filter((f: any) => f?.question?.toLowerCase().includes(e?.detail?.value?.toLowerCase()))
  }
}
