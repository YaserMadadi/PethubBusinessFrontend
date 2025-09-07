
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { BusinessOwnerMessage } from '.';


@Injectable({ providedIn: 'root' })
export class BusinessOwnerMessageServiceCollection extends ServiceCollection<BusinessOwnerMessage> implements IServiceCollection<BusinessOwnerMessage> {

  constructor() {
    super(inject(API_Operation<BusinessOwnerMessage>));
  }

  //#region CollectionMethods

	//#endregion
}
