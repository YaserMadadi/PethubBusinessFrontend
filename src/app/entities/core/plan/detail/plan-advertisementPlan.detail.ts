
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Plan, PlanServiceCollection } from '../../plan';
import { AdvertisementPlan, AdvertisementPlanBuilder } from '../../advertisementPlan';
import { AdvertisementPlanEditUI } from '../../advertisementPlan/edit/advertisementPlan.edit'
import { AdvertisementPlanDeleteUI } from '../../advertisementPlan/delete/advertisementPlan.delete'
import { Advertisement, AdvertisementService } from '../../advertisement';
import { Promotion, PromotionService } from '../../promotion';
import { Status, StatusService } from '../../status';



@Component({
  selector: 'core-plan-advertisementPlan-detail',
  templateUrl: './plan-advertisementPlan.detail.html',
  styleUrls: ['./plan-advertisementPlan.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    LookupComponent,
    AdvertisementPlanEditUI,        
    AdvertisementPlanDeleteUI,
  ]
}) 
export class Plan_AdvertisementPlan_DetailUI extends DetailUI<Plan, AdvertisementPlan> {

  constructor(private serviceCollection: PlanServiceCollection = inject(PlanServiceCollection)) {
    super(serviceCollection.CollectionOfAdvertisementPlan.bind(serviceCollection), inject(AdvertisementPlanBuilder));
    this.currentInstance = new AdvertisementPlan();
  }

  @Input()
  public set plan(value: Plan) {
    this.masterInstance = { ...value };
    //this.currentInstance.plan = { ...value };
    this.sourceInstance.plan = { ...value };
  }

  public advertisementLinker: ForeignkeyLinker<Advertisement> = new ForeignkeyLinker<Advertisement>(inject(AdvertisementService), true);public promotionLinker: ForeignkeyLinker<Promotion> = new ForeignkeyLinker<Promotion>(inject(PromotionService), true);public statusLinker: ForeignkeyLinker<Status> = new ForeignkeyLinker<Status>(inject(StatusService), true);

}
