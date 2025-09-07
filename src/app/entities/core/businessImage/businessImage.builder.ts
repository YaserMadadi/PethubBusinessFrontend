

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { BusinessImage } from '.';


@Injectable({ providedIn: 'root' })
export class BusinessImageBuilder extends ServiceBuilder<BusinessImage> implements IServiceBuilder<BusinessImage> {

  constructor() {
        super();
    }

  
  BuildInstance(): BusinessImage;
  BuildInstance(id: number): BusinessImage;
  BuildInstance(id: number, descriptor: string): BusinessImage;
  BuildInstance(id: number = 0, descriptor: string = ''): BusinessImage {
    return new BusinessImage(id, descriptor);
  }

  BuildSeekInstance(): BusinessImage {
    return BusinessImageBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): BusinessImage {
    let businessImage = new BusinessImage();
    businessImage.business = undefined;
		businessImage.isActive = undefined;
    return businessImage;
  }
}