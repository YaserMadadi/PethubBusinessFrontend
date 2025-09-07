import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { Plan, PlanService } from '..';
import { Plan_AdvertisementPlan_DetailUI } from '../detail/plan-advertisementPlan.detail';



@Component({
  selector: 'core-plan-master',
  templateUrl: './plan.master.html',
  styleUrls: ['./plan.master.scss'],
  providers: [
    PlanService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //PlanEditUI,        
    //PlanDeleteUI,
    Plan_AdvertisementPlan_DetailUI
  ]
})
export class PlanMasterUI extends MasterUI<Plan> implements IMasterUI<Plan> {

  constructor() {
    super(inject(PlanService))
  }


}
