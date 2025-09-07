

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { PaymentType, PaymentTypeService } from '..';
import { PaymentTypeEditUI } from '../edit/paymentType.edit'
import { PaymentTypeDeleteUI } from '../delete/paymentType.delete'
import { Payment } from '../../payment';
import { PaymentEditUI } from '../../payment/edit/payment.edit';



@Component({
  selector: 'trade-paymentType-index',
  templateUrl: './paymentType.hub.html',
  styleUrls: ['./paymentType.hub.scss'],
  providers: [PaymentTypeService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    PaymentTypeEditUI,
    PaymentTypeDeleteUI,
    PaymentEditUI,
  ]
})
export class PaymentTypeHubUI extends HubUI<PaymentType> implements IHubUI<PaymentType> {

  constructor(public override service: PaymentTypeService = inject(PaymentTypeService)) {
    super(service);
    

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  پرداخت', () => this.onAddPayment()),];

    this.linkedEntityItems = [
		];
  }

  

  
  @ViewChild('paymentEditUI')
  public paymentEditUI!: PaymentEditUI;

  onAddPayment() {
    let payment = new Payment();
    payment.paymentType = this.currentInstance;
    this.paymentEditUI.Show(payment);
  }


}
