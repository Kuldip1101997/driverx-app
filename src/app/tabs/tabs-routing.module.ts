import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'home',
        loadChildren: () => import('../pages/home/home.module').then(m => m.HomePageModule)
      },
      {
        path: 'account',
        loadChildren: () => import('../pages/account/account.module').then(m => m.AccountPageModule)
      },
      {
        path: 'notification',
        loadChildren: () => import('../pages/notification/notification.module').then(m => m.NotificationPageModule)
      },
      {
        path: 'how-it-works',
        loadChildren: () => import('../pages/how-it-works/how-it-works.module').then(m => m.HowItWorksPageModule)
      },
      {
        path: 'privacy-policies',
        loadChildren: () => import('../pages/privacy-policies/privacy-policies.module').then(m => m.PrivacyPoliciesPageModule)
      },
      {
        path: 'terms-and-conditions',
        loadChildren: () => import('../pages/terms-and-conditions/terms-and-conditions.module').then(m => m.TermsAndConditionsPageModule)
      },
      {
        path: 'payment',
        loadChildren: () => import('../pages/payment/payment.module').then(m => m.PaymentPageModule)
      },
      {
        path: 'myservices',
        loadChildren: () => import('../pages/myservices/myservices.module').then(m => m.MyservicesPageModule)
      },
      {
        path: '',
        redirectTo: '/tabs/tab1',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '',
    redirectTo: '/tabs/tab1',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
})
export class TabsPageRoutingModule { }
