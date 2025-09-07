
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { BusinessActiveTime } from '.';


@Injectable({ providedIn: 'root' })
export class BusinessActiveTimeServiceCollection extends ServiceCollection<BusinessActiveTime> implements IServiceCollection<BusinessActiveTime> {

  constructor() {
    super(inject(API_Operation<BusinessActiveTime>));
  }

  //#region CollectionMethods

	//#endregion
}
