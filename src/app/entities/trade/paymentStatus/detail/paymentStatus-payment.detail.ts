
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { PaymentStatus, PaymentStatusServiceCollection } from '../../paymentStatus';
import { Payment, PaymentBuilder } from '../../payment';
import { PaymentEditUI } from '../../payment/edit/payment.edit'
import { PaymentDeleteUI } from '../../payment/delete/payment.delete'
import { Invoice, InvoiceService } from '../../invoice';
import { PaymentType, PaymentTypeService } from '../../paymentType';



@Component({
  selector: 'trade-paymentStatus-payment-detail',
  templateUrl: './paymentStatus-payment.detail.html',
  styleUrls: ['./paymentStatus-payment.detail.scss'],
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
export class PaymentStatus_Payment_DetailUI extends DetailUI<PaymentStatus, Payment> {

  constructor(private serviceCollection: PaymentStatusServiceCollection = inject(PaymentStatusServiceCollection)) {
    super(serviceCollection.CollectionOfPayment.bind(serviceCollection), inject(PaymentBuilder));
    this.currentInstance = new Payment();
  }

  @Input()
  public set paymentStatus(value: PaymentStatus) {
    this.masterInstance = { ...value };
    //this.currentInstance.paymentStatus = { ...value };
    this.sourceInstance.paymentStatus = { ...value };
  }

  public invoiceLinker: ForeignkeyLinker<Invoice> = new ForeignkeyLinker<Invoice>(inject(InvoiceService), true);public paymentTypeLinker: ForeignkeyLinker<PaymentType> = new ForeignkeyLinker<PaymentType>(inject(PaymentTypeService), true);

}
