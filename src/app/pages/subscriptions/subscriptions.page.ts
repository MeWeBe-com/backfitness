import { Component, OnInit } from '@angular/core';
import { CrashlyticsService } from 'src/app/providers/crashlytics.service';
import { AnalyticsService } from 'src/app/providers/analytics.service';
import { Capacitor } from '@capacitor/core';

@Component({
  selector: 'app-subscriptions',
  templateUrl: './subscriptions.page.html',
  styleUrls: ['./subscriptions.page.scss'],
})
export class SubscriptionsPage implements OnInit {

  constructor(
    public crash: CrashlyticsService,
    public analytic: AnalyticsService
  ) { }

  ngOnInit() {
  }

  async ionViewWillEnter() {

    if(Capacitor.isNativePlatform()){
      await this.analytic.setCurrentScreen('Subscription', 'SubscriptionsPage');
      await this.crash.setContext('Subscriptions Page');
    }
  }

}
