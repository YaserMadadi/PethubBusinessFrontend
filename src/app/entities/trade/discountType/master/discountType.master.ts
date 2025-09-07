import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { DiscountType, DiscountTypeService } from '..';
import { DiscountType_Discount_DetailUI } from '../detail/discountType-discount.detail';



@Component({
  selector: 'trade-discountType-master',
  templateUrl: './discountType.master.html',
  styleUrls: ['./discountType.master.scss'],
  providers: [
    DiscountTypeService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //DiscountTypeEditUI,        
    //DiscountTypeDeleteUI,
    DiscountType_Discount_DetailUI
  ]
})
export class DiscountTypeMasterUI extends MasterUI<DiscountType> implements IMasterUI<DiscountType> {

  constructor() {
    super(inject(DiscountTypeService))
  }


}
