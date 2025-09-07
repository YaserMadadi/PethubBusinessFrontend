
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { DiscountCredit } from '.';
import { ApplyDiscountCredit, ApplyDiscountCreditBuilder } from '../applyDiscountCredit';


@Injectable({ providedIn: 'root' })
export class DiscountCreditServiceCollection extends ServiceCollection<DiscountCredit> implements IServiceCollection<DiscountCredit> {

  constructor() {
    super(inject(API_Operation<DiscountCredit>));
  }

  //#region CollectionMethods

  CollectionOfApplyDiscountCredit(discountCredit_id: number, applyDiscountCredit: ApplyDiscountCredit = ApplyDiscountCreditBuilder.BuildSeekInstance()): Observable<ApplyDiscountCredit[]> {
    return super.CollectionOf<ApplyDiscountCredit>(new DiscountCredit(discountCredit_id), applyDiscountCredit);
  }

	//#endregion
}
