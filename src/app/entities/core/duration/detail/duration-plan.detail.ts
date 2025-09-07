
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Duration, DurationServiceCollection } from '../../duration';
import { Plan, PlanBuilder } from '../../plan';
import { PlanEditUI } from '../../plan/edit/plan.edit'
import { PlanDeleteUI } from '../../plan/delete/plan.delete'
import { AdvertisementType, AdvertisementTypeService } from '../../advertisementType';
import { Placement, PlacementService } from '../../placement';



@Component({
  selector: 'core-duration-plan-detail',
  templateUrl: './duration-plan.detail.html',
  styleUrls: ['./duration-plan.detail.scss'],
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
export class Duration_Plan_DetailUI extends DetailUI<Duration, Plan> {

  constructor(private serviceCollection: DurationServiceCollection = inject(DurationServiceCollection)) {
    super(serviceCollection.CollectionOfPlan.bind(serviceCollection), inject(PlanBuilder));
    this.currentInstance = new Plan();
  }

  @Input()
  public set duration(value: Duration) {
    this.masterInstance = { ...value };
    //this.currentInstance.duration = { ...value };
    this.sourceInstance.duration = { ...value };
  }

  public advertisementTypeLinker: ForeignkeyLinker<AdvertisementType> = new ForeignkeyLinker<AdvertisementType>(inject(AdvertisementTypeService), true);public placementLinker: ForeignkeyLinker<Placement> = new ForeignkeyLinker<Placement>(inject(PlacementService), true);

}
