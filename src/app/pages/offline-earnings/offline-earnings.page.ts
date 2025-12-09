import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { AnimationController, IonAvatar, NavController, Animation } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  selector: 'app-offline-earnings',
  templateUrl: './offline-earnings.page.html',
  styleUrls: ['./offline-earnings.page.scss'],
})
export class OfflineEarningsPage implements OnInit {
  isEdit: any = false
  imageData: any = {
    image: '',
  };
  formModel: any = {
    profession: '',
    experience: {
      year: 0,
      months: 0
    },
    skills: [],
    cv: "",
    learning_modules: "",
  };
  verified = false;
  selectedContry: any = {}
  allContryCode: any = [];
  user: any = [];
  coinanimation: any
  @ViewChild(IonAvatar, { read: ElementRef }) card: ElementRef<HTMLIonCardElement> | any;
  professionData: any = [];
  skillsData: any = [];
  submitted: any = false;
  whatsappData: any = [];
  fileType: any = ''

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private animationCtrl: AnimationController,
  ) {
    const user = localStorage.getItem('user')
    if (user) {
      this.user = JSON.parse(user)
      console.log(this.user)
    }
  }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.whatsappCreate()
    this.getStaticData()
    this.getOfflineEarnByUser()
    this.flipCoin();
    this.coinanimation = setInterval(() => {
      this.flipCoin();
    }, 6000);
  }


  whatsapp() {
    this.common.showLoading();
    this.common.whatsappMessage(this.whatsappData.phoneID, this.user.phone, 'offline_earning', this.whatsappData.token).subscribe(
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

  getOfflineEarnByUser() {
    this.common.showLoading();
    this.service.getOfflineEarnByUser().subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        if (res) {
          this.formModel = { ...res, profession: { name: res.profession } }
        }
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  submit(submitsForm: any) {
    console.log(this.formModel)
    if (!this.formModel.profession.name) {
      this.common.presentToaster("My Profession is required");
      return
    }
    if (this.formModel.experience.year === 0 && this.formModel.experience.months === 0) {
      this.common.presentToaster("Experience is required");
      return
    }
    if (this.formModel.skills?.length === 0) {
      this.common.presentToaster("Skills is required");
      return
    }
    if (!this.formModel.cv) {
      this.common.presentToaster("CV is required");
      return
    }
    // if (!this.formModel.learning_modules) {
    //   this.common.presentToaster("Learning modules is required");
    //   return
    // }
    // if (submitsForm?.form?.invalid) {
    //   console.log(submitsForm?.form?.invalid)
    //   this.submitted = true
    //   this.common.presentToaster("All fields are required");
    //   return
    // }
    console.log(submitsForm)
    // return
    console.log(this.formModel)
    this.formModel.profession = this.formModel.profession.name
    this.common.showLoading();
    this.service.postOfflineEarn(this.formModel).subscribe(
      (response: any) => {
        this.common.hideLoading();
        console.log(response);
        this.common.presentToaster('Offline Earnings account created successfully');
        this.formModel.profession={name : this.formModel.profession}
        // if (response.success) {
        //   // this.getOfflineEarnByUser()
        // }
      },
      (error: any) => {
        console.log(error);
        this.common.hideLoading();
        this.common.presentToaster(error?.error?.message);
      }
    );
  }

  update(submits: any) {
    // if (submits.form.invalid) {
    //   this.submitted = true
    //   return
    // }
    if (!this.formModel.profession.name) {
      this.common.presentToaster("My Profession is required");
      return
    }
    if (this.formModel.experience.year === 0 && this.formModel.experience.months === 0) {
      this.common.presentToaster("Experience is required");
      return
    }
    if (this.formModel.skills?.length === 0) {
      this.common.presentToaster("Skills is required");
      return
    }
    if (!this.formModel.cv) {
      this.common.presentToaster("Cv is required");
      return
    }
    // if (!this.formModel.learning_modules) {
    //   this.common.presentToaster("Learning modules is required");
    //   return
    // }
    console.log(this.formModel)
    this.formModel.profession = this.formModel.profession.name
    this.common.showLoading();
    this.service.updateOfflineEarn(this.formModel).subscribe(
      (response: any) => {
        this.common.hideLoading();
        console.log(response);
        this.common.presentToaster('Offline Earnings account updated successfully');
        this.formModel.profession={name : this.formModel.profession}
        // this.formModel = { ...res, profession: { name: res.profession } }
        // if (response.success) {
        //   // this.getOfflineEarnByUser()
        // }
      },
      (error: any) => {
        console.log(error);
        this.common.hideLoading();
        this.common.presentToaster(error?.error?.message);
      }
    );
  }

  handleImageChange(event: any, type: any) {
    console.log(event)
    const file = event.target.files[0];
    const data = new FormData()
    data.append('file', file)
    this.common.showLoading();
    this.service.fileupload(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.formModel[this.fileType] = res.data.file
        console.log(this.formModel)
        this.common.presentToaster(res?.data?.message);
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
    const reader = new FileReader();
  };

  getStaticData() {
    this.common.showLoading();
    this.service.getStaticData().subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.professionData = res?.data?.profession
        this.skillsData = res?.data?.skills
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }


  years(type: any) {
    if (type === 'plus') {
      if (this.formModel.experience.year - 25) {
        this.formModel.experience.year = this.formModel.experience.year + 1
      }
    }
    else {
      if (this.formModel.experience.year > 0) {
        this.formModel.experience.year = this.formModel.experience.year - 1
      }
    }
    console.log(this.formModel.experience.year)
  }

  month(type: any) {
    if (type === 'plus') {
      if (this.formModel.experience.months - 11) {
        this.formModel.experience.months = this.formModel.experience.months + 1
      }
    }
    else {
      if (this.formModel.experience.months > 0) {
        this.formModel.experience.months = this.formModel.experience.months - 1
      }
    }
    console.log(this.formModel.experience.months)
  }


  goBack() {
    this.navCtrl.back();
  }

  professionconfig: any = {
    // displayFn: (item: any) => { return item.hello.world; }, //to support flexible text displaying for each item
    displayKey: "name", //if objects array passed which key to be displayed defaults to description
    search: true, //true/false for the search functionlity defaults to false,
    height: '200px', //height of the list so that if there are more no of items it can show a scroll defaults to auto. With auto height scroll will never appear
    placeholder: 'Profession', // text to be displayed when no item is selected defaults to Select,
    customComparator: () => { },// a custom function using which user wants to sort the items. default is undefined and Array.sort() will be used in that case,
    limitTo: 0, // number thats limits the no of options displayed in the UI (if zero, options will not be limited)
    moreText: 'more', // text to be displayed whenmore than one items are selected like Option 1 + 5 more
    noResultsFound: 'No results found!', // text to be displayed when no items are found while searching
    searchPlaceholder: 'Search', // label thats displayed in search input,
    searchOnKey: 'name', // key on which search should be performed this will be selective search. if undefined this will be extensive search on all keys
    clearOnSelection: false,// clears search criteria when an option is selected if set to true, default is false
    inputDirection: 'ltr', // the direction of the search input can be rtl or ltr(default)
    // selectAllLabel: 'Select all', // label that is displayed in multiple selection for select all
    enableSelectAll: false, // enable select all option to select all available items, default is false
  }

  skillsconfig: any = {
    // displayFn: (item: any) => { return item.hello.world; }, //to support flexible text displaying for each item
    displayKey: "name", //if objects array passed which key to be displayed defaults to description
    search: true, //true/false for the search functionlity defaults to false,
    height: '200px', //height of the list so that if there are more no of items it can show a scroll defaults to auto. With auto height scroll will never appear
    placeholder: 'Skills', // text to be displayed when no item is selected defaults to Select,
    customComparator: () => { },// a custom function using which user wants to sort the items. default is undefined and Array.sort() will be used in that case,
    limitTo: 0, // number thats limits the no of options displayed in the UI (if zero, options will not be limited)
    moreText: 'more', // text to be displayed whenmore than one items are selected like Option 1 + 5 more
    noResultsFound: 'No results found!', // text to be displayed when no items are found while searching
    searchPlaceholder: 'Search', // label thats displayed in search input,
    searchOnKey: 'name', // key on which search should be performed this will be selective search. if undefined this will be extensive search on all keys
    clearOnSelection: false,// clears search criteria when an option is selected if set to true, default is false
    inputDirection: 'ltr', // the direction of the search input can be rtl or ltr(default)
    // selectAllLabel: 'Select all', // label that is displayed in multiple selection for select all
    enableSelectAll: false, // enable select all option to select all available items, default is false
  }

  selectionChanged(e: any) {
    console.log(e)
    this.selectedContry = e.value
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
