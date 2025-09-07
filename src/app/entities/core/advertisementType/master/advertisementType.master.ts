import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { AdvertisementType, AdvertisementTypeService } from '..';
import { AdvertisementType_Plan_DetailUI } from '../detail/advertisementType-plan.detail';
import { AdvertisementType_Promotion_DetailUI } from '../detail/advertisementType-promotion.detail';



@Component({
  selector: 'core-advertisementType-master',
  templateUrl: './advertisementType.master.html',
  styleUrls: ['./advertisementType.master.scss'],
  providers: [
    AdvertisementTypeService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //AdvertisementTypeEditUI,        
    //AdvertisementTypeDeleteUI,
    AdvertisementType_Plan_DetailUI,
				AdvertisementType_Promotion_DetailUI
  ]
})
export class AdvertisementTypeMasterUI extends MasterUI<AdvertisementType> implements IMasterUI<AdvertisementType> {

  constructor() {
    super(inject(AdvertisementTypeService))
  }


}
