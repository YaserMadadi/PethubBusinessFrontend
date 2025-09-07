
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { BusinessReview } from '.';


@Injectable({ providedIn: 'root' })
export class BusinessReviewServiceCollection extends ServiceCollection<BusinessReview> implements IServiceCollection<BusinessReview> {

  constructor() {
    super(inject(API_Operation<BusinessReview>));
  }

  //#region CollectionMethods

	//#endregion
}
