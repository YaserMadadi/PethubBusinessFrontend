import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { DiscountCredit, DiscountCreditService } from '..';
import { DiscountCredit_ApplyDiscountCredit_DetailUI } from '../detail/discountCredit-applyDiscountCredit.detail';



@Component({
  selector: 'trade-discountCredit-master',
  templateUrl: './discountCredit.master.html',
  styleUrls: ['./discountCredit.master.scss'],
  providers: [
    DiscountCreditService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //DiscountCreditEditUI,        
    //DiscountCreditDeleteUI,
    DiscountCredit_ApplyDiscountCredit_DetailUI
  ]
})
export class DiscountCreditMasterUI extends MasterUI<DiscountCredit> implements IMasterUI<DiscountCredit> {

  constructor() {
    super(inject(DiscountCreditService))
  }


}
