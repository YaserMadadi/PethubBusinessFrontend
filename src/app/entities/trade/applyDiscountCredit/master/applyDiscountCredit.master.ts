import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { ApplyDiscountCredit, ApplyDiscountCreditService } from '..';



@Component({
  selector: 'trade-applyDiscountCredit-master',
  templateUrl: './applyDiscountCredit.master.html',
  styleUrls: ['./applyDiscountCredit.master.scss'],
  providers: [
    ApplyDiscountCreditService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //ApplyDiscountCreditEditUI,        
    //ApplyDiscountCreditDeleteUI,
    // No Item...
  ]
})
export class ApplyDiscountCreditMasterUI extends MasterUI<ApplyDiscountCredit> implements IMasterUI<ApplyDiscountCredit> {

  constructor() {
    super(inject(ApplyDiscountCreditService))
  }


}
