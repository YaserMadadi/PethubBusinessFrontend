

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { Plan, PlanService } from '..';
import { PlanEditUI } from '../edit/plan.edit'
import { PlanDeleteUI } from '../delete/plan.delete'
import { AdvertisementType } from '../../advertisementType';
import { Duration } from '../../duration';
import { Placement } from '../../placement';
import { AdvertisementPlan } from '../../advertisementPlan';
import { AdvertisementPlanEditUI } from '../../advertisementPlan/edit/advertisementPlan.edit';



@Component({
  selector: 'core-plan-index',
  templateUrl: './plan.hub.html',
  styleUrls: ['./plan.hub.scss'],
  providers: [PlanService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    PlanEditUI,
    PlanDeleteUI,
    LookupComponent,
		AdvertisementPlanEditUI,
  ]
})
export class PlanHubUI extends HubUI<Plan> implements IHubUI<Plan> {

  constructor(public override service: PlanService = inject(PlanService)) {
    super(service);
    this.advertisementTypeLinker = new ForeignkeyLinker<AdvertisementType>(this.service.advertisementTypeService, true);
		this.durationLinker = new ForeignkeyLinker<Duration>(this.service.durationService, true);
		this.placementLinker = new ForeignkeyLinker<Placement>(this.service.placementService, true);

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  پلن آگهی', () => this.onAddAdvertisementPlan()),];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  نوع آگهی', () => this.navigateToUrl('/core/advertisementType')),
			new DropdownMenuItem('مدیریت  مدت زمان', () => this.navigateToUrl('/core/duration')),
			new DropdownMenuItem('مدیریت  جایگاه تبلیغ', () => this.navigateToUrl('/core/placement')),
		];
  }

  public advertisementTypeLinker: ForeignkeyLinker<AdvertisementType>;

	public durationLinker: ForeignkeyLinker<Duration>;

	public placementLinker: ForeignkeyLinker<Placement>;

  
  @ViewChild('advertisementPlanEditUI')
  public advertisementPlanEditUI!: AdvertisementPlanEditUI;

  onAddAdvertisementPlan() {
    let advertisementPlan = new AdvertisementPlan();
    advertisementPlan.plan = this.currentInstance;
    this.advertisementPlanEditUI.Show(advertisementPlan);
  }


}
