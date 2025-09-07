
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { BusinessImage } from '.';


@Injectable({ providedIn: 'root' })
export class BusinessImageServiceCollection extends ServiceCollection<BusinessImage> implements IServiceCollection<BusinessImage> {

  constructor() {
    super(inject(API_Operation<BusinessImage>));
  }

  //#region CollectionMethods

	//#endregion
}
