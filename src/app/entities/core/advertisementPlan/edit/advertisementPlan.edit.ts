

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { AdvertisementPlan, AdvertisementPlanService } from '..';
import { Advertisement } from '../../advertisement';
import { Plan } from '../../plan';
import { Promotion } from '../../promotion';
import { Status } from '../../status';



@Component({
  selector: 'core-advertisementPlan-edit',
  templateUrl: './advertisementPlan.edit.html',
  styleUrls: ['./advertisementPlan.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class AdvertisementPlanEditUI extends EditUI<AdvertisementPlan> {
    
  constructor(public override service: AdvertisementPlanService = inject(AdvertisementPlanService )) {
    super(service); 
    this.advertisementLinker = new ForeignkeyLinker<Advertisement>(this.service.advertisementService, true);
		this.planLinker = new ForeignkeyLinker<Plan>(this.service.planService, true);
		this.promotionLinker = new ForeignkeyLinker<Promotion>(this.service.promotionService, true);
		this.statusLinker = new ForeignkeyLinker<Status>(this.service.statusService, true);
  }

  @Input() 
  set advertisementLocked(value: boolean) {
    this.advertisementLinker.locked = value;
  }

	@Input() 
  set planLocked(value: boolean) {
    this.planLinker.locked = value;
  }

	@Input() 
  set promotionLocked(value: boolean) {
    this.promotionLinker.locked = value;
  }

	@Input() 
  set statusLocked(value: boolean) {
    this.statusLinker.locked = value;
  }

  public advertisementLinker: ForeignkeyLinker<Advertisement>;

	public planLinker: ForeignkeyLinker<Plan>;

	public promotionLinker: ForeignkeyLinker<Promotion>;

	public statusLinker: ForeignkeyLinker<Status>;

}
