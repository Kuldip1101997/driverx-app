import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import * as moment from 'moment';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import { socket } from 'src/app/utils';

@Component({
  selector: 'app-support',
  templateUrl: './support.page.html',
  styleUrls: ['./support.page.scss'],
})
export class SupportPage implements OnInit {
  textHere: any = ''
  user: any = []
  allMessage: any = []
  supportData: any = []
  moment: any = moment
  constructor(
    private navCtrl: NavController,
    private service: ServiceService,
    private common: CommonService,
  ) {
    const user = localStorage.getItem('user')
    if (user) {
      this.user = JSON.parse(user)
    }
    console.log(this.user)

    socket.on('error', (error: any) => {
      console.error('Socket.io Error:', error);
    });

    socket.on('messages', (message: any) => {
      console.log(message)
      if (message.length > 0) {
        this.allMessage = message;
      }
    });
    socket.on('updateConnection', (message: any) => {
      // console.log(message)
      // setMessages(message);
      this.getSupport(false);
    });

    socket.on('allmessages', (message: any) => {
      console.log('mymessage==========>', message[0]);
      // if (message[0].support_user === `6544ccf960fe2c0d7fe3d23a${user._id}`) {
      this.allMessage = message;
      // }
    });
  }

  ngOnInit() {
    socket.on('connect', () => {
      socket.emit('join', `${this.user._id}admin`);
      console.log('hguguug', socket.id);
    });
  }

  ionViewWillEnter() {
    this.getSupport(true)
  }

  ionViewWillLeave() {
    socket.off('join', () => { });
    socket.off('messages');
    socket.off('updateConnection');
    socket.off('allmessages');
    socket.on('disconnect', () => {
      console.log('Disconnected from server');
    });
  }

  satisfied(type: any, message: any) {
    const payloads = {
      type,
      support_id: `${this.user._id}admin`,
      receiver: '6544ccf960fe2c0d7fe3d23a',
      message,
      sender: this.user._id,
      connection: this.supportData._id,
      key: 'adminSocket',
    };
    console.log(payloads);
    socket.emit('satisfied', payloads);
    // setNewMessage('');
  };


  createChat() {
    const payloads = {
      receiver: '6544ccf960fe2c0d7fe3d23a',
      message: this.textHere,
      sender: this.user._id,
      support_id: `${this.user._id}admin`,
      connection: this.supportData._id,
      key: 'adminSocket',
      userId: this.user._id,
    };
    console.log(payloads);
    socket.emit('createSupportMessage', payloads);
    this.textHere = ''
  };

  goBack() {
    this.navCtrl.back();
  }

  send() {
    console.log(this.textHere)
  }

  getChat() {
    const payloads = {
      support_id: `${this.user._id}admin`,
    };
    socket.emit('getsupportMessages', payloads);
  };

  getSupport(type: any) {
    this.common.showLoading();

    const data = {
      support_id: `${this.user._id}admin`,
      userId: this.user._id,
    };

    this.service.createSupport(data).subscribe(
      (res: any) => {

        console.log(res);
        this.common.hideLoading();
        this.supportData = res.data;

        if (type && this.user?._id) {
          socket.emit('join', `${this.user?._id}admin`);
          console.log('hguguug', socket.id);
          this.getChat();
        }

      },
      (error: any) => {
        console.log(error);
        this.common.hideLoading();
        this.common.presentToaster(error?.error?.message);
      }
    );
  }
}
