
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Payment, PaymentServiceCollection } from '../../payment';
import { Refund, RefundBuilder } from '../../refund';
import { RefundEditUI } from '../../refund/edit/refund.edit'
import { RefundDeleteUI } from '../../refund/delete/refund.delete'
import { PaymentStatus, PaymentStatusService } from '../../paymentStatus';



@Component({
  selector: 'trade-payment-refund-detail',
  templateUrl: './payment-refund.detail.html',
  styleUrls: ['./payment-refund.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    LookupComponent,
    RefundEditUI,        
    RefundDeleteUI,
  ]
}) 
export class Payment_Refund_DetailUI extends DetailUI<Payment, Refund> {

  constructor(private serviceCollection: PaymentServiceCollection = inject(PaymentServiceCollection)) {
    super(serviceCollection.CollectionOfRefund.bind(serviceCollection), inject(RefundBuilder));
    this.currentInstance = new Refund();
  }

  @Input()
  public set payment(value: Payment) {
    this.masterInstance = { ...value };
    //this.currentInstance.payment = { ...value };
    this.sourceInstance.payment = { ...value };
  }

  public paymentStatusLinker: ForeignkeyLinker<PaymentStatus> = new ForeignkeyLinker<PaymentStatus>(inject(PaymentStatusService), true);

}
