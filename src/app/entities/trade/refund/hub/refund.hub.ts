

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { Refund, RefundService } from '..';
import { RefundEditUI } from '../edit/refund.edit'
import { RefundDeleteUI } from '../delete/refund.delete'
import { Payment } from '../../payment';
import { PaymentStatus } from '../../paymentStatus';



@Component({
  selector: 'trade-refund-index',
  templateUrl: './refund.hub.html',
  styleUrls: ['./refund.hub.scss'],
  providers: [RefundService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    RefundEditUI,
    RefundDeleteUI,
    LookupComponent,
  ]
})
export class RefundHubUI extends HubUI<Refund> implements IHubUI<Refund> {

  constructor(public override service: RefundService = inject(RefundService)) {
    super(service);
    this.paymentLinker = new ForeignkeyLinker<Payment>(this.service.paymentService, true);
		this.paymentStatusLinker = new ForeignkeyLinker<PaymentStatus>(this.service.paymentStatusService, true);

    this.quickAddItems = [];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  پرداخت', () => this.navigateToUrl('/trade/payment')),
			new DropdownMenuItem('مدیریت  وضعیت پرداخت', () => this.navigateToUrl('/trade/paymentStatus')),
		];
  }

  public paymentLinker: ForeignkeyLinker<Payment>;

	public paymentStatusLinker: ForeignkeyLinker<PaymentStatus>;

  

}
