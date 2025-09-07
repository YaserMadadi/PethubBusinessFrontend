

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { Advertisement } from '.';


@Injectable({ providedIn: 'root' })
export class AdvertisementBuilder extends ServiceBuilder<Advertisement> implements IServiceBuilder<Advertisement> {

  constructor() {
        super();
    }

  
  BuildInstance(): Advertisement;
  BuildInstance(id: number): Advertisement;
  BuildInstance(id: number, descriptor: string): Advertisement;
  BuildInstance(id: number = 0, descriptor: string = ''): Advertisement {
    return new Advertisement(id, descriptor);
  }

  BuildSeekInstance(): Advertisement {
    return AdvertisementBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): Advertisement {
    let advertisement = new Advertisement();
    advertisement.business = undefined;
		advertisement.isFinal = undefined;
		advertisement.isPaid = undefined;
    return advertisement;
  }
}