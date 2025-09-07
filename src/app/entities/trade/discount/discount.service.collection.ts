
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { Discount } from '.';
import { DiscountCredit, DiscountCreditBuilder } from '../discountCredit';


@Injectable({ providedIn: 'root' })
export class DiscountServiceCollection extends ServiceCollection<Discount> implements IServiceCollection<Discount> {

  constructor() {
    super(inject(API_Operation<Discount>));
  }

  //#region CollectionMethods

  CollectionOfDiscountCredit(discount_id: number, discountCredit: DiscountCredit = DiscountCreditBuilder.BuildSeekInstance()): Observable<DiscountCredit[]> {
    return super.CollectionOf<DiscountCredit>(new Discount(discount_id), discountCredit);
  }

	//#endregion
}
