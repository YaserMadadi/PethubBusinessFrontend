
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Advertisement, AdvertisementServiceCollection } from '../../advertisement';
import { AdvertisementPlan, AdvertisementPlanBuilder } from '../../advertisementPlan';
import { AdvertisementPlanEditUI } from '../../advertisementPlan/edit/advertisementPlan.edit'
import { AdvertisementPlanDeleteUI } from '../../advertisementPlan/delete/advertisementPlan.delete'
import { Plan, PlanService } from '../../plan';
import { Promotion, PromotionService } from '../../promotion';
import { Status, StatusService } from '../../status';



@Component({
  selector: 'core-advertisement-advertisementPlan-detail',
  templateUrl: './advertisement-advertisementPlan.detail.html',
  styleUrls: ['./advertisement-advertisementPlan.detail.scss'],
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
export class Advertisement_AdvertisementPlan_DetailUI extends DetailUI<Advertisement, AdvertisementPlan> {

  constructor(private serviceCollection: AdvertisementServiceCollection = inject(AdvertisementServiceCollection)) {
    super(serviceCollection.CollectionOfAdvertisementPlan.bind(serviceCollection), inject(AdvertisementPlanBuilder));
    this.currentInstance = new AdvertisementPlan();
  }

  @Input()
  public set advertisement(value: Advertisement) {
    this.masterInstance = { ...value };
    //this.currentInstance.advertisement = { ...value };
    this.sourceInstance.advertisement = { ...value };
  }

  public planLinker: ForeignkeyLinker<Plan> = new ForeignkeyLinker<Plan>(inject(PlanService), true);public promotionLinker: ForeignkeyLinker<Promotion> = new ForeignkeyLinker<Promotion>(inject(PromotionService), true);public statusLinker: ForeignkeyLinker<Status> = new ForeignkeyLinker<Status>(inject(StatusService), true);

}
