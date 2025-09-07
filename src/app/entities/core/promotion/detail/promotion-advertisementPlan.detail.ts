
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Promotion, PromotionServiceCollection } from '../../promotion';
import { AdvertisementPlan, AdvertisementPlanBuilder } from '../../advertisementPlan';
import { AdvertisementPlanEditUI } from '../../advertisementPlan/edit/advertisementPlan.edit'
import { AdvertisementPlanDeleteUI } from '../../advertisementPlan/delete/advertisementPlan.delete'
import { Advertisement, AdvertisementService } from '../../advertisement';
import { Plan, PlanService } from '../../plan';
import { Status, StatusService } from '../../status';



@Component({
  selector: 'core-promotion-advertisementPlan-detail',
  templateUrl: './promotion-advertisementPlan.detail.html',
  styleUrls: ['./promotion-advertisementPlan.detail.scss'],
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
export class Promotion_AdvertisementPlan_DetailUI extends DetailUI<Promotion, AdvertisementPlan> {

  constructor(private serviceCollection: PromotionServiceCollection = inject(PromotionServiceCollection)) {
    super(serviceCollection.CollectionOfAdvertisementPlan.bind(serviceCollection), inject(AdvertisementPlanBuilder));
    this.currentInstance = new AdvertisementPlan();
  }

  @Input()
  public set promotion(value: Promotion) {
    this.masterInstance = { ...value };
    //this.currentInstance.promotion = { ...value };
    this.sourceInstance.promotion = { ...value };
  }

  public advertisementLinker: ForeignkeyLinker<Advertisement> = new ForeignkeyLinker<Advertisement>(inject(AdvertisementService), true);public planLinker: ForeignkeyLinker<Plan> = new ForeignkeyLinker<Plan>(inject(PlanService), true);public statusLinker: ForeignkeyLinker<Status> = new ForeignkeyLinker<Status>(inject(StatusService), true);

}
