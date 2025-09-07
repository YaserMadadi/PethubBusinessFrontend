
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Placement, PlacementServiceCollection } from '../../placement';
import { Plan, PlanBuilder } from '../../plan';
import { PlanEditUI } from '../../plan/edit/plan.edit'
import { PlanDeleteUI } from '../../plan/delete/plan.delete'
import { AdvertisementType, AdvertisementTypeService } from '../../advertisementType';
import { Duration, DurationService } from '../../duration';



@Component({
  selector: 'core-placement-plan-detail',
  templateUrl: './placement-plan.detail.html',
  styleUrls: ['./placement-plan.detail.scss'],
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
export class Placement_Plan_DetailUI extends DetailUI<Placement, Plan> {

  constructor(private serviceCollection: PlacementServiceCollection = inject(PlacementServiceCollection)) {
    super(serviceCollection.CollectionOfPlan.bind(serviceCollection), inject(PlanBuilder));
    this.currentInstance = new Plan();
  }

  @Input()
  public set placement(value: Placement) {
    this.masterInstance = { ...value };
    //this.currentInstance.placement = { ...value };
    this.sourceInstance.placement = { ...value };
  }

  public advertisementTypeLinker: ForeignkeyLinker<AdvertisementType> = new ForeignkeyLinker<AdvertisementType>(inject(AdvertisementTypeService), true);public durationLinker: ForeignkeyLinker<Duration> = new ForeignkeyLinker<Duration>(inject(DurationService), true);

}
