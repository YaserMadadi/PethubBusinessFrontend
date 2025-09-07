

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { PaymentStatus, PaymentStatusService } from '..';
import { PaymentStatusEditUI } from '../edit/paymentStatus.edit'
import { PaymentStatusDeleteUI } from '../delete/paymentStatus.delete'
import { Payment } from '../../payment';
import { PaymentEditUI } from '../../payment/edit/payment.edit';
import { Refund } from '../../refund';
import { RefundEditUI } from '../../refund/edit/refund.edit';



@Component({
  selector: 'trade-paymentStatus-index',
  templateUrl: './paymentStatus.hub.html',
  styleUrls: ['./paymentStatus.hub.scss'],
  providers: [PaymentStatusService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    PaymentStatusEditUI,
    PaymentStatusDeleteUI,
    PaymentEditUI,
		RefundEditUI,
  ]
})
export class PaymentStatusHubUI extends HubUI<PaymentStatus> implements IHubUI<PaymentStatus> {

  constructor(public override service: PaymentStatusService = inject(PaymentStatusService)) {
    super(service);
    

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  پرداخت', () => this.onAddPayment()),
			new DropdownMenuItem('افزودن  بازپرداخت', () => this.onAddRefund()),];

    this.linkedEntityItems = [
		];
  }

  

  
  @ViewChild('paymentEditUI')
  public paymentEditUI!: PaymentEditUI;

  onAddPayment() {
    let payment = new Payment();
    payment.paymentStatus = this.currentInstance;
    this.paymentEditUI.Show(payment);
  }


	
  @ViewChild('refundEditUI')
  public refundEditUI!: RefundEditUI;

  onAddRefund() {
    let refund = new Refund();
    refund.paymentStatus = this.currentInstance;
    this.refundEditUI.Show(refund);
  }


}
