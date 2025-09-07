

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { PaymentType, PaymentTypeService } from '..';


@Component({
  selector: 'trade-paymentType-delete',
  templateUrl: './paymentType.delete.html',
  styleUrls: ['./paymentType.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class PaymentTypeDeleteUI extends DeleteUI<PaymentType> implements IDeleteUI<PaymentType> {

  constructor() {
    super(inject(PaymentTypeService));
  }

}
