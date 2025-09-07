
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { Plan } from '.';
import { AdvertisementPlan, AdvertisementPlanBuilder } from '../advertisementPlan';


@Injectable({ providedIn: 'root' })
export class PlanServiceCollection extends ServiceCollection<Plan> implements IServiceCollection<Plan> {

  constructor() {
    super(inject(API_Operation<Plan>));
  }

  //#region CollectionMethods

  CollectionOfAdvertisementPlan(plan_id: number, advertisementPlan: AdvertisementPlan = AdvertisementPlanBuilder.BuildSeekInstance()): Observable<AdvertisementPlan[]> {
    return super.CollectionOf<AdvertisementPlan>(new Plan(plan_id), advertisementPlan);
  }

	//#endregion
}
