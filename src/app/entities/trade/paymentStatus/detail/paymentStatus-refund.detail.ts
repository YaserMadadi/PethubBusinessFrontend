
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { PaymentStatus, PaymentStatusServiceCollection } from '../../paymentStatus';
import { Refund, RefundBuilder } from '../../refund';
import { RefundEditUI } from '../../refund/edit/refund.edit'
import { RefundDeleteUI } from '../../refund/delete/refund.delete'
import { Payment, PaymentService } from '../../payment';



@Component({
  selector: 'trade-paymentStatus-refund-detail',
  templateUrl: './paymentStatus-refund.detail.html',
  styleUrls: ['./paymentStatus-refund.detail.scss'],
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
export class PaymentStatus_Refund_DetailUI extends DetailUI<PaymentStatus, Refund> {

  constructor(private serviceCollection: PaymentStatusServiceCollection = inject(PaymentStatusServiceCollection)) {
    super(serviceCollection.CollectionOfRefund.bind(serviceCollection), inject(RefundBuilder));
    this.currentInstance = new Refund();
  }

  @Input()
  public set paymentStatus(value: PaymentStatus) {
    this.masterInstance = { ...value };
    //this.currentInstance.paymentStatus = { ...value };
    this.sourceInstance.paymentStatus = { ...value };
  }

  public paymentLinker: ForeignkeyLinker<Payment> = new ForeignkeyLinker<Payment>(inject(PaymentService), true);

}
