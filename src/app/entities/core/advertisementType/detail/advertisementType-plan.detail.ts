
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { AdvertisementType, AdvertisementTypeServiceCollection } from '../../advertisementType';
import { Plan, PlanBuilder } from '../../plan';
import { PlanEditUI } from '../../plan/edit/plan.edit'
import { PlanDeleteUI } from '../../plan/delete/plan.delete'
import { Duration, DurationService } from '../../duration';
import { Placement, PlacementService } from '../../placement';



@Component({
  selector: 'core-advertisementType-plan-detail',
  templateUrl: './advertisementType-plan.detail.html',
  styleUrls: ['./advertisementType-plan.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    LookupComponent,
    PlanEditUI,        
    PlanDeleteUI,
  ]
}) 
export class AdvertisementType_Plan_DetailUI extends DetailUI<AdvertisementType, Plan> {

  constructor(private serviceCollection: AdvertisementTypeServiceCollection = inject(AdvertisementTypeServiceCollection)) {
    super(serviceCollection.CollectionOfPlan.bind(serviceCollection), inject(PlanBuilder));
    this.currentInstance = new Plan();
  }

  @Input()
  public set advertisementType(value: AdvertisementType) {
    this.masterInstance = { ...value };
    //this.currentInstance.advertisementType = { ...value };
    this.sourceInstance.advertisementType = { ...value };
  }

  public durationLinker: ForeignkeyLinker<Duration> = new ForeignkeyLinker<Duration>(inject(DurationService), true);public placementLinker: ForeignkeyLinker<Placement> = new ForeignkeyLinker<Placement>(inject(PlacementService), true);

}
