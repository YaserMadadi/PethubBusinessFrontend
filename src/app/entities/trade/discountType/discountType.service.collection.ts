
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { DiscountType } from '.';
import { Discount, DiscountBuilder } from '../discount';


@Injectable({ providedIn: 'root' })
export class DiscountTypeServiceCollection extends ServiceCollection<DiscountType> implements IServiceCollection<DiscountType> {

  constructor() {
    super(inject(API_Operation<DiscountType>));
  }

  //#region CollectionMethods

  CollectionOfDiscount(discountType_id: number, discount: Discount = DiscountBuilder.BuildSeekInstance()): Observable<Discount[]> {
    return super.CollectionOf<Discount>(new DiscountType(discountType_id), discount);
  }

	//#endregion
}
