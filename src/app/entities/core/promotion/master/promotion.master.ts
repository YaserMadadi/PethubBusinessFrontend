import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { Promotion, PromotionService } from '..';
import { Promotion_AdvertisementPlan_DetailUI } from '../detail/promotion-advertisementPlan.detail';



@Component({
  selector: 'core-promotion-master',
  templateUrl: './promotion.master.html',
  styleUrls: ['./promotion.master.scss'],
  providers: [
    PromotionService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //PromotionEditUI,        
    //PromotionDeleteUI,
    Promotion_AdvertisementPlan_DetailUI
  ]
})
export class PromotionMasterUI extends MasterUI<Promotion> implements IMasterUI<Promotion> {

  constructor() {
    super(inject(PromotionService))
  }


}
