

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { Discount } from '.';


@Injectable({ providedIn: 'root' })
export class DiscountBuilder extends ServiceBuilder<Discount> implements IServiceBuilder<Discount> {

  constructor() {
        super();
    }

  
  BuildInstance(): Discount;
  BuildInstance(id: number): Discount;
  BuildInstance(id: number, descriptor: string): Discount;
  BuildInstance(id: number = 0, descriptor: string = ''): Discount {
    return new Discount(id, descriptor);
  }

  BuildSeekInstance(): Discount {
    return DiscountBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): Discount {
    let discount = new Discount();
    discount.discountType = undefined;
    return discount;
  }
}