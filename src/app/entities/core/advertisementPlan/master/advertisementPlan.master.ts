import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { AdvertisementPlan, AdvertisementPlanService } from '..';
import { AdvertisementPlan_Invoice_DetailUI } from '../detail/advertisementPlan-invoice.detail';



@Component({
  selector: 'core-advertisementPlan-master',
  templateUrl: './advertisementPlan.master.html',
  styleUrls: ['./advertisementPlan.master.scss'],
  providers: [
    AdvertisementPlanService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //AdvertisementPlanEditUI,        
    //AdvertisementPlanDeleteUI,
    AdvertisementPlan_Invoice_DetailUI
  ]
})
export class AdvertisementPlanMasterUI extends MasterUI<AdvertisementPlan> implements IMasterUI<AdvertisementPlan> {

  constructor() {
    super(inject(AdvertisementPlanService))
  }


}
