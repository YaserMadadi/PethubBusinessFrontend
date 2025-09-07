import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { PaymentType, PaymentTypeService } from '..';
import { PaymentType_Payment_DetailUI } from '../detail/paymentType-payment.detail';



@Component({
  selector: 'trade-paymentType-master',
  templateUrl: './paymentType.master.html',
  styleUrls: ['./paymentType.master.scss'],
  providers: [
    PaymentTypeService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //PaymentTypeEditUI,        
    //PaymentTypeDeleteUI,
    PaymentType_Payment_DetailUI
  ]
})
export class PaymentTypeMasterUI extends MasterUI<PaymentType> implements IMasterUI<PaymentType> {

  constructor() {
    super(inject(PaymentTypeService))
  }


}
