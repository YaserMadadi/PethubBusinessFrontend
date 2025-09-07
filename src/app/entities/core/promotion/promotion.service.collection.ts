
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { Promotion } from '.';
import { AdvertisementPlan, AdvertisementPlanBuilder } from '../advertisementPlan';


@Injectable({ providedIn: 'root' })
export class PromotionServiceCollection extends ServiceCollection<Promotion> implements IServiceCollection<Promotion> {

  constructor() {
    super(inject(API_Operation<Promotion>));
  }

  //#region CollectionMethods

  CollectionOfAdvertisementPlan(promotion_id: number, advertisementPlan: AdvertisementPlan = AdvertisementPlanBuilder.BuildSeekInstance()): Observable<AdvertisementPlan[]> {
    return super.CollectionOf<AdvertisementPlan>(new Promotion(promotion_id), advertisementPlan);
  }

	//#endregion
}
