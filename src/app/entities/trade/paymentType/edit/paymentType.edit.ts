

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { PaymentType, PaymentTypeService } from '..';



@Component({
  selector: 'trade-paymentType-edit',
  templateUrl: './paymentType.edit.html',
  styleUrls: ['./paymentType.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    
    EditButtons,
  ]
})
export class PaymentTypeEditUI extends EditUI<PaymentType> {
    
  constructor(public override service: PaymentTypeService = inject(PaymentTypeService )) {
    super(service); 
    
  }

  

  

}
