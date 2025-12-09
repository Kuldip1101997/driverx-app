import { Component } from '@angular/core';
import { Platform } from '@ionic/angular';
import OneSignal from 'onesignal-cordova-plugin';
import { Injectable, EventEmitter } from "@angular/core";
import { initializeApp } from "firebase/app";
import { environment } from 'src/environments/environment.prod';
// import { getAnalytics } from "firebase/analytics";

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {

  constructor(
    platform: Platform
  ) {
    platform.ready().then(() => {
      const app = initializeApp(environment.firebaseConfig);
      console.log(app)
      // const analytics = getAnalytics(app);
      this.OneSignalInit();
    });
  }

  OneSignalInit() {
    OneSignal.initialize('4725ba3d-9fd7-4f4c-a241-326d753a4ffd');
    OneSignal.Notifications.requestPermission(true)
    // OneSignal.setNotificationOpenedHandler(function (jsonData) {
    //   console.log('notificationOpenedCallback: ' + JSON.stringify(jsonData));
    // });

    // OneSignal.promptForPushNotificationsWithUserResponse(function (accepted) {
    //   console.log("User accepted notifications: " + accepted);
    // });
  }

}
