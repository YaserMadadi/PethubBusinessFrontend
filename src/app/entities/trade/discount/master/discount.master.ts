import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { Discount, DiscountService } from '..';
import { Discount_DiscountCredit_DetailUI } from '../detail/discount-discountCredit.detail';



@Component({
  selector: 'trade-discount-master',
  templateUrl: './discount.master.html',
  styleUrls: ['./discount.master.scss'],
  providers: [
    DiscountService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //DiscountEditUI,        
    //DiscountDeleteUI,
    Discount_DiscountCredit_DetailUI
  ]
})
export class DiscountMasterUI extends MasterUI<Discount> implements IMasterUI<Discount> {

  constructor() {
    super(inject(DiscountService))
  }


}
