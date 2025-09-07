

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { DiscountCredit } from '.';


@Injectable({ providedIn: 'root' })
export class DiscountCreditBuilder extends ServiceBuilder<DiscountCredit> implements IServiceBuilder<DiscountCredit> {

  constructor() {
        super();
    }

  
  BuildInstance(): DiscountCredit;
  BuildInstance(id: number): DiscountCredit;
  BuildInstance(id: number, descriptor: string): DiscountCredit;
  BuildInstance(id: number = 0, descriptor: string = ''): DiscountCredit {
    return new DiscountCredit(id, descriptor);
  }

  BuildSeekInstance(): DiscountCredit {
    return DiscountCreditBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): DiscountCredit {
    let discountCredit = new DiscountCredit();
    discountCredit.businessOwnerProfile = undefined;
		discountCredit.discount = undefined;
		discountCredit.isCheckedOut = undefined;
    return discountCredit;
  }
}