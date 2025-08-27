import { Injectable } from '@angular/core';
// import {
//   Glassfy,
//   GlassfyOffering,
//   GlassfyPermission,
//   GlassfySku,
//   GlassfyTransaction
// } from 'capacitor-plugin-glassfy';
import { environment } from 'src/environments/environment';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class IapService {

  constructor(public general: GeneralService) {
  }

  async initGlassfy() {
    try {
      // await Glassfy.initialize({
      //   apiKey: environment.glassfyKey,
      //   watcherMode: false
      // });

      // const permissions = await Glassfy.permissions();

      // this.handleExistingPermissions(permissions.all)
    }
    catch (e) {
      console.log(e)
    }
  }

  handleExistingPermissions(permissions: any[]) {

    for (const perm of permissions) {
      if (perm.isValid) {
        // if (perm.permissionId === 'skin_shark') {
        //   const user = this.user.getValue();
        //   user.skins.push('Shark');
        //   this.user.next(user);
        // } else if (perm.permissionId === 'skin_tiger') {
        //   const user = this.user.getValue();
        //   user.skins.push('Tiger');
        //   this.user.next(user);
        // } else if (perm.permissionId === 'pro_features') {
        //   const user = this.user.getValue();
        //   user.pro = true;
        //   this.user.next(user);
        // }
      }
    }
  }

  async getOfferings() {
    // const offerings = await Glassfy.offerings();
    // return offerings.all;
  }

  async purchase(sku: any) {
    try {
      // const transaction = await Glassfy.purchaseSku({ sku });
      // if (transaction.receiptValidated) {
      //   return this.handleSuccessfulTransactionResult(transaction, sku)
      // }
    }
    catch (e) {
      console.log(e)
    }
  }

  async handleSuccessfulTransactionResult(transaction: any, sku: any) {
    // if (transaction.productId.indexOf('yearly_subscription_540') >= 0) {
    //   return { purchasedTransaction: transaction, type: 'yearly_subscription_540' };
    // }

    // if (transaction.productId.indexOf('yearly_subscription_780') >= 0) {
    //   return { purchasedTransaction: transaction, type: 'yearly_subscription_780' };
    // }

    // if (transaction.productId.indexOf('screening_10_consumable_9.99') >= 0) {
    //   return { purchasedTransaction: transaction, type: 'screening_10_consumable' };
    // }

    // if (transaction.productId.indexOf('screening_50_consumable_49.99') >= 0) {
    //   return { purchasedTransaction: transaction, type: 'screening_50_consumable' };
    // }

    // if (transaction.productId.indexOf('screening_100_consumable_99.99') >= 0) {
    //   return { purchasedTransaction: transaction, type: 'screening_100_consumable' };
    // }
  }

  async restore() {
    // const permission = await Glassfy.restorePurchases();
    // return permission;
  }

  async permissions() {
    // const perm = await Glassfy.permissions();
    // return perm;
  }

}
