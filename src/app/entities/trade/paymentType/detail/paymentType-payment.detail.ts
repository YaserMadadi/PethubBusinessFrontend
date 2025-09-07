
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { PaymentType, PaymentTypeServiceCollection } from '../../paymentType';
import { Payment, PaymentBuilder } from '../../payment';
import { PaymentEditUI } from '../../payment/edit/payment.edit'
import { PaymentDeleteUI } from '../../payment/delete/payment.delete'
import { Invoice, InvoiceService } from '../../invoice';
import { PaymentStatus, PaymentStatusService } from '../../paymentStatus';



@Component({
  selector: 'trade-paymentType-payment-detail',
  templateUrl: './paymentType-payment.detail.html',
  styleUrls: ['./paymentType-payment.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    LookupComponent,
    PaymentEditUI,        
    PaymentDeleteUI,
  ]
}) 
export class PaymentType_Payment_DetailUI extends DetailUI<PaymentType, Payment> {

  constructor(private serviceCollection: PaymentTypeServiceCollection = inject(PaymentTypeServiceCollection)) {
    super(serviceCollection.CollectionOfPayment.bind(serviceCollection), inject(PaymentBuilder));
    this.currentInstance = new Payment();
  }

  @Input()
  public set paymentType(value: PaymentType) {
    this.masterInstance = { ...value };
    //this.currentInstance.paymentType = { ...value };
    this.sourceInstance.paymentType = { ...value };
  }

  public invoiceLinker: ForeignkeyLinker<Invoice> = new ForeignkeyLinker<Invoice>(inject(InvoiceService), true);public paymentStatusLinker: ForeignkeyLinker<PaymentStatus> = new ForeignkeyLinker<PaymentStatus>(inject(PaymentStatusService), true);

}
