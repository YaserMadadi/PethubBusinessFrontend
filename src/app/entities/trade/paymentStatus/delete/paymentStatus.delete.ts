

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { PaymentStatus, PaymentStatusService } from '..';


@Component({
  selector: 'trade-paymentStatus-delete',
  templateUrl: './paymentStatus.delete.html',
  styleUrls: ['./paymentStatus.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class PaymentStatusDeleteUI extends DeleteUI<PaymentStatus> implements IDeleteUI<PaymentStatus> {

  constructor() {
    super(inject(PaymentStatusService));
  }

}
