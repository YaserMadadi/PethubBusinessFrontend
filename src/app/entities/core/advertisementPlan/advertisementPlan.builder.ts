

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { AdvertisementPlan } from '.';


@Injectable({ providedIn: 'root' })
export class AdvertisementPlanBuilder extends ServiceBuilder<AdvertisementPlan> implements IServiceBuilder<AdvertisementPlan> {

  constructor() {
        super();
    }

  
  BuildInstance(): AdvertisementPlan;
  BuildInstance(id: number): AdvertisementPlan;
  BuildInstance(id: number, descriptor: string): AdvertisementPlan;
  BuildInstance(id: number = 0, descriptor: string = ''): AdvertisementPlan {
    return new AdvertisementPlan(id, descriptor);
  }

  BuildSeekInstance(): AdvertisementPlan {
    return AdvertisementPlanBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): AdvertisementPlan {
    let advertisementPlan = new AdvertisementPlan();
    advertisementPlan.advertisement = undefined;
		advertisementPlan.plan = undefined;
		advertisementPlan.startTime = undefined;
		advertisementPlan.expireTime = undefined;
		advertisementPlan.promotion = undefined;
		advertisementPlan.promotedExpireTime = undefined;
		advertisementPlan.status = undefined;
    return advertisementPlan;
  }
}