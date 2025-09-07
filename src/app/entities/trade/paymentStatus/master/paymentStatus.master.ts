import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { PaymentStatus, PaymentStatusService } from '..';
import { PaymentStatus_Payment_DetailUI } from '../detail/paymentStatus-payment.detail';
import { PaymentStatus_Refund_DetailUI } from '../detail/paymentStatus-refund.detail';



@Component({
  selector: 'trade-paymentStatus-master',
  templateUrl: './paymentStatus.master.html',
  styleUrls: ['./paymentStatus.master.scss'],
  providers: [
    PaymentStatusService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //PaymentStatusEditUI,        
    //PaymentStatusDeleteUI,
    PaymentStatus_Payment_DetailUI,
				PaymentStatus_Refund_DetailUI
  ]
})
export class PaymentStatusMasterUI extends MasterUI<PaymentStatus> implements IMasterUI<PaymentStatus> {

  constructor() {
    super(inject(PaymentStatusService))
  }


}
