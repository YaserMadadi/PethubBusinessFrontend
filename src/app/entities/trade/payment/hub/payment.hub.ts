

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { Payment, PaymentService } from '..';
import { PaymentEditUI } from '../edit/payment.edit'
import { PaymentDeleteUI } from '../delete/payment.delete'
import { Invoice } from '../../invoice';
import { PaymentStatus } from '../../paymentStatus';
import { PaymentType } from '../../paymentType';
import { Refund } from '../../refund';
import { RefundEditUI } from '../../refund/edit/refund.edit';



@Component({
  selector: 'trade-payment-index',
  templateUrl: './payment.hub.html',
  styleUrls: ['./payment.hub.scss'],
  providers: [PaymentService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    PaymentEditUI,
    PaymentDeleteUI,
    LookupComponent,
		RefundEditUI,
  ]
})
export class PaymentHubUI extends HubUI<Payment> implements IHubUI<Payment> {

  constructor(public override service: PaymentService = inject(PaymentService)) {
    super(service);
    this.invoiceLinker = new ForeignkeyLinker<Invoice>(this.service.invoiceService, true);
		this.paymentStatusLinker = new ForeignkeyLinker<PaymentStatus>(this.service.paymentStatusService, true);
		this.paymentTypeLinker = new ForeignkeyLinker<PaymentType>(this.service.paymentTypeService, true);

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  بازپرداخت', () => this.onAddRefund()),];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  فاکتور', () => this.navigateToUrl('/trade/invoice')),
			new DropdownMenuItem('مدیریت  وضعیت پرداخت', () => this.navigateToUrl('/trade/paymentStatus')),
			new DropdownMenuItem('مدیریت  نوع پرداخت', () => this.navigateToUrl('/trade/paymentType')),
		];
  }

  public invoiceLinker: ForeignkeyLinker<Invoice>;

	public paymentStatusLinker: ForeignkeyLinker<PaymentStatus>;

	public paymentTypeLinker: ForeignkeyLinker<PaymentType>;

  
  @ViewChild('refundEditUI')
  public refundEditUI!: RefundEditUI;

  onAddRefund() {
    let refund = new Refund();
    refund.payment = this.currentInstance;
    this.refundEditUI.Show(refund);
  }


}
