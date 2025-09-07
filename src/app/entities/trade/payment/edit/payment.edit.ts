

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { Payment, PaymentService } from '..';
import { Invoice } from '../../invoice';
import { PaymentStatus } from '../../paymentStatus';
import { PaymentType } from '../../paymentType';



@Component({
  selector: 'trade-payment-edit',
  templateUrl: './payment.edit.html',
  styleUrls: ['./payment.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class PaymentEditUI extends EditUI<Payment> {
    
  constructor(public override service: PaymentService = inject(PaymentService )) {
    super(service); 
    this.invoiceLinker = new ForeignkeyLinker<Invoice>(this.service.invoiceService, true);
		this.paymentStatusLinker = new ForeignkeyLinker<PaymentStatus>(this.service.paymentStatusService, true);
		this.paymentTypeLinker = new ForeignkeyLinker<PaymentType>(this.service.paymentTypeService, true);
  }

  @Input() 
  set invoiceLocked(value: boolean) {
    this.invoiceLinker.locked = value;
  }

	@Input() 
  set paymentStatusLocked(value: boolean) {
    this.paymentStatusLinker.locked = value;
  }

	@Input() 
  set paymentTypeLocked(value: boolean) {
    this.paymentTypeLinker.locked = value;
  }

  public invoiceLinker: ForeignkeyLinker<Invoice>;

	public paymentStatusLinker: ForeignkeyLinker<PaymentStatus>;

	public paymentTypeLinker: ForeignkeyLinker<PaymentType>;

}
