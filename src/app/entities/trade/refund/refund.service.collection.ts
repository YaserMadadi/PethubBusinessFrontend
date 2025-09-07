
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { Refund } from '.';


@Injectable({ providedIn: 'root' })
export class RefundServiceCollection extends ServiceCollection<Refund> implements IServiceCollection<Refund> {

  constructor() {
    super(inject(API_Operation<Refund>));
  }

  //#region CollectionMethods

	//#endregion
}
