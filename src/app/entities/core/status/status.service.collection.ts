
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { Status } from '.';
import { AdvertisementPlan, AdvertisementPlanBuilder } from '../advertisementPlan';


@Injectable({ providedIn: 'root' })
export class StatusServiceCollection extends ServiceCollection<Status> implements IServiceCollection<Status> {

  constructor() {
    super(inject(API_Operation<Status>));
  }

  //#region CollectionMethods

  CollectionOfAdvertisementPlan(status_id: number, advertisementPlan: AdvertisementPlan = AdvertisementPlanBuilder.BuildSeekInstance()): Observable<AdvertisementPlan[]> {
    return super.CollectionOf<AdvertisementPlan>(new Status(status_id), advertisementPlan);
  }

	//#endregion
}
