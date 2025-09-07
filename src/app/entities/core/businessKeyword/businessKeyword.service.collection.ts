
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { BusinessKeyword } from '.';


@Injectable({ providedIn: 'root' })
export class BusinessKeywordServiceCollection extends ServiceCollection<BusinessKeyword> implements IServiceCollection<BusinessKeyword> {

  constructor() {
    super(inject(API_Operation<BusinessKeyword>));
  }

  //#region CollectionMethods

	//#endregion
}
