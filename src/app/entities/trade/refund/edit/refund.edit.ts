

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { Refund, RefundService } from '..';
import { Payment } from '../../payment';
import { PaymentStatus } from '../../paymentStatus';



@Component({
  selector: 'trade-refund-edit',
  templateUrl: './refund.edit.html',
  styleUrls: ['./refund.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class RefundEditUI extends EditUI<Refund> {
    
  constructor(public override service: RefundService = inject(RefundService )) {
    super(service); 
    this.paymentLinker = new ForeignkeyLinker<Payment>(this.service.paymentService, true);
		this.paymentStatusLinker = new ForeignkeyLinker<PaymentStatus>(this.service.paymentStatusService, true);
  }

  @Input() 
  set paymentLocked(value: boolean) {
    this.paymentLinker.locked = value;
  }

	@Input() 
  set paymentStatusLocked(value: boolean) {
    this.paymentStatusLinker.locked = value;
  }

  public paymentLinker: ForeignkeyLinker<Payment>;

	public paymentStatusLinker: ForeignkeyLinker<PaymentStatus>;

}
