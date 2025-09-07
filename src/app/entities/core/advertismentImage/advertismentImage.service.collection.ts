
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { AdvertismentImage } from '.';


@Injectable({ providedIn: 'root' })
export class AdvertismentImageServiceCollection extends ServiceCollection<AdvertismentImage> implements IServiceCollection<AdvertismentImage> {

  constructor() {
    super(inject(API_Operation<AdvertismentImage>));
  }

  //#region CollectionMethods

	//#endregion
}
