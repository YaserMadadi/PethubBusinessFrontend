

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { BusinessReview } from '.';


@Injectable({ providedIn: 'root' })
export class BusinessReviewBuilder extends ServiceBuilder<BusinessReview> implements IServiceBuilder<BusinessReview> {

  constructor() {
        super();
    }

  
  BuildInstance(): BusinessReview;
  BuildInstance(id: number): BusinessReview;
  BuildInstance(id: number, descriptor: string): BusinessReview;
  BuildInstance(id: number = 0, descriptor: string = ''): BusinessReview {
    return new BusinessReview(id, descriptor);
  }

  BuildSeekInstance(): BusinessReview {
    return BusinessReviewBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): BusinessReview {
    let businessReview = new BusinessReview();
    businessReview.userProfile = undefined;
		businessReview.business = undefined;
		businessReview.dateTime = undefined;
    return businessReview;
  }
}