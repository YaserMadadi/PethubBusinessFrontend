

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { AdvertismentImage } from '.';


@Injectable({ providedIn: 'root' })
export class AdvertismentImageBuilder extends ServiceBuilder<AdvertismentImage> implements IServiceBuilder<AdvertismentImage> {

  constructor() {
        super();
    }

  
  BuildInstance(): AdvertismentImage;
  BuildInstance(id: number): AdvertismentImage;
  BuildInstance(id: number, descriptor: string): AdvertismentImage;
  BuildInstance(id: number = 0, descriptor: string = ''): AdvertismentImage {
    return new AdvertismentImage(id, descriptor);
  }

  BuildSeekInstance(): AdvertismentImage {
    return AdvertismentImageBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): AdvertismentImage {
    let advertismentImage = new AdvertismentImage();
    advertismentImage.advertisement = undefined;
		advertismentImage.isActive = undefined;
    return advertismentImage;
  }
}