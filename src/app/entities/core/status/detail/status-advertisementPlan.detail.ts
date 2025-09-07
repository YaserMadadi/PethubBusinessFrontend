
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Status, StatusServiceCollection } from '../../status';
import { AdvertisementPlan, AdvertisementPlanBuilder } from '../../advertisementPlan';
import { AdvertisementPlanEditUI } from '../../advertisementPlan/edit/advertisementPlan.edit'
import { AdvertisementPlanDeleteUI } from '../../advertisementPlan/delete/advertisementPlan.delete'
import { Advertisement, AdvertisementService } from '../../advertisement';
import { Plan, PlanService } from '../../plan';
import { Promotion, PromotionService } from '../../promotion';



@Component({
  selector: 'core-status-advertisementPlan-detail',
  templateUrl: './status-advertisementPlan.detail.html',
  styleUrls: ['./status-advertisementPlan.detail.scss'],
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
export class Status_AdvertisementPlan_DetailUI extends DetailUI<Status, AdvertisementPlan> {

  constructor(private serviceCollection: StatusServiceCollection = inject(StatusServiceCollection)) {
    super(serviceCollection.CollectionOfAdvertisementPlan.bind(serviceCollection), inject(AdvertisementPlanBuilder));
    this.currentInstance = new AdvertisementPlan();
  }

  @Input()
  public set status(value: Status) {
    this.masterInstance = { ...value };
    //this.currentInstance.status = { ...value };
    this.sourceInstance.status = { ...value };
  }

  public advertisementLinker: ForeignkeyLinker<Advertisement> = new ForeignkeyLinker<Advertisement>(inject(AdvertisementService), true);public planLinker: ForeignkeyLinker<Plan> = new ForeignkeyLinker<Plan>(inject(PlanService), true);public promotionLinker: ForeignkeyLinker<Promotion> = new ForeignkeyLinker<Promotion>(inject(PromotionService), true);

}
