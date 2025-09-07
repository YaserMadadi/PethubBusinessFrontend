

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { DiscountType } from '.';


@Injectable({ providedIn: 'root' })
export class DiscountTypeBuilder extends ServiceBuilder<DiscountType> implements IServiceBuilder<DiscountType> {

  constructor() {
        super();
    }

  
  BuildInstance(): DiscountType;
  BuildInstance(id: number): DiscountType;
  BuildInstance(id: number, descriptor: string): DiscountType;
  BuildInstance(id: number = 0, descriptor: string = ''): DiscountType {
    return new DiscountType(id, descriptor);
  }

  BuildSeekInstance(): DiscountType {
    return DiscountTypeBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): DiscountType {
    let discountType = new DiscountType();
    discountType.isActive = undefined;
    return discountType;
  }
}