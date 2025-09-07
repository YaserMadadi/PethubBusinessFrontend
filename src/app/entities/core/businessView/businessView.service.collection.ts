
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { BusinessView } from '.';


@Injectable({ providedIn: 'root' })
export class BusinessViewServiceCollection extends ServiceCollection<BusinessView> implements IServiceCollection<BusinessView> {

  constructor() {
    super(inject(API_Operation<BusinessView>));
  }

  //#region CollectionMethods

	//#endregion
}
