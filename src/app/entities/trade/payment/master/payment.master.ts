import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { Payment, PaymentService } from '..';
import { Payment_Refund_DetailUI } from '../detail/payment-refund.detail';



@Component({
  selector: 'trade-payment-master',
  templateUrl: './payment.master.html',
  styleUrls: ['./payment.master.scss'],
  providers: [
    PaymentService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //PaymentEditUI,        
    //PaymentDeleteUI,
    Payment_Refund_DetailUI
  ]
})
export class PaymentMasterUI extends MasterUI<Payment> implements IMasterUI<Payment> {

  constructor() {
    super(inject(PaymentService))
  }


}
