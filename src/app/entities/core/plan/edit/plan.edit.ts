

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { Plan, PlanService } from '..';
import { AdvertisementType } from '../../advertisementType';
import { Duration } from '../../duration';
import { Placement } from '../../placement';



@Component({
  selector: 'core-plan-edit',
  templateUrl: './plan.edit.html',
  styleUrls: ['./plan.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class PlanEditUI extends EditUI<Plan> {
    
  constructor(public override service: PlanService = inject(PlanService )) {
    super(service); 
    this.advertisementTypeLinker = new ForeignkeyLinker<AdvertisementType>(this.service.advertisementTypeService, true);
		this.durationLinker = new ForeignkeyLinker<Duration>(this.service.durationService, true);
		this.placementLinker = new ForeignkeyLinker<Placement>(this.service.placementService, true);
  }

  @Input() 
  set advertisementTypeLocked(value: boolean) {
    this.advertisementTypeLinker.locked = value;
  }

	@Input() 
  set durationLocked(value: boolean) {
    this.durationLinker.locked = value;
  }

	@Input() 
  set placementLocked(value: boolean) {
    this.placementLinker.locked = value;
  }

  public advertisementTypeLinker: ForeignkeyLinker<AdvertisementType>;

	public durationLinker: ForeignkeyLinker<Duration>;

	public placementLinker: ForeignkeyLinker<Placement>;

}
