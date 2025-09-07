import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { Advertisement, AdvertisementService } from '..';
import { Advertisement_AdvertisementPlan_DetailUI } from '../detail/advertisement-advertisementPlan.detail';
import { Advertisement_AdvertismentImage_DetailUI } from '../detail/advertisement-advertismentImage.detail';



@Component({
  selector: 'core-advertisement-master',
  templateUrl: './advertisement.master.html',
  styleUrls: ['./advertisement.master.scss'],
  providers: [
    AdvertisementService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //AdvertisementEditUI,        
    //AdvertisementDeleteUI,
    Advertisement_AdvertisementPlan_DetailUI,
				Advertisement_AdvertismentImage_DetailUI
  ]
})
export class AdvertisementMasterUI extends MasterUI<Advertisement> implements IMasterUI<Advertisement> {

  constructor() {
    super(inject(AdvertisementService))
  }


}
