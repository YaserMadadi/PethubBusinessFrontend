

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { AdvertisementType } from '.';


@Injectable({ providedIn: 'root' })
export class AdvertisementTypeBuilder extends ServiceBuilder<AdvertisementType> implements IServiceBuilder<AdvertisementType> {

  constructor() {
        super();
    }

  
  BuildInstance(): AdvertisementType;
  BuildInstance(id: number): AdvertisementType;
  BuildInstance(id: number, descriptor: string): AdvertisementType;
  BuildInstance(id: number = 0, descriptor: string = ''): AdvertisementType {
    return new AdvertisementType(id, descriptor);
  }

  BuildSeekInstance(): AdvertisementType {
    return AdvertisementTypeBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): AdvertisementType {
    let advertisementType = new AdvertisementType();
    advertisementType.isActive = undefined;
    return advertisementType;
  }
}