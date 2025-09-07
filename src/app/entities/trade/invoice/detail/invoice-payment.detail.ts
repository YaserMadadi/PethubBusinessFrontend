
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Invoice, InvoiceServiceCollection } from '../../invoice';
import { Payment, PaymentBuilder } from '../../payment';
import { PaymentEditUI } from '../../payment/edit/payment.edit'
import { PaymentDeleteUI } from '../../payment/delete/payment.delete'
import { PaymentStatus, PaymentStatusService } from '../../paymentStatus';
import { PaymentType, PaymentTypeService } from '../../paymentType';



@Component({
  selector: 'trade-invoice-payment-detail',
  templateUrl: './invoice-payment.detail.html',
  styleUrls: ['./invoice-payment.detail.scss'],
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
export class Invoice_Payment_DetailUI extends DetailUI<Invoice, Payment> {

  constructor(private serviceCollection: InvoiceServiceCollection = inject(InvoiceServiceCollection)) {
    super(serviceCollection.CollectionOfPayment.bind(serviceCollection), inject(PaymentBuilder));
    this.currentInstance = new Payment();
  }

  @Input()
  public set invoice(value: Invoice) {
    this.masterInstance = { ...value };
    //this.currentInstance.invoice = { ...value };
    this.sourceInstance.invoice = { ...value };
  }

  public paymentStatusLinker: ForeignkeyLinker<PaymentStatus> = new ForeignkeyLinker<PaymentStatus>(inject(PaymentStatusService), true);public paymentTypeLinker: ForeignkeyLinker<PaymentType> = new ForeignkeyLinker<PaymentType>(inject(PaymentTypeService), true);

}
