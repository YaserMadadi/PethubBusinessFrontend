
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { ApplyDiscountCredit } from '.';


@Injectable({ providedIn: 'root' })
export class ApplyDiscountCreditServiceCollection extends ServiceCollection<ApplyDiscountCredit> implements IServiceCollection<ApplyDiscountCredit> {

  constructor() {
    super(inject(API_Operation<ApplyDiscountCredit>));
  }

  //#region CollectionMethods

	//#endregion
}
