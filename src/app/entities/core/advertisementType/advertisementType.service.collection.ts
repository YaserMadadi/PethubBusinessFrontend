
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { AdvertisementType } from '.';
import { Plan, PlanBuilder } from '../plan';
import { Promotion, PromotionBuilder } from '../promotion';


@Injectable({ providedIn: 'root' })
export class AdvertisementTypeServiceCollection extends ServiceCollection<AdvertisementType> implements IServiceCollection<AdvertisementType> {

  constructor() {
    super(inject(API_Operation<AdvertisementType>));
  }

  //#region CollectionMethods

  CollectionOfPlan(advertisementType_id: number, plan: Plan = PlanBuilder.BuildSeekInstance()): Observable<Plan[]> {
    return super.CollectionOf<Plan>(new AdvertisementType(advertisementType_id), plan);
  }

  CollectionOfPromotion(advertisementType_id: number, promotion: Promotion = PromotionBuilder.BuildSeekInstance()): Observable<Promotion[]> {
    return super.CollectionOf<Promotion>(new AdvertisementType(advertisementType_id), promotion);
  }

	//#endregion
}
