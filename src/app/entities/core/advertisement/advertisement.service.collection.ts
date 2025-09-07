
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { Advertisement } from '.';
import { AdvertisementPlan, AdvertisementPlanBuilder } from '../advertisementPlan';
import { AdvertismentImage, AdvertismentImageBuilder } from '../advertismentImage';


@Injectable({ providedIn: 'root' })
export class AdvertisementServiceCollection extends ServiceCollection<Advertisement> implements IServiceCollection<Advertisement> {

  constructor() {
    super(inject(API_Operation<Advertisement>));
  }

  //#region CollectionMethods

  CollectionOfAdvertisementPlan(advertisement_id: number, advertisementPlan: AdvertisementPlan = AdvertisementPlanBuilder.BuildSeekInstance()): Observable<AdvertisementPlan[]> {
    return super.CollectionOf<AdvertisementPlan>(new Advertisement(advertisement_id), advertisementPlan);
  }

  CollectionOfAdvertismentImage(advertisement_id: number, advertismentImage: AdvertismentImage = AdvertismentImageBuilder.BuildSeekInstance()): Observable<AdvertismentImage[]> {
    return super.CollectionOf<AdvertismentImage>(new Advertisement(advertisement_id), advertismentImage);
  }

	//#endregion
}
