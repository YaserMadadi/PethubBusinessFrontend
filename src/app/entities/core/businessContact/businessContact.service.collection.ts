
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { BusinessContact } from '.';


@Injectable({ providedIn: 'root' })
export class BusinessContactServiceCollection extends ServiceCollection<BusinessContact> implements IServiceCollection<BusinessContact> {

  constructor() {
    super(inject(API_Operation<BusinessContact>));
  }

  //#region CollectionMethods

	//#endregion
}
