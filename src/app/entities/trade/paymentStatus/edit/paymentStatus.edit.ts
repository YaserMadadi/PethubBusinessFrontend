

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { PaymentStatus, PaymentStatusService } from '..';



@Component({
  selector: 'trade-paymentStatus-edit',
  templateUrl: './paymentStatus.edit.html',
  styleUrls: ['./paymentStatus.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    
    EditButtons,
  ]
})
export class PaymentStatusEditUI extends EditUI<PaymentStatus> {
    
  constructor(public override service: PaymentStatusService = inject(PaymentStatusService )) {
    super(service); 
    
  }

  

  

}
